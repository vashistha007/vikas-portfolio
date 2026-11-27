import React, { useEffect, useState } from 'react';
import { Menu, Terminal, Volume2, VolumeX, X } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function NavbarHUD({ sfxOn, onToggleSfx, onOpenCmd, onSelectMorph }) {
  const [istTime, setIstTime] = useState('00:00:00 IST');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setIstTime(
        now.toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false }) + ' IST'
      );
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { href: '#singularity', idx: '00.', label: 'SINGULARITY', morph: 'vortex' },
    { href: '#lab', idx: '01.', label: 'EXEC_LAB', morph: 'torus' },
    { href: '#systems', idx: '02.', label: 'SYSTEMS', morph: 'sphere' },
    { href: '#matrix', idx: '03.', label: 'MATRIX', morph: 'hypercube' },
    { href: '#terminal', idx: '04.', label: 'SHELL', morph: 'galaxy' }
  ];

  return (
    <header className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] sm:w-[min(1360px,calc(100%-2.5rem))] z-50 bg-[#090b12]/85 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.75)] font-mono text-xs">
      <div className="flex items-center justify-between px-4 sm:px-5 py-3">
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#singularity"
            onClick={() => setMobileMenuOpen(false)}
            onMouseEnter={() => soundEngine.blip()}
            className="flex items-center gap-2 text-white font-extrabold text-sm tracking-wider"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_15px_var(--accent)] animate-pulse" />
            <span>
              VIKAS<span className="text-[var(--accent)]">.ZERO</span>
            </span>
          </a>

          <div className="hidden xl:flex items-center gap-2 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-lg text-[11px] text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
            <span>BLR_IN</span>
            <span className="text-slate-600">//</span>
            <span>{istTime}</span>
            <span className="text-slate-600">//</span>
            <span className="text-sky-400 font-semibold">1,500 NODES</span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => soundEngine.blip()}
              onClick={() => {
                soundEngine.morph();
                onSelectMorph(item.morph);
              }}
              className="text-slate-400 hover:text-white font-semibold transition-colors"
            >
              <span className="text-[var(--accent)]">{item.idx}</span> {item.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSfx();
            }}
            onMouseEnter={() => soundEngine.blip()}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-[var(--accent)] text-[11px] font-semibold transition-all cursor-pointer"
            aria-label="Toggle Sound"
          >
            {sfxOn ? (
              <span className="flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span className="hidden md:inline-flex items-end gap-0.5 h-3">
                  <i className="w-0.5 h-3 bg-[var(--accent)] eq-bar-1 block" />
                  <i className="w-0.5 h-3 bg-[var(--accent)] eq-bar-2 block" />
                  <i className="w-0.5 h-3 bg-[var(--accent)] eq-bar-3 block" />
                </span>
              </span>
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-slate-500" />
            )}
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenCmd();
            }}
            onMouseEnter={() => soundEngine.blip()}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[var(--accent)]/15 border border-[var(--accent)]/50 hover:bg-[var(--accent)]/25 text-[11px] font-semibold transition-all cursor-pointer"
            aria-label="Open Command Palette"
          >
            <Terminal className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span className="hidden sm:inline">CMD [⌘K]</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              soundEngine.blip();
              setMobileMenuOpen((prev) => !prev);
            }}
            className="lg:hidden flex items-center justify-center p-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-white cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav className="lg:hidden px-4 pt-2 pb-4 border-t border-white/10 flex flex-col gap-2 bg-[#090b12]/95 rounded-b-2xl">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => {
                soundEngine.morph();
                onSelectMorph(item.morph);
                setMobileMenuOpen(false);
              }}
              className="py-2 px-3 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] text-slate-200 font-semibold flex items-center justify-between"
            >
              <span>
                <span className="text-[var(--accent)] mr-2">{item.idx}</span>
                {item.label}
              </span>
              <span className="text-[10px] text-slate-500">JUMP →</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
