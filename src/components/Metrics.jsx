const metrics = [
  { value: '244ms', label: 'Cold Start', sub: 'Avg dev server ready time', color: '#38bdf8' },
  { value: '<50ms', label: 'HMR Update', sub: 'Hot module replacement speed', color: '#818cf8' },
  { value: '98', label: 'Lighthouse', sub: 'Performance score out of 100', color: '#34d399' },
  { value: '0', label: 'Config Files', sub: 'To get started from scratch', color: '#e879f9' },
];

export default function Metrics() {
  return (
    <section id="metrics" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl overflow-hidden p-px"
          style={{ background: 'linear-gradient(135deg,rgba(56,189,248,0.4),rgba(129,140,248,0.4),rgba(232,121,249,0.4))' }}>
          <div className="rounded-3xl px-8 py-16"
            style={{ background: 'linear-gradient(135deg,rgba(5,10,20,0.98),rgba(10,15,30,0.98))' }}>
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-widest uppercase text-purple-400 mb-3">By the numbers</p>
              <h2 className="text-4xl md:text-5xl font-black text-white">Performance that speaks.</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {metrics.map((m) => (
                <div key={m.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-black mb-2" style={{ color: m.color }}>{m.value}</div>
                  <div className="text-sm font-bold text-white mb-1">{m.label}</div>
                  <div className="text-xs text-slate-500">{m.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
