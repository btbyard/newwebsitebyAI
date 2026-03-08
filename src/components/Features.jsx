const features = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    color: '#38bdf8',
    label: 'Blazing Fast',
    desc: 'Sub-second cold starts with Vite\'s native ESM. HMR that updates in under 50ms so you stay in flow.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="#818cf8" strokeWidth="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="#818cf8" strokeWidth="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="#818cf8" strokeWidth="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="#818cf8" strokeWidth="1.8"/></svg>
    ),
    color: '#818cf8',
    label: 'Composable UI',
    desc: 'Utility-first Tailwind classes compose into pixel-perfect layouts without fighting CSS specificity.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#e879f9" strokeWidth="1.8"/><path d="M12 7v5l3 3" stroke="#e879f9" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
    color: '#e879f9',
    label: 'Zero Config',
    desc: 'Opinionated defaults mean you\'re writing real product code in seconds, not wrestling with webpack.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    color: '#34d399',
    label: 'Production Ready',
    desc: 'Rollup-powered build output with code splitting, tree shaking, and asset optimization baked in.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    color: '#fb923c',
    label: 'Type Safe',
    desc: 'First-class TypeScript support. Catch bugs at dev time, not at 2am in production.',
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M18 20V10M12 20V4M6 20v-6" stroke="#f472b6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
    ),
    color: '#f472b6',
    label: 'DX First',
    desc: 'Source maps, error overlays, and browser devtools integration that actually make debugging enjoyable.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-sky-400 mb-3">Why it matters</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Everything you need,<br />
            <span style={{
              background: 'linear-gradient(135deg,#818cf8,#e879f9)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>nothing you don't.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.label}
              className="rounded-2xl p-6 group hover:scale-[1.02] transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))',
                border: '1px solid rgba(255,255,255,0.07)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.2)'
              }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ background: f.color + '18', border: `1px solid ${f.color}30` }}>
                {f.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{f.label}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
