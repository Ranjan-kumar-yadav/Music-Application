import { useState } from 'react'
import Button from '../components/Button'
import SongCard from '../components/SongCard'

function Playlists({
  playlists,
  songs,
  favoriteSongs,
  onCreatePlaylist,
  onDeletePlaylist,
  onAddSong,
  onRemoveSong,
  onToggleFavorite,
  onPlay,
}) {
  const [playlistName, setPlaylistName] = useState('')
  const [description, setDescription] = useState('')
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null)
  const [feedback, setFeedback] = useState('')

  const selectedPlaylist =
    playlists.find((playlist) => playlist.id === selectedPlaylistId) ??
    playlists[0] ??
    null

  const createPlaylist = (event) => {
    event.preventDefault()
    const playlist = onCreatePlaylist(playlistName, description)
    setSelectedPlaylistId(playlist.id)
    setPlaylistName('')
    setDescription('')
    setFeedback(`Created "${playlist.name}".`)
  }

  const addSong = (song) => {
    const alreadyAdded = selectedPlaylist.songs.some(
      (playlistSong) =>
        playlistSong.title === song.title &&
        playlistSong.artist === song.artist,
    )

    if (alreadyAdded) {
      setFeedback(`${song.title} is already in this playlist.`)
      return
    }

    onAddSong(selectedPlaylist.id, song)
    setFeedback(`Added ${song.title} to "${selectedPlaylist.name}".`)
  }

  const deletePlaylist = (playlist) => {
    onDeletePlaylist(playlist.id)
    if (playlist.id === selectedPlaylistId) setSelectedPlaylistId(null)
    setFeedback(`Deleted "${playlist.name}".`)
  }

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
          YOUR PERSONAL COLLECTION
        </p>
        <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
          Your <span className="text-green-400">Playlists.</span>
        </h1>
        <p className="mt-4 max-w-2xl leading-7 text-gray-400">
          Create collections from the Renix demo catalog and play songs from
          your playlists.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
        <aside>
          <form
            onSubmit={createPlaylist}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
          >
            <h2 className="text-xl font-bold">Create a playlist</h2>
            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="playlist-name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Name
                </label>
                <input
                  id="playlist-name"
                  name="playlistName"
                  value={playlistName}
                  onChange={(event) => setPlaylistName(event.target.value)}
                  maxLength={60}
                  required
                  placeholder="e.g. Evening favourites"
                  className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-green-400 focus:ring-2 focus:ring-green-400/10"
                />
              </div>
              <div>
                <label
                  htmlFor="playlist-description"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Description <span className="text-gray-500">(optional)</span>
                </label>
                <textarea
                  id="playlist-description"
                  name="description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={3}
                  maxLength={180}
                  placeholder="What is this playlist for?"
                  className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-green-400 focus:ring-2 focus:ring-green-400/10"
                />
              </div>
              <Button type="submit" className="w-full rounded-xl">
                Create playlist
              </Button>
            </div>
          </form>

          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">Your playlists</h2>
              <span className="text-sm text-gray-500" aria-live="polite">
                {playlists.length}
              </span>
            </div>

            {playlists.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {playlists.map((playlist) => (
                  <article
                    key={playlist.id}
                    className={`flex min-w-0 items-center gap-3 rounded-2xl border p-4 transition ${
                      selectedPlaylist?.id === playlist.id
                        ? 'border-green-400/40 bg-green-400/[0.06]'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlaylistId(playlist.id)
                        setFeedback('')
                      }}
                      aria-pressed={selectedPlaylist?.id === playlist.id}
                      className="min-w-0 flex-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                    >
                      <span className="block truncate font-semibold text-white">
                        {playlist.name}
                      </span>
                      <span className="mt-1 block text-sm text-gray-400">
                        {playlist.songs.length}{' '}
                        {playlist.songs.length === 1 ? 'song' : 'songs'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePlaylist(playlist)}
                      aria-label={`Delete ${playlist.name}`}
                      className="shrink-0 rounded-lg px-3 py-2 text-sm text-gray-400 transition hover:bg-red-400/10 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
                    >
                      Delete
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/15 px-5 py-8 text-center">
                <p className="font-semibold">No playlists yet</p>
                <p className="mt-2 text-sm text-gray-400">
                  Create a playlist to start collecting songs.
                </p>
              </div>
            )}
          </div>
        </aside>

        <div className="min-w-0">
          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className="mb-5 rounded-xl border border-green-400/20 bg-green-400/5 px-4 py-3 text-sm text-green-300"
            >
              {feedback}
            </p>
          )}

          {selectedPlaylist ? (
            <section>
              <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
                  PLAYLIST DETAILS
                </p>
                <h2 className="mt-2 break-words text-2xl font-bold sm:text-3xl">
                  {selectedPlaylist.name}
                </h2>
                {selectedPlaylist.description && (
                  <p className="mt-2 whitespace-pre-wrap break-words text-gray-400">
                    {selectedPlaylist.description}
                  </p>
                )}
              </div>

              <div className="mb-10">
                <h3 className="mb-4 text-lg font-bold">Songs in playlist</h3>
                {selectedPlaylist.songs.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3">
                    {selectedPlaylist.songs.map((song) => (
                      <div key={`${song.title}-${song.artist}`}>
                        <SongCard
                          {...song}
                          isFavorite={favoriteSongs.some(
                            (favorite) => favorite.title === song.title,
                          )}
                          onToggleFavorite={() => onToggleFavorite(song)}
                          onPlay={() => onPlay(song)}
                        />
                        <Button
                          variant="secondary"
                          className="mt-2 w-full rounded-xl"
                          onClick={() => {
                            onRemoveSong(selectedPlaylist.id, song)
                            setFeedback(`Removed ${song.title} from the playlist.`)
                          }}
                        >
                          Remove song
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-white/15 px-5 py-8 text-center">
                    <p className="font-semibold">This playlist is empty</p>
                    <p className="mt-2 text-sm text-gray-400">
                      Add songs from the catalog below.
                    </p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="mb-4 text-lg font-bold">Add songs</h3>
                <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3">
                  {songs
                    .filter(
                      (song) =>
                        !selectedPlaylist.songs.some(
                          (playlistSong) =>
                            playlistSong.title === song.title &&
                            playlistSong.artist === song.artist,
                        ),
                    )
                    .map((song) => (
                      <div key={`${song.title}-${song.artist}`}>
                        <SongCard
                          {...song}
                          isFavorite={favoriteSongs.some(
                            (favorite) => favorite.title === song.title,
                          )}
                          onToggleFavorite={() => onToggleFavorite(song)}
                          onPlay={() => onPlay(song)}
                        />
                        <Button
                          className="mt-2 w-full rounded-xl"
                          onClick={() => addSong(song)}
                        >
                          Add to playlist
                        </Button>
                      </div>
                    ))}
                </div>
              </div>
            </section>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 px-5 py-12 text-center">
              <h2 className="text-xl font-semibold">Choose a playlist</h2>
              <p className="mt-2 text-gray-400">
                Create a playlist or select one to view its songs.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Playlists
