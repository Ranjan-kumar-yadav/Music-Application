
import { useState } from 'react'
import { Link, NavLink } from 'react-router'

function Navbar({ currentPage }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', page: 'home', to: '/' },
    { label: 'Discover', page: 'discover', to: '/discover' },
    { label: 'Library', page: 'library', to: '/library' },
    { label: 'Favorites', page: 'favorites', to: '/favorites' },
    { label: 'Playlists', page: 'playlists', to: '/playlists' },
    { label: 'Listening History', page: 'history', to: '/history' },
    { label: 'Profile', page: 'profile', to: '/profile' },
    { label: 'Emotion Detection', page: 'emotion', to: '/emotion' },
    { label: 'Recommendations', page: 'recommendations', to: '/recommendations' },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0f0d]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
        <Link to="/" className="text-2xl font-bold tracking-tight text-white">
          Renix<span className="text-green-400">.</span>
        </Link>

        <div className="hidden items-center gap-8 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.page}
              to={link.to}
              aria-current={currentPage === link.page ? 'page' : undefined}
              className={`whitespace-nowrap text-sm transition hover:text-green-400 ${
                currentPage === link.page
                  ? 'font-semibold text-green-400'
                  : 'text-gray-400'
              }`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/signin"
            className="inline-flex items-center justify-center rounded-full bg-green-400 px-6 py-3 text-sm font-semibold text-black transition duration-200 hover:bg-green-300"
          >
            Sign In
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-green-400/50 hover:text-green-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 xl:hidden"
            aria-label={
              isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          >
            {isMobileMenuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-5 w-5"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`${isMobileMenuOpen ? 'block' : 'hidden'} border-t border-white/10 px-6 py-3 xl:hidden`}
      >
        <div className="mx-auto flex max-w-7xl flex-col">
          {navLinks.map((link) => (
            <NavLink
              key={link.page}
              to={link.to}
              aria-current={currentPage === link.page ? 'page' : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`whitespace-nowrap rounded-lg px-3 py-3 text-sm transition hover:bg-white/5 hover:text-green-400 ${
                currentPage === link.page
                  ? 'font-semibold text-green-400'
                  : 'text-gray-300'
              }`}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Navbar




