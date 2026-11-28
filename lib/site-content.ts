import type { StaticImageData } from 'next/image'

/**
 * Content slots that need real data from the school.
 * Each section on the home page is hidden while its list is empty,
 * so nothing invented is ever shown. Fill these in to switch them on.
 */

export type ParentReview = {
  /** e.g. "Dilnoza opa, 3-sinf o‘quvchisining onasi" */
  author: string
  branch?: string
  text: string
}

export type Teacher = {
  name: string
  subject: string
  /** Import from public/images/teachers/... (square photo, at least 600×600) */
  photo?: StaticImageData
  experience?: string
}

export const parentReviews: ParentReview[] = [
  // { author: 'Ism Familiya, 5-sinf o‘quvchisining onasi', branch: 'Furqat', text: '…' },
]

export const teachers: Teacher[] = [
  // { name: 'Ism Familiya', subject: 'Ingliz tili', experience: '8 yillik tajriba', photo: teacherPhoto },
]
