'use client';

import { useState } from 'react';

const mib = (bytes: number) => bytes / 1024 ** 2;
const gib = (bytes: number) => bytes / 1024 ** 3;

export function InferenceSystemsLab() {
  const [tokens, setTokens] = useState(16384);
  const [blockSize, setBlockSize] = useState(16);
  const [sharedPrefix, setSharedPrefix] = useState(4096);
  const [requests, setRequests] = useState(8);
  const [lora, setLora] = useState('adapter-a');
  const [specRate, setSpecRate] = useState(0.75);
  const [draftTokens, setDraftTokens] = useState(5);
  const [batchSlots, setBatchSlots] = useState(8);
  const [arrivalRate, setArrivalRate] = useState(12);
  const [gpu, setGpu] = useState('A100 80GB');

  const blocksPerRequest = Math.ceil(tokens / blockSize);
  const allocatedTokens = blocksPerRequest * blockSize;
  const waste = allocatedTokens - tokens;
  const shared = Math.min(sharedPrefix, tokens);
  const independentBlocks = blocksPerRequest * requests;
  const prefixBlocks = Math.floor(shared / blockSize);
  const prefixSaved = Math.max(0, (requests - 1) * prefixBlocks);
  const blocksAfterPrefix = Math.max(0, independentBlocks - prefixSaved);
  const kvBytesPerToken = 2 * 32 * 8 * 128 * 2;
  const pagedGiB = gib(blocksAfterPrefix * blockSize * kvBytesPerToken);
  const naiveGiB = gib(tokens * requests * kvBytesPerToken);

  const gpuChoices = {
    'A100 80GB': { memory: 80, bandwidth: 2039, fp16: 312 },
    'H100 80GB': { memory: 80, bandwidth: 3350, fp16: 989 },
    'RTX 4090 24GB': { memory: 24, bandwidth: 1008, fp16: 165 },
  };
  const selectedGpu = gpuChoices[gpu as keyof typeof gpuChoices];
  const computeIntensity = 120;
  const roofline = Math.min(selectedGpu.fp16, selectedGpu.bandwidth * computeIntensity / 1000);

  const accepted = specRate * draftTokens;
  const speculativeGain = 1 + accepted / (draftTokens + 1);
  const loraGpus = [
    { id: 'GPU 0', adapters: ['adapter-a', 'adapter-c'], load: 62 },
    { id: 'GPU 1', adapters: ['adapter-b'], load: 28 },
    { id: 'GPU 2', adapters: ['adapter-a', 'adapter-b'], load: 81 },
  ];
  const chosenGpu = loraGpus.filter((item) => item.adapters.includes(lora)).sort((a, b) => a.load - b.load)[0];
  const queued = Math.max(0, arrivalRate - batchSlots);
  const utilization = Math.min(100, arrivalRate / batchSlots * 100);

  return <main className="systems-lab">
    <div className="systems-intro"><span>INFERENCE ENGINEERING / SYSTEMS LAB</span><h1>Make serving <em>click.</em></h1><p>Five small experiments. Change the workload, inspect the trade-offs, and see why serving systems make the choices they do.</p></div>

    <section className="lab-panel" aria-labelledby="paging-title">
      <div className="lab-heading"><span>01 / MEMORY MANAGEMENT</span><h2 id="paging-title">Paged KV cache + prefix sharing</h2><p>Paging allocates KV memory in fixed-size blocks. Prefix sharing lets requests reuse identical prompt tokens instead of storing the same prefix repeatedly.</p></div>
      <div className="lab-controls">
        <LabRange label="Context length" value={tokens} min={1024} max={65536} step={1024} unit="tokens" onChange={setTokens}/>
        <LabRange label="Block size" value={blockSize} min={8} max={128} step={8} unit="tokens" onChange={setBlockSize}/>
        <LabRange label="Requests sharing a prefix" value={requests} min={1} max={32} step={1} unit="requests" onChange={setRequests}/>
        <LabRange label="Shared prefix length" value={sharedPrefix} min={0} max={32768} step={512} unit="tokens" onChange={setSharedPrefix}/>
      </div>
      <div className="lab-metrics">
        <Metric label="Naive allocation" value={naiveGiB.toFixed(2)+' GiB'}/>
        <Metric label="Paged + shared estimate" value={pagedGiB.toFixed(2)+' GiB'}/>
        <Metric label="Block rounding waste / request" value={waste+' tokens'}/>
        <Metric label="Shared blocks reused" value={prefixSaved.toLocaleString()}/>
      </div>
      <p className="lab-note">Illustrative estimate using 32 layers, 8 KV heads, 128 head dimension and FP16. It assumes all requests have the same reusable prefix and does not model block metadata, copy-on-write behaviour or runtime fragmentation.</p>
    </section>

    <section className="lab-panel" aria-labelledby="lora-title">
      <div className="lab-heading"><span>02 / ADAPTER PLACEMENT</span><h2 id="lora-title">LoRA-aware routing</h2><p>Route a request to a GPU that already has its adapter resident, while balancing the load. A cache hit is useful only if the destination can still serve the request.</p></div>
      <div className="lab-controls"><label className="lab-select">REQUESTED ADAPTER<select value={lora} onChange={(event) => setLora(event.target.value)}><option value="adapter-a">Adapter A</option><option value="adapter-b">Adapter B</option><option value="adapter-c">Adapter C</option></select></label></div>
      <div className="lora-gpus">{loraGpus.map((item) => <div className={chosenGpu?.id === item.id ? 'lora-gpu selected' : 'lora-gpu'} key={item.id}><div><b>{item.id}</b><span>{item.adapters.includes(lora) ? 'ADAPTER HIT' : 'COLD LOAD'}</span></div><div className="gpu-load"><i style={{width:item.load+'%'}}/></div><small>{item.load}% load · {item.adapters.join(', ')}</small></div>)}</div>
      <div className="lab-callout"><b>Suggested destination: {chosenGpu?.id ?? 'No cached adapter'}</b><span>Lowest-load GPU with the requested adapter already loaded. If none is available, a real router needs a cold-load or fallback policy.</span></div>
      <p className="lab-note">This is a deterministic routing illustration, not a production scheduler. It does not account for adapter size, eviction cost, network locality, queue depth or model compatibility.</p>
    </section>

    <section className="lab-panel" aria-labelledby="spec-title">
      <div className="lab-heading"><span>03 / DECODING</span><h2 id="spec-title">Speculative decoding</h2><p>A smaller draft model proposes tokens. The target model verifies them together. Accepted draft tokens can reduce expensive target-model decoding steps.</p></div>
      <div className="lab-controls"><LabRange label="Draft acceptance probability" value={Math.round(specRate*100)} min={10} max={100} step={5} unit="%" onChange={(value) => setSpecRate(value/100)}/><LabRange label="Draft tokens per round" value={draftTokens} min={1} max={12} step={1} unit="tokens" onChange={setDraftTokens}/></div>
      <div className="lab-metrics"><Metric label="Expected accepted draft tokens" value={accepted.toFixed(2)}/><Metric label="Illustrative tokens per verify round" value={(accepted+1).toFixed(2)}/><Metric label="Idealised step reduction" value={((1-1/speculativeGain)*100).toFixed(1)+'%'}/></div>
      <p className="lab-note">The estimate assumes independent acceptance with a constant probability and one target-model verification per round. It is not a latency speedup prediction. Draft cost, verification cost, batch effects and memory bandwidth determine real performance.</p>
    </section>

    <section className="lab-panel" aria-labelledby="batch-title">
      <div className="lab-heading"><span>04 / SCHEDULING</span><h2 id="batch-title">Continuous batching</h2><p>Instead of waiting for every request in a static batch to finish, a serving engine can admit new work as slots become free.</p></div>
      <div className="lab-controls"><LabRange label="Concurrent sequence slots" value={batchSlots} min={1} max={64} step={1} unit="slots" onChange={setBatchSlots}/><LabRange label="Incoming requests per interval" value={arrivalRate} min={1} max={96} step={1} unit="requests" onChange={setArrivalRate}/></div>
      <div className="slot-grid">{Array.from({length:batchSlots},(_,index)=><span key={index} className={index<Math.min(arrivalRate,batchSlots)?'slot busy':'slot'} aria-label={index<arrivalRate?'occupied slot':'available slot'}/>)}</div>
      <div className="lab-metrics"><Metric label="Slots occupied (illustrative)" value={Math.min(arrivalRate,batchSlots)+' / '+batchSlots}/><Metric label="Requests waiting" value={queued.toString()}/><Metric label="Offered load / slot capacity" value={utilization.toFixed(0)+'%'}/></div>
      <p className="lab-note">This is a one-interval queue illustration, not a discrete-event simulation. Real throughput depends on sequence lengths, prefill/decode mix, token budgets, scheduling policy and GPU limits.</p>
    </section>

    <section className="lab-panel" aria-labelledby="gpu-title">
      <div className="lab-heading"><span>05 / HARDWARE TRADE-OFFS</span><h2 id="gpu-title">GPU memory + throughput lens</h2><p>Compare headline hardware limits and see a simplified roofline bound for a workload with the selected arithmetic intensity.</p></div>
      <div className="lab-controls"><label className="lab-select">GPU PROFILE<select value={gpu} onChange={(event)=>setGpu(event.target.value)}>{Object.keys(gpuChoices).map((name)=><option key={name}>{name}</option>)}</select></label></div>
      <div className="lab-metrics"><Metric label="Memory capacity" value={selectedGpu.memory+' GB'}/><Metric label="Peak memory bandwidth" value={selectedGpu.bandwidth.toLocaleString()+' GB/s'}/><Metric label="Peak FP16 throughput" value={selectedGpu.fp16+' TFLOP/s'}/><Metric label="Roofline bound at 120 FLOP/byte" value={roofline.toFixed(1)+' TFLOP/s'}/></div>
      <div className="roofline-track"><span style={{width:(roofline/selectedGpu.fp16*100)+'%'}}/></div>
      <p className="lab-note">Peak values are approximate vendor headline specifications and vary by SKU, power limit and sparsity. The roofline estimate uses 120 FLOP/byte and decimal GB/TB units. It is a theoretical upper bound, not measured model throughput. Check the exact accelerator datasheet before using these numbers for capacity planning.</p>
    </section>

    <section className="lab-accessibility"><h2>How to read these experiments</h2><p>Every control has a visible label and keyboard-operable native input. Results are estimates, not benchmark claims. The notes under each experiment list the assumptions and important omissions. Use these tools to build intuition, then validate decisions with measurements on your actual model and hardware.</p></section>
  </main>;
}

function LabRange({label,value,min,max,step,unit,onChange}:{label:string;value:number;min:number;max:number;step:number;unit:string;onChange:(value:number)=>void}) {
  return <label className="lab-range"><span>{label}<b>{value.toLocaleString()} {unit}</b></span><input type="range" aria-label={label} min={min} max={max} step={step} value={value} onChange={(event)=>onChange(Number(event.target.value))}/></label>;
}

function Metric({label,value}:{label:string;value:string}) {
  return <div className="lab-metric"><span>{label}</span><b>{value}</b></div>;
}
