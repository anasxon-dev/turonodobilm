"use client";

import { HeartHandshake, ShieldCheck, Sprout } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

const icons = [ShieldCheck, HeartHandshake, Sprout];

export function Promises() {
  const { t } = useSite();
  return (
    <section id="vada" className="section section-cream promises" aria-labelledby="promises-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{t.promises.label}</p>
          <h2 id="promises-title" className="display-2">
            {t.promises.title}
          </h2>
        </Reveal>
        <div className="promise-grid">
          {t.promises.items.map((item, index) => {
            const Icon = icons[index];
            return (
              <Reveal as="article" key={item.title} className="promise-card" delay={index * 120}>
                <span className="promise-icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.6} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="promise-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
