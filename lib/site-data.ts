import students from '@/public/images/students.webp'
import classroom from '@/public/images/classroom.webp'
import itLab from '@/public/images/it-lab.webp'
import facade from '@/public/images/facade.webp'
import computerClass from '@/public/images/computer-class.webp'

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
export const dayImages = [facade, students, itLab, classroom, computerClass]

export const programs = [
  { range: '1–4', image: students },
  { range: '5–9', image: classroom },
  { range: '10–11', image: itLab },
]

export const branches = [
  { name: 'Furqat', lat: 40.47584743, lon: 70.74656296 },
  { name: 'Qo‘qon', lat: 40.5186616, lon: 70.9442254 },
  { name: 'Yaypan', lat: 40.3643523, lon: 70.8001028 },
  { name: 'Oltiariq', lat: 40.4053324, lon: 71.4678156 },
].map((branch) => ({
  ...branch,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${branch.lat}%2C${branch.lon}`,
}))
