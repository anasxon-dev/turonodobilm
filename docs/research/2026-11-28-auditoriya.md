# Tadqiqot xulosasi: Turon Odob-Ilm sayti auditoriyasi

**Usul:** desk research (web qidiruv, ochiq statistika, maktab saytlari tahlili) | **Ishtirokchilar:** yo'q (intervyu o'tkazilmagan)
**Sana:** 2026-11-28

## Qisqa xulosa
Saytga kiruvchilarning deyarli hammasi telefondan kiradi, ko'pincha Telegram/Instagram havolasi orqali. Ular saytdan avval **ishonch**, keyin **amaliy javob** izlaydi: narx, filial, til, qanday ariza berish. Mintaqada xususiy maktab narxlari odatda ochiq e'lon qilinmaydi. Shu sababli "narx so'rov bo'yicha, lekin 1 qadamda bilib olasiz" degan aniq blok raqobatchilardan ustunlik beradi. Ota-onalarning xususiy maktabni tanlash sabablari: **sifat, xavfsizlik va bolaning kelajagi**.

## Asosiy mavzular

### 1. Telefon va ijtimoiy tarmoq birinchi o'rinda
- 10 yoshdan katta aholining 99.3% i telefon va internetdan foydalanadi ([stat.uz](https://stat.uz/en/press-center/news-of-committee/68714-zbekistonliklarning-99-3-foizi-telefondan-fojdalanadi-4)).
- Instagram auditoriyasi taxminan 14 mln, ya'ni aholining ~38% ([DataReportal 2025](https://datareportal.com/reports/digital-2025-uzbekistan), [Kursiv](https://uz.kursiv.media/en/2025-11-09/how-internet-is-changing-uzbekistan-key-figures-for-2025/)). Telegram bo'yicha ishonchli raqam topilmadi, lekin maktabning asosiy kanali Telegram.
- Mobil internet medianasi ~55 Mbit/s, Qo'qon tezlikda Toshkentdan oshgan ([kun.uz](https://kun.uz/en/news/2025/07/25/uzbekistan-ranks-fourth-among-cis-countries-in-mobile-internet-speed), [Kursiv](https://uz.kursiv.media/en/2025-11-09/how-internet-is-changing-uzbekistan-key-figures-for-2025/)).

**Faraz tuzatildi:** "sekin internet" hamma uchun to'g'ri emas, shahar markazlarida tezlik yaxshi. Ammo qishloq filiallari (Yaypan, Oltiariq) va telefon trafigi tejalishini hisobga olib, sahifa **yengil** bo'lishi kerak (LCP < 2.5s).

**Dizaynga ta'siri:** mobile-first; pastda doimiy "Qo'ng'iroq / Telegram / Ariza" paneli; rasmlar AVIF/WebP; video faqat ixtiyoriy.

### 2. Qaror ishonchga tayanadi: sifat, xavfsizlik, kelajak
- Hududiy maqolaga ko'ra, ota-onalar xususiy maktabni sifat, xavfsizlik va farzandining kelajagi uchun tanlaydi ([talimxabarlari.uz](https://talimxabarlari.uz/tag/fargona/)).
- Kichik xususiy maktabda xodimlar bolani va ota-onani yuzidan taniydi, bu qadrlanadi ([kun.uz](https://kun.uz/ru/news/2018/08/09/negosudarstvennoe-obrazovatelnoe-ucrezdenie-vzglad-iznutri)).
- Ishlovchi ota-onalar uchun issiq ovqat va transport muhim ([FarDU jurnali](https://journal.fdu.uz/index.php/sjfsu/article/download/1060/753/1541)).

**Dizaynga ta'siri:** birinchi ekranning va'dasi "xavfsiz, qadrli, o'sadi" bo'ladi. Ishonch bloklari: litsenziya raqami, natijalar, filiallar xaritasi, ota-ona fikrlari va o'qituvchilar uchun slot. "Turonda bir kun" hikoyasi kun tartibini ko'rsatadi. Ovqat va transport haqida faqat maktab tasdiqlasa yoziladi.

### 3. Amaliy savollarga javob yo'q bo'lsa, ota-ona ketib qoladi
- Xalqaro maktab saytlari narx, talablar va qabul bosqichlarini ochiq beradi va ularni forma ortiga yashirmaydi ([Flipsnack](https://blog.flipsnack.com/education-website-design-ideas/)). Qabul jadvali ham ko'rsatiladi ([Finalsite](https://www.finalsite.com/blog/p/~board/b/post/private-school-website-inspiration-december-2025)).
- Toshkentda narxlar ochiq va keskin farq qiladi: masalan, oyiga 3.1 mln so'mdan ([abt.uz](https://abt.uz/blog/toshkentdagi-xususiy-maktablarda-oqish-qancha-turadi-eng-arzon-narxlar-oyiga-31-mln-somdan-boshlanadi)), CIS Tashkent'da esa yiliga 24 ming dollargacha ([anhor.uz](https://anhor.uz/society/private-or-gov/)). Farg'ona va Qo'qon narxlari ochiq manbalarda topilmadi.
- **Hozirgi saytda** narx umuman yo'q, qabul shartlari esa "maktab jamoasi bilan bog'laning" darajasida qolgan.

**Dizaynga ta'siri:** "Narx va qabul" bloki bo'ladi. Unda narx so'rov bo'yicha ekani, narx nimaga bog'liqligi (sinf, filial, til), 3 qadamli qabul jarayoni va bitta tugma ko'rsatiladi. FAQ ham kengaytiriladi.

### 4. Kuchli maktab saytlarida nima ishlaydi
Ko'rib chiqilgan saytlar: CIS Tashkent, British School of Tashkent, St George's Prep (UK), Metropolitan Montessori, Calhoun School va Phillips Exeter.
- Ular kuchli fotosuratlar va hikoya bilan his-tuyg'u uyg'otadi ([Schooljotter](https://www.schooljotter.com/4-best-independent-school-websites-2025)).
- Qabulga yo'l har ekrandan 1 bosishda topiladi.
- Ishonchni testimonial va akkreditatsiya mustahkamlaydi ([HubSpot](https://blog.hubspot.com/website/school-websites)).
- Ularning kamchiligi: og'ir videolar va ko'p menyular. Biz uchun bu xavf, chunki auditoriya telefondan kiradi.

## Segmentlar
| Segment | Tavsif | Ehtiyoj | Taxminiy ulush |
|---|---|---|---|
| Ona/ota (asosiy) | 28–45 yosh, telefondan, Telegram yoki Instagram havolasidan kiradi | Ishonch, xavfsizlik, narx, filial, til, ariza | ~75% |
| Yuqori sinf o'quvchisi | 9–11-sinf | Natijalar (IELTS/SAT), IT, hayot | ~10% |
| Qarindoshlar | Ota-onaga maslahat beruvchilar | Litsenziya, obro' | ~5% |
| O'qituvchi nomzodlar | Ish izlovchilar | Aloqa, maktab muhiti | ~5% |
| Rasmiy tashkilotlar | Davlat va hamkorlar | Litsenziya, manzil, rekvizitlar | <5% |

Ulushlar taxminiy; ular analitika bilan tekshirilishi kerak.

## Tavsiyalar
1. **Birinchi ekran:** bitta va'da ("xavfsiz, qadrli, o'sadi"), bitta tugma va ishonch qatori (litsenziya, 4 filial, 1–11 sinf).
2. **Narx va qabul aniq bo'lsin:** narx nimaga bog'liqligi, 3 qadam, telefon va Telegram.
3. **Ishonch dalillari:** animatsiyali natijalar, filiallar xaritasi, ota-ona fikrlari va o'qituvchilar slotlari (haqiqiy ma'lumot kelganda chiqadi), yangiliklar (Telegram'dan).
4. **Yengil sahifa va doimiy pastki panel.**

## Hali bilmaganlarimiz
- Haqiqiy trafik manbalari (Netlify Analytics yoki Yandex Metrika qo'yish kerak).
- Narx diapazoni, ovqat va transport mavjudligi, sinflardagi o'quvchilar soni — maktab tasdiqlashi kerak.

## Usul cheklovlari
Intervyu va so'rovnoma o'tkazilmagan. Ma'lumotlar ochiq manbalardan olingan, ba'zilari Toshkent yoki boshqa davlatlarga tegishli. Agentlik ro'yxatlari marketing xarakterida.
