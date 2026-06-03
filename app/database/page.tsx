export default function DatabasePage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-10 liquid-glass">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Database</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Core data and storage overview</h1>
        <p className="mt-5 max-w-3xl text-slate-300">
          Monitor your database health, backup strategy, and table usage with modern dashboard components built for the ToolMe platform.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Backups</h2>
          <p className="mt-3 text-slate-300">Configure and review backups, retention, and restore points.</p>
        </article>
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Performance</h2>
          <p className="mt-3 text-slate-300">Inspect database latency, query load, and connection health.</p>
        </article>
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Security</h2>
          <p className="mt-3 text-slate-300">View access policies, encryption status, and audit log readiness.</p>
        </article>
      </section>
    </main>
  );
}
