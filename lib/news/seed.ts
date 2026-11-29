import { DEFAULT_CHANNEL_USERNAME } from './channel'
import type { StoredMessage } from './types'

// Sample posts shown ONLY in development while the store is empty,
// so the news UI can be built and reviewed before the bot is connected.
const base = { chatId: 0, entities: [], hasVideo: false, channelUsername: DEFAULT_CHANNEL_USERNAME }
const day = 86400
const now = Math.floor(Date.UTC(2026, 10, 27) / 1000)

export const seedMessages: StoredMessage[] = [
  {
    ...base,
    messageId: 9001,
    date: now - 1 * day,
    text: 'Qabul 2027/2028 o‘quv yili uchun boshlandi\nBarcha filiallarda 1–11-sinflarga hujjatlar qabul qilinmoqda. Batafsil ma’lumot uchun +998 55 808 55 75 raqamiga qo‘ng‘iroq qiling. #sayt #muhim #elon',
    images: [{ key: '/images/facade.webp', width: 1920, height: 1440 }],
  },
  {
    ...base,
    messageId: 9002,
    date: now - 3 * day,
    text: 'IT haftaligi yakunlandi\nO‘quvchilarimiz bir hafta davomida dasturlash, robototexnika va veb-dizayn bo‘yicha mashg‘ulotlarda qatnashdi.\n\nEng yaxshi loyihalar mualliflari taqdirlandi! #sayt #tadbir',
    images: [
      { key: '/images/it-lab.webp', width: 1920, height: 1440 },
      { key: '/images/computer-class.webp', width: 1024, height: 768 },
    ],
  },
  {
    ...base,
    messageId: 9003,
    date: now - 6 * day,
    text: 'Итоги олимпиады по математике\nНаши ученики заняли призовые места на городской олимпиаде. Поздравляем ребят и их учителей! #sayt #natija',
    images: [{ key: '/images/students.webp', width: 1920, height: 1440 }],
  },
  {
    ...base,
    messageId: 9004,
    date: now - 9 * day,
    text: 'Open lesson for parents\nParents visited our English classes and saw how students learn through conversation. #sayt #en',
    images: [{ key: '/images/classroom.webp', width: 1920, height: 1440 }],
    hasVideo: true,
  },
]
