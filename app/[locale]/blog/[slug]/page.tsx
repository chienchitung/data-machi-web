import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { SiteHeader } from "../../../header";
import { SiteFooter } from "../../../footer";
import { getAllPosts, getPostBySlug, extractHeadings, estimateReadingMinutes, slugify } from "../../../../lib/blog";
import { BlogToc } from "./toc";
import { ToTopButton } from "./to-top";
import { BlogShare } from "./share";
import { BlogSidebarCTA } from "./sidebar-cta";
import { TrendChart } from "../chart";
import { Summary } from "../summary";
import { ChoiceFlow, Contrast, DotGrids, GapBars, Stages, TimeBars, Timeline } from "../figures";
import { locales, localeHref, asLocale } from "../../../i18n";

function getNodeText(node: React.ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getNodeText).join("");
  if (typeof node === "object" && "props" in node) {
    const element = node as React.ReactElement<{ children?: React.ReactNode }>;
    return getNodeText(element.props.children);
  }
  return "";
}

const copy = {
  zh: { back: "所有文章", readingMinutes: (n: number) => `${n} 分鐘閱讀`, author: "Data Machi 團隊", authorRole: "內容製作" },
  en: { back: "All articles", readingMinutes: (n: number) => `${n} min read`, author: "Data Machi Team", authorRole: "Content" },
} as const;

export function generateStaticParams() {
  return locales.flatMap((locale) => getAllPosts(locale).map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const post = getPostBySlug(locale, slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      url: `https://www.data-machi.com/${locale}/blog/${post.slug}`,
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const t = copy[locale];
  const post = getPostBySlug(locale, slug);
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const readingMinutes = estimateReadingMinutes(post.content, locale);
  const postUrl = `https://www.data-machi.com/${locale}/blog/${post.slug}`;

  const mdxComponents = {
    a: ({ href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
      const isExternal = !!href && /^https?:\/\//.test(href) && !href.includes("data-machi.com");
      return (
        <a
          href={href}
          {...props}
          {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        />
      );
    },
    table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
      <div className="table-scroll">
        <table {...props} />
      </div>
    ),
    h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h2 id={slugify(getNodeText(children))} {...props}>
        {children}
      </h2>
    ),
    h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h3 id={slugify(getNodeText(children))} {...props}>
        {children}
      </h3>
    ),
    TrendChart: (props: React.ComponentProps<typeof TrendChart>) => <TrendChart {...props} locale={locale} />,
    Summary,
    ChoiceFlow,
    Contrast,
    DotGrids,
    GapBars,
    Stages,
    TimeBars,
    Timeline,
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: "Data Machi" },
    publisher: { "@type": "Organization", name: "Data Machi" },
    mainEntityOfPage: postUrl,
  };

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader locale={locale} />

      <article className="policy-section section-shell">
        <div className="blog-topbar">
          <a className="blog-back-top" href={localeHref(locale, "/blog")}>
            <span className="blog-back-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 19-7-7 7-7" />
                <path d="M19 12H5" />
              </svg>
            </span>
            {t.back}
          </a>
        </div>

        <div className="policy-header blog-post-header">
          <div className="blog-post-meta">
            <span className="section-kicker">{post.tag}</span>
            <span className="meta-dot">/</span>
            <time dateTime={post.date}>{post.date}</time>
          </div>
          <h1>{post.title}</h1>
          <p className="blog-read-time">{t.readingMinutes(readingMinutes)}</p>
        </div>

        <div className="blog-byline-row">
          <div className="blog-author">
            <span className="blog-author-avatar" aria-hidden="true">D</span>
            <div className="blog-author-copy">
              <strong>{t.author}</strong>
              <span>{t.authorRole}</span>
            </div>
          </div>
          <BlogShare title={post.title} url={postUrl} locale={locale} />
        </div>

        <div className="blog-article-grid">
          <div className="policy-body blog-body">
            <MDXRemote
              source={post.content}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              components={mdxComponents}
            />
          </div>

          <aside className="blog-sidebar">
            <BlogToc headings={headings} locale={locale} />
            <BlogSidebarCTA locale={locale} />
          </aside>
        </div>
      </article>

      <ToTopButton label={locale === "zh" ? "回到頂端" : "Back to top"} />
      <SiteFooter locale={locale} />
    </main>
  );
}
