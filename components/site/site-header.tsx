"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, Phone, Send, X } from "lucide-react";
import logo from "@/public/images/turon-logo.webp";
import { languageCodes, officialContact } from "@/lib/site-data";
import { useSite } from "./language-provider";

export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useSite();
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={t.chooseLanguage}>
      {languageCodes.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

/** Site header. `overlay` = transparent over a dark hero until the page scrolls. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  const solid = !overlay || scrolled || open;

  return (
    <header className={`site-header ${solid ? "is-solid" : ""}`}>
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <div className="container header-row">
        <Link href="/" className="brand" aria-label="Turon Odob-Ilm — bosh sahifa" onClick={() => setOpen(false)}>
          <Image src={logo} alt="" width={52} height={52} priority />
          <span className="brand-name">
            Turon <em>Odob-Ilm</em>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label={t.mainNavigation}>
          {t.nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitch className="header-lang" />
          <Link className="btn btn-gold btn-sm header-cta" href="/#ariza">
            {t.apply}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} hidden={!open}>
        <nav className="container" aria-label={t.mainNavigation}>
          {t.nav.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${60 + index * 35}ms` }}
            >
              {item.label}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ))}
          <div className="mobile-menu-foot">
            <LanguageSwitch />
            <a href={officialContact.phoneHref} className="mobile-menu-contact">
              <Phone size={16} aria-hidden="true" /> {officialContact.phone}
            </a>
            <a href={officialContact.telegram} target="_blank" rel="noreferrer" className="mobile-menu-contact">
              <Send size={16} aria-hidden="true" /> {officialContact.telegramHandle}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
