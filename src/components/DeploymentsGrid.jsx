import React from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { DEPLOYMENTS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function DeploymentsGrid({ onInspect }) {
  return (
    <section id="systems" className="py-14 sm:py-20">
      <div className="mb-7 sm:mb-8">
        <span className="block font-mono text-[11px] sm:text-xs text-[var(--accent)] tracking-widest mb-1.5">
          02 // PRODUCTION_ARCHITECTURES
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
          FLAGSHIP DEPLOYMENTS
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {DEPLOYMENTS.map((dep) => (
          <article
            key={dep.id}
            onMouseEnter={() => soundEngine.blip()}
            className="group min-w-0 bg-[#0b0d17]/80 backdrop-blur-xl border border-white/10 hover:border-[var(--accent)]/60 rounded-2xl p-5 sm:p-7 flex flex-col transition-all duration-200 hover:-translate-y-1 shadow-xl"
          >
            <div className="flex justify-between items-center font-mono text-[10px] sm:text-[11px] mb-4">
              <span className="text-slate-400">{dep.code}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full font-bold border ${
                  dep.statusType === 'green'
                    ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
                    : 'text-amber-400 bg-amber-500/10 border-amber-500/30'
                }`}
              >
                {dep.status}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">{dep.title}</h3>
            <p className="text-slate-300/90 text-sm leading-relaxed mb-5 flex-1">
              {dep.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {dep.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] sm:text-[11px] px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex gap-2.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  soundEngine.confirm();
                  onInspect(dep);
                }}
                className="flex-1 flex items-center justify-between px-3.5 sm:px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-[var(--accent)] border border-white/10 hover:border-[var(--accent)] font-mono text-[11px] sm:text-xs font-bold text-white transition-all cursor-pointer"
              >
                <span>ARCHITECTURE BLUEPRINT</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>

              {dep.liveUrl && (
                <a
                  href={dep.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open Live App"
                  className="px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
