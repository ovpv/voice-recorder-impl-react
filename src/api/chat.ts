export async function postChat(query: string): Promise<string> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  })
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  const data = (await res.json()) as { response: string }
  return data.response
}
