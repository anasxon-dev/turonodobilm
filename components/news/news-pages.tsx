"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { displayTitle } from "@/lib/news/format";
import { newsImageSrc } from "@/lib/news/image-src";
import type { Category, NewsPost } from "@/lib/news/types";
import { SiteHeader } from "@/components/site/site-header";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";
import { NewsBody, NewsCard, NewsEmpty, NewsMeta, ShareButtons } from "./news-ui";

export function NewsIndex({ posts }: { posts: NewsPost[] }) {
  const { t } = useSite();
  const [filter, setFilter] = useState<Category | "all">("all");
  const categories = (["tadbir", "natija", "elon"] as Category[]).filter((c) => posts.some((p) => p.categories.includes(c)));
  const shown = filter === "all" ? posts : posts.filter((p) => p.categories.includes(filter));

  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="page-top">
          <div className="container section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">{t.news.label}</p>
            <h1 className="display-1">{t.news.pageTitle}</h1>
            <p className="lead">{t.news.pageText}</p>
          </div>
        </section>
        <section className="section section-cream" style={{ paddingTop: 48 }}>
          <div className="container">
            {categories.length > 0 && (
              <div className="filter-row" role="group" aria-label={t.news.label}>
                <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
                  {t.news.filterAll}
                </button>
                {categories.map((category) => (
                  <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
                    {t.news.categories[category]}
                  </button>
                ))}
              </div>
            )}
            {shown.length ? (
              <div className="news-grid">
                {shown.map((post, index) => (
                  <Reveal key={post.id} delay={(index % 3) * 80}>
                    <NewsCard post={post} priority={index < 2} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <NewsEmpty />
            )}
          </div>
        </section>
      </main>
    </>
  );
}

export function NewsArticle({ post }: { post: NewsPost }) {
  const { lang, t } = useSite();
  const title = displayTitle(post, lang);
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="page-top">
          <div className="container article article-head">
            <Link className="back-link" href="/yangiliklar">
              <ArrowLeft size={16} aria-hidden="true" /> {t.news.backToList}
            </Link>
            <NewsMeta post={post} dark />
            <h1 className="display-2" lang={post.title ? post.lang : lang}>
              {title}
            </h1>
          </div>
        </section>
        <section className="section section-cream" style={{ paddingTop: 0 }}>
          <div className="container">
            {post.images.length > 0 && (
              <div className={`article-gallery ${post.images.length > 1 ? "has-many" : ""} ${post.images.length % 2 ? "is-odd" : ""}`}>
                {post.images.map((image, index) => (
                  <figure key={image.key} style={{ aspectRatio: `${image.width} / ${image.height}` }}>
                    <Image
                      src={newsImageSrc(image)}
                      alt={`${title} — ${index + 1}/${post.images.length}`}
                      fill
                      priority={index === 0}
                      sizes={index === 0 ? "(min-width: 1000px) 980px, 100vw" : "(min-width: 1000px) 490px, 50vw"}
                      style={{ objectFit: "cover" }}
                    />
                  </figure>
                ))}
              </div>
            )}
            <article className="article">
              <div className="article-body" lang={post.lang}>
                <NewsBody segments={post.body} />
              </div>
              <ShareButtons post={post} />
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
