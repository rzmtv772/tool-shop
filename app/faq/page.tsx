export default function FAQPage() {
  return (
    <main className="space-y-10">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-10 shadow-2xl shadow-slate-950/40 liquid-glass">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Frequently Asked Questions</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Everything you need to know</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          ToolMe brings vendor storefronts, secure authentication, and admin workflows into one clean platform. These common questions help you get started faster.
        </p>
      </section>
      <section className="grid gap-6">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-xl font-semibold text-white">Can I launch a store without coding?</h2>
          <p className="mt-3 text-slate-300">Yes. ToolMe is designed as a platform prototype with page templates and store namespaces that can be extended into a full storefront experience.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-xl font-semibold text-white">How does authentication work?</h2>
          <p className="mt-3 text-slate-300">It supports OAuth sign-in providers, email-based magic links, and JWT sessions for secure access to vendor dashboards and member profiles.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-xl font-semibold text-white">Is there an admin area?</h2>
          <p className="mt-3 text-slate-300">Yes. Admin users can review vendor applications, manage user roles, and inspect store requests using admin-specific pages and APIs.</p>
        </article>
      </section>
    </main>
  );
}
