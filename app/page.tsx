
import {
  BookOpen,
  Terminal,
  Wrench,
  ArrowRight,
  Search,
  Laptop
} from "lucide-react";

const guides = [
  {
    icon: BookOpen,
    title: "Getting Started",
    description: "Learn the basics of ChromeOS and your Chromebook.",
    href: "/guides/getting-started"
  },
  {
    icon: Terminal,
    title: "Advanced Guides",
    description: "Explore advanced Chromebook customization.",
    href: "/guides/advanced"
  },
  {
    icon: Wrench,
    title: "Troubleshooting",
    description: "Find solutions to common Chromebook problems.",
    href: "/guides/troubleshooting"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-3 font-bold text-lg">
            <Laptop className="text-[var(--accent)]" />
            Chromebook Hacks
          </a>

          <nav className="flex items-center gap-5 text-sm text-[var(--muted)]">
            <a href="/guides">Guides</a>
            <a href="/admin">Admin</a>
            <Search size={19} />
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2 text-sm text-[var(--muted)]">
          <Laptop size={16} />
          Chromebook documentation
        </div>

        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
          Get more out of your{" "}
          <span className="text-[var(--accent)]">
            Chromebook.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
          Tutorials, guides, tips and resources to help you
          understand and customize your Chromebook.
        </p>

        <a
          href="/guides"
          className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-[#17191f] hover:opacity-90"
        >
          Explore guides
          <ArrowRight size={18} />
        </a>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {guides.map((guide) => {
            const Icon = guide.icon;

            return (
              <a
                key={guide.title}
                href={guide.href}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:bg-[var(--surface-hover)]"
              >
                <Icon
                  className="mb-5 text-[var(--accent)]"
                  size={27}
                />

                <h2 className="text-xl font-semibold">
                  {guide.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {guide.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm text-[var(--accent)]">
                  Read more
                  <ArrowRight size={15} />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[var(--border)] px-6 py-8 text-center text-sm text-[var(--muted)]">
        Chromebook Hacks · Community documentation
      </footer>
    </main>
  );
}
