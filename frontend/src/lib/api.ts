const BASE_URL = 'http://localhost:8080'

export type ItemType = 'BOOK'|'MAGAZINE'|'JOURNAL'|'RESEARCH_PAPER'|'CD'|'DVD'

export type Item = {
  id?: number
  type: ItemType
  title: string
  author?: string | null
  publisher?: string | null
  year?: number | null
  branch?: string | null
  isbn?: string | null
  coverUrl?: string | null
  copiesTotal: number
  copiesAvailable: number
}

export async function createItem(item: Item): Promise<Item> {
  const res = await fetch(`${BASE_URL}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  })
  if (!res.ok) throw new Error(`Create item failed: ${res.status}`)
  return res.json()
}

export async function listItems(params: { type?: ItemType; branch?: string; year?: number | string; q?: string } = {}): Promise<Item[]> {
  const url = new URL(`${BASE_URL}/api/items`)
  if (params.type) url.searchParams.set('type', params.type)
  if (params.branch) url.searchParams.set('branch', params.branch)
  if (params.year !== undefined && params.year !== null && String(params.year) !== '') url.searchParams.set('year', String(params.year))
  if (params.q) url.searchParams.set('q', params.q)
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`List items failed: ${res.status}`)
  return res.json()
}

export type Issue = {
  id: number
  item: Item
  studentRegNo: string
  studentName: string
  studentYear?: string | null
  studentBranch?: string | null
  issuedAt: string
  dueAt: string
  returnedAt?: string | null
  reissueCount: number
}

export async function issueItem(req: { itemId: number; regNo: string; name: string; year?: string; branch?: string }): Promise<Issue> {
  const res = await fetch(`${BASE_URL}/api/issues/issue`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  })
  if (!res.ok) throw new Error(`Issue item failed: ${res.status}`)
  return res.json()
}

export async function activeIssues(): Promise<Issue[]> {
  const res = await fetch(`${BASE_URL}/api/issues/active`)
  if (!res.ok) throw new Error(`Fetch active issues failed: ${res.status}`)
  return res.json()
}

export async function returnIssue(id: number): Promise<Issue> {
  const res = await fetch(`${BASE_URL}/api/issues/${id}/return`, { method: 'POST' })
  if (!res.ok) throw new Error(`Return failed: ${res.status}`)
  return res.json()
}

export async function reissueIssue(id: number): Promise<Issue> {
  const res = await fetch(`${BASE_URL}/api/issues/${id}/reissue`, { method: 'POST' })
  if (!res.ok) throw new Error(`Reissue failed: ${res.status}`)
  return res.json()
}

export async function fineForIssue(id: number): Promise<number> {
  const res = await fetch(`${BASE_URL}/api/issues/${id}/fine`)
  if (!res.ok) throw new Error(`Fine fetch failed: ${res.status}`)
  return res.json()
}
