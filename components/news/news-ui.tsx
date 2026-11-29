"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pin, Play, Send, Share2 } from "lucide-react";
import logo from "@/public/images/turon-logo.webp";
import { displayTitle, formatDate } from "@/lib/news/format";
import { newsImageSrc } from "@/lib/news/image-src";
import type { NewsPost, Segment } from "@/lib/news/types";
import { officialContact } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

export { formatDate };

/** Renders Telegram-formatted text as React elements only (no raw HTML). */
export function NewsBody({ segments }: { segments: Segment[] }) {
  return (
    <>
      {segments.map((segment, index) => {
        let node: ReactNode = segment.text;
        if (segment.code) node = <code>{node}</code>;
        if (segment.pre) node = <pre>{node}</pre>;
        if (segment.bold) node = <strong>{node}</strong>;
        if (segment.italic) node = <em>{node}</em>;
        if (segment.underline) node = <u>{node}</u>;
        if (segment.strike) node = <s>{node}</s>;
        if (segment.href)
          node = (
            <a href={segment.href} target="_blank" rel="noopener noreferrer nofollow ugc">
              {node}
            </a>
          );
        if (segment.spoiler)
          node = (
            <span className="spoiler" tabIndex={0}>
              {node}
            </span>
          );
        if (segment.quote) node = <blockquote>{node}</blockquote>;
        return <span key={index}>{node}</span>;
      })}
    </>
  );
}

export function NewsMeta({ post, dark = false }: { post: NewsPost; dark?: boolean }) {
  const { lang, t } = useSite();
  return (
    <div className="news-meta">
      {post.pinned && (
        <span className="tag tag-pin">
          <Pin size={12} aria-hidden="true" /> {t.news.pinned}
        </span>
      )}
      {post.categories.map((category) => (
        <span key={category} className="tag">
          {t.news.categories[category]}
        </span>
      ))}
      <time dateTime={new Date(post.date * 1000).toISOString()}>{formatDate(post.date, lang)}</time>
      {post.lang !== lang && (
        <span className={`tag tag-lang ${dark ? "is-dark" : ""}`} lang={post.lang}>
          {t.news.langNames[post.lang]}
        </span>
      )}
    </div>
  );
}

/** One post. `featured` makes the large, side-by-side card used for the newest post. */
export function NewsCard({
  post,
  priority = false,
  featured = false,
}: {
  post: NewsPost;
  priority?: boolean;
  featured?: boolean;
}) {
  const { lang, t } = useSite();
  const cover = post.images[0];
  const more = post.images.length - 1;
  // Square or tall pictures (posters, announcements) are shown whole on a blurred copy of
  // themselves instead of being cropped, so no text on them gets cut off.
  const whole = cover ? cover.height >= cover.width * 0.9 : false;
  const sizes = featured ? "(min-width: 860px) 55vw, 92vw" : "(min-width: 1040px) 33vw, (min-width: 720px) 50vw, 92vw";
  return (
    <article className={`news-card ${featured ? "is-featured" : ""}`}>
      <div className={`news-card-photo ${cover ? "" : "is-empty"} ${whole ? "is-whole" : ""}`}>
        {cover && whole && (
          <Image className="photo-backdrop" src={newsImageSrc(cover)} alt="" fill sizes={sizes} aria-hidden="true" />
        )}
        {cover ? (
          <Image className="photo-main" src={newsImageSrc(cover)} alt="" fill sizes={sizes} priority={priority} />
        ) : (
          <Image src={logo} alt="" width={72} height={72} />
        )}
        {more > 0 && (
          <span className="photo-count" aria-hidden="true">
            +{more}
          </span>
        )}
        {post.hasVideo && (
          <span className="video-badge" aria-hidden="true">
            <span>
              <Play size={24} fill="currentColor" />
            </span>
          </span>
        )}
      </div>
      <div className="news-card-body">
        <NewsMeta post={post} />
        <h3 lang={post.title ? post.lang : lang}>
          <Link href={`/yangiliklar/${post.id}`}>{displayTitle(post, lang)}</Link>
        </h3>
        {post.excerpt && <p lang={post.lang}>{post.excerpt}</p>}
        <span className="news-more" aria-hidden="true">
          {t.news.readMore} <ArrowRight size={15} />
        </span>
      </div>
    </article>
  );
}

/** Home page block: latest posts. Hidden when there are none. */
export function LatestNews({ posts }: { posts: NewsPost[] }) {
  const { t } = useSite();
  if (!posts.length) return null;
  return (
    <section id="yangiliklar" className="section section-paper" aria-labelledby="news-title">
      <div className="container">
        <Reveal className="news-head">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">{t.news.label}</p>
            <h2 id="news-title" className="display-2">
              {t.news.title}
            </h2>
          </div>
          <Link className="btn btn-outline" href="/yangiliklar">
            {t.news.all} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </Reveal>
        <NewsLayout posts={posts} />
      </div>
    </section>
  );
}

/** Newest post as a large featured card, the rest in a grid below it. */
export function NewsLayout({ posts }: { posts: NewsPost[] }) {
  const [first, ...rest] = posts;
  if (!first) return null;
  return (
    <div className="news-layout">
      <Reveal>
        <NewsCard post={first} featured priority />
      </Reveal>
      {rest.length > 0 && (
        <div className={`news-grid ${rest.length === 2 ? "is-pair" : ""}`}>
          {rest.map((post, index) => (
            <Reveal key={post.id} delay={(index % 3) * 80}>
              <NewsCard post={post} priority={index < 2} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

export function NewsEmpty() {
  const { t } = useSite();
  return (
    <div className="news-empty">
      <p>{t.news.empty}</p>
      <a className="btn btn-dark" href={officialContact.telegram} target="_blank" rel="noreferrer">
        <Send size={17} aria-hidden="true" /> {t.news.emptyAction}
      </a>
    </div>
  );
}

export function ShareButtons({ post }: { post: NewsPost }) {
  const { t } = useSite();
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title || t.news.untitled, url });
        return;
      } catch (error) {
        // The person closed the share sheet: do nothing.
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}`, "_blank", "noopener");
    }
  }

  return (
    <div className="article-actions">
      <a className="btn btn-dark" href={post.telegramUrl} target="_blank" rel="noreferrer">
        <Send size={17} aria-hidden="true" /> {post.hasVideo ? t.news.video : t.news.viewTelegram}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <button type="button" className="btn btn-outline" onClick={share}>
        <Share2 size={17} aria-hidden="true" /> {copied ? t.news.copied : t.news.share}
      </button>
      <span className="sr-only" role="status">
        {copied ? t.news.copied : ""}
      </span>
    </div>
  );
}
