'use client';

import { useState } from 'react';
import { Activity, ArrowUpRight, BookOpen, ChevronRight, Cpu, RotateCcw, Search } from 'lucide-react';
import Link from 'next/link';
import { LABS, runLab, type LabId } from '@/lib/interactive-labs';

const priorityOrder = ['P0', 'P1', 'P2'] as const;

export function InteractiveLabsHub({ initialLab }: { initialLab?: string }) {
  const [selected, setSelected] = useState<LabId>(() => LABS.some(item => item.id === initialLab) ? initialLab as LabId : 'roofline');
  const [values, setValues] = useState<Record<string, number>>({});
  const [query, setQuery] = useState('');
  const lab = LABS.find(item => item.id === selected) ?? LABS[0];
  const current = Object.fromEntries(lab.controls.map(control => [control.key, values[lab.id + ':' + control.key] ?? control.initial]));
  const result = runLab(lab.id, current);
  const visible = LABS.filter(item => (item.title + ' ' + item.group + ' ' + item.description).toLowerCase().includes(query.toLowerCase()));

  function update(key: string, value: number) {
    setValues(previous => ({ ...previous, [lab.id + ':' + key]: value }));
  }
  function reset() {
    setValues(previous => {
      const next = { ...previous };
      lab.controls.forEach(control => delete next[lab.id + ':' + control.key]);
      return next;
    });
  }

  return <div className="systems-shell">
    <div className="playground-back"><Link href="/"><ChevronRight size={13}/> BACK TO HOME</Link><span>INTERACTIVE LABS / 18 EXPERIMENTS</span></div>
    <header className="systems-intro"><span>INFERENCE ENGINEERING · LAB COLLECTION</span><h1>Learn by <em>changing things.</em></h1><p>18 small experiments across models, hardware, software and production. Pick a lab, move the controls, and inspect the trade-off. No GPU or API key needed.</p></header>
    <div className="labs-layout">
      <aside className="labs-index">
        <label className="labs-search"><Search size={14}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Find a lab..." aria-label="Find a lab"/></label>
        {priorityOrder.map(priority => <section className="labs-index-group" key={priority}><div className="labs-group-title">{priority} · {priority === 'P0' ? 'FOUNDATIONS' : priority === 'P1' ? 'SYSTEMS' : 'ADVANCED'}</div>{visible.filter(item => item.priority === priority).map(item => <button key={item.id} className={'labs-index-item' + (selected === item.id ? ' active' : '')} onClick={() => setSelected(item.id)}><span>{item.title}</span><ChevronRight size={13}/></button>)}</section>)}
        <p className="labs-index-count">{visible.length} OF {LABS.length} LABS</p>
      </aside>
      <main className="labs-workspace">
        <div className="labs-breadcrumb"><span>{lab.priority}</span><span>/</span><span>{lab.group}</span><span>/</span><span>{lab.id}</span></div>
        <div className="lab-heading"><span>{lab.priority} · INTERACTIVE EXPERIMENT</span><h2>{lab.title}</h2><p>{lab.description}</p></div>
        <div className="labs-experiment">
          <section className="labs-controls"><div className="labs-section-heading"><span>INPUTS</span><button onClick={reset}><RotateCcw size={12}/> RESET</button></div>
            {lab.controls.map(control => <label className="lab-range" key={control.key}><span>{control.label}<b>{current[control.key].toLocaleString()} {control.unit}</b></span><input type="range" min={control.min} max={control.max} step={control.step} value={current[control.key]} onChange={event => update(control.key, Number(event.target.value))}/><small><span>{control.min.toLocaleString()}</span><span>{control.max.toLocaleString()} {control.unit}</span></small></label>)}
          </section>
          <section className="labs-output" aria-live="polite"><div className="labs-section-heading"><span>LIVE RESULT</span><Activity size={14}/></div><div className="labs-result-kicker">{result.headline}</div><div className="labs-result-value">{result.value}</div><p>{result.explanation}</p><div className="labs-metrics">{result.metrics.map(item => <div key={item.label}><span>{item.label}</span><b>{item.value}</b></div>)}</div></section>
        </div>
        <div className="labs-caveat"><BookOpen size={15}/><p><b>Model boundary</b>{lab.caveat}</p></div>
        <div className="labs-next"><span>KEEP EXPLORING</span><p>These are educational models, not performance guarantees. Validate assumptions with profiling and measurements on your target stack.</p><Link href="/#chapters">CONNECT THIS TO THE CHAPTERS <ArrowUpRight size={13}/></Link></div>
      </main>
    </div>
    <div className="labs-footnote"><Cpu size={14}/> Built from small, deterministic calculations. All controls work locally in your browser.</div>
  </div>;
}
