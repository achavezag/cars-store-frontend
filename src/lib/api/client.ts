const API_URL = process.env.NEXT_PUBLIC_API_URL!

export async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`)

  if (!res.ok) {
    const text = await res.text()
    console.error("API ERROR:", text)
    throw new Error(`API error: ${res.status}`)
  }

  return res.json()
}