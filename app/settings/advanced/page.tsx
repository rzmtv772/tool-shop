export default function AdvancedSettingsPage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 liquid-glass">
        <h1 className="text-3xl font-semibold">Advanced settings</h1>
        <p className="mt-3 text-slate-400">Manage specialized controls for security, performance, and session behavior.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Performance</h2>
          <p className="mt-3 text-slate-300">Adjust caching, animation smoothness and load optimizations for your dashboard.</p>
          <div className="mt-6 rounded-3xl bg-slate-950/80 p-4 text-slate-300">Smooth mode: enabled</div>
        </article>
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Security</h2>
          <p className="mt-3 text-slate-300">Configure session timeout, logout behavior, and device trust settings.</p>
          <div className="mt-6 flex items-center justify-center">
            <div className="animated-card h-24 w-24 rounded-full bg-slate-800" />
          </div>
        </article>
      </section>
    </main>
  );
}
