"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { parentReviews, teachers } from "@/lib/site-content";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

/** Parent reviews and teachers. Renders nothing until lib/site-content.ts has real entries. */
export function Voices() {
  const { t } = useSite();
  if (!parentReviews.length && !teachers.length) return null;

  return (
    <section className="section section-cream voices">
      <div className="container">
        {parentReviews.length > 0 && (
          <div aria-labelledby="reviews-title">
            <Reveal className="section-head">
              <p className="eyebrow">{t.voices.reviewsLabel}</p>
              <h2 id="reviews-title" className="display-2">
                {t.voices.reviewsTitle}
              </h2>
            </Reveal>
            <div className="review-grid">
              {parentReviews.map((review, index) => (
                <Reveal as="figure" key={review.author} className="review" delay={index * 90}>
                  <Quote size={28} aria-hidden="true" />
                  <blockquote>{review.text}</blockquote>
                  <figcaption>
                    {review.author}
                    {review.branch && <span> · {review.branch}</span>}
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {teachers.length > 0 && (
          <div aria-labelledby="teachers-title" className="teachers">
            <Reveal className="section-head">
              <p className="eyebrow">{t.voices.teachersLabel}</p>
              <h2 id="teachers-title" className="display-2">
                {t.voices.teachersTitle}
              </h2>
            </Reveal>
            <div className="teacher-grid">
              {teachers.map((teacher, index) => (
                <Reveal as="article" key={teacher.name} className="teacher" delay={index * 80}>
                  <div className="teacher-photo">
                    {teacher.photo ? (
                      <Image src={teacher.photo} alt={teacher.name} fill sizes="240px" />
                    ) : (
                      <span aria-hidden="true">
                        {teacher.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    )}
                  </div>
                  <h3>{teacher.name}</h3>
                  <p>{teacher.subject}</p>
                  {teacher.experience && <p className="muted">{teacher.experience}</p>}
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
