'use client';

import { useState } from 'react';
import { calculatePrefillDecode, calculateWeightMemoryBytes, WEIGHT_FORMATS, type WeightFormat } from '@/lib/inference-labs';

const models = { '1B': 1e9, '3B': 3e9, '7B': 7e9, '8B': 8e9, '13B': 13e9, '70B': 70e9 };
const bytesPerParameter: Record<WeightFormat, number> = { FP32: 4, FP16: 2, BF16: 2, INT8: 1, INT4: 0.5 };
const gib = (bytes: number) => bytes / 1024 ** 3;
const formatNumber = (value: number) => value.toLocaleString('en-US');

export function QuantizationPrefillLab() {
  const [model, setModel] = useState<keyof typeof models>('7B');
  const [format, setFormat] = useState<WeightFormat>('FP16');
  const [promptTokens, setPromptTokens] = useState(4096);
  const [outputTokens, setOutputTokens] = useState(512);
  const [batchSize, setBatchSize] = useState(1);
  const parameters = models[model];
  const memory = calculateWeightMemoryBytes(parameters, format);
  const fp16Memory = calculateWeightMemoryBytes(parameters, 'FP16');
  const reduction = (1 - memory / fp16Memory) * 100;
  const estimates = calculatePrefillDecode({ parameters, promptTokens, outputTokens, batchSize, bytesPerParameter: bytesPerParameter[format] });

  return <main className="inference-lab-shell">
    <div className="playground-back"><a href="/playgrounds/systems">← BACK TO SYSTEMS LAB</a><span>PLAYGROUND 03 / MODEL EXECUTION</span></div>
    <div className="inference-lab-intro"><span>INFERENCE ENGINEERING / MODEL EXECUTION</span><h1>Smaller weights. <em>Different bottlenecks.</em></h1><p>Explore how weight precision changes memory, then compare the work done during prompt processing and token generation.</p></div>

    <section className="lab-panel" aria-labelledby="quant-title">
      <div className="lab-heading"><span>01 / WEIGHT PRECISION</span><h2 id="quant-title">Quantisation memory lab</h2><p>Lower-bit formats store each parameter using fewer bits. This estimates raw weight storage before scales, zero-points, metadata and runtime overhead.</p></div>
      <div className="lab-controls">
        <label className="lab-select">MODEL SIZE<select value={model} onChange={(event) => setModel(event.target.value as keyof typeof models)}>{Object.keys(models).map((name) => <option key={name}>{name}</option>)}</select></label>
        <label className="lab-select">WEIGHT FORMAT<select value={format} onChange={(event) => setFormat(event.target.value as WeightFormat)}>{Object.entries(WEIGHT_FORMATS).map(([name, item]) => <option key={name} value={name}>{name} · {item.label}</option>)}</select></label>
      </div>
      <div className="lab-metrics">
        <Metric label="Estimated weight memory" value={gib(memory).toFixed(2) + ' GiB'}/>
        <Metric label="FP16 reference" value={gib(fp16Memory).toFixed(2) + ' GiB'}/>
        <Metric label="Memory reduction vs FP16" value={reduction.toFixed(0) + '%'}/>
        <Metric label="Bits per parameter" value={WEIGHT_FORMATS[format].bits + ' bits'}/>
      </div>
      <div className="quant-bars">{(Object.keys(WEIGHT_FORMATS) as WeightFormat[]).map((name) => <div className="quant-bar-row" key={name}><span>{name}</span><div><i style={{ width: (WEIGHT_FORMATS[name].bits / 32 * 100) + '%' }}/></div><b>{gib(calculateWeightMemoryBytes(parameters, name)).toFixed(2)} GiB</b></div>)}</div>
      <p className="lab-note">This is a storage estimate, not a promise that the model fits in a GPU. Quantised kernels may need higher-precision compute, temporary dequantisation buffers and extra metadata. KV cache memory is separate.</p>
    </section>

    <section className="lab-panel" aria-labelledby="phase-title">
      <div className="lab-heading"><span>02 / COMPUTE VS MEMORY</span><h2 id="phase-title">Prefill vs decode</h2><p>Prefill processes the input prompt in parallel. Decode generates output tokens one step at a time, repeatedly using model weights and reading the growing KV cache.</p></div>
      <div className="lab-controls">
        <label className="lab-select">MODEL SIZE<select value={model} onChange={(event) => setModel(event.target.value as keyof typeof models)}>{Object.keys(models).map((name) => <option key={name}>{name}</option>)}</select></label>
        <LabRange label="Prompt length" value={promptTokens} min={512} max={32768} step={512} unit="tokens" onChange={setPromptTokens}/>
        <LabRange label="Generated tokens" value={outputTokens} min={32} max={4096} step={32} unit="tokens" onChange={setOutputTokens}/>
        <LabRange label="Batch size" value={batchSize} min={1} max={32} step={1} unit="sequences" onChange={setBatchSize}/>
      </div>
      <div className="lab-metrics">
        <Metric label="Prefill compute (approx.)" value={(estimates.prefillFlops / 1e12).toFixed(2) + ' TFLOP'}/>
        <Metric label="Decode compute (approx.)" value={(estimates.decodeFlops / 1e12).toFixed(2) + ' TFLOP'}/>
        <Metric label="Prompt / output tokens" value={formatNumber(promptTokens) + ' / ' + formatNumber(outputTokens)}/>
        <Metric label="Weight-only intensity, prefill" value={estimates.prefillWeightIntensity.toFixed(1) + ' FLOP/byte'}/>
      </div>
      <div className="phase-comparison">
        <article><span>PREFILL</span><h3>Usually compute-bound</h3><p>Many prompt token positions are processed together. Matrix operations can reuse weights across those positions, creating more work per byte of weight traffic.</p><b>{estimates.prefillWeightIntensity.toFixed(1)} FLOP/byte</b></article>
        <article><span>DECODE</span><h3>Often memory-bound</h3><p>At small batch sizes, each generated token can require streaming model weights again. KV-cache reads add more memory traffic as context grows.</p><b>{estimates.decodeWeightIntensity.toFixed(1)} FLOP/byte</b></article>
      </div>
      <p className="lab-note">Simplified dense-transformer estimate: about 2 FLOPs per parameter per token. Weight-only arithmetic intensity is a teaching approximation, not a roofline measurement. It omits attention/MLP details, KV-cache traffic, activation traffic, batching effects, sparsity and kernel efficiency. Prefill is not always compute-bound and decode is not always memory-bound.</p>
    </section>
  </main>;
}

function LabRange({label,value,min,max,step,unit,onChange}:{label:string;value:number;min:number;max:number;step:number;unit:string;onChange:(value:number)=>void}) {
  return <label className="lab-range"><span>{label}<b>{formatNumber(value)} {unit}</b></span><input type="range" aria-label={label} min={min} max={max} step={step} value={value} onChange={(event)=>onChange(Number(event.target.value))}/></label>;
}

function Metric({label,value}:{label:string;value:string}) {
  return <div className="lab-metric"><span>{label}</span><b>{value}</b></div>;
}
