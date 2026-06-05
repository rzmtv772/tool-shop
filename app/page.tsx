export default function HomePage() {
  return (
    <main className="space-y-14">
      <section className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="space-y-7">
          <div className="inline-flex items-center gap-3 rounded-full border border-sky-500/30 bg-slate-900/80 px-4 py-2 text-sm text-sky-300 shadow-lg shadow-sky-500/10">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            Marketplaces, vendor stores, and modern auth in one platform
          </div>
          <div className="space-y-5">
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">Build a polished vendor marketplace with confidence.</h1>
            <p className="max-w-xl text-lg text-slate-300">ToolMe empowers creators with secure login, vendor storefronts, approval workflows, and beautiful pages that feel like a working product.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/dashboard" className="rounded-2xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400">Open dashboard</a>
            <a href="/vendor/apply" className="rounded-2xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm text-slate-100 transition hover:border-slate-500">Become a vendor</a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Fast launch</p>
              <p className="mt-3 text-slate-300">Storefront pages, auth flows, and admin tools ready to extend.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Secure access</p>
              <p className="mt-3 text-slate-300">OAuth, magic links, JWT sessions, and robust session control.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Vendor ready</p>
              <p className="mt-3 text-slate-300">Review applications, approve storefronts, and publish vendor profiles.</p>
            </div>
          </div>
        </div>
        <div className="animated-card rounded-[2rem] border border-slate-800/90 bg-slate-900/75 p-8 shadow-2xl shadow-slate-950/40 liquid-glass">
          <div className="flex items-center justify-between rounded-3xl border border-slate-800/90 bg-slate-950/80 p-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-sky-400">ToolMe Platform</p>
              <p className="mt-2 text-xl font-semibold text-white">Marketplace overview</p>
            </div>
            <div className="rounded-3xl bg-slate-800/95 px-4 py-2 text-sm text-slate-200">Live</div>
          </div>
          <div className="mt-8 space-y-6">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Vendor status</p>
              <p className="mt-3 text-lg font-semibold text-white">Approved sellers</p>
              <p className="mt-2 text-slate-400">Easily onboard vendors, monitor applications, and publish stores.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Security</p>
              <p className="mt-3 text-lg font-semibold text-white">OAuth + Email Auth</p>
              <p className="mt-2 text-slate-400">Github, Google, and magic links keep user sign-in smooth and safe.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h3 className="text-xl font-semibold text-white">Public storefronts</h3>
          <p className="mt-4 text-slate-300">Each vendor gets a polished store experience, complete with brand identity and product listings.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h3 className="text-xl font-semibold text-white">Control center</h3>
          <p className="mt-4 text-slate-300">Admins can manage user roles, review requests, and keep the marketplace curated.</p>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h3 className="text-xl font-semibold text-white">Elegant UI</h3>
          <p className="mt-4 text-slate-300">Responsive glassmorphism, motion cues, and modern spacing make the product look premium.</p>
        </article>
      </section>
    </main>
  );
}
