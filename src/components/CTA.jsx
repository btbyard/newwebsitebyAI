export default function CTA() {
  return (
    <section id="cta" className="py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="relative">
          {/* Glow blob */}
          <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20 -z-10"
            style={{ background: 'linear-gradient(135deg,#38bdf8,#818cf8,#e879f9)' }} />
          <div className="rounded-3xl p-12 md:p-16"
            style={{
              background: 'linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))',
              border: '1px solid rgba(255,255,255,0.09)'
            }}>
            <p className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-4">Ready to launch?</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
              Your next project<br />
              <span style={{
                background: 'linear-gradient(135deg,#38bdf8,#818cf8,#e879f9)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>starts right now.</span>
            </h2>
            <p className="text-slate-400 text-lg mb-10">
              No boilerplate hell. No obscure configs. Just a clean slate and a fast feedback loop.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white transition-all hover:scale-105 hover:brightness-110 w-full sm:w-auto justify-center"
                style={{ background: 'linear-gradient(135deg,#38bdf8,#818cf8)', boxShadow: '0 0 40px rgba(56,189,248,0.3)' }}>
                Read the Docs
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a href="https://github.com/vitejs/vite" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-slate-300 border border-white/10 hover:border-white/25 hover:text-white transition-all w-full sm:w-auto justify-center"
                style={{ background: 'rgba(255,255,255,0.03)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
