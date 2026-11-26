import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogArticleScreen } from "@/pages/blog-article-screen";
import { getBlogArticleBySlug } from "@/data/blog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  try {
    const { slug } = await params;
    const article = await getBlogArticleBySlug(slug);

    if (!article) {
      return {
        title: "Article Not Found",
      };
    }

    const keywords = article.keywords || [
      article.category,
      "secure pastebin",
      "encrypted pastebin",
      "code sharing",
      "developer tools",
    ];
    const isoPublished = article.isoDate || new Date(article.publishedAt).toISOString();

    return {
      title: article.title,
      description: article.excerpt,
      keywords,
      alternates: {
        canonical: `https://ipasteit.bond/blog/${article.slug}`,
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
      openGraph: {
        title: `${article.title} | IPasteIt`,
        description: article.excerpt,
        type: "article",
        publishedTime: isoPublished,
        authors: [article.author.name],
        url: `https://ipasteit.bond/blog/${article.slug}`,
        siteName: "IPasteIt",
        images: [
          {
            url: "https://ipasteit.bond/og-image.png",
            width: 1200,
            height: 630,
            alt: article.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: article.title,
        description: article.excerpt,
        images: ["https://ipasteit.bond/og-image.png"],
      },
    };
  } catch {
    return {
      title: "Blog Article",
    };
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  try {
    const { slug } = await params;
    const article = await getBlogArticleBySlug(slug);

    if (!article) {
      notFound();
    }

    const isoPublished = article.isoDate || new Date(article.publishedAt).toISOString();
    const isoModified = article.updatedAt
      ? new Date(article.updatedAt).toISOString()
      : isoPublished;

    const schemas: any[] = [
      {
        "@type": "TechArticle",
        "@id": `https://ipasteit.bond/blog/${article.slug}#article`,
        headline: article.title,
        description: article.excerpt,
        url: `https://ipasteit.bond/blog/${article.slug}`,
        datePublished: isoPublished,
        dateModified: isoModified,
        articleSection: article.category,
        keywords: article.keywords?.join(", "),
        author: {
          "@type": "Person",
          name: article.author.name,
          jobTitle: article.author.role,
          url: "https://ipasteit.bond/about",
        },
        publisher: {
          "@type": "Organization",
          name: "IPasteIt",
          url: "https://ipasteit.bond",
          logo: {
            "@type": "ImageObject",
            url: "https://ipasteit.bond/icon-512.png",
          },
        },
        image: "https://ipasteit.bond/og-image.png",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://ipasteit.bond/blog/${article.slug}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://ipasteit.bond",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "https://ipasteit.bond/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: `https://ipasteit.bond/blog/${article.slug}`,
          },
        ],
      },
    ];

    if (article.faqs && article.faqs.length > 0) {
      schemas.push({
        "@type": "FAQPage",
        "@id": `https://ipasteit.bond/blog/${article.slug}#faq`,
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      });
    }

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": schemas,
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <BlogArticleScreen article={article} />
      </>
    );
  } catch {
    notFound();
  }
}
