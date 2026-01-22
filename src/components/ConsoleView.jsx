import { useEffect, useRef, useState } from 'react'
import LogLine from './LogLine'

export default function ConsoleView({ logs }) {
  const containerRef = useRef(null)
  const bottomRef = useRef(null)
  const [autoScroll, setAutoScroll] = useState(true)

  // Auto-scroll only when allowed
  useEffect(() => {
    if (autoScroll) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [logs, autoScroll])

  // Detect whether user is at bottom
  const handleScroll = () => {
    const el = containerRef.current
    if (!el) return

    const isAtBottom =
      el.scrollHeight - el.scrollTop - el.clientHeight < 5

    setAutoScroll(isAtBottom)
  }

  return (
    <div
      className="console-container"
      ref={containerRef}
      onScroll={handleScroll}
    >
      {logs.map((log, index) => (
        <LogLine key={index} log={log} />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
