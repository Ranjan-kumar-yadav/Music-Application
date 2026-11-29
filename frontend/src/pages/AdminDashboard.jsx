function OverviewCard({ label, value }) {
  return (
    <article className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
      <p className="text-sm leading-6 text-gray-400">{label}</p>
      <p className="mt-2 text-3xl font-bold text-white" aria-live="polite">
        {value}
      </p>
    </article>
  )
}

function EmptyState({ title, description }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-8 text-center sm:py-10">
      <h3 className="font-semibold text-gray-200">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-gray-500">
        {description}
      </p>
    </div>
  )
}

function AdminDashboard({
  songs = [],
  favoriteSongs = [],
  playlists = [],
  listeningHistory = [],
  currentSong = null,
  isPlaying = false,
}) {
  const overview = [
    { label: 'Total Songs', value: songs.length },
    { label: 'Total Favorites', value: favoriteSongs.length },
    { label: 'Total Playlists', value: playlists.length },
    { label: 'Listening History Count', value: listeningHistory.length },
  ]

  return (
    <section className="mx-auto min-h-screen min-w-0 max-w-7xl px-4 py-10 text-white sm:px-6 sm:py-14">
      <header className="mb-9 flex min-w-0 flex-wrap items-start justify-between gap-4 sm:mb-10 sm:items-end">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
            RENIX OVERVIEW
          </p>
          <h1 className="mt-3 break-words text-3xl font-bold sm:text-4xl lg:text-5xl">
            Admin Dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400 sm:text-base sm:leading-7">
            A read-only overview of local frontend demo data. This is not a
            protected admin panel and does not show real users or analytics.
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-green-400/25 bg-green-400/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-green-300">
          Demo Mode
        </span>
      </header>

      <section aria-labelledby="admin-overview-heading" className="mb-9 sm:mb-10">
        <h2 id="admin-overview-heading" className="sr-only">Demo overview</h2>
        <div className="grid min-w-0 grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {overview.map((item) => (
            <OverviewCard key={item.label} label={item.label} value={item.value} />
          ))}
        </div>
      </section>

      <div className="grid min-w-0 gap-6 lg:grid-cols-2 lg:gap-8">
        <section aria-labelledby="admin-catalog-heading" className="min-w-0">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
              LOCAL CATALOG
            </p>
            <h2 id="admin-catalog-heading" className="mt-2 text-xl font-bold sm:text-2xl">
              Music Catalog
            </h2>
          </div>
          {songs.length ? (
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              {songs.map((song) => (
                <article
                  key={`${song.title}-${song.artist}`}
                  className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <h3 className="truncate font-semibold text-white">{song.title}</h3>
                  <p className="mt-1 truncate text-sm text-gray-400">{song.artist}</p>
                  <span className="mt-3 inline-flex max-w-full truncate rounded-full border border-green-400/20 bg-green-400/5 px-2.5 py-1 text-xs text-green-300">
                    {song.mood || 'Mood not set'}
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No songs in the catalog"
              description="Catalog entries will appear here when they are available in the local demo data."
            />
          )}
        </section>

        <section aria-labelledby="admin-playlists-heading" className="min-w-0">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
              LOCAL DEMO DATA
            </p>
            <h2 id="admin-playlists-heading" className="mt-2 text-xl font-bold sm:text-2xl">
              Playlist Overview
            </h2>
          </div>
          {playlists.length ? (
            <div className="space-y-3">
              {playlists.map((playlist) => (
                <article
                  key={playlist.id}
                  className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h3 className="break-words font-semibold text-white">{playlist.name}</h3>
                      <p className="mt-1 break-words text-sm leading-6 text-gray-400">
                        {playlist.description || 'No description provided.'}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-300">
                      {playlist.songs.length} {playlist.songs.length === 1 ? 'song' : 'songs'}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No playlists yet"
              description="Playlists created in this frontend demo will be listed here."
            />
          )}
        </section>

        <section aria-labelledby="admin-favorites-heading" className="min-w-0">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
              SAVED IN THIS SESSION
            </p>
            <h2 id="admin-favorites-heading" className="mt-2 text-xl font-bold sm:text-2xl">
              Favorites Overview
            </h2>
          </div>
          {favoriteSongs.length ? (
            <ul className="space-y-3">
              {favoriteSongs.map((song) => (
                <li
                  key={`${song.title}-${song.artist}`}
                  className="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-white">{song.title}</p>
                    <p className="mt-1 truncate text-sm text-gray-400">{song.artist}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-green-400/20 bg-green-400/5 px-2.5 py-1 text-xs text-green-300">
                    {song.mood || 'Mood not set'}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              title="No favorite songs yet"
              description="Songs saved to Favorites in this session will appear here."
            />
          )}
        </section>

        <section aria-labelledby="admin-activity-heading" className="min-w-0">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-green-400">
              SESSION ACTIVITY
            </p>
            <h2 id="admin-activity-heading" className="mt-2 text-xl font-bold sm:text-2xl">
              Recent Listening Activity
            </h2>
          </div>
          {currentSong && (
            <div className="mb-3 rounded-2xl border border-green-400/20 bg-green-400/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-green-300">
                Currently selected song
              </p>
              <p className="mt-2 truncate font-semibold text-white">{currentSong.title}</p>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-400">
                <p className="truncate">{currentSong.artist}</p>
                <span className="shrink-0">Demo player: {isPlaying ? 'Playing' : 'Paused'}</span>
              </div>
            </div>
          )}
          {listeningHistory.length ? (
            <ol className="space-y-3">
              {listeningHistory.map((song) => (
                <li
                  key={`${song.title}-${song.artist}`}
                  className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="truncate font-semibold text-white">{song.title}</p>
                  <p className="mt-1 truncate text-sm text-gray-400">{song.artist}</p>
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState
              title="No listening activity yet"
              description="Songs played in this frontend session will appear here in their current order."
            />
          )}
        </section>
      </div>
    </section>
  )
}

export default AdminDashboard
