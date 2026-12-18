
"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  FileText,
  Trash2,
  Pencil,
  Save,
  Search,
  X,
  BookOpen,
  RefreshCw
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
  const [editing, setEditing] = useState<AdminGuide | null>(null);
  const [query, setQuery] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadGuides() {
    setLoaded(false);
    setError("");

    try {
      const response = await fetch("/api/guides", {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("Could not load guides.");
      }

      const stored: AdminGuide[] = await response.json();

      const merged = [...initialGuides];

      for (const guide of stored) {
        const index = merged.findIndex(
          (item) => item.slug === guide.slug
        );

        if (index >= 0) {
          merged[index] = guide;
        } else {
          merged.push(guide);
        }
      }

      setItems(merged);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Loading failed."
      );
    } finally {
      setLoaded(true);
    }
  }

  useEffect(() => {
    void loadGuides();
  }, []);

  function createGuide() {
    setMessage("");
    setError("");
    setEditing({ ...emptyGuide });
  }

  function editGuide(guide: AdminGuide) {
    setMessage("");
    setError("");
    setEditing({ ...guide });
  }

  async function saveGuide() {
    if (!editing || !editing.title.trim()) {
      setError("Please enter a guide title.");
      return;
    }

    const slug = (
      editing.slug ||
      editing.title.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
    ).trim();

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setError("Use a valid URL slug containing lowercase letters, numbers and hyphens.");
      return;
    }

    if (
      items.some(
        (g) => g.slug === slug && g.slug !== editing.slug
      )
    ) {
      setError("A guide with this URL slug already exists.");
      return;
    }

    const guide = { ...editing, slug };

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/guides", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(guide)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not save guide.");
      }

      await loadGuides();

      setEditing(null);
      setMessage("Guide successfully saved!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Saving failed."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteGuide(slug: string) {
    if (!confirm(`Are you sure you want to delete "${slug}"?`)) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/guides", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ slug })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not delete guide.");
      }

      await loadGuides();
      setMessage("Guide deleted successfully!");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Deletion failed."
      );
    }
  }

  const filtered = items.filter((guide) =>
    `${guide.title} ${guide.category} ${guide.slug}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  if (!loaded) {
    return (
      <div className="min-h-screen bg-[#17191f] p-10 text-white">
        Loading Chromebook Hacks admin...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#17191f] text-[#e8eaf0]">

      <header className="flex items-center justify-between border-b border-[#343945] px-6 py-5">
        <a href="/" className="flex items-center gap-3 font-bold">
          <BookOpen className="text-[#829cff]" />
          Chromebook Hacks
        </a>

        <span className="text-sm text-[#969eae]">
          Administration
        </span>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">

        <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-[#829cff]">
              WEBSITE MANAGEMENT
            </p>

            <h1 className="text-3xl font-bold">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-[#969eae]">
              Manage your Chromebook documentation.
            </p>
          </div>

          <button
            onClick={createGuide}
            className="flex items-center gap-2 rounded-lg bg-[#829cff] px-5 py-3 font-semibold text-[#17191f] hover:opacity-90"
          >
            <Plus size={19} />
            New guide
          </button>
        </div>

        {message && (
          <div className="mb-5 rounded-lg border border-green-800 bg-green-950/40 p-4 text-sm text-green-300">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg border border-red-800 bg-red-950/40 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="mb-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-[#343945] bg-[#20232b] p-5">
            <FileText className="mb-3 text-[#829cff]" />
            <p className="text-2xl font-bold">{items.length}</p>
            <p className="text-sm text-[#969eae]">
              Total guides
            </p>
          </div>

          <div className="rounded-xl border border-[#343945] bg-[#20232b] p-5">
            <BookOpen className="mb-3 text-[#829cff]" />
            <p className="text-2xl font-bold">
              {new Set(items.map((g) => g.category)).size}
            </p>
            <p className="text-sm text-[#969eae]">
              Categories
            </p>
          </div>

          <div className="rounded-xl border border-[#343945] bg-[#20232b] p-5">
            <RefreshCw className="mb-3 text-[#829cff]" />
            <p className="text-2xl font-bold">Local</p>
            <p className="text-sm text-[#969eae]">
              Markdown storage
            </p>
          </div>

        </div>

        {editing && (
          <section className="mb-8 rounded-xl border border-[#343945] bg-[#20232b] p-6">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {editing.slug ? "Edit guide" : "Create new guide"}
              </h2>

              <button
                onClick={() => setEditing(null)}
                aria-label="Close editor"
              >
                <X />
              </button>
            </div>

            <div className="grid gap-5">

              <label className="grid gap-2 text-sm">
                Guide title

                <input
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: editing.slug ||
                        e.target.value.toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "")
                    })
                  }
                  placeholder="My Chromebook Guide"
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3 outline-none focus:border-[#829cff]"
                />
              </label>

              <label className="grid gap-2 text-sm">
                URL slug

                <input
                  value={editing.slug}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      slug: e.target.value
                    })
                  }
                  placeholder="my-chromebook-guide"
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3 outline-none focus:border-[#829cff]"
                />
              </label>

              <label className="grid gap-2 text-sm">
                Category

                <select
                  value={editing.category}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      category: e.target.value
                    })
                  }
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3"
                >
                  <option>Basics</option>
                  <option>Advanced</option>
                  <option>Help</option>
                  <option>Customization</option>
                  <option>ChromeOS</option>
                  <option>Linux</option>
                </select>
              </label>

              <label className="grid gap-2 text-sm">
                Description

                <input
                  value={editing.description}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      description: e.target.value
                    })
                  }
                  placeholder="A short description of this guide"
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-3"
                />
              </label>

              <label className="grid gap-2 text-sm">
                Guide content (Markdown supported)

                <textarea
                  value={editing.content}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      content: e.target.value
                    })
                  }
                  rows={16}
                  placeholder={"## Introduction\n\nWrite your guide here...\n\n## Instructions\n\nAdd more sections..."}
                  className="rounded-lg border border-[#343945] bg-[#17191f] p-4 font-mono text-sm leading-7 outline-none focus:border-[#829cff]"
                />
              </label>

              <button
                onClick={saveGuide}
                disabled={saving || !editing.title.trim()}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#829cff] p-3 font-semibold text-[#17191f] disabled:opacity-50"
              >
                <Save size={18} />
                {saving ? "Saving..." : "Save guide"}
              </button>

            </div>
          </section>
        )}

        <div className="mb-5 flex items-center gap-3 rounded-lg border border-[#343945] bg-[#20232b] px-4 py-3">
          <Search size={18} className="text-[#969eae]" />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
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
                <h3 className="font-semibold">
                  {guide.title}
                </h3>

                <p className="mt-1 text-sm text-[#969eae]">
                  {guide.category} · /guides/{guide.slug}
                </p>

                <a
                  href={`/guides/${guide.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-xs text-[#829cff] hover:underline"
                >
                  View page
                </a>
              </div>

              <div className="flex gap-2">

                <button
                  onClick={() => editGuide(guide)}
                  aria-label="Edit guide"
                  className="rounded-lg border border-[#343945] p-2 hover:bg-[#292e39]"
                >
                  <Pencil size={17} />
                </button>

                <button
                  onClick={() => deleteGuide(guide.slug)}
                  aria-label="Delete guide"
                  className="rounded-lg border border-[#343945] p-2 text-red-400 hover:bg-[#292e39]"
                >
                  <Trash2 size={17} />
                </button>

              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="p-10 text-center text-[#969eae]">
              No guides found.
            </p>
          )}

        </div>

        <p className="mt-6 text-center text-xs text-[#969eae]">
          Chromebook Hacks Administration · Local development
        </p>

      </main>
    </div>
  );
}
