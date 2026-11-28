# Redesign va Telegram yangiliklar — amalga oshirish rejasi

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Saytni "Tun va oltin" yo'nalishida qayta qurish va Telegram `#sayt` postlarini saytga chiqaradigan tizim qo'shish.

**Architecture:**
- Next.js 16 App Router ishlatiladi. Sahifa "qobig'i" (header, footer, til) umumiy client komponentlarda turadi.
- Yangiliklar sof funksiyalar qatlamidan (`lib/news/core.ts`) va saqlash adapteridan iborat. Adapter Netlify Blobs yoki lokal fayl ustida ishlaydi.
- Webhook va o'qish qismi `unstable_cache` + `revalidateTag('news')` orqali bog'lanadi.

**Tech Stack:** Next.js 16, React 19, Tailwind 4 (+ oddiy CSS), `next/font`, `next/image`, `@netlify/blobs`, `node --test` (type stripping).

**Spec:** `docs/superpowers/specs/2026-11-28-redesign-va-yangiliklar-design.md`

## Global Constraints
- 3 til (uz/ru/en), ariza Google Sheets'ga yuboriladi, 4 filial — bularning hech biri buzilmaydi.
- LCP < 2.5s (mobil). Rasmlar `next/image` orqali; `public/` da 300 KB dan katta rasm qolmaydi.
- Sekretlar faqat env'da. `.env*` gitga kirmaydi, faqat `.env.example` bundan mustasno.
- To'qima fakt yo'q. Ma'lumoti yo'q bo'limlar (fikrlar, o'qituvchilar) bo'sh massiv bilan yashiriladi.
- `prefers-reduced-motion` bo'lsa barcha animatsiya o'chadi. Matn kontrasti WCAG AA.
- Yangilik matni faqat React elementlari orqali chiqariladi (`dangerouslySetInnerHTML` yo'q).

## Review Focus
1. **Albom:** izoh oxirgi rasmda keladi → post baribir ko'rinishi va barcha rasmlar bitta postda bo'lishi kerak (test: `groupPosts` albom).
2. **Tahrir:** `#sayt` olib tashlansa, yakka post o'chishi kerak (test: `decideAction` → `delete`).
3. **Begona chat** yoki noto'g'ri secret → 401/200 qaytadi va hech narsa yozilmaydi (test: `isAuthorized`).
4. **`text_link` havolasi `javascript:`** bo'lsa → havola emas, oddiy matn chiqadi (test: `renderSegments`).
5. **Emoji va surrogate juftlar:** entity offset'lari UTF-16 bo'yicha → qalin matn to'g'ri joyda chiqishi kerak (test: `toSegments` emoji bilan).

---

### Task 1: Poydevor tuzatishlari
**Files:**
- Modify: `app/api/admission/route.ts`, `next.config.mjs`, `app/layout.tsx`, `lib/site-data.ts`, `.gitignore`, `package.json`
- Create: `lib/admission.ts`, `lib/admission.test.ts`, `.env.example`, `public/images/*.webp`
- Delete: `public/placeholder*`, `public/icon*`, `public/apple-icon.png`, `public/turon-logo-transparent.png`, ishlatilmaydigan `components/ui/button.tsx`, `package-lock.json`

**Interfaces:**
- Produces: `validateAdmission(body: unknown): {ok: true, data: AdmissionData} | {ok: false, error: string}`
- Majburiy maydonlar: `parentName`, `phone`, `branch`. Ixtiyoriy: `childName`, `grade`, `language`, `message`, `website` (honeypot).

- [ ] **Step 1: Test yozish.** Majburiy maydon yo'q bo'lsa `ok:false`. Honeypot to'ldirilgan bo'lsa `ok:false, error:'spam'`. Har bir qiymat 500 belgigacha qisqartiriladi.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3: `lib/admission.ts` ni yozish.** Route faqat `GOOGLE_APPS_SCRIPT_URL` ni o'qiydi; bo'lmasa 500 qaytaradi va log yozadi.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Rasmlar.** lovable rasmlarini yuklab olish va sharp bilan WebP'ga o'tkazish (eni ≤1920, q=72). PNG'lar ham WebP'ga o'tadi. `site-data` lokal yo'llarga o'tkaziladi.
- [ ] **Step 6: Konfiguratsiya.** `next.config`: `ignoreBuildErrors` olib tashlanadi, `images.formats=['image/avif','image/webp']`. `@vercel/analytics` olib tashlanadi. `metadataBase` = `process.env.SITE_URL ?? 'https://turonodobilm.netlify.app'`.
- [ ] **Step 7:** `npx next build` → muvaffaqiyatli. Keyin commit.

### Task 2: Dizayn tizimi va umumiy qobiq
**Files:**
- Create: `components/site/{site-header,site-footer,mobile-action-bar,reveal,count-up,photo-slot,use-language}.tsx`, `lib/site-content.ts`
- Rewrite: `app/globals.css`
- Modify: `app/layout.tsx` (fontlar)

**Interfaces:**
- `useLanguage(): {lang: Language, setLang(l: Language): void}` — cookie `school-lang` bilan ishlaydi, mavjud formatga mos.
- `<SiteHeader lang onLang variant="home"|"inner" />`
- `<Reveal as? delay?>`
- `<CountUp value="900+" />`
- `<PhotoSlot src? alt label />`
- `siteContent: {parentReviews: Review[], teachers: Teacher[]}`

- [ ] **Step 1:** Tokenlar, Playfair Display + Manrope (latin, latin-ext, cyrillic) va bazaviy tipografiya qo'shiladi.
- [ ] **Step 2:** Komponentlar yoziladi. Reveal: IntersectionObserver yordamida `is-visible` klassi qo'shiladi; reduced-motion bo'lsa darhol ko'rinadi.
- [ ] **Step 3:** `PageShell` (/maktab) yangi header va footer'ga o'tkaziladi.

### Task 3: Bosh sahifa redesign + 3 tildagi matnlar
**Files:**
- Rewrite: `components/school-home.tsx` → bo'limlar `components/home/*.tsx` ga bo'linadi
- Modify: `lib/site-translations.ts`
- Create: `components/home/branch-map.tsx`

- [ ] **Step 1:** Bo'limlar spec'dagi 1–11 tartibida quriladi. Matnlar ux-copy skill bilan uz, ru va en tillarida yoziladi.
- [ ] **Step 2:** Forma: 3 ta majburiy maydon, qolganlari `<details>` ichida. Yuborilgach "rahmat" kartasi chiqadi va unda ota-ona ismi ishlatiladi.
- [ ] **Step 3:** Dev server ishga tushiriladi va 390px hamda 1440px kengliklarda skrinshot olinadi (uz, ru). So'ng design-critique, accessibility-review va commit.

### Task 4: Yangiliklar yadrosi (TDD)
**Files:**
- Create: `lib/news/core.ts`, `lib/news/core.test.ts`, `lib/news/types.ts`

**Interfaces:**
- `StoredMessage = {messageId, chatId, date, editDate?, mediaGroupId?, text, entities: TgEntity[], images: NewsImage[], hasVideo, channelUsername}`
- `NewsImage = {key, width, height}`
- `normalizeMessage(msg: TgMessage): Omit<StoredMessage,'images'> & {photoFileId?, videoThumbFileId?}`
- `parseTags(text, entities): {visible, pinned, categories: Category[], langOverride?}`
- `decideAction(msg): 'store' | 'delete'` — albom xabari bo'lsa doim `store`.
- `groupPosts(msgs: StoredMessage[]): NewsPost[]` — faqat ko'rinadiganlar qaytadi; tartib: avval pinned, keyin sana bo'yicha (yangisi oldin).
- `detectLang(text): 'uz'|'ru'|'en'`
- `toSegments(text, entities, hiddenTags): Segment[]`
- `isAuthorized(headerSecret, envSecret, chatId, envChatId): boolean`
- `NewsPost = {id, date, title, body: Segment[], excerpt, lang, pinned, categories, images, hasVideo, telegramUrl}`

- [ ] **Step 1:** Review Focus'dagi 5 holat va asosiy qoidalar uchun testlar yoziladi.
- [ ] **Step 2:** FAIL → kod yoziladi → PASS. Keyin commit.

### Task 5: Saqlash, webhook va rasm route
**Files:**
- Create: `lib/news/store.ts`, `lib/news/telegram.ts`, `lib/news/get-news.ts`, `lib/news/seed.ts`, `app/api/telegram/webhook/route.ts`, `app/api/news/img/[...key]/route.ts`

**Interfaces:**
- `NewsStore` interfeysi: `putMessage`, `deleteMessage`, `listMessages`, `putImage(key, bytes, type)`, `getImage(key)`. Implementatsiyalar: `NetlifyStore` va `FileStore`.
- `getNews(): Promise<NewsPost[]>` — `unstable_cache`, tag `news`, revalidate 600.
- `getNewsPost(id): Promise<NewsPost | undefined>`

- [ ] **Step 1:** Webhook har doim 200 qaytaradi; Telegram qayta yuborishi faqat haqiqiy 5xx xatoda bo'lsin.
- [ ] **Step 2:** Lokal sinov: soxta update curl bilan yuboriladi (secret bilan) va `.data/news` tekshiriladi. Keyin commit.

### Task 6: Yangiliklar UI
**Files:**
- Create: `app/yangiliklar/page.tsx`, `app/yangiliklar/[id]/page.tsx`, `components/news/{news-card,news-body,news-list-client}.tsx`
- Modify: `app/page.tsx` (oxirgi 3 ta post props orqali uzatiladi)

- [ ] **Step 1:** `generateMetadata` (OG rasm), ulashish tugmasi (navigator.share yoki Telegram share) va til belgisi.
- [ ] **Step 2:** Bo'sh holat. Skrinshotlar olinadi, keyin commit.

### Task 7: Zaxira scrape va yo'riqnomalar
**Files:**
- Create: `lib/news/scrape.ts`, `docs/telegram-bot-yoriqnoma.md`, `docs/rasmlar-royxati.md`

- [ ] **Step 1:** `NEWS_SOURCE=scrape` bo'lsa `getNews` scrape'dan o'qiydi.
- [ ] **Step 2:** Yo'riqnoma yoziladi: BotFather → admin → env → setWebhook → tekshirish → cheklovlar.

### Task 8: Yakuniy tekshiruv
- [ ] `npm test`, `npx tsc --noEmit`, `npx next build`.
- [ ] Lighthouse (mobil) yoki LCP o'lchovi.
- [ ] Skrinshotlar: 390px va 1440px.
- [ ] Code review va security review, so'ng finishing-a-development-branch.
