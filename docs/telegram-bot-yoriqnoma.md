# Telegram kanaldan saytga yangilik chiqarish — yo'riqnoma

> **Tezkor yo'l:** `scripts/telegram-setup.ps1` skripti. Barcha sozlamalar qayerda turgani: [README.md](../README.md).
> Hozirgi kanal: **@turon_odobilm** (ID `-1005652093779`). Rasmiy kanal ID: `-1004453707262`.
>
> Quyida qo'lda sozlash yo'li yozilgan.

Kanalga yozgan postingiz saytda chiqishi uchun post matniga **`#sayt`** heshtegini qo'shasiz. Heshteg bo'lmasa, post faqat Telegramda qoladi.

---

## 1. Bot yaratish (5 daqiqa)

1. Telegramda **@BotFather** ni oching va `/newbot` buyrug'ini yuboring.
2. Botga nom bering (masalan, `Turon sayt yangiliklari`), keyin username bering. Username `bot` bilan tugashi kerak, masalan `turon_sayt_bot`.
3. BotFather sizga **token** beradi (`123456789:AA...` ko'rinishida).
   ⚠️ Token — botning paroli. Uni hech kimga yubormang, chatga ham yozmang, gitga ham qo'shmang.
   Agar token tasodifan oshkor bo'lsa, BotFather'da `/revoke` qilib yangisini oling.

## 2. Botni kanalga admin qilish

1. Kanal → **Administrators** → **Add Admin** → bot username'ini toping.
2. Hech qanday maxsus huquq berish shart emas, barcha belgilarni olib tashlashingiz mumkin. Bot faqat postlarni "ko'rishi" kerak, buning uchun admin bo'lishning o'zi yetarli.

## 3. Kanal ID raqamini bilib olish

1. Kanalga istalgan post yozing (keyin o'chirib yuborsangiz ham bo'ladi).
2. PowerShell'da quyidagi buyruqni ishga tushiring (`<TOKEN>` o'rniga tokeningizni qo'ying). Tokenni brauzer manzil satriga yozmang: u brauzer tarixida qolib ketadi.
   ```powershell
   $token = "<TOKEN>"
   (Invoke-RestMethod "https://api.telegram.org/bot$token/getUpdates").result | ForEach-Object { $_.channel_post.chat } | Select-Object id, title -Unique
   ```
3. `-100` bilan boshlanadigan `id` — kanal raqami.
   *(Agar natija bo'sh bo'lsa, yana bitta post yozib, buyruqni qaytadan ishga tushiring. Webhook allaqachon o'rnatilgan bo'lsa, getUpdates ishlamaydi.)*

## 4. Maxfiy so'z (secret) yaratish

PowerShell'da quyidagi buyruq tasodifiy 48 belgili maxfiy so'z chiqaradi. Uni nusxalab saqlab qo'ying:

```powershell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 48 | ForEach-Object { [char]$_ })
```

## 5. Netlify'da sozlamalarni kiritish

Netlify → sayt → **Site configuration → Environment variables** bo'limiga quyidagilarni qo'shing:

| Nomi | Qiymati |
|---|---|
| `TELEGRAM_BOT_TOKEN` | 1-qadamdagi token |
| `TELEGRAM_WEBHOOK_SECRET` | 4-qadamdagi maxfiy so'z |
| `TELEGRAM_CHANNEL_ID` | 3-qadamdagi `-100...` raqam |
| `TELEGRAM_CHANNEL_USERNAME` | `turon_odobilm` (@ belgisisiz) |
| `GOOGLE_APPS_SCRIPT_URL` | Ariza formasining Google Apps Script manzili (**majburiy**, aks holda forma ishlamaydi) |
| `SITE_URL` | Saytning to'liq manzili, masalan `https://turon-odobilm.netlify.app` |

Keyin **Deploys → Trigger deploy** tugmasi bilan saytni qayta joylang.
Netlify Blobs (yangiliklar va rasmlar shu yerda saqlanadi) har bir saytda bepul va avtomatik yoqilgan, alohida sozlash shart emas.

## 6. Webhook'ni ulash

PowerShell'da (3 ta qiymatni o'zingiznikiga almashtiring):

