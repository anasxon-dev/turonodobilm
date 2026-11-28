// Minimal subset of the Telegram Bot API types we rely on.
export type TgEntity = {
  type: string
  offset: number
  length: number
  url?: string
}

export type TgPhotoSize = {
  file_id: string
  file_unique_id: string
  width: number
  height: number
  file_size?: number
}

export type TgMessage = {
  message_id: number
  date: number
  edit_date?: number
  chat: { id: number; type: string; username?: string; title?: string }
  text?: string
  entities?: TgEntity[]
  caption?: string
  caption_entities?: TgEntity[]
  photo?: TgPhotoSize[]
  video?: { file_id: string; width: number; height: number; thumbnail?: TgPhotoSize; thumb?: TgPhotoSize }
  media_group_id?: string
}

export type TgUpdate = {
  update_id: number
  channel_post?: TgMessage
  edited_channel_post?: TgMessage
}

export type NewsLang = 'uz' | 'ru' | 'en'
export type Category = 'tadbir' | 'natija' | 'elon'

export type NewsImage = {
  /** Storage key, served by /api/news/img/<key>, or an absolute https URL (scrape fallback). */
  key: string
  width: number
  height: number
}

/** One Telegram message as we persist it (one blob per message). */
export type StoredMessage = {
  messageId: number
  chatId: number
  date: number
  editDate?: number
  mediaGroupId?: string
  text: string
  entities: TgEntity[]
  images: NewsImage[]
  /**
   * Telegram photo references (file ids, no token inside) kept so photos can be
   * downloaded only once the post is visible, and dropped again when it is hidden.
   */
  sources?: TgPhotoSize[]
  hasVideo: boolean
  channelUsername: string
}

/** Normalised message plus the Telegram file ids that still need downloading. */
export type NormalizedMessage = Omit<StoredMessage, 'images'> & {
  photo?: TgPhotoSize
  videoThumb?: TgPhotoSize
}

export type Segment = {
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  strike?: boolean
  code?: boolean
  pre?: boolean
  quote?: boolean
  spoiler?: boolean
  href?: string
}

export type NewsPost = {
  id: string
  date: number
  title: string
  body: Segment[]
  excerpt: string
  lang: NewsLang
  pinned: boolean
  categories: Category[]
  images: NewsImage[]
  hasVideo: boolean
  telegramUrl: string
}
