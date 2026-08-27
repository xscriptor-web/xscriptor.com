import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import rehypeHighlight from 'rehype-highlight';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';

const articlesBaseDir = path.join(process.cwd(), 'src/app/content/articulos');

function localeDir(locale: string): string {
  return path.join(articlesBaseDir, locale);
}

const FALLBACK_LOCALE = "es";
const SUPPORTED_LOCALES = ["es", "en", "de", "it", "fr"];

export interface ArticleMetadata {
    slug: string;
    title: string;
    description?: string;
    date: string;
    categories: string[];
    tags?: string[];
    keywords?: string[];
    excerpt?: string;
    readingTime: number;
    image?: string;
    author?: string;
    contentHtml?: string;
}

function toStringArray(value: unknown): string[] {
    if (!value) return [];
    if (Array.isArray(value)) return value.map(v => String(v).trim()).filter(Boolean);
    if (typeof value === 'string') return [value.trim()].filter(Boolean);
    return [];
}

function stripDuplicateLeadMeta(content: string, title?: string): string {
    const lines = content.split(/\r?\n/);

    // skip leading blank lines, then remove the first h1 (duplicate of page title)
    let i = 0;
    while (i < lines.length && !lines[i].trim()) i++;
    if (i < lines.length && /^#\s/.test(lines[i])) {
        lines.splice(i, 1);
        while (i < lines.length && !lines[i].trim()) lines.splice(i, 1);
    }

    // remove "Publicado por …" block
    while (i < lines.length && !lines[i].trim()) i++;
    if (i < lines.length && /^\*\*Publicado por\b/i.test(lines[i].trim())) {
        lines.splice(i, 1);
        while (i < lines.length && lines[i].trim()) lines.splice(i, 1);
        while (i < lines.length && !lines[i].trim()) lines.splice(i, 1);
    }

    return lines.join('\n').trim();
}

function readArticleFile(slug: string, locale: string): { content: string; locale: string } | null {
  const localesToTry = [locale, FALLBACK_LOCALE];
  for (const loc of localesToTry) {
    const fullPath = path.join(localeDir(loc), `${slug}.md`);
    if (fs.existsSync(fullPath)) {
      return { content: fs.readFileSync(fullPath, 'utf8'), locale: loc };
    }
  }
  return null;
}

function parseArticle(slug: string, fileContent: string): ArticleMetadata {
  const matterResult = matter(fileContent);

  const wordCount = matterResult.content.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  let excerpt = matterResult.data.excerpt || matterResult.data.description;
  if (!excerpt) {
    excerpt = matterResult.content
      .replace(/^#.*$/gm, '')
      .replace(/\n/g, ' ')
      .trim()
      .slice(0, 150) + '...';
  }

  const categories = toStringArray(matterResult.data.categories);
  const tags = toStringArray(matterResult.data.tags);
  const keywords = toStringArray(matterResult.data.keywords);

  return {
    slug,
    title: matterResult.data.title || slug,
    description: matterResult.data.description,
    date: matterResult.data.date || new Date().toISOString().split('T')[0],
    categories,
    tags,
    keywords,
    excerpt,
    readingTime,
    image: matterResult.data.image,
    author: matterResult.data.author,
  };
}

function getSlugsForLocale(locale: string): string[] {
  const dir = localeDir(locale);
  if (!fs.existsSync(dir)) return [];

  function walk(dirPath: string, base: string = ''): string[] {
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });
    const slugs: string[] = [];
    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      if (entry.isDirectory()) {
        slugs.push(...walk(fullPath, base ? `${base}/${entry.name}` : entry.name));
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        const slug = base ? `${base}/${entry.name.replace(/\.md$/, '')}` : entry.name.replace(/\.md$/, '');
        slugs.push(slug);
      }
    }
    return slugs;
  }

  return walk(dir);
}

