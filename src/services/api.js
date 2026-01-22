const BASE_URL = import.meta.env.VITE_API_BASE_URL

if (!BASE_URL) {
  console.error('❌ VITE_API_BASE_URL is not defined')
}

async function handleResponse(res) {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function startListenerAPI() {
  const res = await fetch(`${BASE_URL}/start`, { method: 'POST' })
  return handleResponse(res)
}

export async function stopListenerAPI() {
  const res = await fetch(`${BASE_URL}/stop`, { method: 'POST' })
  return handleResponse(res)
}

export async function deleteAllDataAPI() {
  const res = await fetch(`${BASE_URL}/delete-all`, { method: 'POST' })
  return handleResponse(res)
}

export async function deleteHalfDataAPI() {
  const res = await fetch(`${BASE_URL}/delete-half`, { method: 'POST' })
  return handleResponse(res)
}

export async function deleteTrackingAPI() {
  const res = await fetch(`${BASE_URL}/delete-tracking`, { method: 'POST' })
  return handleResponse(res)
}
