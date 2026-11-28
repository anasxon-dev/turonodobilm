# Saytga kerakli rasmlar ro'yxati

Hozir saytda maktabning 5 ta haqiqiy surati bor. Yangi rasm tayyor bo'lsa, `public/images/` papkasidagi **xuddi shu nomli faylni almashtiring**, kod o'zgarishi shart emas.

Rasm talablari:
- JPG yoki WebP formatda.
- Uzun tomoni kamida 1920 px.
- Yorug', tabiiy, odamlar yuzi aniq ko'rinadigan bo'lsin.
- Telefon kamerasi yetarli. Gorizontal (landshaft) suratga oling.

> ⚠️ Bolalar suratini saytga qo'yishdan oldin ota-onalarning roziligini oling.

| # | Fayl | Qayerda ishlatiladi | Nima bo'lishi kerak | Hozir |
|---|---|---|---|---|
| 1 | `students.webp` | Bosh ekran (hero), "Darsda" qadami, 1–4-sinflar kartasi, OG rasm | Darsda qiziqib o'tirgan, jilmaygan o'quvchilar; ustoz ham kadrda bo'lsa yaxshi. **Eng muhim rasm.** | bor |
| 2 | `facade.webp` | "Ertalab" qadami, /maktab sahifasi hero'si | Ertalab darvoza oldida o'quvchilarni kutib olish lahzasi (hozir bino surati) | bor, almashtirish tavsiya etiladi |
| 3 | `it-lab.webp` | "Til va IT" qadami, 10–11-sinflar kartasi | Kompyuter sinfida dars | bor |
| 4 | `classroom.webp` | "Tanaffusda" qadami, 5–9-sinflar kartasi | **Tanaffus yoki hovlida o'ynayotgan, kulayotgan bolalar** (hozir bo'sh sinf surati) | bor, almashtirish tavsiya etiladi |
| 5 | `computer-class.webp` | "Kun oxirida" qadami | Kun oxirida xayrlashish, ota-ona bolani olib ketayotgan lahza | bor (vaqtincha) |
| 6 | `teachers/<ism>.webp` | Ustozlar bo'limi | Har bir ustozning kvadrat portreti (kamida 600×600), neytral fon | **yo'q — bo'lim yashirin** |
| 7 | — (matn) | Ota-onalar fikri bo'limi | 3–6 ta haqiqiy fikr: ism, qaysi sinf o'quvchisining ota-onasi, filial | **yo'q — bo'lim yashirin** |
| 8 | `hero.mp4` (ixtiyoriy) | Bosh ekran foni | 8–12 soniyalik, ovozsiz, < 3 MB video | yo'q, kerak bo'lsa qo'shamiz |

## Ustozlar va ota-onalar fikrini qo'shish

`lib/site-content.ts` faylidagi `teachers` va `parentReviews` ro'yxatlarini to'ldiring. Fayl ichida namuna yozilgan. Ro'yxat bo'sh bo'lsa, tegishli bo'lim saytda ko'rinmaydi, ya'ni o'ylab topilgan ma'lumot hech qachon chiqmaydi.

## Maktab tasdiqlashi kerak bo'lgan matnlar

Quyidagi va'dalar ota-onalar uchun yozilgan. Ular maktabdagi haqiqiy holatga mos kelishi kerak, mos kelmasa `lib/site-translations.ts` faylida tahrirlang:
- "Ustozlar har bir bolani ismi bilan taniydi".
- "Kun salom va tabassum bilan boshlanadi, o'quvchilarni ostonada kutib olamiz".
- "Kun davomida tanish va mas'uliyatli kattalar e'tiborida".
- Narx bloki: narx sinf, til va filialga bog'liqligi.
