import { json, redeemCode } from '../lib/codes.js'

export async function POST(request) {
  let body = {}
  try {
    body = await request.json()
  } catch {
    return json(400, { ok: false, error: 'invalid' })
  }

  try {
    const result = await redeemCode(body.code)
    return json(result.ok ? 200 : 400, result)
  } catch (error) {
    console.error(error)
    return json(503, { ok: false, error: 'fail' })
  }
}
