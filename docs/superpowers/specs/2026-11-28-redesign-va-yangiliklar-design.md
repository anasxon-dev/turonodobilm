# Turon Odob-Ilm: "vau" redesign va Telegram yangiliklar — dizayn hujjati

Sana: 2026-11-28 · Branch: `redesign-va-yangiliklar` · Tadqiqot: [auditoriya](../../research/2026-11-28-auditoriya.md)

## Maqsad va sabab
1. Ota-ona saytni ochganda 10 soniya ichida "bolam bu yerda xavfsiz bo'ladi, qadrlanadi va o'sadi" deb his qilsin. Sayt "vau" taassurot qoldirsin.
2. Maktab yangiliklari kodga tegmasdan saytga chiqsin: Telegram kanalga `#sayt` heshtegi bilan post qo'yilsa kifoya.

## Maqsad emas
- CMS yoki admin panel.
- Online to'lov.
- Server tomonida tilni aniqlash. Til avvalgidek cookie orqali, mijoz tomonida tanlanadi.

## Anti-maqsadlar (texnik ishlasa ham muvaffaqiyatsizlik hisoblanadi)
- Telefonda sekin ochiladigan og'ir sayt (LCP > 2.5s).
- To'qima faktlar: soxta raqamlar, fikrlar yoki o'qituvchilar.
- Ishlab turgan ariza formasi, 3 til yoki 4 filialning buzilishi.
- Bot tokenining frontend'ga yoki gitga chiqib qolishi.

## Cheklovlar
- Next.js 16, Tailwind 4 va Netlify (foydalanuvchi aytgan).
- Haqiqiy yangi rasm yoki video hozircha yo'q.
- Narx "so'rov bo'yicha" ko'rsatiladi (foydalanuvchi tanlovi).

## Yondashuvlar — dizayn yo'nalishi
| | A. "Tun va oltin" — kinematografik | B. "Iliq daftar" — yorug' editorial |
|---|---|---|
| Ko'rinish | To'liq ekranli qorong'i foto, oltin serif sarlavhalar, sahna kabi bo'limlar. Qora va krem bo'limlar almashinadi. | Krem qog'oz fon, qo'lda chizilgan elementlar, bolalarcha iliq uslub. |
| Brend | Qora-oltin logo va ranglar saqlanadi. | Qora rang deyarli yo'qoladi, brenddan uzoqlashadi. |
| "Vau" | Yuqori, premium. | O'rtacha, do'stona. |
| Rasm sifati | Qorong'i overlay o'rtacha rasmlarni ham chiroyli ko'rsatadi. | Rasmlar ochiq fonda yorqin bo'lishi kerak, hozirgi rasmlar sust ko'rinadi. |

**Tanlov: A**, krem bo'limlar bilan iliqlik qo'shilgan holda (gibrid).
- Brend saqlanadi.
- Hozirgi rasmlar ham kinematografik ko'rinadi.
- B varianti iliq, lekin premium ishonchni pasaytiradi va brenddan chiqib ketadi.

## Bosh sahifa tuzilishi (mobile-first)
1. **Hero.** To'liq ekranli foto, sekin "Ken Burns" zoom va qorong'i gradient. Eyebrow: "Litsenziyalangan xususiy maktab · Farg'ona". H1 — va'da. Bitta oltin tugma "Qabulga yozilish" va ikkinchi darajali matnli havola "Qo'ng'iroq qilish". Pastda ishonch qatori: litsenziya №038782 · 4 filial · 1–11 sinf · UZ/RU.
2. **Uch va'da: Xavfsiz / Qadrli / O'sadi.** Krem fon, katta raqamlar va qisqa matn.
3. **"Turonda bir kun".** Desktop'da chap tomonda yopishqoq (sticky) foto bo'lib, skroll qilinganda almashadi. Mobil'da foto bilan kartalar ketma-ket keladi. Vaqt aniq soat bilan emas, kun qismlari bilan beriladi (Ertalab, Darsda, Tanaffus, Tushdan keyin), chunki aniq jadval tasdiqlanmagan.
4. **Ta'lim bosqichlari.** 3 karta: 1–4, 5–9, 10–11.
5. **Natijalar.** Raqamlar 0 dan sanab o'sadi (900+, 100+, 5+). Yonida litsenziya "muhri".
6. **Yangiliklar.** Oxirgi 3 ta post. Post bo'lmasa bo'lim chiqmaydi.
7. **Ota-ona fikrlari va o'qituvchilar.** Ma'lumot `lib/site-content.ts` dagi massivlardan olinadi. Massiv bo'sh bo'lsa bo'lim chiqmaydi, ya'ni to'qima kontent yo'q.
8. **Filiallar xaritasi.** Farg'ona vodiysining stilizatsiya qilingan SVG xaritasi, 4 ta pin haqiqiy koordinatalar bo'yicha qo'yiladi. Pin bosilganda filial kartasi va Google Maps havolasi chiqadi. Iframe ishlatilmaydi, shuning uchun yengil.
9. **Narx va qabul.** Narx so'rov bo'yicha. Narx nimaga bog'liqligi va 3 qadam ko'rsatiladi, FAQ shu blokda.
10. **Ariza.** Majburiy maydonlar 3 ta: ism, telefon, filial. Qolganlari "Qo'shimcha ma'lumot" ichida. Yuborilgach iliq "rahmat" kartasi chiqadi. Bot'larga qarshi honeypot maydon bor.
11. **Footer** va mobil'da **pastki doimiy panel**: Qo'ng'iroq · Telegram · Ariza.

