
"use client";

import { useEffect, useState } from "react";
import {
  Plus, FileText, Trash2, Pencil, Save,
  LayoutDashboard, Settings, Search, X
} from "lucide-react";
import { guides as defaultGuides } from "@/lib/guides";

type AdminGuide = {
  slug: string;
  title: string;
  category: string;
  description: string;
  content: string;
};

const initialGuides: AdminGuide[] = defaultGuides.map((g) => ({
  slug: g.slug,
  title: g.title,
  category: g.category,
  description: g.description,
  content: g.sections
    .map((s) => `## ${s.heading}\n\n${s.content}`)
    .join("\n\n")
}));

const emptyGuide: AdminGuide = {
  slug: "",
  title: "",
  category: "Basics",
  description: "",
  content: ""
};

export default function AdminDashboard() {
  const [items, setItems] = useState<AdminGuide[]>(initialGuides);
  const [loaded, setLoaded] = useState(false);
  const [editing, setEditing] = useState<AdminGuide | null>(null);
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("chromebook-admin-guides");
      if (stored) setItems(JSON.parse(stored));
    } catch {
      console.error("Could not load saved drafts.");
    }
    setLoaded(true);
  }, []);

  function persist(next: AdminGuide[]) {
    setItems(next);
    localStorage.setItem(
      "chromebook-admin-guides",
      JSON.stringify(next)
    );
    setSaved(true);
  }

  function saveGuide() {
    if (!editing?.title.trim()) return;

    const slug =
      editing.slug.trim() ||
      editing.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

    const guide = { ...editing, slug };
    const exists = items.some((g) => g.slug === guide.slug);

    const next = exists
      ? items.map((g) => g.slug === guide.slug ? guide : g)
      : [...items, guide];

    persist(next);
    setEditing(null);
  }

  function deleteGuide(slug: string) {
    if (!confirm("Delete this local draft?")) return;
    persist(items.filter((g) => g.slug !== slug));
  }

  const filtered = items.filter((g) =>
    `${g.title} ${g.category}`.toLowerCase().includes(query.toLowerCase())
  );

  if (!loaded) return <p className="p-8">Loading dashboard...</p>;

  return (
    <div className="min-h-screen bg-[#17191f] text-[#e8eaf0]">
      <header className="flex items-center justify-between border-b border-[#343945] px-6 py-5">
        <a href="/" className="font-bold">Chromebook Hacks</a>
        <span className="text-sm text-[#969eae]">Admin dashboard</span>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-[#829cff]">ADMINISTRATION</p>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="mt-2 text-sm text-[#969eae]">
              Manage your Chromebook documentation.
            </p>
          </div>

          <button
            onClick={() => setEditing({ ...emptyGuide })}
            className="flex items-center gap-2 rounded-lg bg-[#829cff] px-4 py-3 font-semibold text-[#17191f]"
          >
            <Plus size={18} /> New guide
          </button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[#343945] bg-[#20232b] p-5">
            <FileText className="mb-3 text-[#829cff]" />
            <p className="text-2xl font-bold">{items.length}</p>
            <p className="text-sm text-[#969eae]">Guides in this browser</p>
          </div>
          <div className="rounded-xl border border-[#343945] bg-[#20232b] p-5">
            <LayoutDashboard className="mb-3 text-[#829cff]" />
            <p className="text-2xl font-bold">
              {new Set(items.map((g) => g.category)).size}
            </p>
            <p className="text-sm text-[#969eae]">Categories</p>
          </div>
          <div className="rounded-xl border border-[#343945] bg-[#20232b] p-5">
            <Settings className="mb-3 text-[#829cff]" />
            <p className="text-2xl font-bold">Local</p>
            <p className="text-sm text-[#969eae]">Draft storage</p>
          </div>
        </div>

        {saved && (
          <div className="mb-5 rounded-lg border border-green-900 bg-green-950/40 p-3 text-sm text-green-300">
            Draft saved in this browser.
          </div>
        )}

        {editing && (
          <section className="mb-8 rounded-xl border border-[#343945] bg-[#20232b] p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {editing.slug ? "Edit guide" : "Create guide"}
              </h2>
              <button onClick={() => setEditing(null)} aria-label="Close editor">
                <X />
              </button>
            </div>

            <div className="grid gap-4">
              <label className="grid gap-2 text-sm">
                Guide title
                <input
                  value={editing.title}
                  onChange={(e) => setEditing({
                    ...editing,
                    title: e.target.value,
                    slug: editing.slug || e.target.value.toLowerCase()
                      .replace(/[^a-z0-9]+/g, "-")
                      .replace(/^-|-$/g, "")
                  })}
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3"
                  placeholder="My new guide"
                />
              </label>

              <label className="grid gap-2 text-sm">
                URL slug
                <input
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3"
                  placeholder="my-new-guide"
                />
              </label>

              <label className="grid gap-2 text-sm">
                Category
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3"
                >
                  <option>Basics</option>
                  <option>Advanced</option>
                  <option>Help</option>
                  <option>Customization</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm">
                Description
                <input
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3"
                  placeholder="A short guide description"
                />
              </label>

              <label className="grid gap-2 text-sm">
                Guide content (Markdown)
                <textarea
                  value={editing.content}
                  onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                  rows={12}
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3 font-mono text-sm"
                  placeholder={"## Introduction\n\nWrite your guide here..."}
                />
              </label>

              <button
                onClick={saveGuide}
                disabled={!editing.title.trim()}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#829cff] p-3 font-semibold text-[#17191f] disabled:opacity-40"
              >
                <Save size={18} /> Save local draft
              </button>
            </div>
          </section>
        )}

        <div className="mb-4 flex items-center gap-3 rounded-lg border border-[#343945] bg-[#20232b] px-4 py-3">
          <Search size={18} className="text-[#969eae]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your guides..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        <div className="overflow-hidden rounded-xl border border-[#343945]">
          {filtered.map((guide) => (
            <div
              key={guide.slug}
              className="flex flex-wrap items-center justify-between gap-4 border-b border-[#343945] bg-[#20232b] p-5 last:border-0"
            >
              <div>
                <h3 className="font-semibold">{guide.title}</h3>
                <p className="mt-1 text-sm text-[#969eae]">
                  {guide.category} · /guides/{guide.slug}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setEditing({ ...guide })}
                  className="rounded-lg border border-[#343945] p-2 hover:bg-[#292e39]"
                  aria-label="Edit guide"
                >
                  <Pencil size={17} />
                </button>
                <button
                  onClick={() => deleteGuide(guide.slug)}
                  className="rounded-lg border border-[#343945] p-2 text-red-400 hover:bg-[#292e39]"
                  aria-label="Delete guide"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="bg-[#20232b] p-8 text-center text-[#969eae]">
              No guides found.
            </p>
          )}
        </div>

        <p className="mt-5 text-xs text-[#969eae]">
          This is a local draft manager. Changes are stored in this browser,
          not published to your live documentation or GitHub.
        </p>
      </div>
    </div>
  );
}
