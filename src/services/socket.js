import { io } from 'socket.io-client'

// Backend root URL (same backend, no /api path)
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL

if (!SOCKET_URL) {
  console.error('❌ VITE_SOCKET_URL is not defined')
}

export const socket = io(SOCKET_URL, {
  autoConnect: true,
  reconnection: true,
  transports: ['websocket', 'polling'] // safe fallback
})
