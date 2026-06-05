export default function ContactPage() {
  return (
    <main className="space-y-10">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-10 shadow-2xl shadow-slate-950/40 liquid-glass">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">Get in touch with the ToolMe team</h1>
        <p className="mt-4 max-w-3xl text-slate-300">
          Have a question, need onboarding help, or want to discuss a custom marketplace build? Reach out and we will respond as soon as possible.
        </p>
      </section>
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-2xl font-semibold text-white">Message us</h2>
          <p className="mt-3 text-slate-300">For product feedback or partnership inquiries, email us at <span className="font-medium text-slate-100">hello@toolme.app</span>.</p>
          <div className="mt-8 space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Name</label>
              <input className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100" placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Email</label>
              <input className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-400">Message</label>
              <textarea className="w-full rounded-2xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-slate-100" rows={5} placeholder="Tell us what you need." />
            </div>
            <button className="inline-flex items-center rounded-2xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400">Send message</button>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 liquid-glass">
          <h2 className="text-2xl font-semibold text-white">Office</h2>
          <p className="mt-3 text-slate-300">ToolMe Labs</p>
          <p className="mt-1 text-slate-400">123 Marketplace Avenue</p>
          <p className="mt-1 text-slate-400">Tashkent, Uzbekistan</p>
          <div className="mt-8 space-y-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Support</p>
              <p className="mt-2 text-slate-300">support@toolme.app</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Phone</p>
              <p className="mt-2 text-slate-300">+998 90 000 0000</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
