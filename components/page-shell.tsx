"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { schoolImages } from "@/lib/site-data";
import { SiteHeader } from "@/components/site/site-header";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

export function PageShell() {
  const { t } = useSite();
  const page = t.maktab;
  return (
    <>
      <SiteHeader overlay />
      <main id="main" className="inner-page">
        <section className="inner-hero">
          <div className="hero-media" aria-hidden="true">
            <Image src={schoolImages.facade} alt="" fill priority sizes="100vw" placeholder="blur" className="hero-image" />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="container inner-hero-content">
            <Link className="back-link" href="/">
              <ArrowLeft size={16} aria-hidden="true" /> {t.back}
            </Link>
            <p className="eyebrow">{page.kicker}</p>
            <h1 className="display-1">{page.title}</h1>
            <p className="hero-intro">{page.body}</p>
            <Link className="btn btn-gold btn-lg" href="/#ariza">
              {t.apply} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="section section-cream">
          <div className="container">
            <Reveal className="section-head">
              <p className="eyebrow">Turon Odob-Ilm</p>
              <h2 className="display-2">{page.introTitle}</h2>
            </Reveal>
            <div className="inner-sections">
              {page.sections.map(([title, body], index) => (
                <Reveal as="article" key={title} delay={index * 100}>
                  <span className="inner-num">0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                  <Check size={22} aria-hidden="true" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="section section-night">
          <div className="container inner-cta">
            <div>
              <p className="eyebrow">{page.nextLabel}</p>
              <h2 className="display-2">{page.nextTitle}</h2>
            </div>
            <Link className="btn btn-gold btn-lg" href="/#ariza">
              {t.apply} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
