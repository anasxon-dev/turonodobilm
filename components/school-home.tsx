"use client";

import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { Hero, type HeroNews } from "@/components/home/hero";
import { Promises } from "@/components/home/promises";
import { DayStory } from "@/components/home/day-story";
import { Programs, Results } from "@/components/home/programs-results";
import { Voices } from "@/components/home/voices";
import { Branches } from "@/components/home/branches";
import { AdmissionForm, AdmissionInfo } from "@/components/home/admission";

/**
 * Home page. `news` is the server-rendered latest-news block (or null when there is none);
 * `latestNews` feeds the "new post" pill at the top of the hero.
 */
export function SchoolHome({ news, latestNews }: { news?: ReactNode; latestNews?: HeroNews }) {
  return (
    <>
      <SiteHeader overlay />
      <main id="main">
        <Hero latest={latestNews} />
        <Promises />
        {news}
        <DayStory />
        <Programs />
        <Results />
        <Voices />
        <Branches />
        <AdmissionInfo />
        <AdmissionForm />
      </main>
    </>
  );
}
