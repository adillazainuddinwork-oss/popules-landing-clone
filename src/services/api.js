const BASE = 'https://api.popules.com/api/feed'

export async function fetchFeed({ offset = 0, limit = 15 } = {}) {
  const url = new URL(BASE)
  url.searchParams.set('offset', String(offset))
  url.searchParams.set('limit', String(limit))

  const res = await fetch(url.toString(), { headers: { Accept: 'application/json' } })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`API ${res.status}: ${text}`)
  }

  const data = await res.json()
  // API Popules balas objek { data: [ ... ] } → kita ambil arraynya
  const items = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : [])
  return { items, raw: data }
}
