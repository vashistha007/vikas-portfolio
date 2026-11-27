import React, { useEffect, useState } from 'react';

export default function BootScreen({ onComplete }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let current = 0;
    const iv = setInterval(() => {
      current += Math.floor(Math.random() * 28) + 22;
      if (current >= 100) {
        current = 100;
        setPct(100);
        clearInterval(iv);
        setTimeout(() => onComplete(), 220);
      } else {
        setPct(current);
      }
    }, 80);
    return () => clearInterval(iv);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] bg-[#04050a] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0b0d17] border border-[var(--accent)]/50 rounded-2xl p-6 font-mono shadow-[0_0_50px_var(--accent-glow)]">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-extrabold tracking-wider text-white">
            VIKAS<span className="text-[var(--accent)]">.ZERO</span> // KERNEL v6.0
          </span>
          <button
            onClick={onComplete}
            className="text-[10px] px-2 py-0.5 rounded border border-white/15 text-slate-400 hover:text-white cursor-pointer"
          >
            SKIP
          </button>
        </div>

        <div className="text-xs text-slate-400 space-y-1.5 mb-5">
          <div>[OK] Mounting 1,500-Node WebGL Spatial Singularity...</div>
          <div>[OK] Initializing Java 21 &amp; Spring Boot Telemetry...</div>
          <div>[OK] Booting Holographic Cyber Pass &amp; Neural CLI...</div>
        </div>

        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)] transition-all duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex justify-between text-[11px] text-slate-500">
          <span>SYSTEM_INTEGRITY: 100%</span>
          <span className="text-[var(--accent)] font-bold">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
