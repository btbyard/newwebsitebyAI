const stack = [
  { name: 'Vite', version: 'v8', color: '#a78bfa', bg: '#a78bfa18', desc: 'Next-gen frontend tooling', icon: '⚡' },
  { name: 'React', version: 'v19', color: '#38bdf8', bg: '#38bdf818', desc: 'Declarative UI library', icon: '⚛' },
  { name: 'Tailwind', version: 'v4', color: '#34d399', bg: '#34d39918', desc: 'Utility-first CSS framework', icon: '🍃' },
  { name: 'Rollup', version: 'v4', color: '#fb923c', bg: '#fb923c18', desc: 'Module bundler', icon: '📦' },
  { name: 'ESBuild', version: 'v0.24', color: '#f472b6', bg: '#f472b618', desc: 'Extreme-speed transpiler', icon: '🚀' },
  { name: 'Node.js', version: 'v22 LTS', color: '#4ade80', bg: '#4ade8018', desc: 'JS runtime', icon: '🟢' },
];

export default function TechStack() {
  return (
    <section id="stack" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-widest uppercase text-indigo-400 mb-3">The Stack</p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Built on proven<br />
            <span style={{
              background: 'linear-gradient(135deg,#38bdf8,#34d399)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>open-source foundations.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {stack.map((s) => (
            <div key={s.name}
              className="rounded-2xl p-5 flex items-start gap-4 group hover:scale-[1.03] transition-all duration-300 cursor-default"
              style={{
                background: 'linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))',
                border: '1px solid rgba(255,255,255,0.07)'
              }}>
              <div className="text-2xl leading-none mt-0.5">{s.icon}</div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-white">{s.name}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded font-mono font-bold"
                    style={{ background: s.bg, color: s.color }}>
                    {s.version}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
