import { notFound } from 'next/navigation';

type PageProps = { params: { username: string } };

export default async function UserProfilePage({ params }: PageProps) {
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/users/${params.username}`, { cache: 'no-store' });
  if (!res.ok) notFound();
  const data = await res.json();
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 liquid-glass">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full bg-slate-800" />
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Public profile</p>
            <h1 className="text-3xl font-semibold">{data.user.username}</h1>
          </div>
        </div>
        <p className="mt-5 max-w-2xl text-slate-300">{data.user.bio || 'A creator on ToolMe.'}</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">About</h2>
          <div className="mt-4 space-y-2 text-slate-300">
            {data.user.location && <p>Location: {data.user.location}</p>}
            {data.user.website && <p>Website: <a className="text-sky-300" href={data.user.website}>{data.user.website}</a></p>}
            <p>Joined: {new Date(data.user.createdAt).toLocaleDateString()}</p>
          </div>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Stats</h2>
          <div className="mt-4 grid gap-3">
            <div className="rounded-2xl bg-slate-950 p-4">Followers: {data.stats.followers}</div>
            <div className="rounded-2xl bg-slate-950 p-4">Products: {data.stats.products}</div>
            <div className="rounded-2xl bg-slate-950 p-4">Downloads: {data.stats.downloads}</div>
          </div>
        </article>
      </section>
    </main>
  );
}
