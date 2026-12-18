
import fs from "node:fs/promises";
import path from "node:path";
import { guides as defaultGuides } from "./guides";

const directory = path.join(process.cwd(), "content", "guides");

export type StoredGuide = {
  slug: string;
  title: string;
  category: string;
  description: string;
  content: string;
};

export async function getStoredGuides(): Promise<StoredGuide[]> {
  await fs.mkdir(directory, { recursive: true });

  const files = await fs.readdir(directory);
  const results: StoredGuide[] = [];

  for (const file of files.filter((f) => f.endsWith(".md"))) {
    const slug = file.slice(0, -3);
    const raw = await fs.readFile(path.join(directory, file), "utf8");

    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

    if (!match) continue;

    const metadata = Object.fromEntries(
      match[1].split(/\r?\n/).map((line) => {
        const index = line.indexOf(":");
        return index < 0
          ? ["", ""]
          : [
              line.slice(0, index).trim(),
              line.slice(index + 1).trim()
            ];
      }).filter(([key]) => key)
    );

    results.push({
      slug,
      title: metadata.title || slug,
      category: metadata.category || "Basics",
      description: metadata.description || "",
      content: match[2]
    });
  }

  return results;
}

export async function getAllGuides() {
  const stored = await getStoredGuides();

  const converted = stored.map((guide) => ({
    ...guide,
    sections: guide.content
      .split(/^## /m)
      .filter(Boolean)
      .map((section) => {
        const newline = section.indexOf("\n");
        return {
          heading: newline < 0 ? section : section.slice(0, newline).trim(),
          content: newline < 0 ? "" : section.slice(newline + 1).trim()
        };
      })
  }));

  return [
    ...defaultGuides.filter(
      (guide) => !stored.some((item) => item.slug === guide.slug)
    ),
    ...converted
  ];
}

export async function saveStoredGuide(guide: StoredGuide) {
  await fs.mkdir(directory, { recursive: true });

  const safeSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(guide.slug);

  if (!safeSlug) {
    throw new Error("Invalid guide URL.");
  }

  const metadata = [
    `title: ${guide.title.replace(/[\r\n]/g, " ")}`,
    `category: ${guide.category.replace(/[\r\n]/g, " ")}`,
    `description: ${guide.description.replace(/[\r\n]/g, " ")}`
  ].join("\n");

  const content = `---\n${metadata}\n---\n${guide.content}`;

  await fs.writeFile(
    path.join(directory, `${guide.slug}.md`),
    content,
    "utf8"
  );
}

export async function deleteStoredGuide(slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Invalid guide URL.");
  }

  await fs.unlink(path.join(directory, `${slug}.md`));
}
