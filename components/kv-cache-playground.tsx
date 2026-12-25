'use client';

import { useState } from 'react';
import { calculateKvCacheBytes } from '@/lib/kv-cache';

const presets = {
  'Llama 3.1 8B': { layers: 32, kvHeads: 8, headDim: 128 },
  'Mistral 7B': { layers: 32, kvHeads: 8, headDim: 128 },
  'Llama 3.1 70B': { layers: 80, kvHeads: 8, headDim: 128 },
};

const formats = { FP16: 2, BF16: 2, FP8: 1, INT8: 1 };

export function KVCachePlayground() {
  const [model, setModel] = useState<string>('Llama 3.1 8B');
  const [layers, setLayers] = useState(32);
  const [kvHeads, setKvHeads] = useState(8);
  const [headDim, setHeadDim] = useState(128);
  const [batchSize, setBatchSize] = useState(1);
  const [sequenceLength, setSequenceLength] = useState(8192);
  const [format, setFormat] = useState<keyof typeof formats>('FP16');

  const bytes = calculateKvCacheBytes({ layers, batchSize, sequenceLength, kvHeads, headDim, bytesPerElement: formats[format] });
  const gib = bytes / 1024 ** 3;
  const tokensPerBatch = batchSize * sequenceLength;

  function chooseModel(value: keyof typeof presets) {
    setModel(value);
    setLayers(presets[value].layers);
    setKvHeads(presets[value].kvHeads);
    setHeadDim(presets[value].headDim);
  }

  return (
    <section className="kv-playground">
      <div className="kv-controls">
        <div className="kv-control-heading"><span>CONFIGURE YOUR MODEL</span><span>01 / INPUTS</span></div>
        <label className="kv-field">MODEL PRESET
          <select value={model} onChange={(event) => event.target.value === 'Custom' ? setModel('Custom') : chooseModel(event.target.value as keyof typeof presets)}>
            {Object.keys(presets).map((name) => <option key={name}>{name}</option>)}
            <option value="Custom">Custom</option>
          </select>
        </label>
        <div className="kv-input-grid">
          <label className="kv-field">LAYERS
            <input type="number" min="1" max="256" value={layers} onChange={(event) => { setModel('Custom'); setLayers(Math.max(1, Number(event.target.value) || 1)); }}/>
          </label>
          <label className="kv-field">KV HEADS
            <input type="number" min="1" max="256" value={kvHeads} onChange={(event) => { setModel('Custom'); setKvHeads(Math.max(1, Number(event.target.value) || 1)); }}/>
          </label>
          <label className="kv-field">HEAD DIMENSION
            <input type="number" min="1" max="512" value={headDim} onChange={(event) => { setModel('Custom'); setHeadDim(Math.max(1, Number(event.target.value) || 1)); }}/>
          </label>
          <label className="kv-field">KV PRECISION
            <select value={format} onChange={(event) => setFormat(event.target.value as keyof typeof formats)}>
              {Object.keys(formats).map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
        </div>
        <div className="kv-control-heading kv-slider-heading"><span>REQUEST SHAPE</span><span>02 / LOAD</span></div>
        <label className="kv-range-field"><span>BATCH SIZE <b>{batchSize}</b></span>
          <input type="range" min="1" max="128" step="1" value={batchSize} onChange={(event) => setBatchSize(Number(event.target.value))}/>
          <small>1 request <span>128 requests</span></small>
        </label>
        <label className="kv-range-field"><span>SEQUENCE LENGTH <b>{sequenceLength.toLocaleString('en-US')} tokens</b></span>
          <input type="range" min="512" max="131072" step="512" value={sequenceLength} onChange={(event) => setSequenceLength(Number(event.target.value))}/>
          <small>512 tokens <span>128k tokens</span></small>
        </label>
        <button className="kv-reset" onClick={() => { chooseModel('Llama 3.1 8B'); setBatchSize(1); setSequenceLength(8192); setFormat('FP16'); }}>RESET DEFAULTS ↺</button>
      </div>
      <div className="kv-result">
        <div className="kv-result-kicker">ESTIMATED KV CACHE MEMORY</div>
        <div className="kv-number">{gib < 1 ? (bytes / 1024 ** 2).toFixed(1) : gib.toFixed(2)} <span>{gib < 1 ? 'MiB' : 'GiB'}</span></div>
        <p className="kv-result-copy">Memory required to store keys and values for the selected request shape.</p>
        <div className="kv-memory-track"><div style={{ width: `${Math.min(100, Math.max(1, gib / 80 * 100))}%` }}/></div>
        <div className="kv-memory-scale"><span>0 GiB</span><span>80 GiB reference</span></div>
        <div className="kv-breakdown">
          <div><span>KEYS</span><b>{(bytes / 2 / 1024 ** 3).toFixed(2)} GiB</b></div>
          <div><span>VALUES</span><b>{(bytes / 2 / 1024 ** 3).toFixed(2)} GiB</b></div>
          <div><span>TOTAL TOKENS IN BATCH</span><b>{tokensPerBatch.toLocaleString('en-US')}</b></div>
          <div><span>BYTES PER ELEMENT</span><b>{formats[format]} byte</b></div>
        </div>
        <div className="kv-formula"><span>THE FORMULA</span><code>2 × layers × batch × seq × KV heads × head dim × bytes</code></div>
        <p className="kv-caveat">This estimates KV cache only. It excludes model weights, activations, CUDA/runtime overhead, allocator fragmentation and serving-system metadata. Actual usage can vary by implementation.</p>
      </div>
    </section>
  );
}
