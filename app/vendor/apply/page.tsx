export default function VendorApplyPage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 liquid-glass">
        <h1 className="text-3xl font-semibold">Become a vendor</h1>
        <p className="mt-3 text-slate-400">Submit your store request and wait for admin approval.</p>
      </section>
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 liquid-glass">
        <form className="space-y-4">
          <input type="text" placeholder="Store name" className="w-full p-3" />
          <input type="text" placeholder="Store slug" className="w-full p-3" />
          <textarea placeholder="Store description" className="w-full p-3" rows={4} />
          <input type="text" placeholder="Tax / payout ID" className="w-full p-3" />
          <button type="button" className="rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400">Submit application</button>
        </form>
      </section>
    </main>
  );
}
