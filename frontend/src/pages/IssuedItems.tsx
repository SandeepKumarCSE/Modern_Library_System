import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { activeIssues, fineForIssue, reissueIssue, returnIssue, type Issue } from '../lib/api'
import { useToast } from '../components/toast'

function calcFineLocal(dueAt: string) {
  const now = new Date()
  const due = new Date(dueAt)
  const lateDays = Math.ceil((now.getTime() - due.getTime()) / (1000*60*60*24))
  const overdue = lateDays > 0 ? lateDays : 0
  return { overdue, fine: overdue * 50 }
}

export default function IssuedItems() {
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [fetchingFineId, setFetchingFineId] = useState<number | null>(null)
  const navigate = useNavigate()
  const { show } = useToast()
  const [details, setDetails] = useState<Issue | null>(null)

  useEffect(() => {
    activeIssues().then(setIssues).finally(() => setLoading(false))
  }, [])

  async function refresh() {
    setLoading(true)
    try {
      const list = await activeIssues()
      setIssues(list)
    } finally {
      setLoading(false)
    }
  }

  async function onReturn(id: number) {
    try {
      const updated = await returnIssue(id)
      setIssues(prev => prev.map(i => i.id === id ? updated : i))
      show({ title: 'Item returned', variant: 'success' })
      navigate('/dashboard')
    } catch (e: any) {
      show({ title: 'Return failed', description: String(e?.message || e), variant: 'error' })
    }
  }

  async function onReissue(id: number) {
    try {
      const updated = await reissueIssue(id)
      setIssues(prev => prev.map(i => i.id === id ? updated : i))
      show({ title: 'Item reissued', variant: 'success' })
      navigate('/dashboard')
    } catch (e: any) {
      show({ title: 'Reissue failed', description: String(e?.message || e), variant: 'error' })
    }
  }

  async function onShowFine(id: number) {
    setFetchingFineId(id)
    try {
      const amt = await fineForIssue(id)
      show({ title: `Fine: ₹${amt}`, variant: 'info', timeout: 2000 })
    } catch (e: any) {
      show({ title: 'Fine fetch failed', description: String(e?.message || e), variant: 'error' })
    } finally {
      setFetchingFineId(null)
    }
  }

  if (loading) return <div className="mx-auto max-w-7xl px-6 py-10">Loading…</div>

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Issued Items</h1>
        <div className="flex items-center gap-2">
          <button className="btn-outline" onClick={refresh} disabled={loading}>{loading? 'Refreshing…' : 'Refresh'}</button>
          <Link to="/dashboard" className="btn-outline">Back to Dashboard</Link>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {issues.map(item => {
          const { overdue, fine } = calcFineLocal(item.dueAt)
          const daysLeft = Math.ceil((new Date(item.dueAt).getTime() - Date.now()) / (1000*60*60*24))
          return (
            <div key={item.id} className="glass p-0 overflow-hidden">
              <div className="aspect-[3/2] bg-black/30 overflow-hidden">
                {item.item.coverUrl ? (
                  <img
                    src={item.item.coverUrl}
                    alt={item.item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
                  />
                ) : null}
              </div>
              <div className="p-4">
                <div className="text-sm font-medium">{item.item.title}</div>
                <div className="text-xs text-white/60">Due: {new Date(item.dueAt).toLocaleDateString()}</div>
                <div className="mt-2 text-xs">
                  {overdue > 0 ? (
                    <span className="text-red-400">Overdue by {overdue} day(s) · Fine: ₹{fine}</span>
                  ) : (
                    <span className="text-white/70">Days left: {daysLeft}</span>
                  )}
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="btn-outline" onClick={() => setDetails(item)}>Details</button>
                  <button className="btn-outline" onClick={() => onReturn(item.id)}>Return</button>
                  <button className="btn-primary" onClick={() => onReissue(item.id)}>Reissue</button>
                  <button className="btn-outline" onClick={() => onShowFine(item.id)} disabled={fetchingFineId===item.id}>{fetchingFineId===item.id ? '...' : 'Fine'}</button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {details && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="glass w-full max-w-md p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Issuer Details</h2>
              <button className="btn-outline" onClick={() => setDetails(null)}>Close</button>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div><span className="text-white/60">Title:</span> {details.item.title}</div>
              <div><span className="text-white/60">Registration No:</span> {details.studentRegNo}</div>
              <div><span className="text-white/60">Name:</span> {details.studentName}</div>
              <div><span className="text-white/60">Year:</span> {details.studentYear || '—'}</div>
              <div><span className="text-white/60">Branch:</span> {details.studentBranch || '—'}</div>
              <div><span className="text-white/60">Issued:</span> {new Date(details.issuedAt).toLocaleDateString()}</div>
              <div><span className="text-white/60">Due:</span> {new Date(details.dueAt).toLocaleDateString()}</div>
              {details.returnedAt && (
                <div><span className="text-white/60">Returned:</span> {new Date(details.returnedAt).toLocaleDateString()}</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
