export const requiredAdmissionFields = ['parentName', 'phone', 'branch'] as const
export const optionalAdmissionFields = ['childName', 'grade', 'language', 'message'] as const

type Field = (typeof requiredAdmissionFields)[number] | (typeof optionalAdmissionFields)[number]
export type AdmissionData = Record<Field, string>

export type AdmissionResult = { ok: true; data: AdmissionData } | { ok: false; error: string }

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim().slice(0, 500) : ''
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
