function compactJSON(text) {
  try {
    const parsed = JSON.parse(text)
    return JSON.stringify(parsed) // single-line JSON
  } catch {
    return text
  }
}

export default function LogLine({ log }) {
  const message = compactJSON(log.message)

  return (
    <div className={`log-line log-${log.type}`}>
      <span className="timestamp">[{log.time}]</span>
      <span className="log-message">{message}</span>
    </div>
  )
}
