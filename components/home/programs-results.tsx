"use client";

import Image from "next/image";
import { programs } from "@/lib/site-data";
import { CountUp } from "@/components/site/count-up";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

export function Programs() {
  const { t } = useSite();
  return (
    <section id="talim" className="section section-cream" aria-labelledby="programs-title">
      <div className="container">
        <Reveal className="section-head section-head-split">
          <div>
            <p className="eyebrow">{t.programs.label}</p>
            <h2 id="programs-title" className="display-2">
              {t.programs.title}
            </h2>
          </div>
          <p className="lead">{t.programs.text}</p>
        </Reveal>
        <div className="program-grid">
          {programs.map((program, index) => (
            <Reveal as="article" key={program.range} className="program-card" delay={index * 110}>
              <div className="program-photo">
                <Image src={program.image} alt="" fill sizes="(min-width: 900px) 30vw, 92vw" quality={90} placeholder="blur" />
                <span className="program-range">
                  {program.range} <small>{t.programs.gradeLabel}</small>
                </span>
              </div>
              <h3>{t.programs.cards[index].title}</h3>
              <p>{t.programs.cards[index].text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function LicenseSeal({ label, since }: { label: string; since: string }) {
  const ring = `${label.toUpperCase()} · №038782 · ${label.toUpperCase()} · №038782 · `;
  return (
    <div className="seal" role="img" aria-label={`${label} №038782, ${since}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" className="seal-outer" />
        <circle cx="100" cy="100" r="62" className="seal-inner" />
        <g className="seal-ring">
          <text>
            <textPath href="#seal-circle" textLength="488">
              {ring}
            </textPath>
          </text>
        </g>
      </svg>
      <div className="seal-center" aria-hidden="true">
        <strong>№038782</strong>
        <span>{since}</span>
      </div>
    </div>
  );
}

export function Results() {
  const { t } = useSite();
  return (
    <section id="natijalar" className="section section-night results" aria-labelledby="results-title">
      <div className="container results-layout">
        <Reveal className="results-intro">
          <p className="eyebrow">{t.results.label}</p>
          <h2 id="results-title" className="display-2">
            {t.results.title}
          </h2>
          <p className="lead">{t.results.text}</p>
          <LicenseSeal label={t.results.licenseLabel} since={t.results.licenseSince} />
        </Reveal>
        <div className="metric-grid">
          {t.results.cards.map((card, index) => (
            <Reveal as="article" key={card.title} className="metric" delay={index * 90}>
              <strong className="metric-value">
                <CountUp value={card.metric} />
              </strong>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </Reveal>
          ))}
          <p className="results-note">{t.results.note}</p>
        </div>
      </div>
    </section>
  );
}
