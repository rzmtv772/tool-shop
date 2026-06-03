import { notFound } from 'next/navigation';

type PageProps = { params: { username: string } };

export default async function VendorStorePage({ params }: PageProps) {
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/vendors/${params.username}`, { cache: 'no-store' });
  if (!res.ok) notFound();
  const data = await res.json();
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 liquid-glass">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Vendor store</p>
            <h1 className="text-3xl font-semibold">{data.vendor.storeName}</h1>
            <p className="mt-2 text-slate-400">{data.vendor.description || 'Shop from a verified ToolMe creator.'}</p>
          </div>
          <div className="rounded-3xl bg-slate-950/90 px-5 py-3 text-sm text-slate-200">Verified vendor</div>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold">Products</h2>
          <p className="mt-3 text-slate-400">Live product details appear once the vendor adds listings.</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold">Earnings</h2>
          <p className="mt-3 text-slate-400">Total earnings and payouts are managed in the vendor dashboard.</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold">Store slug</h2>
          <p className="mt-3 text-slate-400">{data.vendor.storeSlug}</p>
        </div>
      </section>
    </main>
  );
}
