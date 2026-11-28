import { NextResponse } from 'next/server'
import { validateAdmission } from '@/lib/admission'

export async function POST(request: Request) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL
  if (!scriptUrl) {
    console.error('[admission] GOOGLE_APPS_SCRIPT_URL is not set')
    return NextResponse.json({ error: 'Admission form is not configured' }, { status: 500 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const result = validateAdmission(body)
  if (!result.ok) {
    // Pretend success to bots so they don't retry with a different payload.
    if (result.error === 'spam') return NextResponse.json({ success: true })
    return NextResponse.json({ error: result.error }, { status: 400 })
  }

  try {
    const googleResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(result.data),
      redirect: 'follow',
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
    })
    if (!googleResponse.ok) {
      return NextResponse.json({ error: 'Google Sheets request failed' }, { status: 502 })
    }
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Unable to submit application' }, { status: 502 })
  }
}
