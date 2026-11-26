function Profile({ favoriteSongs, playlists, listeningHistory, currentSong }) {
  const stats = [
    { label: 'Total Favourite Songs', value: favoriteSongs.length },
    { label: 'Total Created Playlists', value: playlists.length },
    { label: 'Total Listening History entries', value: listeningHistory.length },
  ]

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
          YOUR RENIX SPACE
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
          Your <span className="text-green-400">Profile.</span>
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-gray-400">
          A snapshot of your music activity in this demo.
        </p>
      </div>

      <div className="mb-8 flex flex-col gap-5 rounded-2xl border border-green-400/20 bg-gradient-to-br from-[#14251a] via-[#101713] to-[#0d100e] p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
        <div
          role="img"
          aria-label="Renix music note profile avatar"
          className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-full border border-green-300/30 bg-gradient-to-br from-green-400/20 via-emerald-900/50 to-black shadow-lg shadow-green-950/40 ring-4 ring-green-400/5 sm:h-24 sm:w-24"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            fill="none"
            className="h-11 w-11 text-green-300 sm:h-14 sm:w-14"
          >
            <path
              d="M38 12v30.5a9.5 9.5 0 1 1-4-7.75V20l20-4v22.5a9.5 9.5 0 1 1-4-7.75V10l-12 2Z"
              fill="currentColor"
            />
            <path
              d="M12 28h8m-8 8h5m-5 8h8"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2.5"
              opacity=".6"
            />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-400">
            Guest / Demo Profile
          </p>
          <h2 className="mt-3 text-2xl font-bold">Welcome to your music space</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400">
            Real account details will be available after backend authentication.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
          >
            <p className="text-sm leading-6 text-gray-400">{stat.label}</p>
            <p className="mt-3 text-3xl font-bold text-white" aria-live="polite">
              {stat.value}
            </p>
          </article>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
          NOW SELECTED
        </p>
        <h2 className="mt-3 text-xl font-bold">Currently selected song</h2>
        {currentSong ? (
          <div className="mt-4 flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${currentSong.artwork ?? 'from-green-500/30 via-emerald-900/50 to-black'}`}
              aria-hidden="true"
            >
              <span className="text-2xl text-green-200">♫</span>
            </div>
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{currentSong.title}</p>
              <p className="mt-1 truncate text-sm text-gray-400">{currentSong.artist}</p>
            </div>
          </div>
        ) : (
          <p className="mt-3 text-sm text-gray-400">No song is selected right now.</p>
        )}
      </section>
    </section>
  )
}

export default Profile
