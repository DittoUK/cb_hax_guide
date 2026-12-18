
import Link from "next/link";
import DocsLayout from "@/components/DocsLayout";
import { guides } from "@/lib/guides";
import { ArrowRight } from "lucide-react";

export default function GuidesPage() {
  return (
    <DocsLayout>
      <div className="mb-10">
        <p className="mb-3 text-sm text-[var(--accent)]">
          DOCUMENTATION
        </p>
        <h1 className="text-4xl font-bold">
          Guides
        </h1>
        <p className="mt-4 leading-7 text-[var(--muted)]">
          Browse tutorials, documentation and helpful
          resources for your Chromebook.
        </p>
      </div>

      <div className="space-y-3">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group block rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:bg-[var(--surface-hover)]"
          >
            <div className="mb-2 text-xs uppercase tracking-wider text-[var(--accent)]">
              {guide.category}
            </div>

            <div className="flex items-center justify-between">
              <h2 className="font-semibold">
                {guide.title}
              </h2>
              <ArrowRight
                size={17}
                className="text-[var(--muted)] group-hover:text-[var(--accent)]"
              />
            </div>

            <p className="mt-2 text-sm text-[var(--muted)]">
              {guide.description}
            </p>
          </Link>
        ))}
      </div>
    </DocsLayout>
  );
}
