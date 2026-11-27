import React, { useState } from 'react';
import { Check, Copy, MapPin, RefreshCw, ShieldCheck } from 'lucide-react';
import { SPECTRUMS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function HoloIdentityCard({ spectrum, onChangeSpectrum, onToast }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, fx: 50, fy: 50 });
  const [flipped, setFlipped] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      fx: px * 100,
      fy: py * 100
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, fx: 50, fy: 50 });
  };

  const copyDossier = (e) => {
    e.stopPropagation();
    const summary = `Vikas Vashistha | Backend & Automation Engineer (Java 21, Spring Boot, PostgreSQL, MongoDB, Playwright BDD) | B.Tech CSE 8.88 CGPA | GATE 2025 CS AIR 21421 | Email: vikasvashistha68@gmail.com | GitHub: https://github.com/vashistha007`;
    navigator.clipboard.writeText(summary).then(() => {
      soundEngine.confirm();
      setCopiedSummary(true);
      if (onToast) onToast('ENGINEER DOSSIER COPIED TO CLIPBOARD');
      setTimeout(() => setCopiedSummary(false), 2000);
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
      }}
      className="relative w-full rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#121524]/95 via-[#0c0e18]/95 to-[#080910]/95 backdrop-blur-2xl border border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_45px_var(--accent-glow)] overflow-hidden transition-transform duration-150 ease-out"
    >
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${tilt.fx}% ${tilt.fy}%, rgba(255,255,255,0.14) 0%, transparent 62%)`
        }}
      />

      <div className="flex justify-between items-center font-mono text-[10px] sm:text-[11px] text-slate-400 pb-3.5 border-b border-white/10 mb-5">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
          {flipped ? 'SECURITY_CLEARANCE // BACK' : 'IDENTITY_CORE // VERIFIED'}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            soundEngine.flip();
            setFlipped((prev) => !prev);
          }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.05] hover:bg-[var(--accent)]/20 border border-white/10 hover:border-[var(--accent)] text-slate-200 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3 h-3 transition-transform duration-300 ${flipped ? 'rotate-180 text-[var(--accent)]' : ''}`} />
          <span>{flipped ? 'FRONT_VIEW' : 'FLIP_PASS'}</span>
        </button>
      </div>

      {!flipped ? (
        <>
          <div className="flex items-center gap-3.5 sm:gap-4 mb-5">
            <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[var(--accent)]/25 to-sky-500/15 border border-[var(--accent)] flex items-center justify-center font-display text-xl sm:text-2xl font-extrabold text-white shadow-[0_0_24px_var(--accent-glow)]">
              VV
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg xl:text-xl font-extrabold tracking-tight text-white truncate">
                VIKAS VASHISTHA
              </h2>
              <p className="font-mono text-[11px] sm:text-xs text-[var(--accent)] mt-0.5">
                Backend &amp; Automation Architect
              </p>
              <p className="font-mono text-[10px] sm:text-[11px] text-slate-400 mt-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-sky-400 shrink-0" /> Bengaluru, Karnataka, IN
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-5">
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3">
              <span className="block font-mono text-[10px] text-slate-400 mb-1">DSA SOLVED</span>
              <strong className="font-display text-base sm:text-lg text-white">
                500<span className="text-[var(--accent)]">+</span>
              </strong>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3">
              <span className="block font-mono text-[10px] text-slate-400 mb-1">B.TECH CGPA</span>
              <strong className="font-display text-base sm:text-lg text-white">
                8.88<span className="text-sky-400">/10</span>
              </strong>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3">
              <span className="block font-mono text-[10px] text-slate-400 mb-1">GATE 2025 CS</span>
              <strong className="font-display text-base sm:text-lg text-amber-300">AIR 21.4K</strong>
            </div>
            <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3">
              <span className="block font-mono text-[10px] text-slate-400 mb-1">PRIMARY CORE</span>
              <strong className="font-display text-base sm:text-lg text-emerald-300">JAVA, C++</strong>
            </div>
          </div>
        </>
      ) : (
        <div className="space-y-3 mb-5 font-mono text-xs">
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex justify-between items-center">
            <span className="text-slate-400">LEETCODE HANDLE</span>
            <span className="text-amber-300 font-bold">@vashistha007</span>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex justify-between items-center">
            <span className="text-slate-400">GEEKSFORGEEKS</span>
            <span className="text-emerald-400 font-bold">@vikasvashashistha</span>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 flex justify-between items-center">
            <span className="text-slate-400">ALMA MATER</span>
            <span className="text-sky-300 font-bold">RTU KOTA (2025)</span>
          </div>
          <button
            onClick={copyDossier}
            className="w-full py-2.5 px-3 rounded-xl bg-[var(--accent)]/20 hover:bg-[var(--accent)] border border-[var(--accent)] text-white font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSummary ? 'DOSSIER COPIED!' : 'COPY ENGINEER SUMMARY'}</span>
          </button>
        </div>
      )}

      <div className="cyber-barcode h-4 sm:h-5 w-full opacity-75 mb-3 rounded-sm" />

      <div className="flex items-center justify-between pt-3 border-t border-white/10 font-mono text-[10px] sm:text-[11px] text-slate-300">
        <span>REACTOR SPECTRUM:</span>
        <div className="flex items-center gap-2.5">
          {Object.entries(SPECTRUMS).map(([key, item]) => (
            <button
              key={key}
              onClick={(e) => {
                e.stopPropagation();
                soundEngine.confirm();
                onChangeSpectrum(key);
              }}
              style={{ backgroundColor: item.css }}
              title={item.label}
              className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                spectrum === key ? 'scale-125 ring-2 ring-white' : 'opacity-75 hover:opacity-100'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
