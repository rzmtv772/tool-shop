export default function HomePage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-slate-900/40 liquid-glass">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Launch your store</p>
        <h2 className="mt-3 text-4xl font-semibold text-white">ToolMe authentication and vendor marketplace</h2>
        <p className="mt-4 max-w-3xl text-slate-300">
          Build user profiles, vendor stores, and an admin approval workflow with GitHub/Google OAuth, magic links, email auth, and JWT session management.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/api/auth/github" className="rounded-xl bg-slate-800/90 px-5 py-3 text-sm hover:bg-slate-700">Sign in with GitHub</a>
          <a href="/api/auth/google" className="rounded-xl bg-slate-800/90 px-5 py-3 text-sm hover:bg-slate-700">Sign in with Google</a>
          <a href="/dashboard" className="rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400">Open dashboard</a>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold">Public profiles</h3>
          <p className="mt-3 text-slate-400">Every user gets a namespace at /[username] with bio, links, and follow actions.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold">Vendor stores</h3>
          <p className="mt-3 text-slate-400">Approved vendors get a store at /store/[username] and access to vendor analytics.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold">Admin controls</h3>
          <p className="mt-3 text-slate-400">Admins can review pending vendor applications and manage users from the admin API suite.</p>
        </article>
      </section>
    </main>
  );
}
