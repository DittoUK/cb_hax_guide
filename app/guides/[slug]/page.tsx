
import { guides } from "@/lib/guides";
import DocsLayout from "@/components/DocsLayout";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug
  }));
}

export default async function GuidePage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = guides.findIndex(
    (guide) => guide.slug === slug
  );

  if (index === -1) notFound();

  const guide = guides[index];
  const previous = guides[index - 1];
  const next = guides[index + 1];

  return (
    <DocsLayout>
      <div className="mb-10">
        <div className="mb-5 text-sm text-[var(--muted)]">
          <Link href="/guides" className="hover:text-white">
            Guides
          </Link>
          {" / "}
          {guide.category}
        </div>

        <p className="mb-3 text-xs uppercase tracking-wider text-[var(--accent)]">
          {guide.category}
        </p>

        <h1 className="text-4xl font-bold tracking-tight">
          {guide.title}
        </h1>

        <p className="mt-4 text-lg leading-7 text-[var(--muted)]">
          {guide.description}
        </p>
      </div>

      <div className="space-y-10">
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mb-4 border-b border-[var(--border)] pb-3 text-2xl font-semibold">
              {section.heading}
            </h2>

            <p className="leading-8 text-[var(--muted)]">
              {section.content}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-6">
        {previous ? (
          <Link
            href={`/guides/${previous.slug}`}
            className="rounded-lg border border-[var(--border)] p-4 hover:bg-[var(--surface)]"
          >
            <span className="flex items-center gap-2 text-xs text-[var(--muted)]">
              <ArrowLeft size={14} />
              Previous
            </span>
            <span className="mt-2 block text-sm font-semibold">
              {previous.title}
            </span>
          </Link>
        ) : <div />}

        {next ? (
          <Link
            href={`/guides/${next.slug}`}
            className="rounded-lg border border-[var(--border)] p-4 text-right hover:bg-[var(--surface)]"
          >
            <span className="flex items-center justify-end gap-2 text-xs text-[var(--muted)]">
              Next
              <ArrowRight size={14} />
            </span>
            <span className="mt-2 block text-sm font-semibold">
              {next.title}
            </span>
          </Link>
        ) : <div />}
      </div>
    </DocsLayout>
  );
}
