"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { officialContact, schoolImages } from "@/lib/site-data";
import { useSite } from "@/components/site/language-provider";

export function Hero() {
  const { t } = useSite();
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
