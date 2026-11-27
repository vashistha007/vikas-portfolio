import React, { useState, useRef, useEffect } from 'react';
import { MORPH_SHAPES } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

export default function NeuralTerminal({ onMorph }) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState([
    "VIKAS.ZERO REACT KERNEL ONLINE. Type 'help' to execute commands."
  ]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (lines.length > 1 && containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    soundEngine.confirm();

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const responses = {
      help: [
        'AVAILABLE COMMANDS:',
        '  whoami      - Engineer identity & academic credentials',
        '  stack       - Full-stack, backend & QA automation skills',
        '  experience  - Career timeline & internships',
        '  projects    - Flagship production deployments',
        '  morph       - Cycle 3D particle singularity shape (6 formations)',
        '  contact     - Direct email & GitHub uplink',
        '  clear       - Flush terminal buffer'
      ],
      whoami: [
        'VIKAS VASHISTHA // SYSTEM ENGINEER & BACKEND ARCHITECT',
        'Location  : Bengaluru, Karnataka, India (From Palwal, Haryana)',
        'Education : B.Tech CSE, Rajasthan Technical University, Kota (8.88 CGPA)',
        'Metrics   : 500+ DSA Solves | GATE 2025 CS AIR 21421'
      ],
      stack: [
        'BACKEND   : Java 21, Spring Boot, Spring Security, JWT, JPA/Hibernate, FastAPI',
        'FRONTEND  : React.js, JavaScript (ES6+), Tailwind CSS, Recharts',
        'DATABASE  : PostgreSQL, MySQL, MongoDB',
        'QA / BDD  : Playwright, Selenium, Cucumber BDD, PicoContainer, TestNG',
        'DEVOPS    : Docker, Linux/Unix Shell, Git, Maven'
      ],
      experience: [
        '[2026 - PRESENT] System Engineer @ Tata Consultancy Services (Bengaluru)',
        '[2024]           Web Developer Intern @ Storyvord Ltd',
        '[2023]           Web Developer Intern @ Octanet'
      ],
      projects: [
        '01. ThoughtBook Platform         -> Spring Boot, JWT, PostgreSQL, MongoDB, React',
        '02. IRCTC Playwright BDD Engine  -> Java 21, Playwright, Cucumber, TestNG',
        '03. Personal Finance Tracker     -> Spring Boot, React, Recharts, Docker',
        '04. Smart Traffic Optimization   -> Python, Ant Colony Optimization, SUMO'
      ],
      contact: [
        'EMAIL  : vikasvashistha68@gmail.com',
        'GITHUB : https://github.com/vashistha007'
      ]
    };

    if (cmd === 'morph') {
      const pick = MORPH_SHAPES[Math.floor(Math.random() * MORPH_SHAPES.length)];
      onMorph(pick.id);
      setLines((prev) => [
        ...prev,
        `guest@vikas.zero:~$ ${raw}`,
        `3D Particle Singularity morphed to: ${pick.label}`
      ]);
      return;
    }

    const out = responses[cmd] || [
      `Unknown command '${raw}'. Type 'help' for available commands.`
    ];
    setLines((prev) => [...prev, `guest@vikas.zero:~$ ${raw}`, ...out]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    }
  };

  return (
    <section id="terminal" className="py-14 sm:py-20">
      <div className="mb-7 sm:mb-8">
        <span className="block font-mono text-[11px] sm:text-xs text-[var(--accent)] tracking-widest mb-1.5">
          04 // KERNEL_COMMAND_LINE
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">NEURAL SHELL</h2>
      </div>

      <div className="bg-[#090b12]/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden font-mono shadow-2xl">
        <div className="flex justify-between items-center px-4 py-3 bg-white/[0.03] border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
            <span className="ml-2 text-[11px] sm:text-xs text-slate-400 truncate">
              vikas@zero-point: ~/kernel
            </span>
          </div>
          <button
            onClick={() => setLines([])}
            className="text-[11px] px-2.5 py-1 rounded border border-white/10 text-slate-400 hover:text-white cursor-pointer shrink-0"
          >
            CLEAR
          </button>
        </div>

        <div
          ref={containerRef}
          className="p-4 sm:p-5 min-h-[200px] max-h-[300px] overflow-y-auto text-[11px] sm:text-xs leading-relaxed text-slate-300 space-y-1.5"
        >
          {lines.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap break-words">
              {line.startsWith('guest@vikas.zero:~$') ? (
                <span>
                  <span className="text-[var(--accent)] font-bold">guest@vikas.zero:~$</span>
                  {line.replace('guest@vikas.zero:~$', '')}
                </span>
              ) : (
                line
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center px-4 sm:px-5 py-3.5 border-t border-white/10">
          <span className="text-[var(--accent)] font-bold text-xs mr-2.5 shrink-0">
            <span className="hidden sm:inline">guest@vikas.zero:~$</span>
            <span className="sm:hidden">~$</span>
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="help | whoami | stack | projects | morph | clear"
            className="flex-1 min-w-0 bg-transparent border-none outline-none text-white text-xs"
            autoComplete="off"
            spellCheck="false"
          />
        </div>
      </div>
    </section>
  );
}
