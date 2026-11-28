import { useState } from 'react'
import SongCard from '../components/SongCard'

function Recommendations({
  songs = [],
  favoriteSongs = [],
  playSong,
  toggleFavorite,
}) {
  const [selectedMood, setSelectedMood] = useState('All')
  const moods = [...new Set(songs.map((song) => song.mood).filter(Boolean))]
  const visibleSongs =
    selectedMood === 'All'
      ? songs
      : songs.filter((song) => song.mood === selectedMood)

  return (
    <section className="mx-auto min-h-screen min-w-0 max-w-7xl px-4 py-10 text-white sm:px-6 sm:py-14">
      <div className="mb-10 max-w-3xl">
        <span className="inline-flex items-center rounded-full border border-green-400/25 bg-green-400/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-green-300">
          Demo Suggestions
        </span>
        <h1 className="mt-4 break-words text-3xl font-bold min-[360px]:text-4xl sm:text-5xl">
          Your <span className="text-green-400">Recommendations</span>
        </h1>
        <p className="mt-4 leading-7 text-gray-400">
          Explore music suggestions selected from Renix’s local demo catalog.
          These are not personalized or AI-generated recommendations.
        </p>
      </div>

      <section aria-labelledby="recommendation-list-heading" className="min-w-0">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
              A PLACE TO START LISTENING
            </p>
            <h2 id="recommendation-list-heading" className="mt-2 text-2xl font-bold sm:text-3xl">
              Songs to explore
            </h2>
          </div>
          {songs.length > 0 && (
            <p className="text-sm text-gray-500" aria-live="polite">
              {visibleSongs.length} {visibleSongs.length === 1 ? 'song' : 'songs'}
            </p>
          )}
        </div>

        {songs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-5 py-12 text-center">
            <h3 className="text-lg font-semibold">No songs available yet</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-400">
              Demo suggestions will appear here when songs are available in the local catalog.
            </p>
          </div>
        ) : (
          <>
            {moods.length > 0 && (
              <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <div className="mb-3">
                  <h3 className="font-semibold">Browse suggestions by mood</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Filters use the mood labels already assigned in the demo catalog.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['All', ...moods].map((mood) => {
                    const isSelected = selectedMood === mood
                    return (
                      <button
                        key={mood}
                        type="button"
                        onClick={() => setSelectedMood(mood)}
                        aria-pressed={isSelected}
                        className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 ${
                          isSelected
                            ? 'border-green-400/40 bg-green-400/10 text-green-300'
                            : 'border-white/10 bg-black/20 text-gray-300 hover:border-green-400/30 hover:text-white'
                        }`}
                      >
                        {mood}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {visibleSongs.length > 0 ? (
              <div className="grid min-w-0 grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {visibleSongs.map((song) => (
                  <SongCard
                    key={`${song.title}-${song.artist}`}
                    title={song.title}
                    artist={song.artist}
                    mood={song.mood}
                    artwork={song.artwork}
                    isFavorite={favoriteSongs.some(
                      (favorite) =>
                        favorite.title === song.title &&
                        favorite.artist === song.artist,
                    )}
                    onPlay={() => playSong?.(song)}
                    onToggleFavorite={() => toggleFavorite?.(song)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 px-5 py-10 text-center">
                <h3 className="font-semibold">No songs in this mood</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Choose another mood to browse the demo catalog.
                </p>
              </div>
            )}
          </>
        )}
      </section>
    </section>
  )
}

export default Recommendations


