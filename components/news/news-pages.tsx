"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { displayTitle } from "@/lib/news/format";
import { newsImageSrc } from "@/lib/news/image-src";
import type { Category, NewsImage, NewsPost } from "@/lib/news/types";
import { SiteHeader } from "@/components/site/site-header";
import { useSite } from "@/components/site/language-provider";
import { NewsBody, NewsEmpty, NewsLayout, NewsMeta, ShareButtons } from "./news-ui";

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
          <div className="container">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <p className="eyebrow">{t.news.label}</p>
              <h1 className="display-1">{t.news.pageTitle}</h1>
              <p className="lead">{t.news.pageText}</p>
            </div>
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
            {shown.length ? <NewsLayout key={filter} posts={shown} /> : <NewsEmpty />}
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
        <section className={`page-top ${post.images.length ? "has-gallery" : ""}`}>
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
        <section className="section section-cream article-section" style={{ paddingTop: 0 }}>
          <div className="container">
            {post.images.length > 0 && <ArticleGallery images={post.images} title={title} />}
            <article className="article">
              {post.body.length > 0 && (
                <div className="article-body" lang={post.lang}>
                  <NewsBody segments={post.body} />
                </div>
              )}
              <ShareButtons post={post} />
            </article>
          </div>
        </section>
      </main>
    </>
  );
}

/** Photo grid; any photo opens full-size in a lightbox (arrow keys or buttons to move, Esc closes). */
function ArticleGallery({ images, title }: { images: NewsImage[]; title: string }) {
  const { t } = useSite();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const count = images.length;
  const alt = (index: number) => `${title} — ${index + 1}/${count}`;

  const show = (index: number) => {
    setOpen(index);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = useCallback((delta: number) => setOpen((i) => (i === null ? i : (i + delta + count) % count)), [count]);

  useEffect(() => {
    if (open === null || count < 2) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, count, step]);

  const galleryClass = ["article-gallery", count > 1 ? "has-many" : "", count > 1 && count % 2 ? "is-odd" : ""].join(" ");

  return (
    <>
      <div className={galleryClass}>
        {images.map((image, index) => (
          <figure key={image.key} style={{ aspectRatio: `${image.width} / ${image.height}` }}>
            <button
              type="button"
              className="gallery-open"
              onClick={() => show(index)}
              aria-label={`${t.news.openPhoto}: ${alt(index)}`}
            >
              <Image
                src={newsImageSrc(image)}
                alt=""
                fill
                priority={index === 0}
                sizes={index === 0 || count === 1 ? "(min-width: 1000px) 980px, 100vw" : "(min-width: 1000px) 490px, 50vw"}
                style={{ objectFit: "cover" }}
              />
              <span className="gallery-zoom" aria-hidden="true">
                <Expand size={16} />
              </span>
            </button>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={title}
        onClose={() => setOpen(null)}
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {open !== null && (
          <>
            <div className="lightbox-frame" onClick={(event) => event.target === event.currentTarget && close()}>
              <Image key={images[open].key} src={newsImageSrc(images[open])} alt={alt(open)} fill sizes="100vw" />
            </div>
            <button type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label={t.news.closePhoto}>
              <X size={22} aria-hidden="true" />
            </button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox-btn lightbox-prev" onClick={() => step(-1)} aria-label={t.news.prevPhoto}>
                  <ChevronLeft size={24} aria-hidden="true" />
                </button>
                <button type="button" className="lightbox-btn lightbox-next" onClick={() => step(1)} aria-label={t.news.nextPhoto}>
                  <ChevronRight size={24} aria-hidden="true" />
                </button>
                <p className="lightbox-count" aria-live="polite">
                  {open + 1} / {count}
                </p>
              </>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
