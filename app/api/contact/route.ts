import { NextResponse } from 'next/server'
import { initializeApp, cert, getApps } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'
import fs from 'fs'
import path from 'path'

// Support three options for providing service account credentials:
// 1) FIREBASE_SERVICE_ACCOUNT_JSON  -> the JSON object stringified
// 2) FIREBASE_SERVICE_ACCOUNT_BASE64 -> base64-encoded JSON
// 3) FIREBASE_SERVICE_ACCOUNT_PATH -> path to JSON file (relative to project root)

const saJsonEnv = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
const saBase64 = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64
const saPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH || 'serviceAccountKey.json'

let serviceAccount: any | null = null
try {
  if (saJsonEnv) {
    serviceAccount = JSON.parse(saJsonEnv)
  } else if (saBase64) {
    const decoded = Buffer.from(saBase64, 'base64').toString('utf8')
    serviceAccount = JSON.parse(decoded)
  } else {
    const p = path.join(process.cwd(), saPath)
    if (fs.existsSync(p)) {
      const file = fs.readFileSync(p, 'utf8')
      serviceAccount = JSON.parse(file)
    }
  }
} catch (err) {
  console.warn('Could not parse Firebase service account:', err)
  serviceAccount = null
}

if (!getApps().length) {
  if (!serviceAccount) {
    console.warn('No Firebase service account configured — Firestore writes will fail until configured')
  } else {
    initializeApp({ credential: cert(serviceAccount) })
  }
}

const db = getApps().length ? getFirestore() : null

// Basic in-memory rate limiter (best-effort; replace with Redis or provider in prod)
const RATE_LIMIT_WINDOW_MS = 60 * 1000 // 1 minute
const RATE_LIMIT_MAX = 5 // max requests per window per IP
const rateMap = new Map<string, { count: number; first: number }>()

function getClientIP(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return req.headers.get('x-real-ip') || 'unknown'
}

function sanitize(input: string) {
  return String(input).replace(/[<>]/g, (c) => (c === '<' ? '&lt;' : '&gt;'))
}

export async function POST(req: Request) {
  try {
    const payload = await req.json()
    const name = (payload?.name || '').toString().trim()
    const email = (payload?.email || '').toString().trim()
    const subject = (payload?.subject || '').toString().trim()
    const message = (payload?.message || '').toString().trim()

    // Basic validation and limits
    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 })
    }
    if (name.length > 100 || email.length > 254 || subject.length > 200 || message.length > 5000) {
      return NextResponse.json({ error: 'Uno o más campos exceden el tamaño permitido' }, { status: 413 })
    }

    // Rate limiting per IP (best-effort in-memory)
    const ip = getClientIP(req)
    const now = Date.now()
    const entry = rateMap.get(ip) || { count: 0, first: now }
    if (now - entry.first > RATE_LIMIT_WINDOW_MS) {
      entry.count = 0
      entry.first = now
    }
    entry.count += 1
    rateMap.set(ip, entry)
    if (entry.count > RATE_LIMIT_MAX) {
      return NextResponse.json({ error: 'Rate limit excedido, intenta más tarde' }, { status: 429 })
    }

    if (!db) {
      return NextResponse.json({ error: 'Firestore no inicializado. Configura las credenciales de Firebase.' }, { status: 500 })
    }

    // Store sanitized content to reduce XSS risk when rendering later
    await db.collection('messages').add({
      name: sanitize(name),
      email: sanitize(email),
      subject: sanitize(subject),
      message: sanitize(message),
      createdAt: new Date(),
      ip: ip === 'unknown' ? null : ip,
    })

    return NextResponse.json({ ok: true })
  } catch (err: any) {
    console.error('Error saving message to Firestore:', err)
    return NextResponse.json({ error: err?.message || 'Error interno' }, { status: 500 })
  }
}
