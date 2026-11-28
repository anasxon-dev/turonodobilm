"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pin, Play, Send, Share2 } from "lucide-react";
import logo from "@/public/images/turon-logo.webp";
import { newsImageSrc } from "@/lib/news/image-src";
import type { NewsPost, Segment } from "@/lib/news/types";
import type { Language } from "@/lib/site-data";
import { officialContact } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

// Own month names: browsers ship different Intl data for Uzbek (some print "M11"),
// which would also make server and client HTML differ.
const MONTHS: Record<Language, string[]> = {
  uz: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
  ru: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

export function formatDate(unix: number, lang: Language) {
  // Asia/Tashkent is UTC+5 all year (no DST).
  const date = new Date((unix + 5 * 3600) * 1000);
  const day = date.getUTCDate();
  const month = MONTHS[lang][date.getUTCMonth()];
  const year = date.getUTCFullYear();
  if (lang === "uz") return `${day}-${month}, ${year}`;
  if (lang === "ru") return `${day} ${month} ${year}`;
  return `${day} ${month} ${year}`;
}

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

export function NewsCard({ post, priority = false }: { post: NewsPost; priority?: boolean }) {
  const cover = post.images[0];
  return (
    <article className="news-card">
      <div className={`news-card-photo ${cover ? "" : "is-empty"}`}>
        {cover ? (
          <Image
            src={newsImageSrc(cover)}
            alt=""
            fill
            sizes="(min-width: 1040px) 33vw, (min-width: 720px) 50vw, 92vw"
            priority={priority}
          />
        ) : (
          <Image src={logo} alt="" width={72} height={72} />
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
        <h3 lang={post.lang}>
          <Link href={`/yangiliklar/${post.id}`}>{post.title}</Link>
        </h3>
        {post.excerpt && <p lang={post.lang}>{post.excerpt}</p>}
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
        <div className="news-grid">
          {posts.map((post, index) => (
            <Reveal key={post.id} delay={index * 100}>
              <NewsCard post={post} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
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
        await navigator.share({ title: post.title, url });
        return;
      } catch {
        // user cancelled — fall through to copy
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
