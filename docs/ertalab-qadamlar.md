# Ertalab: saytni ishga tushirish (taxminan 15 daqiqa)

Tunda nima qilingani: [hisobot](#tunda-nima-qilindi) — ushbu sahifaning oxirida.

## 1. Yangi saytni ko'rib chiqing (2 daqiqa)
Telefoningizda oching: **https://deploy-preview-1--turon-odobilm.netlify.app**
Pastda chiqadigan "Collaborate" paneli Netlify'ning sinov asbobi, asosiy saytda u bo'lmaydi.

## 2. Preview'dagi forma sozlamasini tuzating (1 daqiqa, ixtiyoriy)
Netlify → Environment variables → `GOOGLE_APPS_SCRIPT_URL` → Edit.
**Deploy Previews** va **Branch deploys** maydonlarini tozalab, URL'ni **qaytadan** joylang. Joylashda qo'shimcha belgi, bo'sh joy yoki qo'shtirnoq bo'lmasin.

*Sabab: bu ikki maydondagi qiymat URL sifatida o'qilmayapti. Production'dagi qiymat to'g'ri, asosiy saytdagi forma ishlaydi.*

## 3. Merge qiling — sayt yangilanadi (1 daqiqa)
https://github.com/anasxon-dev/turonodobilm/pull/1 → **Merge pull request**.
Netlify 1–2 daqiqada asosiy saytni yangilaydi. Keyin asosiy saytda bitta sinov arizasini yuboring va Google Sheets'ga tushganini tekshiring.

## 4. Telegram bot (10 daqiqa)
**Qaysi bot ishlatiladi:** "turon site" kanalida allaqachon admin bo'lgan botingizdan foydalaning (tokeni sizda).
Men yaratgan **@turon_sayt_yangiliklar_bot** — zaxira variant. Uni ishlatsangiz, avval kanalga admin qilib qo'shing.

Loyiha papkasida PowerShell oching va ishga tushiring:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\telegram-setup.ps1
```

Skript quyidagilarni qadamma-qadam bajaradi:
1. Tokenni so'raydi (u ekranda ko'rinmaydi).
2. Bot kanalda admin ekanini tekshiradi.
3. Maxfiy so'z yaratib, uni clipboard'ga nusxalaydi.
4. Netlify'ga 2 ta **Secret** o'zgaruvchi qo'shishingizni kutadi. Bu bosqichda Netlify'ni o'zingiz qilasiz:
   - `TELEGRAM_BOT_TOKEN` — token (faqat Production);
   - `TELEGRAM_WEBHOOK_SECRET` — clipboard'dagi so'z (faqat Production);
   - keyin **Trigger deploy** ni bosing.
5. Enter bosganingizdan keyin webhook'ni ulaydi va natijani tekshiradi.

`TELEGRAM_CHANNEL_ID` men tomonimdan allaqachon kiritilgan: ikkala kanal, "turon site" va rasmiy kanal.

## 5. Sinov (1 daqiqa)
"turon site" kanaliga yozing:
```
Sinov yangiligi
Bu post saytda chiqishi kerak #sayt
```
10–20 soniyadan keyin https://turon-odobilm.netlify.app/yangiliklar sahifasida ko'rinadi.
Keyin postni tahrirlab, `#sayt` ni olib tashlang — post saytdan yo'qoladi.

## 6. Rasmiy kanal (keyinroq)
Rasmiy "TURON ODOB-ILM MAKTABLARI" kanalida siz admin emassiz. Kanal admini botni **Administrators → Add admin** orqali qo'shsa, o'sha kanaldagi `#sayt` postlar ham saytga chiqadi. Kodga tegish shart emas.

---

## Tunda nima qilindi
- **Preview haqiqiy Netlify serverida tekshirildi** (mobil va desktop). Hamma rasmlar yuklanadi, gorizontal siljish yo'q.
- **Netlify Blobs xatosi topildi va tuzatildi.** Mavjud bo'lmagan kalitni o'qish 30 soniya osilib, 502 berardi. Endi 1 soniyadan kam vaqtda javob qaytadi. Bu yangiliklar ishlashi uchun muhim edi.
- **Bir nechta kanal qo'llab-quvvatlanadi.** Ikki kanalda bir xil post raqami bo'lsa ham, postlar bir-birining ustiga yozilmaydi.
- **Ariza formasi:** env qiymatidagi bo'sh joy va qo'shtirnoqlar avtomatik tozalanadi. Xato sababi log'ga yoziladi (maxfiy qiymatning o'zisiz).
- **Kanal ID'lari topilib, Netlify'ga kiritildi.** Bot yaratildi. `scripts/telegram-setup.ps1` yozildi.
- **Testlar:** 53/53. TypeScript va build xatosiz.
- **Lighthouse (preview, haqiqiy server):** Accessibility 100. Saytning o'z hajmi 527 KB; preview'dagi 1.6 MB Netlify panelidan keladi.
