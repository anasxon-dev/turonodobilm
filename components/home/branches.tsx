"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { branches } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

// Map frame (degrees) around the four branches and Fergana city.
const FRAME = { west: 70.5, east: 71.9, north: 40.66, south: 40.24 };
const toPoint = (lat: number, lon: number) => ({
  x: ((lon - FRAME.west) / (FRAME.east - FRAME.west)) * 100,
  y: ((FRAME.north - lat) / (FRAME.north - FRAME.south)) * 100,
});
const fergana = toPoint(40.3864, 71.7864);

function ValleyArt() {
  return (
    <svg className="map-art" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
      <path
        className="map-valley"
        d="M4,58 C18,34 44,22 70,24 C98,26 118,30 142,34 C166,38 186,44 197,56 C188,74 160,86 128,86 C96,86 70,90 44,88 C22,86 8,76 4,58 Z"
      />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={`n${i}`}
          className="map-ridge"
          d={`M0,${10 + i * 5} C40,${2 + i * 6} 90,${14 + i * 4} 140,${6 + i * 5} S190,${12 + i * 4} 200,${8 + i * 5}`}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <path
          key={`s${i}`}
          className="map-ridge"
          d={`M0,${94 - i * 4} C50,${88 - i * 5} 100,${98 - i * 3} 150,${90 - i * 4} S190,${96 - i * 3} 200,${92 - i * 4}`}
        />
      ))}
      <path className="map-river" d="M0,30 C30,26 52,18 80,20 C110,22 140,14 200,18" />
    </svg>
  );
}

export function Branches() {
  const { t } = useSite();
  const [active, setActive] = useState(0);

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
            <div className="map" role="group" aria-label={t.branches.mapAria}>
              <ValleyArt />
              <span className="map-region" aria-hidden="true">
                {t.branches.region}
              </span>
              <span className="map-city" style={{ left: `${fergana.x}%`, top: `${fergana.y}%` }} aria-hidden="true">
                Farg‘ona
              </span>
              {branches.map((branch, index) => {
                const point = toPoint(branch.lat, branch.lon);
                return (
                  <button
                    key={branch.name}
                    type="button"
                    className={`map-pin ${index === active ? "is-active" : ""}`}
                    style={{ left: `${point.x}%`, top: `${point.y}%` }}
                    aria-pressed={index === active}
                    onClick={() => setActive(index)}
                  >
                    <span className="map-pin-dot" aria-hidden="true" />
                    <span className="map-pin-label">{branch.name}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <ul className="branch-list">
            {branches.map((branch, index) => (
              <li key={branch.name}>
                <button
                  type="button"
                  className={`branch-item ${index === active ? "is-active" : ""}`}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                >
                  <span className="branch-num">0{index + 1}</span>
                  <span>
                    <strong>{branch.name}</strong>
                    <span className="branch-address">{t.branches.addresses[index]}</span>
                  </span>
                  <MapPin size={18} aria-hidden="true" />
                </button>
                {index === active && (
                  <a className="branch-link" href={branch.mapUrl} target="_blank" rel="noreferrer">
                    {t.branches.mapLink} <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
