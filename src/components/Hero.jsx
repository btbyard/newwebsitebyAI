export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle,#38bdf8,transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle,#818cf8,transparent 70%)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle,#e879f9,transparent 70%)' }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)',
          backgroundSize: '60px 60px'
        }} />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-8 border"
          style={{ background: 'rgba(56,189,248,0.08)', borderColor: 'rgba(56,189,248,0.25)', color: '#38bdf8' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          Built in minutes · Vite + React + Tailwind
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none tracking-tight mb-6">
          <span className="text-white">Ship faster.</span>
          <br />
          <span style={{
            background: 'linear-gradient(135deg,#38bdf8 0%,#818cf8 50%,#e879f9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            Build smarter.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          The modern stack for developers who value speed without compromise.
          Zero config, instant HMR, and production-ready from day one.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#cta"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-bold text-white transition-all hover:scale-105 hover:brightness-110"
            style={{ background: 'linear-gradient(135deg,#38bdf8,#818cf8)', boxShadow: '0 0 40px rgba(56,189,248,0.25)' }}>
            Start Building
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </a>
          <a href="#stack"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-base font-semibold text-slate-300 border border-white/10 hover:border-white/25 hover:text-white transition-all"
            style={{ background: 'rgba(255,255,255,0.03)' }}>
            Explore Stack
          </a>
        </div>

        {/* Code snippet */}
        <div className="mt-16 mx-auto max-w-lg text-left rounded-2xl overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5">
            <span className="w-3 h-3 rounded-full bg-red-500/60" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <span className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="ml-3 text-xs text-slate-500 font-mono">terminal</span>
          </div>
          <div className="px-5 py-4 font-mono text-sm space-y-1">
            <div><span className="text-slate-500">$ </span><span className="text-sky-400">npm</span><span className="text-slate-300"> create vite@latest .</span></div>
            <div><span className="text-slate-500">$ </span><span className="text-sky-400">npm</span><span className="text-slate-300"> install tailwindcss @tailwindcss/vite</span></div>
            <div><span className="text-slate-500">$ </span><span className="text-sky-400">npm</span><span className="text-slate-300"> run dev</span></div>
            <div className="pt-1 text-emerald-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              ready in 244ms ⚡
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