```powershell
$token = "<TOKEN>"; $secret = "<SECRET>"; $site = "https://turon-odobilm.netlify.app"
Invoke-RestMethod -Method Post -Uri "https://api.telegram.org/bot$token/setWebhook" -ContentType "application/json" -Body (@{ url = "$site/api/telegram/webhook"; secret_token = $secret; allowed_updates = @("channel_post","edited_channel_post") } | ConvertTo-Json)
```

Javobda `ok : True` chiqishi kerak.

Tekshirish uchun:

```powershell
Invoke-RestMethod "https://api.telegram.org/bot$token/getWebhookInfo"
```

Javobda `last_error_message` bo'sh bo'lsa, hammasi joyida.

## 7. Sinab ko'rish

Kanalga `Sinov #sayt` deb yozing. 10–20 soniyadan keyin u saytdagi **/yangiliklar** sahifasida chiqadi. Keyin postni tahrirlab, `#sayt` ni olib tashlang — post saytdan yo'qoladi.

---

## Kundalik foydalanish qoidalari

| Heshteg | Nima qiladi |
|---|---|
| `#sayt` | Postni saytga chiqaradi (**majburiy**) |
| `#muhim` | Postni ro'yxat tepasiga qadab qo'yadi |
| `#tadbir`, `#natija`, `#elon` | Kategoriya (yangiliklar sahifasida filtr) |
| `#uz`, `#ru`, `#en` | Post tilini qo'lda belgilash. Odatda shart emas, til avtomatik aniqlanadi |

Bu heshteglar saytda ko'rinmaydi, faqat boshqaruv uchun ishlatiladi. Boshqa heshteglar (masalan, `#maktab`) matnda qoladi.

- **Sarlavha:** postning birinchi qatori sarlavha bo'ladi. Shuning uchun birinchi qatorni qisqa va aniq yozing.
- **Albom (bir nechta rasm):** `#sayt` ni albom izohiga yozing. Barcha rasmlar bitta yangilikka birlashadi.
- **Video:** video saytda saqlanmaydi. Uning muqova rasmi va "Videoni Telegramda ko'rish" tugmasi chiqadi.
- **Tahrirlash:** matnni tahrirlasangiz, saytda ham yangilanadi.
- **Postni saytdan olib tashlash:** postni **tahrirlab, `#sayt` ni o'chiring**. Post darhol yo'qoladi, uning rasmlari ham serverdan o'chiriladi (brauzer va CDN keshidagi nusxalari 1 soat ichida tugaydi).
- **Rasmlar faqat `#sayt` bo'lganda yuklanadi:** `#sayt` siz albom yoki post rasmlari saytga umuman saqlanmaydi.
  ⚠️ Telegram kanaldan post o'chirilganini botga bildirmaydi. Agar postni avval `#sayt` ni olib tashlamasdan o'chirib yuborsangiz, u saytda qolib ketadi. Bunday holatda dasturchiga murojaat qiling.
- **Eski postlar:** bot faqat u admin bo'lgandan keyingi postlarni ko'radi. Eski postni saytga chiqarish uchun uni tahrirlab, `#sayt` qo'shing. Eski albom bo'lsa, bu usulda faqat izohli rasm keladi, shuning uchun albomni qayta post qilgan ma'qul.

## Zaxira usul (bot ishlamasa)

Netlify'da `NEWS_SOURCE=scrape` qo'shib, saytni qayta joylang. Shunda sayt kanalning ommaviy sahifasini (`t.me/s/turon_odobilm`) o'qib, `#sayt` li postlarni ko'rsatadi.
Bu usul mo'rt: Telegram sahifa tuzilishini o'zgartirsa, ishlamay qolishi mumkin. Shuning uchun uni faqat vaqtinchalik ishlating.
