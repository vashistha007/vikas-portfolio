import React from 'react';
import { X, ExternalLink } from 'lucide-react';

export default function BlueprintModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#0c0e18] border border-[var(--accent)]/50 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 bg-white/[0.03] border-b border-white/10 font-mono text-xs font-bold text-[var(--accent)]">
          <span>{project.code} // BLUEPRINT</span>
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          <h3 className="text-lg sm:text-xl font-bold text-white">{project.title}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>

          <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4 font-mono text-xs space-y-2.5">
            {project.architecture.map((row) => (
              <div key={row.label}>
                <span className="text-[var(--accent)] font-bold">{row.label}:</span>{' '}
                <span className="text-slate-200">{row.value}</span>
              </div>
            ))}
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] text-white font-mono text-xs font-bold"
            >
              <span>OPEN LIVE DEPLOYMENT</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
