import React, { useState } from 'react';
import { SKILLS_MATRIX } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

const TABS = [
  { id: 'all', label: 'ALL_SYSTEMS' },
  { id: 'backend', label: 'BACKEND_CORE' },
  { id: 'qa', label: 'QA_AUTOMATION' },
  { id: 'data', label: 'DATA_&_CLOUD' },
  { id: 'dsa', label: 'DSA_&_ALGORITHMS' }
];

export default function SystemsMatrix() {
  const [filter, setFilter] = useState('all');

  const visibleSkills =
    filter === 'all' ? SKILLS_MATRIX : SKILLS_MATRIX.filter((s) => s.category === filter);

  return (
    <section id="matrix" className="py-14 sm:py-20">
      <div className="mb-7 sm:mb-8">
        <span className="block font-mono text-[11px] sm:text-xs text-[var(--accent)] tracking-widest mb-1.5">
          03 // TECHNICAL_TOPOLOGY
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
          THE SYSTEMS MATRIX
        </h2>
      </div>

      <div className="flex flex-wrap gap-2 mb-7">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.confirm();
              setFilter(t.id);
            }}
            className={`px-3 sm:px-4 py-2 rounded-lg font-mono text-[11px] sm:text-xs font-semibold border transition-all cursor-pointer ${
              filter === t.id
                ? 'bg-[var(--accent)]/20 border-[var(--accent)] text-white'
                : 'bg-[#0b0d17]/80 border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {visibleSkills.map((skill) => (
          <div
            key={skill.title}
            onMouseEnter={() => soundEngine.blip()}
            className="min-w-0 bg-[#0b0d17]/80 backdrop-blur-xl border border-white/10 hover:border-[var(--accent)]/50 rounded-xl p-5 sm:p-6 transition-all shadow-lg"
          >
            <h3 className="font-mono text-sm font-bold text-white mb-2 flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  skill.accent === 'cyan'
                    ? 'bg-sky-400'
                    : skill.accent === 'amber'
                    ? 'bg-amber-400'
                    : 'bg-[var(--accent)]'
                }`}
              />
              <span>{skill.title}</span>
            </h3>
            <p className="text-slate-300/90 text-sm leading-relaxed">{skill.details}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
