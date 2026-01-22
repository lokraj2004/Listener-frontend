import {
  startListenerAPI,
  stopListenerAPI, deleteAllDataAPI,
  deleteHalfDataAPI,  deleteTrackingAPI
} from '../services/api'

export default function ControlPanel({ onClearLogs, addLog, listenerRunning }) {

  const handleStart = async () => {
    try {
      const res = await startListenerAPI()
      addLog('info', res.message)
    } catch (error) {
      addLog('error', `Failed to start: ${error.message || 'Unknown error'}`)
    }
  }

  const handleStop = async () => {
    try {
      const res = await stopListenerAPI()
      addLog('warn', res.message)
    } catch (error) {
      addLog('error', `Failed to stop: ${error.message || 'Unknown error'}`)
    }
  }
const handleDeleteAll = async () => {
   if (listenerRunning) {
    addLog('warn', 'Stop the listener before deleting all data')
    return
  }
    if (!confirm('⚠️ This will DELETE ALL data. Continue?')) return
    const res = await deleteAllDataAPI()
    addLog('warn', res.message)
  }

  const handleDeleteHalf = async () => {
    if (!confirm('⚠️ This will DELETE OLDEST 50% data. Continue?')) return
    const res = await deleteHalfDataAPI()
    addLog('warn', res.message)
  }

  const handleDeleteTracking = async () => {
  if (!confirm('⚠️ This will delete tracking data for this slot. Continue?')) return

  try {
    const res = await deleteTrackingAPI()
    addLog('warn', res.message)
  } catch (error) {
    addLog('error', 'Failed to delete tracking records')
  }
}


  return (
    <div className="control-panel">
      <h2 className="panel-title">Listener Module</h2>
      <h4 className="panel-subtitle">Environmental Monitoring</h4>

      <div className="button-row">
        <button className="panel-btn" onClick={handleStart}>Start</button>
         <button className="panel-btn stop" onClick={handleStop}>Stop</button>
         <button className="panel-btn warn" onClick={handleDeleteHalf}>Delete 50% Data</button>
         <button className="panel-btn danger" disabled={listenerRunning} title={listenerRunning ? 'Stop listener before deleting all data' : ''} onClick={handleDeleteAll}>Delete Bucket</button>
        <button className="panel-btn warn" onClick={handleDeleteTracking}>Delete Tracking Records</button>
        <button className="panel-btn" onClick={onClearLogs}>Clear Logs</button>
      </div>
    </div>
  )
}
