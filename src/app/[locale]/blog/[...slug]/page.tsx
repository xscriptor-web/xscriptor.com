import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getArticleData, getAllArticleSlugs } from '@/app/lib/articles';
import type { Metadata } from 'next';
import enMessages from "../../../../../messages/en.json";
import esMessages from "../../../../../messages/es.json";
import deMessages from "../../../../../messages/de.json";
import itMessages from "../../../../../messages/it.json";
import frMessages from "../../../../../messages/fr.json";
import { getMsg } from "@/app/lib/i18n-utils";
import XBlogDecrypt from "@/app/components/xcomponents/xblogdecrypt/XBlogDecrypt";

const allMessages = { en: enMessages, es: esMessages, de: deMessages, it: itMessages, fr: frMessages } as const;

interface ArticlePageProps {
    params: Promise<{ locale: string; slug: string[] }>;
}

export async function generateStaticParams() {
    const slugs = getAllArticleSlugs().map(({ params }) => params.slug);
    return ["en", "es", "de", "it", "fr"].flatMap((locale) =>
        slugs.map((slug) => ({ locale, slug: slug.split('/') }))
    );
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
    const { locale, slug } = await params;
    const slugPath = Array.isArray(slug) ? slug.join('/') : slug;
    const article = await getArticleData(slugPath, locale);
    if (!article) return { title: 'Article not found' };
    return {
        title: article.title,
        description: article.description || article.excerpt,
        openGraph: { locale: locale === "es" ? "es_ES" : locale === "en" ? "en_US" : locale === "de" ? "de_DE" : locale === "it" ? "it_IT" : "fr_FR" },
    };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
    const { locale, slug } = await params;
    const slugPath = Array.isArray(slug) ? slug.join('/') : slug;
    const msgs = allMessages[locale as keyof typeof allMessages] ?? allMessages.en;
    const article = await getArticleData(slugPath, locale);
    if (!article) notFound();

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString(
            locale === "de" ? "de-DE" : locale === "it" ? "it-IT" : locale === "fr" ? "fr-FR" : locale === "en" ? "en-US" : "es-ES",
            { year: 'numeric', month: 'long', day: 'numeric' }
        );
    };

    const uniqueItems = (items: string[]) => {
        const seen = new Set<string>();
        return items.filter((item) => {
            const key = item.trim().toLowerCase();
            if (!key || seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    };

    const categories = uniqueItems(article.categories || []);
    const keywords = uniqueItems(
        article.keywords?.length ? article.keywords : (article.tags?.length ? article.tags : [])
    );
    const readingTimeLabel = getMsg(msgs, "BlogPage.readingTime").replace("{minutes}", String(article.readingTime));

    return (
        <div>
            <article className="max-w-3xl mx-auto px-4 py-12">
                <nav className="mb-8 text-sm">
                    <Link href={`/${locale}/blog`} className="opacity-70 hover:opacity-100 transition-opacity">
                        {getMsg(msgs, "BlogPage.back")}
                    </Link>
                </nav>

                <XBlogDecrypt
                    title={article.title}
                    contentHtml={article.contentHtml || ''}
                    image={article.image}
                    author={article.author ? getMsg(msgs, "BlogPage.by").replace("{author}", article.author) : undefined}
                    date={article.date ? formatDate(article.date) : undefined}
                    isoDate={article.date}
                    categories={categories}
                    keywords={keywords}
                    readingTime={readingTimeLabel}
                    speed={10}
                />

                <footer className="mt-12 pt-8 border-t border-[var(--border)]">
                    <Link href={`/${locale}/blog`} className="text-[var(--accent)] hover:opacity-80 transition-opacity">
                        {getMsg(msgs, "BlogPage.back")}
                    </Link>
                </footer>
            </article>
        </div>
    );
}
