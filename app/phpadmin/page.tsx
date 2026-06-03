export default function PhpAdminPage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-10 liquid-glass">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">phpAdmin</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">Database administration tools</h1>
        <p className="mt-5 max-w-3xl text-slate-300">
          Use this panel as a placeholder for phpMyAdmin-like database management and schema inspection directly inside your admin workflow.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Schema viewer</h2>
          <p className="mt-3 text-slate-300">Browse tables, columns, and relationships with a clean UI.</p>
        </article>
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Query console</h2>
          <p className="mt-3 text-slate-300">Run SQL queries, explore rows, and manage database objects.</p>
        </article>
      </section>
    </main>
  );
}
