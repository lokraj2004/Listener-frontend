import { useState, useEffect } from 'react'


import ConsoleView from './components/ConsoleView'
import ControlPanel from './components/ControlPanel'
import { socket } from './services/socket'
import './styles/console.css'

export default function App() {
  const [logs, setLogs] = useState([])
  const [listenerRunning, setListenerRunning] = useState(false)

  // Unified logger (used by control panel & later sockets)
  const addLog = (type, message) => {
    setLogs(prev => [
      ...prev,
      {
        time: new Date().toLocaleTimeString(),
        type,
        message
      }
    ])
  }

useEffect(() => {
  socket.on('log', (log) => {
    addLog(log.type, log.message)
  })

  socket.on('listener-status', (data) => {
    if (data.status === 'running') {
      setListenerRunning(true)
      addLog('info', 'Listener started')
    }

    if (data.status === 'stopped') {
      setListenerRunning(false)

      if (data.reason === 'inactivity') {
        addLog('warn', 'Listener auto-stopped due to inactivity')
      } else {
        addLog('info', 'Listener stopped')
      }
    }
  })

  return () => {
    socket.off('log')
    socket.off('listener-status')
  }
}, [])


  const clearLogs = () => setLogs([])

  return (
    <>
      <ControlPanel
        onClearLogs={clearLogs}
        addLog={addLog}
        listenerRunning={listenerRunning}
      />
      <ConsoleView logs={logs} />
    </>
  )
}