function getAllSlugsWithFallback(locale: string): string[] {
  const localeSlugs = getSlugsForLocale(locale);
  if (locale === FALLBACK_LOCALE) return localeSlugs;
  const fallbackSlugs = getSlugsForLocale(FALLBACK_LOCALE);
  const slugSet = new Set([...localeSlugs, ...fallbackSlugs]);
  return Array.from(slugSet);
}

export function getSortedArticles(locale: string = FALLBACK_LOCALE): ArticleMetadata[] {
  const dir = localeDir(locale);
  if (!fs.existsSync(dir)) {
    if (locale === FALLBACK_LOCALE) return [];
    return getSortedArticles(FALLBACK_LOCALE);
  }

  const allArticles: ArticleMetadata[] = [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith('.md')) {
      const slug = entry.name.replace(/\.md$/, '');
      const fileContents = fs.readFileSync(path.join(dir, entry.name), 'utf8');
      allArticles.push(parseArticle(slug, fileContents));
    } else if (entry.isDirectory() && entry.name !== 'research') {
      const subDir = path.join(dir, entry.name);
      const subFiles = fs.readdirSync(subDir).filter(f => f.endsWith('.md'));
      for (const subFile of subFiles) {
        const slug = `${entry.name}/${subFile.replace(/\.md$/, '')}`;
        const fileContents = fs.readFileSync(path.join(subDir, subFile), 'utf8');
        allArticles.push(parseArticle(slug, fileContents));
      }
    }
  }

  return allArticles.sort((a, b) => {
    if (a.date < b.date) return 1;
    if (a.date > b.date) return -1;
    return 0;
  });
}

export function getAllArticleSlugs(locale: string = FALLBACK_LOCALE): { params: { slug: string } }[] {
  const slugs = getAllSlugsWithFallback(locale);
  return slugs.map(slug => ({ params: { slug } }));
}

export async function getArticleData(slug: string, locale: string = FALLBACK_LOCALE): Promise<ArticleMetadata | null> {
  const result = readArticleFile(slug, locale);
  if (!result) return null;

  const matterResult = matter(result.content);

  const cleanMarkdown = stripDuplicateLeadMeta(
    matterResult.content,
    matterResult.data.title
  );

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype)
    .use(rehypeKatex)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(cleanMarkdown);
  let contentHtml = processedContent.toString();

  // Convert single newlines inside text blocks to <br> so bullets
  // separated by one line break render with actual line breaks
  contentHtml = contentHtml.replace(
    /<(p|h[1-6]|blockquote|li|div)(\s[^>]*)?>([\s\S]*?)<\/\1>/g,
    (match, tag, attrs, inner) => {
      if (attrs?.includes("katex")) return match;
      if (/<(pre|code)\b/i.test(inner)) return match;
      return `<${tag}${attrs || ""}>${inner.replace(/\n/g, "<br>\n")}</${tag}>`;
    },
  );

  // Wrap tables in a responsive scroll container
  contentHtml = contentHtml.replace(
    /(<table[\s\S]*?<\/table>)/g,
    '<div class="table-wrapper">$1</div>',
  );

  const wordCount = cleanMarkdown.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  const categories = toStringArray(matterResult.data.categories);
  const tags = toStringArray(matterResult.data.tags);
  const keywords = toStringArray(matterResult.data.keywords);

  return {
    slug,
    title: matterResult.data.title || slug,
    description: matterResult.data.description,
    date: matterResult.data.date || new Date().toISOString().split('T')[0],
    categories,
    tags,
    keywords,
    excerpt: matterResult.data.excerpt || matterResult.data.description,
    readingTime,
    image: matterResult.data.image,
    author: matterResult.data.author,
    contentHtml,
  };
}

export function getArticlesByCategory(category: string, locale: string = FALLBACK_LOCALE): ArticleMetadata[] {
  const allArticles = getSortedArticles(locale);
  return allArticles.filter(article =>
    article.categories.some(cat =>
      cat.toLowerCase() === category.toLowerCase()
    )
  );
}
