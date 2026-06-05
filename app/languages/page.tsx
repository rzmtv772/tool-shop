export default function LanguagesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-20">
      <section className="space-y-8 rounded-[2rem] border border-slate-800 bg-slate-950/80 p-10 shadow-2xl shadow-slate-950/40 liquid-glass">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Language support</p>
          <h1 className="text-4xl font-semibold text-white">More languages for your marketplace</h1>
          <p className="mx-auto max-w-2xl text-slate-300">
            Build a better international experience with localized copy, pages, and vendor storefronts. Add the languages your customers need and keep the product easy to use.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
            <h2 className="text-xl font-semibold text-white">English</h2>
            <p className="mt-4 text-slate-300">Default support for English across the whole platform, from auth to vendor storefronts.</p>
          </article>
          <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
            <h2 className="text-xl font-semibold text-white">Spanish</h2>
            <p className="mt-4 text-slate-300">Add Spanish for a broader audience with localized marketing copy and auth flows.</p>
          </article>
          <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
            <h2 className="text-xl font-semibold text-white">French</h2>
            <p className="mt-4 text-slate-300">Support French to improve accessibility for international customers and vendors.</p>
          </article>
        </div>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-2xl font-semibold text-white">Coming soon</h2>
          <p className="mt-4 text-slate-300">We’re planning support for additional languages such as Portuguese, German, and Japanese to make your marketplace truly global.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Primary languages</p>
              <p className="mt-3 text-slate-300">English, Spanish, French</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Future languages</p>
              <p className="mt-3 text-slate-300">Portuguese, German, Japanese, Dutch</p>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
