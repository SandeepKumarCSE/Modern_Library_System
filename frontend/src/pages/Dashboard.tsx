import { Link } from 'react-router-dom'

const cards = [
  { title: 'Add New Item', to: '/dashboard/add-item' },
  { title: 'Issue Item', to: '/dashboard/issue' },
  { title: 'Issued Items', to: '/dashboard/issued' },
]

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="text-white/60 text-sm mt-1">Welcome, Librarian. Choose an action.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map(card => (
          <Link key={card.title} to={card.to} className="glass p-6 hover:bg-white/10 transition-colors">
            <div className="text-lg font-medium">{card.title}</div>
            <div className="text-sm text-white/60 mt-1">Open {card.title.toLowerCase()}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
