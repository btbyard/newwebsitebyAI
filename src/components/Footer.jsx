export default function Footer() {
  return (
    <footer className="border-t py-8 px-6 text-center"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <p className="text-sm text-slate-600">
        Built with{' '}
        <span style={{
          background: 'linear-gradient(135deg,#38bdf8,#818cf8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          fontWeight: 600
        }}>Vite + React + Tailwind</span>
        {' '}· NexaStack 2026
      </p>
    </footer>
  );
}
