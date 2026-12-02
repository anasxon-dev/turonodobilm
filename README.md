# Turon Odob-Ilm maktabi — sayt

Sayt manzili: **https://turon-odobilm.netlify.app**
Hosting: Netlify. Bu repozitoriyning `main` branch'iga push qilinsa, Netlify saytni avtomatik yangilaydi.

## Hamma narsa qayerda turadiiiiiiiiiiiiiiiii

### Netlify sozlamalari (Project configuration → Environment variables)

| O'zgaruvchi | Nima uchun | Turi |
|---|---|---|
| `GOOGLE_APPS_SCRIPT_URL` | Ariza formasi shu manzil orqali Google Sheets'ga yoziladi | Secret |
| `TELEGRAM_BOT_TOKEN` | Botning tokeni (rasmlarni Telegram'dan yuklab olish uchun) | Secret |
| `TELEGRAM_WEBHOOK_SECRET` | Telegram'dan kelgan so'rov haqiqiy ekanini tekshiradigan maxfiy so'z | Secret |
| `TELEGRAM_CHANNEL_ID` | Yangiliklar olinadigan kanal(lar) ID'si, vergul bilan: `-1005652093779,-1004453707262` | Oddiy |
| `TELEGRAM_CHANNEL_USERNAME` | Kanal username'i, `@` belgisisiz: `turon_odobilm` | Oddiy |
| `SITE_URL` | Saytning to'liq manzili (ulashish havolalari uchun) | Oddiy |
| `NEWS_SOURCE` | Ixtiyoriy. `scrape` bo'lsa, bot o'rniga kanalning ommaviy sahifasi o'qiladi | Oddiy |

O'zgaruvchini o'zgartirgandan keyin: **Deploys → Trigger deploy → Deploy project**.
Tokenlar faqat Netlify'da va kompyuterdagi `.env.local` faylida turadi. Ular gitga hech qachon kirmaydi.

### Telegram kanalni almashtirish

1. Botni yangi kanalga **admin** qilib qo'shing.
2. Netlify'da `TELEGRAM_CHANNEL_ID` (yangi kanal ID'si) va `TELEGRAM_CHANNEL_USERNAME` (yangi username) qiymatlarini almashtiring, keyin Trigger deploy qiling.
3. Kodda faqat zaxira qiymat bor: [`lib/news/channel.ts`](lib/news/channel.ts). Uni o'zgartirish shart emas.

Saytning pastki qismidagi va menyudagi **"Telegram" havolasi** (ota-onalar uchun aloqa) alohida turadi: [`lib/site-data.ts`](lib/site-data.ts) → `officialContact.telegram`. Hozir u rasmiy kanal @turonodobilm ga olib boradi. Telefon raqami va filiallar ham shu faylda.

### Botlar

| Bot | Holati |
|---|---|
| @turon_sayt_yangiliklar_bot | Sayt uchun yaratilgan bot. Webhook shu botga ulanadi. |
| Kanaldagi eski botingiz | O'zgartirilmagan |

Ulash yoki qayta ulash: `powershell -ExecutionPolicy Bypass -File scripts\telegram-setup.ps1`.
Batafsil yo'riqnoma va heshteglar: [docs/telegram-bot-yoriqnoma.md](docs/telegram-bot-yoriqnoma.md).

### Saytning API manzillari

| Manzil | Vazifasi |
|---|---|
| `POST /api/admission` | Ariza formasi → Google Sheets (`app/api/admission/route.ts`) |
| `POST /api/telegram/webhook` | Telegram yangi yoki tahrirlangan postlarni shu yerga yuboradi (`app/api/telegram/webhook/route.ts`) |
| `GET /api/news/img/<kalit>` | Yangiliklar rasmlari, Netlify Blobs'dan olinadi (`app/api/news/img/[key]/route.ts`) |

Yangiliklar va ularning rasmlari **Netlify Blobs**'da (`news` store) saqlanadi. U bepul va alohida sozlash talab qilmaydi.

### Kod tuzilishi

| Papka / fayl | Ichida nima bor |
|---|---|
| `app/` | Sahifalar: bosh sahifa, `/yangiliklar`, `/yangiliklar/[id]`, `/maktab`, `/qabul` |
| `components/home/` | Bosh sahifa bo'limlari: hero, va'dalar, bir kun, dasturlar, filiallar, ariza |
| `components/news/` | Yangiliklar kartalari va sahifalari |
| `components/site/` | Sarlavha (header), pastki qism (footer), til almashtirgich |
| `lib/site-translations.ts` | Saytdagi barcha matnlar: o'zbek, rus, ingliz tillarida |
| `lib/site-data.ts` | Aloqa ma'lumotlari, filiallar, rasmlar |
| `lib/site-content.ts` | Ustozlar va ota-onalar fikrlari (hozir bo'sh, ma'lumot kelganda to'ldiriladi) |
| `lib/news/` | Telegram → sayt yangiliklar tizimi |
| `public/images/` | Rasmlar (WebP) |
| `docs/rasmlar-royxati.md` | Qanday rasmlar kerakligi ro'yxati |

## Dasturchi uchun

```powershell
pnpm install
pnpm dev     # http://localhost:3000
pnpm test    # 53 ta test
pnpm build
```

`.env.example` faylidan nusxa olib, `.env.local` yarating. Mahalliy rejimda yangiliklar `.data/news/` papkasida saqlanadi.