## Dizayn tizimi
- **Shriftlar** (`next/font`, Cyrillic bilan): Playfair Display sarlavhalar uchun, Manrope matn uchun.
- **Tokenlar:**

  | Token | Qiymat |
  |---|---|
  | `--ink` | #0b0f0e |
  | `--night` | #101614 |
  | `--gold` | #d7b36a |
  | `--gold-deep` (krem ustida matn, AA) | #7a5a1c |
  | `--cream` | #f6f1e8 |

  Masofa shkalasi 4/8 asosida. Radiuslar: 14px va 28px.
- **Komponentlar:** `SiteHeader`, `SiteFooter`, `MobileActionBar`, `Reveal`, `CountUp`, `PhotoSlot`, `NewsCard`, `BranchMap`.
- **Animatsiya:** faqat CSS va IntersectionObserver. `prefers-reduced-motion` yoqilgan bo'lsa barcha harakat o'chadi.

## Texnik qarorlar
- Rasmlar `public/images/*.webp` ga ko'chiriladi va `next/image` orqali beriladi (Netlify Image CDN AVIF/WebP beradi). lovable.app'dan hotlink qilish olib tashlanadi.
- `@vercel/analytics` olib tashlanadi: sayt Netlify'da, Vercel skripti u yerda 404 beradi.
- `ignoreBuildErrors` o'chiriladi.
- `metadataBase` `SITE_URL` env'dan olinadi.
- `GOOGLE_APPS_SCRIPT_URL` faqat env'dan o'qiladi. `.env.example` qo'shiladi.

## Yangiliklar arxitekturasi
```
Telegram kanal ──channel_post / edited_channel_post──▶ /api/telegram/webhook
   (#sayt bilan)                                       │ 1. secret header tekshiruvi (timing-safe)
                                                       │ 2. chat.id == TELEGRAM_CHANNEL_ID
                                                       │ 3. xabarni normallashtirish
                                                       │ 4. rasmni getFile → yuklab olish → Blobs
                                                       │ 5. msg/<id>.json yozish yoki o'chirish
                                                       │ 6. revalidateTag('news')
                                                       ▼
                                            Netlify Blobs (store "news")
                                              msg/<messageId>.json
                                              img/<fileUniqueId>
                                                       ▼
 /, /yangiliklar, /yangiliklar/[id] ◀── getNews() (unstable_cache, tag 'news', 10 daqiqa)
 /api/news/img/<key> ◀── rasm Blobs'dan, Cache-Control: immutable
```

**Saqlash modeli: har bir Telegram xabari alohida blob.** Albom (bir nechta rasm) har bir rasm uchun alohida update bo'lib, deyarli bir vaqtda keladi. Bitta umumiy yozuvga yozilsa, ular bir-birining ustiga yozib yuborishi mumkin. Har bir xabar o'z faylida bo'lsa, bu muammo yo'q. Postlar o'qish paytida `media_group_id` bo'yicha guruhlanadi.

**Filtr qoidalari** — sof funksiyalar, test bilan qoplanadi:
- **Yakka xabar:** `#sayt` bo'lsa saqlanadi. Bo'lmasa saqlanmaydi; avval saqlangan bo'lsa o'chiriladi (tahrirlab `#sayt` olib tashlangan holat).
- **Albom xabari:** har doim saqlanadi, chunki izoh (caption) boshqa rasmda kelishi mumkin. Guruhning birorta xabarida `#sayt` bo'lsa post ko'rinadi.
- **`#muhim`** postni tepaga qadaydi. **`#tadbir`, `#natija`, `#elon`** — kategoriya. Bu boshqaruv heshteglari ko'rsatiladigan matndan olib tashlanadi.
- **Til:** kirill harflari bo'lsa `ru`; ichida ў қ ғ ҳ bo'lsa `uz`. Lotin yozuvida ingliz so'zlari ko'p bo'lsa `en`, aks holda `uz`. `#uz`, `#ru`, `#en` heshteglari bilan majburan belgilash mumkin.
- **Video saqlanmaydi:** faqat muqova rasmi va "Telegramda ko'rish" havolasi.

**Xavfsizlik:**
- Matn entity'lardan React elementlarga aylantiriladi; xom HTML ishlatilmaydi.
- `text_link` faqat http(s) bo'lsa havola sifatida chiqadi.
- Fayl URL'lari (ichida token bor) faqat serverda qoladi.
- Token va secret faqat env'da saqlanadi.

**Lokal ishlab chiqish:** `NEWS_STORE=file` bo'lsa `.data/news/` ishlatiladi. Development rejimida store bo'sh bo'lsa seed ma'lumot ko'rsatiladi.

**Zaxira:** `NEWS_SOURCE=scrape` qo'yilsa `t.me/s/<kanal>` sahifasi o'qiladi va `#sayt` bo'yicha filtrlanadi. Bu usul mo'rt; rasmlar Telegram CDN havolasi bo'lib qoladi.

**Cheklov:** Telegram kanaldan post o'chirilganini botga bildirmaydi. Postni saytdan olib tashlash uchun uni tahrirlab `#sayt` ni o'chirish kerak.

## O'sish bilan qayta ko'riladigan joylar
- Postlar 500 tadan oshsa, o'qish paytida hammasini ro'yxatlash o'rniga indeks blobi kerak bo'ladi.
- Til cookie o'rniga URL prefiks (`/ru`) orqali berilsa, SEO yaxshilanadi.

## Builder'ga qoldirilganlar
- Animatsiya parametrlari, SVG xarita shakli va matnlarning yakuniy tahriri.
