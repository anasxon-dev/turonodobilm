"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Navigation } from "lucide-react";
import { branches } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

export function Branches() {
  const { lang, t } = useSite();
  const [active, setActive] = useState(0);
  const branch = branches[active];
  // Google's keyless embed: a real street map centred on the chosen branch.
  const embed = `https://maps.google.com/maps?q=${branch.lat},${branch.lon}&z=15&hl=${lang}&output=embed`;

  return (
    <section id="filiallar" className="section section-cream branches" aria-labelledby="branches-title">
      <div className="container">
        <Reveal className="section-head section-head-split">
          <div>
            <p className="eyebrow">{t.branches.label}</p>
            <h2 id="branches-title" className="display-2">
              {t.branches.title}
            </h2>
          </div>
          <p className="lead">{t.branches.text}</p>
        </Reveal>

        <div className="branches-layout">
          <Reveal className="map-card">
            <iframe
              key={branch.name}
              className="map-embed"
              src={embed}
              title={`${branch.name} — ${t.branches.mapAria}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-footer">
              <div>
                <strong>{branch.name}</strong>
                <span className="branch-address">{t.branches.addresses[active]}</span>
              </div>
              <div className="map-actions">
                <a className="btn btn-dark btn-sm" href={branch.directionsUrl} target="_blank" rel="noreferrer">
                  <Navigation size={15} aria-hidden="true" /> {t.branches.directions}
                </a>
                <a className="map-alt-link" href={branch.yandexUrl} target="_blank" rel="noreferrer">
                  {t.branches.yandexLink} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <ul className="branch-list">
            {branches.map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  className={`branch-item ${index === active ? "is-active" : ""}`}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                >
                  <MapPin size={18} aria-hidden="true" />
                  <span>
                    <strong>{item.name}</strong>
                    <span className="branch-address">{t.branches.addresses[index]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
