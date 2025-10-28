import { Routes, Route, Link } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import AddItem from './pages/AddItem'
import IssueItem from './pages/IssueItem'
import IssuedItems from './pages/IssuedItems'

function App() {
  return (
    <div className="min-h-dvh flex flex-col">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[color:var(--bg)]/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold tracking-tight">Modern Library</Link>
          <nav className="hidden sm:flex gap-4 text-sm text-white/80">
            <Link to="/login" className="hover:text-white">Login</Link>
            <Link to="/signup" className="hover:text-white">Sign up</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/add-item" element={<AddItem />} />
          <Route path="/dashboard/issue" element={<IssueItem />} />
          <Route path="/dashboard/issued" element={<IssuedItems />} />
        </Routes>
      </main>
      <footer className="border-t border-white/10 text-center text-xs text-white/50 py-4">© {new Date().getFullYear()} Modern Library</footer>
    </div>
  )
}

export default App
