"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { dayImages } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

/** "A day at Turon": sticky photo on desktop that changes as the steps scroll past. */
export function DayStory() {
  const { t } = useSite();
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    stepRefs.current.forEach((node) => node && observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const steps = t.day.steps;
  return (
    <section id="bir-kun" className="section section-night day" aria-labelledby="day-title">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{t.day.label}</p>
          <h2 id="day-title" className="display-2">
            {t.day.title}
          </h2>
          <p className="lead">{t.day.text}</p>
        </Reveal>

        <div className="day-layout">
          <div className="day-stage" aria-hidden="true">
            <div className="day-frame">
              {dayImages.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 960px) 46vw, 0px"
                  quality={90}
                  placeholder="blur"
                  className={index === active ? "is-active" : ""}
                />
              ))}
              <span className="day-time">{steps[active]?.time}</span>
            </div>
            <div className="day-progress">
              <span style={{ transform: `scaleY(${(active + 1) / steps.length})` }} />
            </div>
          </div>

          <ol className="day-steps">
            {steps.map((step, index) => (
              <li
                key={step.title}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                data-index={index}
                className={`day-step ${index === active ? "is-active" : ""}`}
              >
                <div className="day-step-photo">
                  <Image src={dayImages[index]} alt={step.alt} fill sizes="(max-width: 959px) 92vw, 1px" quality={90} placeholder="blur" />
                </div>
                <p className="day-step-time">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {step.time}
                </p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
