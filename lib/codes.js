import { timingSafeEqual, randomBytes } from 'node:crypto'
import { get, put } from '@vercel/blob'

const PATH = 'oratap-redeem.json'
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

export function adminPasswordOk(input) {
  const expected = process.env.ADMIN_PASSWORD ?? ''
  if (!expected || typeof input !== 'string') return false
  const a = Buffer.from(input)
  const b = Buffer.from(expected)
  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}

function emptyStore() {
  return { codes: [] }
}

async function readStore() {
  try {
    const result = await get(PATH, { access: 'private', useCache: false })
    if (!result || result.statusCode !== 200 || !result.stream) return emptyStore()
    const parsed = JSON.parse(await new Response(result.stream).text())
    if (Array.isArray(parsed?.codes)) return parsed
  } catch {
    // first run, or blob store not ready
  }
  return emptyStore()
}

async function writeStore(store) {
  await put(PATH, JSON.stringify(store), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
  })
}

function segment(length) {
  const bytes = randomBytes(length)
  let out = ''
  for (const byte of bytes) {
    out += ALPHABET[byte % ALPHABET.length]
  }
  return out
}

export function normalizeCode(raw) {
  return String(raw ?? '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
}

function displayCode() {
  return `ORA-${segment(4)}-${segment(4)}`
}

export async function listCodes() {
  const store = await readStore()
  return store.codes
    .slice()
    .reverse()
    .map((item) => ({
      code: item.code,
      note: item.note ?? '',
      maxUses: item.maxUses,
      uses: item.uses ?? 0,
      revoked: Boolean(item.revoked),
      createdAt: item.createdAt,
      lastRedeemedAt: item.lastRedeemedAt ?? null,
    }))
}

export async function createCode({ note, maxUses }) {
  const store = await readStore()
  const item = {
    code: displayCode(),
    note: String(note ?? '').slice(0, 120),
    maxUses: maxUses === 0 ? 0 : Math.max(1, Number(maxUses) || 1),
    uses: 0,
    revoked: false,
    createdAt: new Date().toISOString(),
    lastRedeemedAt: null,
  }
  store.codes.push(item)
  await writeStore(store)
  return item
}

export async function revokeCode(code) {
  const store = await readStore()
  const key = normalizeCode(code)
  const item = store.codes.find((entry) => normalizeCode(entry.code) === key)
  if (!item) return null
  item.revoked = true
  await writeStore(store)
  return item
}

export async function redeemCode(raw) {
  const key = normalizeCode(raw)
  if (key.length < 8) return { ok: false, error: 'invalid' }

  const store = await readStore()
  const item = store.codes.find((entry) => normalizeCode(entry.code) === key)
  if (!item || item.revoked) return { ok: false, error: 'invalid' }

  const maxUses = item.maxUses ?? 1
  const uses = item.uses ?? 0
  if (maxUses !== 0 && uses >= maxUses) return { ok: false, error: 'used' }

  item.uses = uses + 1
  item.lastRedeemedAt = new Date().toISOString()
  await writeStore(store)
  return { ok: true }
}
