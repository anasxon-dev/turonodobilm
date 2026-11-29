// The Telegram channel the site reads news from.
// To switch channels: change TELEGRAM_CHANNEL_USERNAME and TELEGRAM_CHANNEL_ID on Netlify
// (Project configuration -> Environment variables). The value below is only the fallback.
export const DEFAULT_CHANNEL_USERNAME = 'turon_odobilm'

export function newsChannelUsername(): string {
  return process.env.TELEGRAM_CHANNEL_USERNAME?.trim().replace(/^@/, '') || DEFAULT_CHANNEL_USERNAME
}
