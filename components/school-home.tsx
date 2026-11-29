"use client";

import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/home/hero";
import { Promises } from "@/components/home/promises";
import { DayStory } from "@/components/home/day-story";
import { Programs, Results } from "@/components/home/programs-results";
import { Voices } from "@/components/home/voices";
import { Branches } from "@/components/home/branches";
import { AdmissionForm, AdmissionInfo } from "@/components/home/admission";

/** Home page. `news` is the server-rendered latest-news block (or null when there is none). */
export function SchoolHome({ news }: { news?: ReactNode }) {
  return (
    <>
      <SiteHeader overlay />
      <main id="main">
        <Hero />
        <Promises />
        <DayStory />
        <Programs />
        <Results />
        {news}
        <Voices />
        <Branches />
        <AdmissionInfo />
        <AdmissionForm />
      </main>
    </>
  );
}
