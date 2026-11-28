// Display helpers shared by server (metadata) and client (cards, article).
import type { Language } from '../site-data.ts'
import { siteCopy } from '../site-translations.ts'
import type { NewsPost } from './types.ts'

// Own month names: browsers ship different Intl data for Uzbek (some print "M11"),
// which would also make server and client HTML differ.
const MONTHS: Record<Language, string[]> = {
  uz: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
}

export function formatDate(unix: number, lang: Language) {
  // Asia/Tashkent is UTC+5 all year (no DST).
  const date = new Date((unix + 5 * 3600) * 1000)
  const day = date.getUTCDate()
  const month = MONTHS[lang][date.getUTCMonth()]
  const year = date.getUTCFullYear()
  return lang === 'uz' ? `${day}-${month}, ${year}` : `${day} ${month} ${year}`
}

/** Photo-only posts (caption is just "#sayt") have no title: name them by date instead. */
export function displayTitle(post: NewsPost, lang: Language) {
  return post.title || `${siteCopy[lang].news.untitled} · ${formatDate(post.date, lang)}`
}
