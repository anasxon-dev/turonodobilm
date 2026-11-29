"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { displayTitle, formatDate } from "@/lib/news/format";
import type { NewsPost } from "@/lib/news/types";
import { officialContact, schoolImages } from "@/lib/site-data";
import { useSite } from "@/components/site/language-provider";

/** The newest post, shown as a pill at the top of the hero so first-time visitors find the news. */
export type HeroNews = { post: NewsPost; fresh: boolean };

export function Hero({ latest }: { latest?: HeroNews }) {
  const { lang, t } = useSite();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        <Image
          src={schoolImages.students}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          placeholder="blur"
          className="hero-image"
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-inner">
        {latest && (
          <Link className="hero-news" href={`/yangiliklar/${latest.post.id}`}>
            <span className={`hero-news-badge ${latest.fresh ? "is-fresh" : ""}`}>
              {latest.fresh && <span className="hero-news-dot" aria-hidden="true" />}
              {latest.fresh ? t.news.fresh : t.news.latest}
            </span>
            <span className="hero-news-text">
              <span className="hero-news-date">{formatDate(latest.post.date, lang)}</span>
              <span className="hero-news-title" lang={latest.post.title ? latest.post.lang : lang}>
                {displayTitle(latest.post, lang)}
              </span>
            </span>
            <ArrowRight className="hero-news-arrow" size={16} aria-hidden="true" />
          </Link>
        )}
        <p className="eyebrow hero-eyebrow">{t.hero.eyebrow}</p>
        <h1 id="hero-title" className="hero-title">
          {t.hero.title.map((part, index) =>
            part.accent ? <em key={index}>{part.text}</em> : <span key={index}>{part.text}</span>,
          )}
        </h1>
        <p className="hero-intro">{t.hero.intro}</p>
        <div className="hero-actions">
          <Link className="btn btn-gold btn-lg" href="#ariza">
            {t.apply}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a className="hero-call" href={officialContact.phoneHref}>
            {t.hero.orCall}: <strong>{officialContact.phone}</strong>
          </a>
        </div>
        <ul className="hero-trust">
          {t.hero.trust.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <a className="scroll-cue" href="#vada" aria-label={t.promises.label}>
        <ChevronDown size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
