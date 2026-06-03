export default function ProfileSettingsPage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 liquid-glass">
        <h1 className="text-3xl font-semibold">Profile settings</h1>
        <p className="mt-3 text-slate-400">Update your username, bio, avatar, email, and security settings with new glassy controls.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Profile</h2>
          <form className="mt-4 space-y-4">
            <input type="text" placeholder="Username" className="w-full p-3" />
            <textarea placeholder="Bio" className="w-full p-3" rows={4} />
            <input type="text" placeholder="Location" className="w-full p-3" />
            <input type="text" placeholder="Website" className="w-full p-3" />
            <button type="button" className="rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 hover:bg-sky-400">Save profile</button>
          </form>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-semibold">Security</h2>
          <div className="mt-4 space-y-3 text-slate-300">
            <p>Enable two-factor authentication and manage active sessions.</p>
            <button type="button" className="rounded-xl bg-slate-800 px-4 py-3 text-sm hover:bg-slate-700">Manage sessions</button>
          </div>
        </article>
      </section>
    </main>
  );
}
