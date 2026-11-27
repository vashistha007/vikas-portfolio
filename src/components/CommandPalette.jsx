import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import { MORPH_SHAPES } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function CommandPalette({ open, onClose, onMorph, onCopyEmail }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) setQuery('');
  }, [open]);

  if (!open) return null;

  const morphActions = MORPH_SHAPES.map((s) => ({
    id: `morph-${s.id}`,
    label: `Morph 3D Field -> ${s.label}`,
    run: () => onMorph(s.id)
  }));

  const actions = [
    ...morphActions,
    {
      id: 'lab',
      label: 'Jump to 01. Interactive Execution & Packet Lab',
      run: () => document.querySelector('#lab')?.scrollIntoView({ behavior: 'smooth' })
    },
    {
      id: 'systems',
      label: 'Jump to 02. Flagship Deployments',
      run: () => document.querySelector('#systems')?.scrollIntoView({ behavior: 'smooth' })
    },
    { id: 'copy', label: 'Copy Email (vikasvashistha68@gmail.com)', run: onCopyEmail },
    {
      id: 'github',
      label: 'Open GitHub (@vashistha007)',
      run: () => window.open('https://github.com/vashistha007', '_blank', 'noopener')
    }
  ];

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#0c0e18] border border-[var(--accent)]/50 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Terminal className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands, morph 3D field, or jump..."
            className="flex-1 min-w-0 bg-transparent border-none outline-none text-white font-mono text-xs sm:text-sm"
          />
          <span className="font-mono text-[10px] text-slate-500 border border-white/10 px-1.5 py-0.5 rounded shrink-0">
            ESC
          </span>
        </div>

        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.map((item) => (
            <button
              key={item.id}
              onMouseEnter={() => soundEngine.blip()}
              onClick={() => {
                soundEngine.confirm();
                onClose();
                item.run();
              }}
              className="w-full text-left px-3.5 py-2.5 rounded-lg font-mono text-xs text-slate-300 hover:bg-[var(--accent)]/20 hover:text-white transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
