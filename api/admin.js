import { adminPasswordOk, createCode, json, listCodes, revokeCode } from '../lib/codes.js'

function unauthorized() {
  return json(401, { ok: false, error: 'auth' })
}

export async function POST(request) {
  let body = {}
  try {
    body = await request.json()
  } catch {
    return json(400, { ok: false, error: 'invalid' })
  }

  if (!adminPasswordOk(body.password)) return unauthorized()

  try {
    switch (body.action) {
      case 'login':
        return json(200, { ok: true })
      case 'list':
        return json(200, { ok: true, codes: await listCodes() })
      case 'create': {
        try {
          const item = await createCode({
            note: body.note,
            durationDays: body.durationDays,
          })
          return json(200, { ok: true, code: item })
        } catch (error) {
          if (error.message === 'invalid-duration') {
            return json(400, { ok: false, error: 'invalid' })
          }
          throw error
        }
      }
      case 'revoke': {
        const item = await revokeCode(body.code)
        if (!item) return json(404, { ok: false, error: 'invalid' })
        return json(200, { ok: true })
      }
      default:
        return json(400, { ok: false, error: 'invalid' })
    }
  } catch (error) {
    console.error(error)
    return json(503, { ok: false, error: 'fail' })
  }
}
