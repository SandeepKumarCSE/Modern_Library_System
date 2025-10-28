import { useEffect, useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { listItems, issueItem, type Item, type ItemType } from '../lib/api'
import { useToast } from '../components/toast'

const typeOptions = ['BOOK','MAGAZINE','JOURNAL','RESEARCH_PAPER','CD','DVD'] satisfies ItemType[]
const yearOptions = ['FE','SE','TE','BE']
const branchOptions = ['COMP','MECH','IT','ARE','ENTC']

export default function IssueItem() {
  const navigate = useNavigate()
  const { show } = useToast()
  const [items, setItems] = useState<Item[]>([])
  const [type, setType] = useState<string>('')
  const [year, setYear] = useState<string>('')
  const [branch, setBranch] = useState<string>('')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Item | null>(null)
  const [regNo, setRegNo] = useState('')
  const [name, setName] = useState('')
  const [stuYear, setStuYear] = useState('')
  const [stuBranch, setStuBranch] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    listItems().then(setItems).catch(console.error)
  }, [])

  const filtered = useMemo(() => {
    return items.filter(it =>
      (!type || it.type === type) &&
      (!year || String(it.year||'') === year) &&
      (!branch || (it.branch||'') === branch) &&
      (!query || it.title.toLowerCase().includes(query.toLowerCase()))
    )
  }, [items, type, year, branch, query])

  async function onIssue(e: React.FormEvent) {
    e.preventDefault()
    if (!selected) return
    setSubmitting(true)
    try {
      await issueItem({ itemId: selected.id!, regNo, name, year: stuYear, branch: stuBranch })
      show({ title: 'Item issued', variant: 'success' })
      // Optimistic update: reduce available count
      setItems(prev => prev.map(it => it.id === selected.id ? { ...it, copiesAvailable: Math.max(0, (it.copiesAvailable||0) - 1) } : it))
      setSelected(null); setRegNo(''); setName(''); setStuYear(''); setStuBranch('')
      navigate('/dashboard')
    } catch (err: any) {
      show({ title: 'Issue failed', description: String(err?.message || err), variant: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Issue Item</h1>
        <Link to="/dashboard" className="btn-outline">Back to Dashboard</Link>
      </div>

      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
        <select value={type} onChange={e=>setType(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2">
          <option value="">All Types</option>
          {typeOptions.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={year} onChange={e=>setYear(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2">
          <option value="">All Years</option>
          {[...new Set(items.map(i => i.year).filter(Boolean))].map(y => <option key={String(y)} value={String(y)}>{String(y)}</option>)}
        </select>
        <select value={branch} onChange={e=>setBranch(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2">
          <option value="">All Branches</option>
          {branchOptions.map(t => <option key={t}>{t}</option>)}
        </select>
        <input placeholder="Search title" value={query} onChange={e=>setQuery(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
      </div>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.map(item => {
          const available = (item.copiesAvailable||0) > 0
          return (
            <button key={item.id} onClick={() => available && setSelected(item)} className="group text-left relative block rounded-lg overflow-hidden border border-white/10 bg-white/5">
              <div className="aspect-[3/4] bg-black/30 overflow-hidden">
                {item.coverUrl ? (
                  <img
                    src={item.coverUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
                  />
                ) : null}
              </div>
              <div className="p-3">
                <div className="text-sm font-medium line-clamp-1">{item.title}</div>
                <div className="text-xs text-white/60 line-clamp-1">{item.publisher || '—'} · {item.year || '—'} · {item.branch || '—'}</div>
              </div>
              <div className="absolute inset-0 hidden group-hover:flex items-end">
                <div className={`w-full text-center text-xs py-1 ${available? 'bg-green-500 text-black':'bg-red-500 text-black'}`}>
                  {available ? 'Available' : 'Already Issued'}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {selected && (
        <form onSubmit={onIssue} className="mt-8 glass p-4">
          <div className="text-sm mb-3">Issuing: <span className="font-medium">{selected.title}</span></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input placeholder="Registration No" value={regNo} onChange={e=>setRegNo(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" required />
            <input placeholder="Student Name" value={name} onChange={e=>setName(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" required />
            <select value={stuYear} onChange={e=>setStuYear(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2">
              <option value="">Year</option>
              {yearOptions.map(y => <option key={y}>{y}</option>)}
            </select>
            <select value={stuBranch} onChange={e=>setStuBranch(e.target.value)} className="rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2">
              <option value="">Branch</option>
              {branchOptions.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" className="btn-outline" onClick={() => setSelected(null)}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? 'Issuing…' : 'Confirm Issue'}</button>
          </div>
        </form>
      )}
    </div>
  )
}
