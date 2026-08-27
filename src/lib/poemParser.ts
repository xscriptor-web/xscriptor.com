import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface PoemData {
  id: string;
  title: string;
  content: string;
  book: string;
  bookIndex: number;
}

const BOOKS = [
  "boulevard",
  "asintota",
  "primavera-en-el-desierto",
  "la-danza-de-las-amapolas",
  "colaterales",
  "cielos-de-alquitran",
] as const;

const LOCALE_FILES: Record<string, Record<string, string>> = {
  "cielos-de-alquitran": {
    es: "cielos-de-alquitran.mdx",
    en: "en.mdx",
    de: "de.mdx",
    it: "it.mdx",
    fr: "fr.mdx",
  },
};

function isVerseBlock(lines: string[]): boolean {
  if (lines.length < 2) return false;
  const avgLen = lines.reduce((s, l) => s + l.trim().length, 0) / lines.length;
  return avgLen < 60;
}

const PROSE_BOOKS = new Set(["colaterales"]);
const PROSE_CONTENT_MAX = 600;

function extractProseTitle(block: string): string {
  const words = block.split(/\s+/).filter(Boolean);
  return words.slice(0, 6).join(" ") + (words.length > 6 ? "…" : "");
}

function extractTitle(lines: string[], block: string): string {
  const first = lines[0]?.trim();
  if (first && first.length < 60 && !first.endsWith(".") && first === first.trim()) {
    if (/^[A-ZÁÉÍÓÚÑ\s]{2,}$/.test(first) || (first.length < 50 && first.split(" ").length < 8)) {
      return first;
    }
  }
  const words = block.split(/\s+/).filter(Boolean);
  return words.length > 0 ? words.slice(0, 5).join(" ") + (words.length > 5 ? "…" : "") : "Sin título";
}

function extractPoemsFromText(rawText: string, book: string, bookIndex: number): PoemData[] {
  const text = rawText
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => !l.startsWith("!["))
    .join("\n");

  const blocks = text
    .split(/\n{3,}/)
    .map((b) => b.trim())
    .filter((b) => {
      if (b.length < 20) return false;
      const lines = b.split("\n").filter((l) => l.trim().length > 0);
      return lines.length >= 2;
    });

  const poems: PoemData[] = [];
  let counter = 0;
  const allowProse = PROSE_BOOKS.has(book);

  for (const block of blocks) {
    const lines = block.split("\n").filter((l) => l.trim().length > 0);
    const isVerse = isVerseBlock(lines);
    if (!isVerse && !allowProse) continue;

    counter++;

    let title: string;
    let content: string;

    if (isVerse) {
      title = extractTitle(lines, block);
      const contentLines = lines[0]?.trim() === title ? lines.slice(1) : lines;
      content = contentLines.join("\n");
    } else {
      title = extractProseTitle(block);
      content = block.slice(0, PROSE_CONTENT_MAX);
    }

    if (!content.trim()) continue;

    poems.push({
      id: `${book}-${counter}`,
      title,
      content,
      book,
      bookIndex,
    });
  }

  return poems;
}

export function getAllPoems(locale: string): PoemData[] {
  const allPoems: PoemData[] = [];
  const validLocales = ["es", "en", "de", "it", "fr"];
  const currentLocale = validLocales.includes(locale) ? locale : "es";

  BOOKS.forEach((book, bookIndex) => {
    const contentDir = path.join(process.cwd(), "src/app/content", book);
    if (!fs.existsSync(contentDir)) return;

    const localeFiles = LOCALE_FILES[book];
    let filePath: string | null = null;

    if (localeFiles) {
      const localeFile = localeFiles[currentLocale] ?? localeFiles.es;
      const p = path.join(contentDir, localeFile);
      if (fs.existsSync(p)) {
        filePath = p;
      }
    } else {
      const p = path.join(contentDir, `${currentLocale}.mdx`);
      if (fs.existsSync(p)) {
        filePath = p;
      } else {
        const fallback = path.join(contentDir, "es.mdx");
        if (fs.existsSync(fallback)) {
          filePath = fallback;
        }
      }
    }

    if (!filePath) return;

    const rawText = fs.readFileSync(filePath, "utf-8");
    const poems = extractPoemsFromText(rawText, book, bookIndex);
    allPoems.push(...poems);
  });

  const articlesDir = path.join(process.cwd(), "src/app/content/articulos", currentLocale);
  if (fs.existsSync(articlesDir)) {
    const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".md"));
    files.forEach((file) => {
      const raw = fs.readFileSync(path.join(articlesDir, file), "utf-8");
      const { data, content } = matter(raw);
      const articleTitle = (data.title as string) || file.replace(/\.md$/, "");
      const slug = file.replace(/\.md$/, "");

      const clean = content
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => !l.startsWith("!["))
        .filter((l) => !/^#/.test(l))
        .join("\n");

      const blocks = clean
        .split(/\n{2,}/)
        .map((b) => b.trim())
        .filter((b) => b.length > 30);

      blocks.forEach((block, i) => {
        const lines = block.split("\n").filter((l) => l.length > 0);
        const firstLine = lines[0]?.trim() || "";
        const title =
          firstLine.length < 80 && !firstLine.endsWith(".") && !/^[:;]/.test(firstLine)
            ? `${articleTitle} — ${firstLine}`
            : `${articleTitle} (${i + 1})`;
        const contentLines = firstLine === lines[0]?.trim() && lines.length > 1 ? lines.slice(1) : lines;

        allPoems.push({
          id: `blog-${slug}-${i}`,
          title,
          content: contentLines.join("\n").slice(0, 600),
          book: "blog",
          bookIndex: 6,
        });
      });
    });
  }

  return allPoems;
}
