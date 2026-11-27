import React, { useState, useEffect } from "react";
import { Atom, Copy, Github, Play, Send, Sparkles } from "lucide-react";
import BootScreen from "./components/BootScreen";
import ParticleSingularity from "./components/ParticleSingularity";
import NavbarHUD from "./components/NavbarHUD";
import HoloIdentityCard from "./components/HoloIdentityCard";
import ExecutionLab from "./components/ExecutionLab";
import DeploymentsGrid from "./components/DeploymentsGrid";
import SystemsMatrix from "./components/SystemsMatrix";
import NeuralTerminal from "./components/NeuralTerminal";
import CommandPalette from "./components/CommandPalette";
import BlueprintModal from "./components/BlueprintModal";
import { soundEngine } from "./utils/soundEngine";
import { MORPH_SHAPES, SPECTRUMS } from "./data/portfolioData";

export default function App() {
  const [booted, setBooted] = useState(false);
  const [shape, setShape] = useState("vortex");
  const [spectrum, setSpectrum] = useState("crimson");
  const [shockwaveTick, setShockwaveTick] = useState(0);
  const [sfxOn, setSfxOn] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const triggerToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const copyEmail = () => {
    const email = "vikasvashistha68@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
      soundEngine.confirm();
      triggerToast("COPIED TO CLIPBOARD: " + email);
    });
  };

  const handleToggleSfx = () => {
    const next = !sfxOn;
    soundEngine.enabled = next;
    setSfxOn(next);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activePal = SPECTRUMS[spectrum] || SPECTRUMS.crimson;

  return (
    <div
      onClick={() => setShockwaveTick((t) => t + 1)}
      className="relative min-h-screen w-full overflow-x-hidden bg-[#04050a] text-slate-50"
    >
      {/* Kernel Boot Sequence */}
      {!booted && <BootScreen onComplete={() => setBooted(true)} />}

      {/* Full-Screen 3D Particle Singularity */}
      <ParticleSingularity
        shape={shape}
        spectrum={spectrum}
        shockwaveTick={shockwaveTick}
      />

      {/* Subtle Architectural Grid & Ambient Aurora Glows */}
      <div className="fixed inset-0 pointer-events-none z-[1] bg-cyber-grid opacity-60" />
      <div
        className="fixed -top-40 -left-40 w-[420px] sm:w-[620px] h-[420px] sm:h-[620px] rounded-full pointer-events-none z-[1] blur-[140px] transition-colors duration-500"
        style={{ background: activePal.ambient }}
      />
      <div
        className="fixed top-1/3 -right-40 w-[380px] sm:w-[560px] h-[380px] sm:h-[560px] rounded-full pointer-events-none z-[1] blur-[140px]"
        style={{ background: "rgba(56, 189, 248, 0.1)" }}
      />
      <div className="fixed inset-0 pointer-events-none z-[2] bg-[radial-gradient(circle_at_center,transparent_30%,rgba(4,5,10,0.88)_100%)]" />
      <div className="fixed inset-0 pointer-events-none z-40 scanlines" />

      {/* Floating Glass Top HUD */}
      <NavbarHUD
        sfxOn={sfxOn}
        onToggleSfx={handleToggleSfx}
        onOpenCmd={() => setCmdOpen(true)}
        onSelectMorph={(s) => setShape(s)}
      />

      {/* Main Content Container */}
      <main className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-6 md:px-8 pt-24 sm:pt-28 pb-16">
        {/* HERO DIMENSION */}
        <section
          id="singularity"
          className="min-h-[82vh] grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center py-4 sm:py-6"
        >
          <div className="lg:col-span-7 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] sm:text-xs mb-4 sm:mb-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/45 text-[var(--accent)] font-bold">
                <Atom className="w-3.5 h-3.5 shrink-0" /> SYSTEM ENGINEER @ TCS
              </span>
              <span className="text-slate-300/80 tracking-wide">
                JAVA • SPRING BOOT • AUTOMATION
              </span>
            </div>

            <h1 className="text-[clamp(1.75rem,7.8vw,4.55rem)] lg:text-[clamp(2.6rem,4.4vw,4.55rem)] font-extrabold leading-[1.02] tracking-tight mb-5 sm:mb-6">
              <span className="block text-white">VIKAS</span>
              <span className="block">
                <span className="hyper-gradient">VASHISTHA</span>
                <span className="text-[var(--accent)]">.</span>
              </span>
            </h1>

            <p className="text-slate-300/95 text-sm sm:text-base md:text-[17px] leading-relaxed max-w-xl mb-7 sm:mb-8">
              Software Engineer specializing in end-to-end system execution—from{" "}
              <strong className="text-white">
                stateless Spring Security &amp; JWT microservice backends
              </strong>{" "}
              and{" "}
              <strong className="text-sky-300">
                responsive React interfaces
              </strong>{" "}
              to{" "}
              <strong className="text-white">
                high-concurrency REST APIs backed by 500+ DSA solves
              </strong>
              . Every system is engineered from first principles for speed,
              maintainability, and deterministic reliability.
            </p>

            {/* Responsive Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-7 sm:mb-8">
              <a
                href="#lab"
                onMouseEnter={() => soundEngine.blip()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent)] text-white font-mono text-xs font-bold shadow-[0_0_28px_var(--accent-glow)] hover:-translate-y-0.5 transition-all"
              >
                <Play className="w-3.5 h-3.5" />
                <span>LAUNCH EXECUTION LAB</span>
              </a>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  copyEmail();
                }}
                onMouseEnter={() => soundEngine.blip()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0c0e18]/85 backdrop-blur-xl border border-white/15 hover:border-[var(--accent)] font-mono text-xs font-semibold text-white transition-all cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="truncate">vikasvashistha68@gmail.com</span>
              </button>

              <a
                href="https://github.com/vashistha007"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundEngine.blip()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0c0e18]/85 backdrop-blur-xl border border-white/15 hover:border-[var(--accent)] font-mono text-xs font-semibold text-white transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GITHUB</span>
              </a>
            </div>

            {/* Live 3D Particle Shape Morpher Controls (6 Formations) */}
            <div className="w-full sm:w-auto inline-flex flex-wrap items-center gap-1.5 sm:gap-2 p-2.5 rounded-xl bg-[#0c0e18]/85 backdrop-blur-xl border border-white/15 font-mono text-[10px] sm:text-[11px] shadow-xl">
              <span className="text-slate-300 flex items-center gap-1.5 mr-1 w-full sm:w-auto mb-1 sm:mb-0">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />{" "}
                MORPH 3D FIELD:
              </span>
              {MORPH_SHAPES.map((s) => (
                <button
                  key={s.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    soundEngine.morph();
                    setShape(s.id);
                  }}
                  className={`flex-1 sm:flex-initial px-2.5 py-1.5 rounded-md font-semibold border transition-all cursor-pointer ${
                    shape === s.id
                      ? "bg-[var(--accent)]/20 border-[var(--accent)] text-white shadow-[0_0_12px_var(--accent-glow)]"
                      : "bg-white/[0.04] border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <HoloIdentityCard
              spectrum={spectrum}
              onChangeSpectrum={setSpectrum}
              onToast={triggerToast}
            />
          </div>
        </section>

        {/* 01. INTERACTIVE EXECUTION & PACKET LAB */}
        <ExecutionLab onPulse={() => setShockwaveTick((t) => t + 1)} />

        {/* 02. FLAGSHIP DEPLOYMENTS */}
        <DeploymentsGrid onInspect={(proj) => setSelectedProject(proj)} />

        {/* 03. SYSTEMS MATRIX */}
        <SystemsMatrix />

        {/* 04. NEURAL SHELL */}
        <NeuralTerminal onMorph={(nextShape) => setShape(nextShape)} />

        {/* 05. UPLINK TRANSMISSION */}
        <section className="py-12 sm:py-16">
          <div className="bg-gradient-to-br from-[var(--accent)]/15 via-[#0d101d]/90 to-[#090b12]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-7 sm:p-10 md:p-14 text-center shadow-2xl">
            <span className="block font-mono text-[11px] sm:text-xs text-[var(--accent)] tracking-widest mb-2">
              05 // INITIATE_TRANSMISSION
            </span>
            <h2 className="text-[clamp(1.1rem,4.6vw,3rem)] font-extrabold leading-tight mb-4">
              LET&apos;S ENGINEER SOMETHING{" "}
              <span className="hyper-gradient block sm:inline">
                EXTRAORDINARY.
              </span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-7 sm:mb-8">
              Available for Java Backend Software Engineering, Distributed
              Systems Architecture, and SDET Automation roles.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3">
              <a
                href="mailto:vikasvashistha68@gmail.com"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent)] text-white font-mono text-xs font-bold shadow-[0_0_28px_var(--accent-glow)]"
              >
                <Send className="w-3.5 h-3.5" />
                <span>SEND EMAIL</span>
              </a>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  copyEmail();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0c0e18]/85 border border-white/15 hover:border-[var(--accent)] font-mono text-xs font-semibold text-white cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="truncate">vikasvashistha68@gmail.com</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 w-full max-w-[1340px] mx-auto px-4 sm:px-6 md:px-8 py-7 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-2 font-mono text-[11px] sm:text-xs text-slate-400">
        <div>© 2026 VIKAS VASHISTHA // BENGALURU, KARNATAKA, IN</div>
      </footer>

      {/* Modals & Toast */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onMorph={(s) => setShape(s)}
        onCopyEmail={copyEmail}
      />

      <BlueprintModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {toast && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 px-4 py-3 rounded-xl bg-[#0c0e18] border border-[var(--accent)] text-white font-mono text-xs text-center sm:text-left shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
