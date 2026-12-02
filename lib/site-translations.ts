import type { Language } from "@/lib/site-data";

type Item = { title: string; text: string };

export type SiteCopy = {
  nav: Array<{ label: string; href: string }>;
  mainNavigation: string;
  menuOpen: string;
  menuClose: string;
  chooseLanguage: string;
  apply: string;
  call: string;
  telegram: string;
  skipToContent: string;
  back: string;
  footer: {
    tagline: string;
    contact: string;
    navigation: string;
    branches: string;
    license: string;
    rights: string;
  };
  hero: {
    eyebrow: string;
    title: Array<{ text: string; accent?: boolean }>;
    intro: string;
    orCall: string;
    trust: string[];
    imageAlt: string;
  };
  promises: { label: string; title: string; items: Item[] };
  day: {
    label: string;
    title: string;
    text: string;
    steps: Array<Item & { time: string; alt: string }>;
  };
  programs: {
    label: string;
    title: string;
    text: string;
    gradeLabel: string;
    cards: Item[];
  };
  results: {
    label: string;
    title: string;
    text: string;
    note: string;
    cards: Array<Item & { metric: string }>;
    licenseLabel: string;
    licenseSince: string;
  };
  news: {
    label: string;
    title: string;
    all: string;
    empty: string;
    emptyAction: string;
    readMore: string;
    viewTelegram: string;
    video: string;
    pinned: string;
    categories: Record<"tadbir" | "natija" | "elon", string>;
    langNames: Record<Language, string>;
    share: string;
    copied: string;
    backToList: string;
    pageTitle: string;
    pageText: string;
    filterAll: string;
    untitled: string;
    fresh: string;
    latest: string;
    openPhoto: string;
    closePhoto: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  voices: { reviewsLabel: string; reviewsTitle: string; teachersLabel: string; teachersTitle: string };
  branches: {
    label: string;
    title: string;
    text: string;
    branchLabel: string;
    addresses: string[];
    directions: string;
    yandexLink: string;
    mapAria: string;
  };
  admissionInfo: {
    label: string;
    title: string;
    text: string;
    factorsTitle: string;
    factors: string[];
    stepsTitle: string;
    steps: Item[];
    faqTitle: string;
    faqs: Array<[string, string]>;
  };
  form: {
    title: string;
    text: string;
    parent: string;
    phone: string;
    phonePlaceholder: string;
    branch: string;
    more: string;
    child: string;
    grade: string;
    language: string;
    languages: [string, string];
    message: string;
    select: string;
    send: string;
    sending: string;
    successTitle: string;
    successText: string;
    successNext: string;
    another: string;
    error: string;
    privacy: string;
    required: string;
  };
  maktab: {
    label: string;
    kicker: string;
    title: string;
    body: string;
    introTitle: string;
    sections: Array<[string, string]>;
    nextLabel: string;
    nextTitle: string;
  };
  notFound: { label: string; title: string; text: string; home: string };
};

export const siteCopy: Record<Language, SiteCopy> = {
  uz: {
    nav: [
      { label: "Maktab", href: "/maktab" },
      { label: "Bir kun", href: "/#bir-kun" },
      { label: "Ta’lim", href: "/#talim" },
      { label: "Natijalar", href: "/#natijalar" },
      { label: "Yangiliklar", href: "/yangiliklar" },
      { label: "Filiallar", href: "/#filiallar" },
      { label: "Narx va qabul", href: "/#qabul" },
    ],
    mainNavigation: "Asosiy navigatsiya",
    menuOpen: "Menyuni ochish",
    menuClose: "Menyuni yopish",
    chooseLanguage: "Tilni tanlash",
    apply: "Qabulga yozilish",
    call: "Qo‘ng‘iroq",
    telegram: "Telegram",
    skipToContent: "Asosiy mazmunga o‘tish",
    back: "Bosh sahifa",
    footer: {
      tagline: "Bilim, odob va kelajak — bir maktabda.",
      contact: "Aloqa",
      navigation: "Bo‘limlar",
      branches: "Filiallar",
      license: "Davlat litsenziyasi №038782 · 14.09.2022",
      rights: "Turon Odob-Ilm xususiy maktabi",
    },
    hero: {
      eyebrow: "Farg‘ona viloyatidagi litsenziyalangan xususiy maktab",
      title: [
        { text: "Bu yerda farzandingiz " },
        { text: "xavfsiz, qadrli", accent: true },
        { text: " va har kuni o‘sib boradi." },
      ],
      intro: "Bilim, odob va kelajak — bir maktabda. 1–11-sinflar, o‘zbek va rus tillarida.",
      orCall: "yoki qo‘ng‘iroq qiling",
      trust: ["Litsenziya №038782", "4 ta filial", "1–11-sinflar", "O‘zbek va rus tillarida"],
      imageAlt: "Turon Odob-Ilm o‘quvchilari darsda",
    },
    promises: {
      label: "Ota-onalarga va’damiz",
      title: "Har bir ota-ona uch narsaga ishonch hosil qilishni xohlaydi.",
      items: [
        {
          title: "Xavfsiz",
          text: "Farzandingiz kun davomida tanish va mas’uliyatli kattalar e’tiborida bo‘ladi. Siz xotirjam ishlaysiz.",
        },
        {
          title: "Qadrli",
          text: "Ustozlar har bir bolani ismi bilan taniydi, uning fe’l-atvori va qiziqishlarini hisobga oladi.",
        },
        {
          title: "O‘sadi",
          text: "Bilim, til va IT ko‘nikmalari — natijasi CEFR, IELTS va olimpiadalarda ko‘rinadi.",
        },
      ],
    },
    day: {
      label: "Turonda bir kun",
      title: "Ertalabdan kechgacha — farzandingizning kuni shunday o‘tadi.",
      text: "Maktab bola uchun ikkinchi uy. Shuning uchun har bir soatini o‘ylab tashkil qilamiz.",
      steps: [
        {
          time: "Ertalab",
          title: "Iliq kutib olish",
          text: "Kun salom va tabassum bilan boshlanadi. O‘quvchilarni maktab ostonasida kutib olamiz.",
          alt: "Kichik o‘quvchilar maktab kiraverishi oldida",
        },
        {
          time: "Darsda",
          title: "Diqqat bilan o‘tadigan darslar",
          text: "Yorug‘ sinflar, zamonaviy jihozlar va savol berishga undaydigan ustozlar.",
          alt: "Boshlang‘ich sinf o‘quvchilari dars tinglamoqda",
        },
        {
          time: "Til va IT",
          title: "Ingliz tili va dasturlash",
          text: "Kompyuter sinfida raqamli savodxonlik, ingliz tilida esa jonli muloqot.",
          alt: "O‘quvchilar kompyuter sinfida",
        },
        {
          time: "Tanaffusda",
          title: "Do‘stlar va muloqot",
          text: "Tanaffuslarda o‘yin, suhbat va do‘stlik — bola maktabga sog‘inib keladi.",
          alt: "Bolalar maktab sport maydonchasida badminton o‘ynamoqda",
        },
        {
          time: "Kun oxirida",
          title: "Uyga — yangi bilim bilan",
          text: "Bola uyga yangi bilim, yaxshi kayfiyat va ertangi kunga qiziqish bilan qaytadi.",
          alt: "Sovg‘a olgan o‘quvchilar maktab hovlisida",
        },
      ],
    },
    programs: {
      label: "Ta’lim bosqichlari",
      title: "Har bir yoshga — o‘z yo‘li.",
      text: "Har bir bosqich o‘quvchining yoshi va keyingi rivojiga mos quriladi.",
      gradeLabel: "sinflar",
      cards: [
        { title: "Boshlang‘ich ta’lim", text: "Asosiy bilimlar, o‘qishga qiziqish va mustahkam odatlar uchun poydevor." },
        { title: "Umumiy o‘rta ta’lim", text: "Fanlararo fikrlash, til va raqamli ko‘nikmalarni chuqurlashtirish." },
        { title: "Yuqori sinflar", text: "Mustaqil qaror, akademik tayyorgarlik va keyingi bosqichga yo‘nalish." },
      ],
    },
    results: {
      label: "Natijalar",
      title: "Natijalar o‘zi gapiradi.",
      text: "O‘quvchilarimizning xalqaro imtihonlar va fan olimpiadalaridagi yutuqlari.",
      note: "Raqamlar maktab taqdim etgan ma’lumotlar asosida.",
      cards: [
        { metric: "900+", title: "CEFR sertifikati", text: "CEFR imtihonida sertifikat olgan o‘quvchilar." },
        { metric: "100+", title: "IELTS natijasi", text: "IELTS imtihonidan natija olgan o‘quvchilar." },
        { metric: "5+", title: "SAT natijasi", text: "SAT imtihonidan natija olgan o‘quvchilar." },
        { metric: "Ko‘plab", title: "Olimpiada sovrinlari", text: "Fan olimpiadalarida qo‘lga kiritilgan sovrinli o‘rinlar." },
      ],
      licenseLabel: "Davlat litsenziyasi",
      licenseSince: "14.09.2022 dan beri",
    },
    news: {
      label: "Yangiliklar",
      title: "Maktab hayotidan so‘nggi xabarlar",
      all: "Barcha yangiliklar",
      empty: "Hozircha yangilik yo‘q. Maktab hayotini Telegram kanalimizda kuzatib boring.",
      emptyAction: "Kanalga o‘tish",
      readMore: "Batafsil",
      viewTelegram: "Telegramda ko‘rish",
      video: "Videoni Telegramda ko‘rish",
      pinned: "Muhim",
      categories: { tadbir: "Tadbir", natija: "Natija", elon: "E’lon" },
      langNames: { uz: "O‘zbekcha", ru: "Ruscha", en: "Inglizcha" },
      share: "Ulashish",
      copied: "Havola nusxalandi",
      backToList: "Barcha yangiliklar",
      pageTitle: "Yangiliklar",
      pageText: "Tadbirlar, natijalar va e’lonlar — to‘g‘ridan-to‘g‘ri maktab kanalidan.",
      filterAll: "Hammasi",
      untitled: "Maktab yangiligi",
      fresh: "Yangi",
      latest: "Yangilik",
      openPhoto: "Rasmni kattalashtirish",
      closePhoto: "Yopish",
      prevPhoto: "Oldingi rasm",
      nextPhoto: "Keyingi rasm",
    },
    voices: {
      reviewsLabel: "Ota-onalar fikri",
      reviewsTitle: "Ishonch — eng katta baho.",
      teachersLabel: "Ustozlar",
      teachersTitle: "Farzandingiz kimlardan o‘rganadi.",
    },
    branches: {
      label: "Filiallar",
      title: "To‘rt filial — o‘zingizga eng yaqinini tanlang.",
      text: "Uyingizga yaqin filialni tanlang — manzili va yo‘li xaritada ko‘rinadi.",
      branchLabel: "Filial",
      addresses: [
        "Farg‘ona viloyati, Furqat tumani, Yangi MFY, Surpa, 405-uy",
        "Qo‘qon shahri, Shohruhobod ko‘chasi",
        "O‘zbekiston tumani, Yaypan, Ziyokor ko‘chasi",
        "Oltiariq tumani, Qapchug‘ay MFY",
      ],
      directions: "Yo‘l topish",
      yandexLink: "Yandex xaritada",
      mapAria: "filial xaritada",
    },
    admissionInfo: {
      label: "Narx va qabul",
      title: "Narx sinf va filialga bog‘liq — bitta qo‘ng‘iroqda aniq aytamiz.",
      text: "To‘lov miqdori sinf, ta’lim tili va filialga qarab belgilanadi. Ariza qoldiring yoki qo‘ng‘iroq qiling — aniq narx va bo‘sh o‘rinlarni aytamiz.",
      factorsTitle: "Narx nimaga bog‘liq",
      factors: ["Sinf (1–11)", "Ta’lim tili", "Filial"],
      stepsTitle: "Qabul 3 qadamda",
      steps: [
        { title: "Ariza qoldiring", text: "Bir daqiqa: ismingiz, telefon va filial." },
        { title: "Biz qo‘ng‘iroq qilamiz", text: "Narx, bo‘sh o‘rinlar va savollaringizga javob beramiz." },
        { title: "Maktabga tashrif", text: "Farzandingiz bilan kelib, sinflar va ustozlar bilan tanishasiz." },
      ],
      faqTitle: "Ko‘p beriladigan savollar",
      faqs: [
        ["O‘qish narxi qancha?", "Narx sinf, ta’lim tili va filialga bog‘liq. Ariza qoldiring yoki +998 55 808 55 75 raqamiga qo‘ng‘iroq qiling — aniq summani aytamiz."],
        ["Qaysi sinflarga qabul qilinadi?", "1–11-sinflarga. Bo‘sh o‘rinlar filial va sinfga qarab farq qiladi."],
        ["Ta’lim qaysi tillarda?", "O‘zbek va rus tillarida."],
        ["Filiallar qayerda?", "Furqat, Qo‘qon, Yaypan va Oltiariqda. Manzillar “Filiallar” bo‘limida."],
        ["Ariza berganimdan keyin nima bo‘ladi?", "Maktab jamoasi siz bilan bog‘lanib, narx, hujjatlar va tashrif vaqtini kelishib oladi."],
      ],
    },
    form: {
      title: "Qabulga yozilish",
      text: "Bir daqiqa vaqt oladi. Maktab jamoasi siz bilan o‘zi bog‘lanadi.",
      parent: "Ismingiz",
      phone: "Telefon raqamingiz",
      phonePlaceholder: "+998 90 123 45 67",
      branch: "Filial",
      more: "Qo‘shimcha ma’lumot (ixtiyoriy)",
      child: "Farzandingiz ismi",
      grade: "Sinf",
      language: "Ta’lim tili",
      languages: ["O‘zbek tili", "Rus tili"],
      message: "Savolingiz yoki izoh",
      select: "Tanlang",
      send: "Arizani yuborish",
      sending: "Yuborilmoqda…",
      successTitle: "Rahmat, {name}!",
      successText: "Arizangiz qabul qilindi. Maktab jamoasi tez orada {phone} raqamiga qo‘ng‘iroq qiladi.",
      successNext: "Kutish davomida maktab hayotini Telegram kanalimizda kuzatishingiz mumkin.",
      another: "Yana ariza yuborish",
      error: "Ariza yuborilmadi. Internetni tekshirib, qayta urinib ko‘ring yoki to‘g‘ridan-to‘g‘ri qo‘ng‘iroq qiling.",
      privacy: "Ma’lumotlaringiz faqat qabul bo‘yicha bog‘lanish uchun ishlatiladi.",
      required: "majburiy",
    },
    maktab: {
      label: "Maktab haqida",
      kicker: "Turon Odob-Ilm",
      title: "Bilimga mehr. Odobga tayanch.",
      body: "Turon Odob-Ilm — Farg‘ona viloyatidagi litsenziyalangan xususiy maktab. Biz akademik bilim, zamonaviy ko‘nikma va go‘zal tarbiya uyg‘unligini yaratamiz.",
      introTitle: "Ta’limga jiddiy, bolaga e’tibor bilan.",
      sections: [
        ["Bizning missiyamiz", "Zamonaviy bilim, kuchli tarbiya va keng dunyoqarashga ega avlodni voyaga yetkazish."],
        ["Rasmiy ma’lumot", "1–11-sinflar · O‘zbek / rus tillari · Litsenziya №038782 · 14.09.2022"],
        ["Bizning yondashuvimiz", "Har bir o‘quvchiga individual e’tibor, ochiq muloqot va kundalik rivojlanish uchun aniq muhit."],
      ],
      nextLabel: "Keyingi qadam",
      nextTitle: "Farzandingiz kelajagini birgalikda boshlaymiz.",
    },
    notFound: {
      label: "404 · Sahifa topilmadi",
      title: "Bu sahifa mavjud emas.",
      text: "Manzilni tekshiring yoki bosh sahifaga qayting.",
      home: "Bosh sahifaga qaytish",
    },
  },

  ru: {
    nav: [
      { label: "Школа", href: "/maktab" },
      { label: "Один день", href: "/#bir-kun" },
      { label: "Обучение", href: "/#talim" },
      { label: "Результаты", href: "/#natijalar" },
      { label: "Новости", href: "/yangiliklar" },
      { label: "Филиалы", href: "/#filiallar" },
      { label: "Цены и приём", href: "/#qabul" },
    ],
    mainNavigation: "Основная навигация",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    chooseLanguage: "Выбрать язык",
    apply: "Записаться",
    call: "Позвонить",
    telegram: "Telegram",
    skipToContent: "Перейти к содержимому",
    back: "Главная",
    footer: {
      tagline: "Знания, воспитание и будущее — в одной школе.",
      contact: "Контакты",
      navigation: "Разделы",
      branches: "Филиалы",
      license: "Государственная лицензия №038782 · 14.09.2022",
      rights: "Частная школа Turon Odob-Ilm",
    },
    hero: {
      eyebrow: "Лицензированная частная школа Ферганской области",
      title: [
        { text: "Здесь ваш ребёнок " },
        { text: "в безопасности, его ценят", accent: true },
        { text: " — и он растёт каждый день." },
      ],
      intro: "Знания, воспитание и будущее — в одной школе. 1–11 классы, на узбекском и русском языках.",
      orCall: "или позвоните",
      trust: ["Лицензия №038782", "4 филиала", "1–11 классы", "Узбекский и русский"],
      imageAlt: "Ученики Turon Odob-Ilm на уроке",
    },
    promises: {
      label: "Наше обещание родителям",
      title: "Каждый родитель хочет быть уверен в трёх вещах.",
      items: [
        {
          title: "Безопасно",
          text: "Весь день ребёнок рядом со знакомыми и ответственными взрослыми. Вы спокойно работаете.",
        },
        {
          title: "Ценят",
          text: "Учителя знают каждого ребёнка по имени и учитывают его характер и интересы.",
        },
        {
          title: "Растёт",
          text: "Знания, языки и IT-навыки — результат виден в CEFR, IELTS и на олимпиадах.",
        },
      ],
    },
    day: {
      label: "Один день в Turon",
      title: "С утра до вечера — так проходит день вашего ребёнка.",
      text: "Школа для ребёнка — второй дом. Поэтому мы продумываем каждый час.",
      steps: [
        {
          time: "Утро",
          title: "Тёплая встреча",
          text: "День начинается с приветствия и улыбки. Мы встречаем учеников у входа в школу.",
          alt: "Младшие ученики у входа в школу",
        },
        {
          time: "На уроке",
          title: "Уроки, на которых интересно",
          text: "Светлые классы, современное оборудование и учителя, которые поощряют вопросы.",
          alt: "Ученики начальных классов на уроке",
        },
        {
          time: "Языки и IT",
          title: "Английский и программирование",
          text: "Цифровая грамотность в компьютерном классе и живое общение на английском.",
          alt: "Ученики в компьютерном классе",
        },
        {
          time: "На перемене",
          title: "Друзья и общение",
          text: "Игры, разговоры и дружба на переменах — ребёнок идёт в школу с радостью.",
          alt: "Дети играют в бадминтон на спортивной площадке школы",
        },
        {
          time: "В конце дня",
          title: "Домой — с новыми знаниями",
          text: "Ребёнок возвращается домой с новыми знаниями, хорошим настроением и интересом к завтрашнему дню.",
          alt: "Ученики с подарками во дворе школы",
        },
      ],
    },
    programs: {
      label: "Этапы обучения",
      title: "Каждому возрасту — свой путь.",
      text: "Каждый этап соответствует возрасту ученика и его дальнейшему развитию.",
      gradeLabel: "классы",
      cards: [
        { title: "Начальная школа", text: "Основа для базовых знаний, интереса к учёбе и полезных привычек." },
        { title: "Средняя школа", text: "Углубление межпредметного мышления, языковых и цифровых навыков." },
        { title: "Старшие классы", text: "Самостоятельные решения, академическая подготовка и выбор дальнейшего пути." },
      ],
    },
    results: {
      label: "Результаты",
      title: "Результаты говорят сами за себя.",
      text: "Достижения наших учеников на международных экзаменах и предметных олимпиадах.",
      note: "Показатели — по данным школы.",
      cards: [
        { metric: "900+", title: "Сертификаты CEFR", text: "Ученики, получившие сертификат CEFR." },
        { metric: "100+", title: "Результаты IELTS", text: "Ученики, сдавшие экзамен IELTS." },
        { metric: "5+", title: "Результаты SAT", text: "Ученики, сдавшие экзамен SAT." },
        { metric: "Много", title: "Призы олимпиад", text: "Призовые места на предметных олимпиадах." },
      ],
      licenseLabel: "Государственная лицензия",
      licenseSince: "с 14.09.2022",
    },
    news: {
      label: "Новости",
      title: "Свежие новости из жизни школы",
      all: "Все новости",
      empty: "Пока новостей нет. Следите за жизнью школы в нашем Telegram-канале.",
      emptyAction: "Перейти в канал",
      readMore: "Подробнее",
      viewTelegram: "Открыть в Telegram",
      video: "Смотреть видео в Telegram",
      pinned: "Важно",
      categories: { tadbir: "Мероприятие", natija: "Результат", elon: "Объявление" },
      langNames: { uz: "Узбекский", ru: "Русский", en: "Английский" },
      share: "Поделиться",
      copied: "Ссылка скопирована",
      backToList: "Все новости",
      pageTitle: "Новости",
      pageText: "Мероприятия, результаты и объявления — прямо из канала школы.",
      filterAll: "Все",
      untitled: "Новость школы",
      fresh: "Новое",
      latest: "Новость",
      openPhoto: "Увеличить фото",
      closePhoto: "Закрыть",
      prevPhoto: "Предыдущее фото",
      nextPhoto: "Следующее фото",
    },
    voices: {
      reviewsLabel: "Отзывы родителей",
      reviewsTitle: "Доверие — самая высокая оценка.",
      teachersLabel: "Учителя",
      teachersTitle: "У кого учится ваш ребёнок.",
    },
    branches: {
      label: "Филиалы",
      title: "Четыре филиала — выберите ближайший.",
      text: "Выберите ближайший к дому филиал — адрес и дорога видны на карте.",
      branchLabel: "Филиал",
      addresses: [
        "Ферганская область, Фуркатский район, махалля Янги, Сурпа, дом 405",
        "Город Коканд, улица Шохрухобод",
        "Узбекистанский район, Яйпан, улица Зиёкор",
        "Алтыарыкский район, махалля Капчугай",
      ],
      directions: "Проложить маршрут",
      yandexLink: "В Яндекс Картах",
      mapAria: "филиал на карте",
    },
    admissionInfo: {
      label: "Цены и приём",
      title: "Стоимость зависит от класса и филиала — назовём точную сумму за один звонок.",
      text: "Стоимость определяется классом, языком обучения и филиалом. Оставьте заявку или позвоните — назовём точную цену и наличие мест.",
      factorsTitle: "От чего зависит цена",
      factors: ["Класс (1–11)", "Язык обучения", "Филиал"],
      stepsTitle: "Поступление в 3 шага",
      steps: [
        { title: "Оставьте заявку", text: "Одна минута: имя, телефон и филиал." },
        { title: "Мы перезвоним", text: "Расскажем о цене, свободных местах и ответим на вопросы." },
        { title: "Визит в школу", text: "Приходите с ребёнком и познакомьтесь с классами и учителями." },
      ],
      faqTitle: "Частые вопросы",
      faqs: [
        ["Сколько стоит обучение?", "Цена зависит от класса, языка обучения и филиала. Оставьте заявку или позвоните по номеру +998 55 808 55 75 — назовём точную сумму."],
        ["В какие классы идёт приём?", "В 1–11 классы. Наличие мест зависит от филиала и класса."],
        ["На каких языках обучение?", "На узбекском и русском."],
        ["Где находятся филиалы?", "В Фуркате, Коканде, Яйпане и Алтыарыке. Адреса — в разделе «Филиалы»."],
        ["Что будет после заявки?", "Команда школы свяжется с вами и согласует цену, документы и время визита."],
      ],
    },
    form: {
      title: "Запись в школу",
      text: "Это займёт одну минуту. Команда школы сама свяжется с вами.",
      parent: "Ваше имя",
      phone: "Ваш телефон",
      phonePlaceholder: "+998 90 123 45 67",
      branch: "Филиал",
      more: "Дополнительно (необязательно)",
      child: "Имя ребёнка",
      grade: "Класс",
      language: "Язык обучения",
      languages: ["Узбекский", "Русский"],
      message: "Вопрос или комментарий",
      select: "Выберите",
      send: "Отправить заявку",
      sending: "Отправляем…",
      successTitle: "Спасибо, {name}!",
      successText: "Заявка принята. Команда школы скоро позвонит на номер {phone}.",
      successNext: "А пока следите за жизнью школы в нашем Telegram-канале.",
      another: "Отправить ещё одну заявку",
      error: "Заявка не отправилась. Проверьте интернет и попробуйте ещё раз или позвоните нам напрямую.",
      privacy: "Ваши данные используются только для связи по поводу приёма.",
      required: "обязательно",
    },
    maktab: {
      label: "О школе",
      kicker: "Turon Odob-Ilm",
      title: "Любовь к знаниям. Основа воспитания.",
      body: "Turon Odob-Ilm — лицензированная частная школа в Ферганской области. Мы объединяем академические знания, современные навыки и воспитание.",
      introTitle: "Серьёзно к обучению, внимательно к каждому ребёнку.",
      sections: [
        ["Наша миссия", "Воспитать поколение с современными знаниями, сильным характером и широким кругозором."],
        ["Официальная информация", "1–11 классы · Узбекский / русский языки · Лицензия №038782 · 14.09.2022"],
        ["Наш подход", "Индивидуальное внимание каждому ученику, открытое общение и условия для ежедневного развития."],
      ],
      nextLabel: "Следующий шаг",
      nextTitle: "Начнём будущее вашего ребёнка вместе.",
    },
    notFound: {
      label: "404 · Страница не найдена",
      title: "Такой страницы нет.",
      text: "Проверьте адрес или вернитесь на главную.",
      home: "На главную",
    },
  },

  en: {
    nav: [
      { label: "School", href: "/maktab" },
      { label: "A day", href: "/#bir-kun" },
      { label: "Education", href: "/#talim" },
      { label: "Results", href: "/#natijalar" },
      { label: "News", href: "/yangiliklar" },
      { label: "Branches", href: "/#filiallar" },
      { label: "Fees & admission", href: "/#qabul" },
    ],
    mainNavigation: "Main navigation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    chooseLanguage: "Choose language",
    apply: "Apply now",
    call: "Call",
    telegram: "Telegram",
    skipToContent: "Skip to content",
    back: "Home",
    footer: {
      tagline: "Knowledge, character and the future — in one school.",
      contact: "Contact",
      navigation: "Sections",
      branches: "Branches",
      license: "State license No. 038782 · 14 Sep 2022",
      rights: "Turon Odob-Ilm private school",
    },
    hero: {
      eyebrow: "A licensed private school in Fergana region",
      title: [
        { text: "Here your child is " },
        { text: "safe, valued", accent: true },
        { text: " and growing every day." },
      ],
      intro: "Knowledge, character and the future — in one school. Grades 1–11, taught in Uzbek and Russian.",
      orCall: "or call us",
      trust: ["License No. 038782", "4 branches", "Grades 1–11", "Uzbek & Russian"],
      imageAlt: "Turon Odob-Ilm students in class",
    },
    promises: {
      label: "Our promise to parents",
      title: "Every parent wants to be sure of three things.",
      items: [
        { title: "Safe", text: "All day long your child is with familiar, responsible adults — so you can work with peace of mind." },
        { title: "Valued", text: "Teachers know every child by name and take their character and interests into account." },
        { title: "Growing", text: "Knowledge, languages and IT skills — with results you can see in CEFR, IELTS and olympiads." },
      ],
    },
    day: {
      label: "A day at Turon",
      title: "From morning to evening — this is how your child's day goes.",
      text: "School is a second home for a child, so we plan every hour with care.",
      steps: [
        { time: "Morning", title: "A warm welcome", text: "The day starts with a greeting and a smile. We meet students at the school door.", alt: "Young students at the school entrance" },
        { time: "In class", title: "Lessons that hold attention", text: "Bright classrooms, modern equipment and teachers who encourage questions.", alt: "Primary students during a lesson" },
        { time: "Languages & IT", title: "English and coding", text: "Digital literacy in the computer lab and real conversation in English.", alt: "Students in the computer lab" },
        { time: "At break", title: "Friends and conversation", text: "Games, talks and friendships at break time — children look forward to school.", alt: "Children playing badminton on the school sports court" },
        { time: "End of day", title: "Home with something new", text: "Children go home with new knowledge, a good mood and curiosity about tomorrow.", alt: "Students with prizes in the schoolyard" },
      ],
    },
    programs: {
      label: "Stages of learning",
      title: "The right path for every age.",
      text: "Each stage is built around the student's age and next step.",
      gradeLabel: "grades",
      cards: [
        { title: "Primary school", text: "A foundation for core knowledge, curiosity and strong habits." },
        { title: "Middle school", text: "Deeper interdisciplinary thinking, language and digital skills." },
        { title: "Senior grades", text: "Independent decisions, academic preparation and next-step guidance." },
      ],
    },
    results: {
      label: "Results",
      title: "The results speak for themselves.",
      text: "Our students' achievements in international exams and subject olympiads.",
      note: "Figures are based on information provided by the school.",
      cards: [
        { metric: "900+", title: "CEFR certificates", text: "Students who earned a CEFR certificate." },
        { metric: "100+", title: "IELTS results", text: "Students with IELTS exam results." },
        { metric: "5+", title: "SAT results", text: "Students with SAT exam results." },
        { metric: "Many", title: "Olympiad prizes", text: "Prize-winning places in subject olympiads." },
      ],
      licenseLabel: "State license",
      licenseSince: "since 14 Sep 2022",
    },
    news: {
      label: "News",
      title: "Latest from school life",
      all: "All news",
      empty: "No news yet. Follow school life on our Telegram channel.",
      emptyAction: "Open the channel",
      readMore: "Read more",
      viewTelegram: "View on Telegram",
      video: "Watch the video on Telegram",
      pinned: "Important",
      categories: { tadbir: "Event", natija: "Result", elon: "Announcement" },
      langNames: { uz: "Uzbek", ru: "Russian", en: "English" },
      share: "Share",
      copied: "Link copied",
      backToList: "All news",
      pageTitle: "News",
      pageText: "Events, results and announcements — straight from the school channel.",
      filterAll: "All",
      untitled: "School news",
      fresh: "New",
      latest: "News",
      openPhoto: "Enlarge photo",
      closePhoto: "Close",
      prevPhoto: "Previous photo",
      nextPhoto: "Next photo",
    },
    voices: {
      reviewsLabel: "Parents say",
      reviewsTitle: "Trust is the highest grade.",
      teachersLabel: "Teachers",
      teachersTitle: "Who your child learns from.",
    },
    branches: {
      label: "Branches",
      title: "Four branches — choose the one closest to you.",
      text: "Pick the branch closest to home — its address and route show on the map.",
      branchLabel: "Branch",
      addresses: [
        "405 Surpa, Yangi MFY, Furqat district, Fergana region",
        "Shohruhobod Street, Kokand",
        "Ziyokor Street, Yaypan, Uzbekistan district",
        "Qapchug‘ay MFY, Oltiariq district",
      ],
      directions: "Get directions",
      yandexLink: "Open in Yandex Maps",
      mapAria: "branch on the map",
    },
    admissionInfo: {
      label: "Fees & admission",
      title: "Fees depend on grade and branch — one call and you'll know exactly.",
      text: "Tuition depends on the grade, language of instruction and branch. Leave a request or call us and we'll tell you the exact fee and available places.",
      factorsTitle: "What the fee depends on",
      factors: ["Grade (1–11)", "Language of instruction", "Branch"],
      stepsTitle: "Admission in 3 steps",
      steps: [
        { title: "Leave a request", text: "One minute: your name, phone and branch." },
        { title: "We call you back", text: "We'll talk about fees, places and answer your questions." },
        { title: "Visit the school", text: "Come with your child to meet the classrooms and teachers." },
      ],
      faqTitle: "Frequently asked questions",
      faqs: [
        ["How much is tuition?", "It depends on the grade, language and branch. Leave a request or call +998 55 808 55 75 and we'll give you the exact amount."],
        ["Which grades do you accept?", "Grades 1–11. Available places vary by branch and grade."],
        ["What languages are classes taught in?", "Uzbek and Russian."],
        ["Where are the branches?", "In Furqat, Kokand, Yaypan and Oltiariq. Addresses are in the Branches section."],
        ["What happens after I apply?", "The school team will contact you to agree on fees, documents and a visit."],
      ],
    },
    form: {
      title: "Apply now",
      text: "It takes one minute. The school team will get in touch with you.",
      parent: "Your name",
      phone: "Your phone number",
      phonePlaceholder: "+998 90 123 45 67",
      branch: "Branch",
      more: "More details (optional)",
      child: "Your child's name",
      grade: "Grade",
      language: "Language of instruction",
      languages: ["Uzbek", "Russian"],
      message: "Your question or comment",
      select: "Choose",
      send: "Send request",
      sending: "Sending…",
      successTitle: "Thank you, {name}!",
      successText: "Your request has been received. The school team will call {phone} soon.",
      successNext: "Meanwhile, you can follow school life on our Telegram channel.",
      another: "Send another request",
      error: "Your request wasn't sent. Check your connection and try again, or call us directly.",
      privacy: "Your details are used only to contact you about admission.",
      required: "required",
    },
    maktab: {
      label: "About the school",
      kicker: "Turon Odob-Ilm",
      title: "A love of learning. A foundation in character.",
      body: "Turon Odob-Ilm is a licensed private school in Fergana region. We bring academic knowledge, modern skills and strong character education together.",
      introTitle: "High standards in learning, personal attention for every child.",
      sections: [
        ["Our mission", "To raise a generation with modern knowledge, strong character and a broad outlook."],
        ["Official information", "Grades 1–11 · Uzbek / Russian · License No. 038782 · 14 Sep 2022"],
        ["Our approach", "Individual attention, open communication and an environment for daily growth."],
      ],
      nextLabel: "Next step",
      nextTitle: "Let's build your child's future together.",
    },
    notFound: {
      label: "404 · Page not found",
      title: "This page doesn't exist.",
      text: "Check the address or go back to the home page.",
      home: "Back to home",
    },
  },
};
