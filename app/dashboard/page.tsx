export default async function DashboardPage() {
  return (
    <main className="space-y-6">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 liquid-glass">
        <h2 className="text-3xl font-semibold">Dashboard</h2>
        <p className="mt-3 text-slate-400">Your secure workspace for ToolMe account settings, vendor applications, and session management.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold">Profile quick links</h3>
          <div className="mt-4 flex flex-col gap-3 text-slate-300">
            <a href="/settings/profile" className="text-sky-300 hover:text-white">Edit profile / settings</a>
            <a href="/vendor/apply" className="text-sky-300 hover:text-white">Apply to become a vendor</a>
            <a href="/api/auth/logout" className="text-sky-300 hover:text-white">Logout</a>
          </div>
        </article>
        <article className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-xl font-semibold">Security</h3>
          <p className="mt-3 text-slate-400">Use password reset, email verification, and multi-device session control in your account settings.</p>
        </article>
      </section>
    </main>
  );
}
