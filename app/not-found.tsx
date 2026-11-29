"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/turon-logo.webp";
import { SiteHeader } from "@/components/site/site-header";
import { useSite } from "@/components/site/language-provider";

export default function NotFound() {
  const { t } = useSite();
  return (
    <>
      <SiteHeader />
      <main id="main" className="not-found">
        <Image src={logo} alt="" width={120} height={120} />
        <p className="eyebrow">{t.notFound.label}</p>
        <h1 className="display-2">{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Link className="btn btn-gold" href="/">
          {t.notFound.home}
        </Link>
      </main>
    </>
  );
}
