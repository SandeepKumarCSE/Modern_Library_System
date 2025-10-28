import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { createItem, type ItemType } from '../lib/api'
import { useToast } from '../components/toast'

const types = ['Book', 'Magazine', 'Journal', 'Research Paper', 'CD', 'DVD']

export default function AddItem() {
  const navigate = useNavigate()
  const { show } = useToast()
  const [type, setType] = useState(types[0])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [publisher, setPublisher] = useState('')
  const [year, setYear] = useState<number | ''>('')
  const [branch, setBranch] = useState('')
  const [isbn, setIsbn] = useState('')
  const [copies, setCopies] = useState<number | ''>('')
  const [coverUrl, setCoverUrl] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title || !copies) return
    setSubmitting(true)
    try {
      const apiTypeMap: Record<string, ItemType> = {
        'Book': 'BOOK',
        'Magazine': 'MAGAZINE',
        'Journal': 'JOURNAL',
        'Research Paper': 'RESEARCH_PAPER',
        'CD': 'CD',
        'DVD': 'DVD',
      }
      await createItem({
        type: apiTypeMap[type],
        title,
        author: author || undefined,
        publisher: publisher || undefined,
        year: year === '' ? undefined : Number(year),
        branch: branch || undefined,
        isbn: isbn || undefined,
        coverUrl: coverUrl || undefined,
        copiesTotal: Number(copies),
        copiesAvailable: Number(copies),
      })
      show({ title: 'Item saved', variant: 'success' })
      navigate('/dashboard')
      setTitle(''); setAuthor(''); setPublisher(''); setYear(''); setBranch(''); setIsbn(''); setCopies(''); setCoverUrl('')
    } catch (err: any) {
      show({ title: 'Failed to save item', description: String(err?.message || err), variant: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Add New Item</h1>
        <Link to="/dashboard" className="btn-outline">Back to Dashboard</Link>
      </div>
      <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm text-white/70">Type</label>
          <select value={type} onChange={e=>setType(e.target.value)} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2">
            {types.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-white/70">Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" required />
        </div>
        <div>
          <label className="block text-sm text-white/70">Author</label>
          <input value={author} onChange={e=>setAuthor(e.target.value)} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm text-white/70">Publisher</label>
          <input value={publisher} onChange={e=>setPublisher(e.target.value)} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm text-white/70">Year</label>
          <input type="number" value={year} onChange={e=>setYear(e.target.value?Number(e.target.value):'')} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm text-white/70">Branch (comp, mech, it, are, entc)</label>
          <input value={branch} onChange={e=>setBranch(e.target.value)} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm text-white/70">ISBN / ID</label>
          <input value={isbn} onChange={e=>setIsbn(e.target.value)} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm text-white/70">Copies</label>
          <input type="number" value={copies} onChange={e=>setCopies(e.target.value?Number(e.target.value):'')} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm text-white/70">Cover URL</label>
          <input value={coverUrl} onChange={e=>setCoverUrl(e.target.value)} className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2" />
        </div>
        <div className="md:col-span-2 flex justify-end gap-3 pt-2">
          <button type="reset" className="btn-outline">Reset</button>
          <button type="submit" className="btn-primary" disabled={submitting}>{submitting ? 'Saving…' : 'Save Item'}</button>
        </div>
      </form>
    </div>
  )
}
