export default function ThemeSettingsPage() {
  return (
    <main className="space-y-8">
      <section className="animated-card rounded-3xl border border-slate-800 bg-slate-900/70 p-8 liquid-glass">
        <h1 className="text-3xl font-semibold">Theme settings</h1>
        <p className="mt-3 text-slate-400">Customize your ToolMe experience with glassmorphism, 3D motion, and color accents.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Visual mode</h2>
          <p className="mt-3 text-slate-300">Choose a theme palette and background animation style for your storefront.</p>
          <div className="mt-6 rounded-3xl bg-slate-950/80 p-4 shadow-inner shadow-slate-900/40">
            <div className="h-32 w-full rounded-3xl bg-gradient-to-br from-sky-500 via-violet-500 to-fuchsia-500 opacity-70" />
          </div>
        </article>
        <article className="liquid-glass rounded-3xl border border-slate-800 p-6">
          <h2 className="text-xl font-semibold">Motion effects</h2>
          <p className="mt-3 text-slate-300">Enable live 3D float animations and soft parallax interactions across your pages.</p>
          <div className="mt-6 flex items-center justify-center">
            <div className="animated-card h-24 w-24 rounded-3xl bg-slate-800" />
          </div>
        </article>
      </section>
    </main>
  );
}
