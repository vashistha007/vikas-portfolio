import React, { useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { BENCHMARKS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function ExecutionLab({ onPulse }) {
  const [activeKey, setActiveKey] = useState('spring');
  const [status, setStatus] = useState('IDLE');
  const [activeStep, setActiveStep] = useState(-1);
  const [metrics, setMetrics] = useState({
    throughput: { pct: 32, label: '1,200 req/s' },
    latency: { pct: 24, label: '11.4 ms' },
    memory: { pct: 84, label: '94.2%' }
  });
  const [logs, setLogs] = useState([
    'Click EXECUTE BENCHMARK to trace live packets & run runtime profiling.'
  ]);

  const current = BENCHMARKS[activeKey];

  const handleRun = (e) => {
    e.stopPropagation();
    soundEngine.confirm();
    onPulse();
    setStatus('TRACING...');
    setLogs([]);
    setActiveStep(0);

    [0, 1, 2, 3].forEach((stepIdx) => {
      setTimeout(() => {
        setActiveStep(stepIdx);
        soundEngine.blip();
      }, stepIdx * 240);
    });

    current.logs.forEach((line, idx) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, line]);
        if (idx === current.logs.length - 1) {
          setStatus('200_OK // VERIFIED');
          setMetrics({
            throughput: current.throughput,
            latency: current.latency,
            memory: current.memory
          });
          soundEngine.morph();
          onPulse();
        }
      }, idx * 320);
    });
  };

  return (
    <section id="lab" className="py-14 sm:py-20">
      <div className="mb-7 sm:mb-8">
        <span className="block font-mono text-[11px] sm:text-xs text-[var(--accent)] tracking-widest mb-1.5">
          01 // REAL_TIME_DISTRIBUTED_SANDBOX
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
          INTERACTIVE EXECUTION &amp; PACKET LAB
        </h2>
      </div>

      <div className="mb-6 bg-[#0b0d17]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5 shadow-xl">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-center font-mono text-xs">
          {current.pipeline.map((node, idx) => (
            <div
              key={node}
              className={`px-3 py-3 rounded-xl border text-center transition-all duration-200 ${
                activeStep >= idx
                  ? 'bg-[var(--accent)]/20 border-[var(--accent)] text-white shadow-[0_0_20px_var(--accent-glow)] -translate-y-0.5'
                  : 'bg-white/[0.03] border-white/10 text-slate-400'
              }`}
            >
              <div className="text-[10px] text-slate-500 mb-0.5 flex items-center justify-center gap-1">
                <span>NODE_0{idx + 1}</span>
                {idx < 3 && <ArrowRight className="w-2.5 h-2.5 text-[var(--accent)]" />}
              </div>
              <div className="font-bold truncate">{node}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        <div className="lg:col-span-7 min-w-0 bg-[#0b0d17]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6 flex flex-col shadow-xl">
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.entries(BENCHMARKS).map(([key, item]) => (
              <button
                key={key}
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.blip();
                  setActiveKey(key);
                  setActiveStep(-1);
                }}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg font-mono text-[11px] sm:text-xs border transition-all cursor-pointer ${
                  activeKey === key
                    ? 'bg-[var(--accent)]/20 border-[var(--accent)] text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {item.file}
              </button>
            ))}
          </div>

          <pre className="w-full max-w-full bg-[#05060c]/90 border border-white/10 rounded-xl p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-slate-200 overflow-x-auto flex-1 mb-4">
            {current.code}
          </pre>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <button
              onClick={handleRun}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] text-white font-mono text-xs font-bold shadow-[0_0_25px_var(--accent-glow)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>EXECUTE BENCHMARK</span>
            </button>
            <span className="font-mono text-[11px] text-sky-400/90 text-center sm:text-right">
              {current.badge}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 min-w-0 bg-[#0b0d17]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6 flex flex-col shadow-xl">
          <div className="flex justify-between items-center font-mono text-xs font-bold pb-3.5 border-b border-white/10 mb-5">
            <span>LIVE EXECUTION TELEMETRY</span>
            <span className="text-emerald-400">{status}</span>
          </div>

          <div className="space-y-4 mb-5 font-mono text-xs">
            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-slate-400">THROUGHPUT</span>
                <strong className="text-white">{metrics.throughput.label}</strong>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-500"
                  style={{ width: `${metrics.throughput.pct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-slate-400">P99 LATENCY</span>
                <strong className="text-white">{metrics.latency.label}</strong>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-400 transition-all duration-500"
                  style={{ width: `${metrics.latency.pct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-slate-400">HEAP EFFICIENCY</span>
                <strong className="text-white">{metrics.memory.label}</strong>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${metrics.memory.pct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-[#05060c]/90 border border-white/10 rounded-xl p-3.5 sm:p-4 font-mono text-[11px] sm:text-xs leading-relaxed text-slate-300 flex-1 space-y-1.5">
            {logs.map((l, idx) => (
              <div key={idx}>
                <span className="text-[var(--accent)]">&gt;</span> {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
