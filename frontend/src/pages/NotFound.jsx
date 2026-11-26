import { Link } from 'react-router'

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b0f0d] px-6 text-center text-white">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
          404
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-gray-400">
          This page isn't part of Renix. Let's get you back to the music.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-green-400 px-6 py-3 text-sm font-semibold text-black transition hover:bg-green-300"
        >
          Back to Home
        </Link>
      </div>
    </main>
  )
}

export default NotFound
