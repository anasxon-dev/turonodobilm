import students from '@/public/images/students.webp'
import classroom from '@/public/images/classroom.webp'
import itLab from '@/public/images/it-lab.webp'
import facade from '@/public/images/facade.webp'
import computerClass from '@/public/images/computer-class.webp'
// From the school's Telegram channel (@turonodobilm).
import dayMorning from '@/public/images/day-morning.webp'
import dayLesson from '@/public/images/day-lesson.webp'
import dayBreak from '@/public/images/day-break.webp'
import dayEvening from '@/public/images/day-evening.webp'
import stage1to4 from '@/public/images/stage-1-4.webp'
import stage5to9 from '@/public/images/stage-5-9.webp'
import stage10to11 from '@/public/images/stage-10-11.webp'

export const languages = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' }
export type Language = keyof typeof languages
export const languageCodes = Object.keys(languages) as Language[]

export const officialContact = {
  phone: '+998 55 808 55 75',
  phoneHref: 'tel:+998558085575',
  telegram: 'https://t.me/turonodobilm',
  telegramHandle: '@turonodobilm',
  license: '№038782',
}

/** Real school photos. Replace files in public/images/ to update (see docs/rasmlar-royxati.md). */
export const schoolImages = { students, classroom, itLab, facade, computerClass }

/** Photo for each step of "A day at Turon" (same order as copy.day.steps). */
export const dayImages = [dayMorning, dayLesson, itLab, dayBreak, dayEvening]

export const programs = [
  { range: '1–4', image: stage1to4 },
  { range: '5–9', image: stage5to9 },
  { range: '10–11', image: stage10to11 },
]

export const branches = [
  { name: 'Furqat', lat: 40.47584743, lon: 70.74656296 },
  { name: 'Qo‘qon', lat: 40.5186616, lon: 70.9442254 },
  { name: 'Yaypan', lat: 40.3643523, lon: 70.8001028 },
  { name: 'Oltiariq', lat: 40.4053324, lon: 71.4678156 },
].map((branch) => ({
  ...branch,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${branch.lat}%2C${branch.lon}`,
  directionsUrl:`https://www.google.com/maps/dir/?api=1&destination=${branch.lat}%2C${branch.lon}`,
  yandexUrl: `https://yandex.uz/maps/?pt=${branch.lon}%2C${branch.lat}&z=16&l=map`,
}))
