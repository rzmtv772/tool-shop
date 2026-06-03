export default function AboutPage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-10 liquid-glass">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">About ToolMe</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">A modern marketplace for creators and vendors</h1>
        <p className="mt-5 max-w-3xl text-slate-300">
          ToolMe was built to provide a polished vendor and creator experience with gamified profiles, verified stores, and secure login flows. Every page uses 3D motion and glassmorphism for a premium interface.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Mission</h2>
          <p className="mt-3 text-slate-300">Connect makers with customers through trusted storefronts and seamless authentication.</p>
        </article>
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Experience</h2>
          <p className="mt-3 text-slate-300">Enjoy animated components, liquid glass panels, and responsive layouts across every page.</p>
        </article>
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Support</h2>
          <p className="mt-3 text-slate-300">We keep vendor tools simple, secure, and beautiful so creators can focus on selling great products.</p>
        </article>
      </section>
    </main>
  );
}
