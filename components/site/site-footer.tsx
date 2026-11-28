"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Send } from "lucide-react";
import logo from "@/public/images/turon-logo.webp";
import { branches, officialContact } from "@/lib/site-data";
import { useSite } from "./language-provider";

export function SiteFooter() {
  const { t } = useSite();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src={logo} alt="Turon Odob-Ilm" width={88} height={88} />
          <p>{t.footer.tagline}</p>
        </div>
        <div>
          <h2 className="footer-title">{t.footer.contact}</h2>
          <a href={officialContact.phoneHref}>
            <Phone size={15} aria-hidden="true" /> {officialContact.phone}
          </a>
          <a href={officialContact.telegram} target="_blank" rel="noreferrer">
            <Send size={15} aria-hidden="true" /> {officialContact.telegramHandle}
          </a>
        </div>
        <div>
          <h2 className="footer-title">{t.footer.branches}</h2>
          {branches.map((branch) => (
            <a key={branch.name} href={branch.mapUrl} target="_blank" rel="noreferrer">
              <MapPin size={15} aria-hidden="true" /> {branch.name}
            </a>
          ))}
        </div>
        <div>
          <h2 className="footer-title">{t.footer.navigation}</h2>
          {t.nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span suppressHydrationWarning>
          © {new Date().getFullYear()} {t.footer.rights}
        </span>
        <span>{t.footer.license}</span>
      </div>
    </footer>
  );
}

/** Fixed bottom bar on phones: call, Telegram, apply. */
export function MobileActionBar() {
  const { t } = useSite();
  return (
    <div className="action-bar" role="navigation" aria-label={t.footer.contact}>
      <a href={officialContact.phoneHref}>
        <Phone size={18} aria-hidden="true" />
        {t.call}
      </a>
      <a href={officialContact.telegram} target="_blank" rel="noreferrer">
        <Send size={18} aria-hidden="true" />
        {t.telegram}
      </a>
      <Link href="/#ariza" className="action-bar-primary" prefetch={false}>
        {t.apply}
      </Link>
    </div>
  );
}
