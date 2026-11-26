import React from 'react'

function ListeningHistory({ songs = [], onPlay }) {
  return (
    <div className="min-h-screen bg-[#0B0F0D] px-4 py-8 pb-28 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-green-400">
          Your Music Journey
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Listening History
        </h1>

        <p className="mt-3 text-gray-400">
          Revisit the songs you have played recently.
        </p>

        {songs.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-16 text-center">
            <div className="mb-4 text-5xl">♫</div>
            <h2 className="text-xl font-semibold">No listening history yet</h2>
            <p className="mt-2 text-sm text-gray-400">
              Play a song and it will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
            {songs.map((song, index) => (
              <div
                key={song.id ?? `${song.title}-${song.artist}-${index}`}
                className="flex items-center gap-4 border-b border-white/10 px-4 py-4 last:border-b-0 hover:bg-white/[0.04] sm:px-6"
              >
                <span className="w-6 shrink-0 text-sm text-gray-500">
                  {index + 1}
                </span>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-400/30 to-emerald-900/50 text-2xl text-green-300">
                  ♫
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{song.title}</p>
                  <p className="truncate text-sm text-gray-400">
                    {song.artist}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onPlay(song)}
                  aria-label={`Play ${song.title}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-400 text-black transition hover:bg-green-300"
                >
                  ▶
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ListeningHistory