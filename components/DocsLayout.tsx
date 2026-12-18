
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { guides } from "@/lib/guides";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Home
} from "lucide-react";
import type { ReactNode } from "react";

export default function DocsLayout({
  children
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(true);
  const [expanded, setExpanded] = useState<string[]>([
    "Basics",
    "Advanced",
    "Help"
  ]);

  const categories = ["Basics", "Advanced", "Help"];

  const filtered = useMemo(
    () =>
      guides.filter((guide) =>
        `${guide.title} ${guide.description} ${guide.category}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [search]
  );

  function toggleCategory(category: string) {
    setExpanded((current) =>
      current.includes(category)
        ? current.filter((item) => item !== category)
        : [...current, category]
    );
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-5">
        <Link href="/" className="font-bold">
          Chromebook Hacks
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 hover:bg-[var(--surface)] md:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <Link
          href="/"
          className="hidden text-sm text-[var(--muted)] md:block"
        >
          Home
        </Link>
      </header>

      <div className="flex">
        <aside
          className={`${open ? "block" : "hidden"} fixed inset-y-16 z-20 w-72 overflow-y-auto border-r border-[var(--border)] bg-[var(--background)] p-5 md:sticky md:top-16 md:block md:h-[calc(100vh-4rem)]`}
        >
          <Link
            href="/"
            className="mb-6 flex items-center gap-2 text-sm text-[var(--muted)]"
          >
            <Home size={16} />
            Homepage
          </Link>

          <div className="mb-5 flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2">
            <Search size={17} className="text-[var(--muted)]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search guides..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="space-y-5">
            {categories.map((category) => {
              const items = filtered.filter(
                (guide) => guide.category === category
              );

              if (!items.length) return null;

              const isExpanded = expanded.includes(category);

              return (
                <section key={category}>
                  <button
                    onClick={() => toggleCategory(category)}
                    className="mb-2 flex w-full items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--muted)]"
                  >
                    {category}
                    {isExpanded ? (
                      <ChevronDown size={15} />
                    ) : (
                      <ChevronRight size={15} />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="space-y-1">
                      {items.map((guide) => (
                        <Link
                          key={guide.slug}
                          href={`/guides/${guide.slug}`}
                          className={`block rounded-lg px-3 py-2 text-sm transition ${
                            pathname === `/guides/${guide.slug}`
                              ? "bg-[var(--surface-hover)] text-[var(--accent)]"
                              : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-white"
                          }`}
                        >
                          {guide.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-6 py-10 md:px-12">
          <div className="mx-auto max-w-3xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
