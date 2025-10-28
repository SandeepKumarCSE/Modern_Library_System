import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.06] to-transparent opacity-10" />
        <div className="absolute -top-40 -left-40 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      </div>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 items-center gap-10">
          <div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
              The Librarian's Futuristic Console
            </h1>
            <p className="mt-4 text-white/70 max-w-prose">
              Manage books, journals, magazines, research papers and media with speed. Issue, reissue, and track fines in a minimal, high-contrast workspace.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/login" className="btn-primary">Login</Link>
              <Link to="/signup" className="btn-outline">Sign up</Link>
            </div>
          </div>
          <div className="relative overflow-hidden h-96 md:h-[33.6rem]">
            <img
              src="/images/hero-2.jpg"
              alt="Modern library workspace"
              className="w-full h-full object-cover"
            />
            {/* edge fade overlays */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[color:var(--bg)] to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[color:var(--bg)] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[color:var(--bg)] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[color:var(--bg)] to-transparent" />
          </div>
        </div>
      </section>
    </div>
  )
}
