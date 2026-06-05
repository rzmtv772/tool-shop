export default function AboutPage() {
  return (
    <main className="space-y-12">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-10 shadow-2xl shadow-slate-950/40 liquid-glass">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">About ToolMe</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">A marketplace platform built for creators and vendors.</h1>
        <p className="mt-5 max-w-3xl text-slate-300">
          ToolMe is designed to help digital makers launch storefronts, onboard customers, and manage vendor approvals with the look and feel of a real SaaS product.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-xl font-semibold text-white">Our mission</h2>
          <p className="mt-4 text-slate-300">Create a trusted space for vendors to sell services and products with frictionless login and professional presentation.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-xl font-semibold text-white">Our promise</h2>
          <p className="mt-4 text-slate-300">Deliver a modern interface, fast onboarding, and a secure auth system that users can rely on.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-xl font-semibold text-white">Our approach</h2>
          <p className="mt-4 text-slate-300">Combine marketplace workflows with smooth vendor management, public profiles, and real admin control pages.</p>
        </article>
      </section>
    </main>
  );
}
