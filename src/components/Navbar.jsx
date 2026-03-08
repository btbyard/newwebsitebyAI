export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
      style={{ background: 'rgba(5,10,20,0.7)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg,#38bdf8,#818cf8)' }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <polygon points="7,1 13,4.5 13,9.5 7,13 1,9.5 1,4.5" fill="white" />
          </svg>
        </div>
        <span className="font-bold text-white tracking-tight text-lg">NexaStack</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#stack" className="hover:text-white transition-colors">Stack</a>
        <a href="#metrics" className="hover:text-white transition-colors">Metrics</a>
        <a href="#cta" className="hover:text-white transition-colors">Get Started</a>
      </div>
      <a href="#cta"
        className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:scale-105"
        style={{ background: 'linear-gradient(135deg,#38bdf8,#818cf8)', boxShadow: '0 0 20px rgba(56,189,248,0.3)' }}>
        Launch App
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </a>
    </nav>
  );
}
