export const requiredAdmissionFields = ['parentName', 'phone', 'branch'] as const
export const optionalAdmissionFields = ['childName', 'grade', 'language', 'message'] as const

type Field = (typeof requiredAdmissionFields)[number] | (typeof optionalAdmissionFields)[number]
export type AdmissionData = Record<Field, string>

export type AdmissionResult = { ok: true; data: AdmissionData } | { ok: false; error: string }

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim().slice(0, 500) : ''
}

/**
 * Reads the Apps Script web-app URL from env, forgiving stray spaces or quotes
 * pasted into the hosting UI. Returns null unless it is an https script.google.com URL.
 */
export function parseScriptUrl(raw: string | undefined): string | null {
  const value = raw?.trim().replace(/^["']+|["']+$/g, '').trim()
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && url.hostname === 'script.google.com' ? url.toString() : null
  } catch {
    return null
  }
}

export function validateAdmission(body: unknown): AdmissionResult {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid body' }
  const input = body as Record<string, unknown>

  // Honeypot: real people never see or fill this field.
  if (clean(input.website)) return { ok: false, error: 'spam' }

  const data = Object.fromEntries(
    [...requiredAdmissionFields, ...optionalAdmissionFields].map((field) => [field, clean(input[field])]),
  ) as AdmissionData

  const missing = requiredAdmissionFields.find((field) => !data[field])
  if (missing) return { ok: false, error: `Missing field: ${missing}` }

  return { ok: true, data }
}
