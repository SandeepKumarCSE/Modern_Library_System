import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Signup() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-2xl font-semibold">Create admin account</h1>
      <p className="text-white/60 text-sm mt-1">Access is intended for librarians/admin staff.</p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm text-white/70">Full name</label>
          <input
            className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm text-white/70">Email</label>
          <input
            type="email"
            className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm text-white/70">Password</label>
          <input
            type="password"
            className="mt-1 w-full rounded-lg bg-[color:var(--surface)] border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-white/20"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-primary w-full">Create account</button>
      </form>
      <p className="text-xs text-white/50 mt-4">
        Already have an account? <Link to="/login" className="underline hover:text-white">Login</Link>
      </p>
    </div>
  )
}
