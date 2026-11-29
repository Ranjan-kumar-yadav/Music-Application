import { useState } from 'react'
import { Route, Routes, useNavigate } from 'react-router'

import Library from './pages/Library'
import Button from './components/Button'
import Navbar from './components/Navbar'
import SongCard from './components/SongCard'
import MoodCard from './components/MoodCard'
import MusicPlayer from './components/MusicPlayer'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import Favorites from './pages/Favorites'
import ListeningHistory from './pages/ListeningHistory'
import Playlists from './pages/Playlists'
import NotFound from './pages/NotFound'
import Profile from './pages/Profile'
import EmotionDetection from './pages/EmotionDetection'
import Recommendations from './pages/Recommendations'
import AdminDashboard from './pages/AdminDashboard'

const pageForPath = {
  '/': 'home',
  '/discover': 'discover',
  '/library': 'library',
  '/favorites': 'favorites',
  '/playlists': 'playlists',
  '/history': 'history',
  '/profile': 'profile',
  '/emotion': 'emotion',
  '/recommendations': 'recommendations',
  '/admin': 'admin',
  '/signin': 'signin',
  '/signup': 'signup',
}

const pathForPage = Object.fromEntries(
  Object.entries(pageForPath).map(([path, page]) => [page, path]),
)

const songs = [
  {
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    mood: 'Happy',
    artwork: 'from-red-500/40 via-orange-900/50 to-black',
  },
  {
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    mood: 'Happy',
    artwork: 'from-orange-400/40 via-amber-900/50 to-black',
  },
  {
    title: 'Levitating',
    artist: 'Dua Lipa',
    mood: 'Surprise',
    artwork: 'from-fuchsia-500/40 via-purple-900/50 to-black',
  },
  {
    title: 'Chaleya',
    artist: 'Arijit Singh',
    mood: 'Happy',
    artwork: 'from-pink-400/40 via-rose-900/50 to-black',
  },
  {
    title: 'Perfect',
    artist: 'Ed Sheeran',
    mood: 'Neutral',
    artwork: 'from-emerald-500/30 via-green-900/40 to-black',
  },
  {
    title: 'Believer',
    artist: 'Imagine Dragons',
    mood: 'Angry',
    artwork: 'from-red-600/40 via-orange-950/50 to-black',
  },
  {
    title: 'Sajni',
    artist: 'Arijit Singh',
    mood: 'Sad',
    artwork: 'from-blue-500/40 via-indigo-950/50 to-black',
  },
  {
    title: 'O Maahi',
    artist: 'Arijit Singh',
    mood: 'Neutral',
    artwork: 'from-teal-400/30 via-emerald-950/50 to-black',
  },
]

const moods = ['Happy', 'Sad', 'Angry', 'Neutral', 'Surprise']
// Static local demo picks, not live popularity data.
const trendingSongs = songs.slice(4, 8)

function App() {
  const navigate = useNavigate()
  const setCurrentPage = (page) => navigate(pathForPage[page] ?? '/')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMood, setSelectedMood] = useState('All')
  const [favoriteSongs, setFavoriteSongs] = useState([])
  const [playlists, setPlaylists] = useState([])
  const [currentSong, setCurrentSong] = useState(null)
  const [listeningHistory, setListeningHistory] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleFavorite = (song) => {
    setFavoriteSongs((previousFavorites) => {
      const alreadyFavorite = previousFavorites.some(
        (favorite) => favorite.title === song.title,
      )

      if (alreadyFavorite) {
        return previousFavorites.filter(
          (favorite) => favorite.title !== song.title,
        )
      }

      return [...previousFavorites, song]
    })
  }

  const createPlaylist = (name, description) => {
    const playlist = {
      id:
        globalThis.crypto?.randomUUID?.() ??
        `playlist-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: name.trim(),
      description: description.trim(),
      songs: [],
    }

    setPlaylists((previousPlaylists) => [...previousPlaylists, playlist])
    return playlist
  }

  const deletePlaylist = (playlistId) => {
    setPlaylists((previousPlaylists) =>
      previousPlaylists.filter((playlist) => playlist.id !== playlistId),
    )
  }

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists((previousPlaylists) =>
      previousPlaylists.map((playlist) => {
        if (playlist.id !== playlistId) return playlist

        const alreadyAdded = playlist.songs.some(
          (playlistSong) =>
            playlistSong.title === song.title &&
            playlistSong.artist === song.artist,
        )

        return alreadyAdded
          ? playlist
          : { ...playlist, songs: [...playlist.songs, song] }
      }),
    )
  }

  const removeSongFromPlaylist = (playlistId, song) => {
    setPlaylists((previousPlaylists) =>
      previousPlaylists.map((playlist) =>
        playlist.id === playlistId
          ? {
              ...playlist,
              songs: playlist.songs.filter(
                (playlistSong) =>
                  playlistSong.title !== song.title ||
                  playlistSong.artist !== song.artist,
              ),
            }
          : playlist,
      ),
    )
  }

  // Keep one entry per song and move the most recently played song to the top.
  const playSong = (song) => {
    setListeningHistory((previousHistory) => [
      song,
      ...previousHistory.filter(
        (item) =>
          item.title !== song.title || item.artist !== song.artist,
      ),
    ])
    setCurrentSong(song)
    setIsPlaying(true)
  }

  const normalizedSearchQuery = searchQuery.trim().toLowerCase()

  const filteredSongs = songs.filter((song) => {
    const matchesSearch =
      song.title.toLowerCase().includes(normalizedSearchQuery) ||
      song.artist.toLowerCase().includes(normalizedSearchQuery)

    const matchesMood =
      selectedMood === 'All' || song.mood === selectedMood

    return matchesSearch && matchesMood
  })

  const renderPage = (currentPage) => {
    if (currentPage === 'signin') {
      return <SignIn />
    }

    if (currentPage === 'signup') {
      return <SignUp />
    }

    return (
      <main className="min-h-screen bg-[#0b0f0d] pb-24 text-white">
      <Navbar
        currentPage={currentPage}
      />

      {currentPage === 'discover' && (
        <section className="mx-auto min-h-screen max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
              FIND YOUR NEXT FAVOURITE
            </p>
            <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
              Discover <span className="text-green-400">Music.</span>
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-gray-400">
              Explore songs, search for your favourite artists, and find
              music that matches your mood.
            </p>
          </div>

          <div className="mb-10">
            <label htmlFor="song-search" className="sr-only">
              Search songs or artists
            </label>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 transition focus-within:border-green-400/50 sm:px-5">
              <span className="text-xl text-green-400" aria-hidden="true">
                ⌕
              </span>
              <input
                id="song-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search songs or artists..."
                className="w-full bg-transparent py-4 text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          <div className="mb-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold sm:text-2xl">
                Explore by mood
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSelectedMood('All')
                  setSearchQuery('')
                }}
                className={`text-sm transition hover:text-green-300 ${
                  selectedMood === 'All' ? 'text-green-400' : 'text-gray-400'
                }`}
              >
                Show all songs
              </button>
            </div>

            <div className="grid auto-rows-fr grid-cols-6 gap-2 md:grid-cols-4 md:gap-4 lg:grid-cols-6 xl:grid-cols-10">
              {moods.map((mood, index) => (
                <div
                  key={mood}
                  className={`col-span-2 h-full w-full rounded-2xl transition [&>button]:h-full [&>button]:w-full ${
                    index === 3
                      ? 'col-start-2 md:col-start-auto'
                      : index === 4
                        ? 'col-start-4 md:col-start-auto'
                        : ''
                  } ${
                    selectedMood === mood
                      ? '[&>button]:ring-2 [&>button]:ring-inset [&>button]:ring-green-400'
                      : ''
                  }`}
                >
                  <MoodCard mood={mood} onSelect={setSelectedMood} compact />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
                  YOUR MUSIC SPACE
                </p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  {selectedMood === 'All'
                    ? 'Explore songs'
                    : `${selectedMood} songs`}
                </h2>
              </div>
              <p className="text-sm text-gray-500" aria-live="polite">
                {filteredSongs.length}{' '}
                {filteredSongs.length === 1 ? 'song' : 'songs'} found
              </p>
            </div>

            {filteredSongs.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 max-[359px]:grid-cols-1 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {filteredSongs.map((song) => (
                  <SongCard
                    key={song.title}
                    title={song.title}
                    artist={song.artist}
                    mood={song.mood}
                    artwork={song.artwork}
                    isFavorite={favoriteSongs.some(
                      (favorite) => favorite.title === song.title,
                    )}
                    onToggleFavorite={() => toggleFavorite(song)}
                    onPlay={() => playSong(song)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-12 text-center">
                <p className="text-xl font-semibold">No songs found</p>
                <p className="mt-2 text-gray-400">
                  Try another song, artist, or mood.
                </p>
                <Button
                  variant="secondary"
                  className="mt-5"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedMood('All')
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      {currentPage === 'library' && (
        <Library
          songs={songs}
          favoriteSongs={favoriteSongs}
          onPlay={playSong}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {currentPage === 'favorites' && (
        <Favorites
          songs={favoriteSongs}
          onPlay={playSong}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {currentPage === 'playlists' && (
        <Playlists
          playlists={playlists}
          songs={songs}
          favoriteSongs={favoriteSongs}
          onCreatePlaylist={createPlaylist}
          onDeletePlaylist={deletePlaylist}
          onAddSong={addSongToPlaylist}
          onRemoveSong={removeSongFromPlaylist}
          onToggleFavorite={toggleFavorite}
          onPlay={playSong}
        />
      )}

      {currentPage === 'admin' && (
        <AdminDashboard
          songs={songs}
          favoriteSongs={favoriteSongs}
          playlists={playlists}
          listeningHistory={listeningHistory}
          currentSong={currentSong}
          isPlaying={isPlaying}
        />
      )}

      {currentPage === 'profile' && (
        <Profile
          favoriteSongs={favoriteSongs}
          playlists={playlists}
          listeningHistory={listeningHistory}
          currentSong={currentSong}
        />
      )}


      {currentPage === 'recommendations' && (
        <Recommendations
          songs={songs}
          favoriteSongs={favoriteSongs}
          playSong={playSong}
          toggleFavorite={toggleFavorite}
        />
      )}

      {currentPage === 'emotion' && (
        <EmotionDetection />
      )}

      {currentPage === 'history' && (
        <ListeningHistory songs={listeningHistory} onPlay={playSong} />
      )}

      {currentPage === 'home' && (
        <>
          <section
            id="home"
            className="relative flex min-h-[calc(100vh-89px)] items-center overflow-hidden px-4 py-12 sm:px-6 sm:py-16"
          >
            <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-green-400/10 blur-[100px]" />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-400/5 px-4 py-2 text-sm text-green-300">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  MUSIC THAT MATCHES YOU
                </div>

                <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl sm:tracking-tight lg:text-6xl xl:text-7xl">
                  YOUR MUSIC.
                  <br />
                  YOUR <span className="text-green-400">MOOD.</span>
                </h1>

                <p className="mt-6 max-w-lg text-base leading-7 text-gray-400 sm:text-lg">
                  Discover your next favourite song. Explore new sounds and
                  find music that matches the way you feel.
                </p>

                <div className="mt-8 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
                  <Button onClick={() => setCurrentPage('discover')}>
                    Explore Music <span className="ml-2">→</span>
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() =>
                      document.getElementById('moods')?.scrollIntoView({
                        behavior: 'smooth',
                      })
                    }
                  >
                    Explore Moods
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setCurrentPage('signup')}
                  >
                    Create Account <span className="ml-2">→</span>
                  </Button>
                </div>

                <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-6">
                  <div>
                    <p className="text-2xl font-bold">Your vibe</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Your music journey
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">5 moods</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Emotion discovery
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold">One place</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Made for music
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-lg">
                <div className="absolute inset-8 rounded-full bg-green-400/10 blur-3xl" />
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b2920] via-[#121914] to-[#0d100e] p-6 shadow-2xl sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-300">
                      YOUR DAILY SOUND
                    </span>
                    <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs text-green-300">
                      RENIX MIX
                    </span>
                  </div>

                  <div className="relative mt-8 flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-green-300/20 via-emerald-900/40 to-black">
                    <div className="absolute h-64 w-64 rounded-full border border-green-300/20" />
                    <div className="absolute h-48 w-48 rounded-full border border-green-300/30" />
                    <div className="absolute h-32 w-32 rounded-full bg-green-400/20 blur-2xl" />
                    <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-green-200/30 bg-black/30 shadow-xl">
                      <span className="text-5xl text-green-300">♫</span>
                    </div>
                    <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur">
                      <p className="text-sm font-semibold">Find your rhythm</p>
                      <p className="mt-1 text-xs text-gray-400">
                        Every mood has a melody
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5">
                    {Array.from({ length: 28 }, (_, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-full bg-green-400/80"
                        style={{
                          height: `${12 + ((index * 17) % 36)}px`,
                          opacity: 0.4 + ((index % 5) * 0.12),
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-center text-xs tracking-widest text-gray-500">
                    PRESS PLAY ON YOUR FEELINGS
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="featured" className="px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
                HANDPICKED FOR YOU
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Featured Music
              </h2>
              <p className="mt-3 max-w-xl text-gray-400">
                Discover sounds worth adding to your playlist.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {songs.slice(0, 4).map((song) => (
                  <SongCard
                    key={song.title}
                    {...song}
                    isFavorite={favoriteSongs.some(
                      (favorite) => favorite.title === song.title,
                    )}
                    onToggleFavorite={() => toggleFavorite(song)}
                    onPlay={() => playSong(song)}
                  />
                ))}
              </div>

              <Button
                className="mt-8"
                onClick={() => setCurrentPage('discover')}
              >
                Discover all music →
              </Button>
            </div>
          </section>

          <section id="trending" className="px-4 py-14 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
                STATIC DEMO SELECTION
              </p>
              <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-3xl font-bold sm:text-4xl">
                    Trending <span className="text-green-400">Songs.</span>
                  </h2>
                  <p className="mt-3 max-w-xl text-gray-400">
                    A local demo selection, not live popularity data.
                  </p>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => setCurrentPage('discover')}
                >
                  Explore all music
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {trendingSongs.map((song) => (
                  <SongCard
                    key={song.title}
                    {...song}
                    isFavorite={favoriteSongs.some(
                      (favorite) => favorite.title === song.title,
                    )}
                    onToggleFavorite={() => toggleFavorite(song)}
                    onPlay={() => playSong(song)}
                  />
                ))}
              </div>
            </div>
          </section>

          <section id="moods" className="px-4 py-16 sm:px-6 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
                MUSIC MEETS EMOTION
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                What’s your mood{' '}
                <span className="text-green-400">today?</span>
              </h2>
              <p className="mt-4 max-w-md leading-7 text-gray-400">
                Every feeling has a soundtrack. Explore a mood and find the
                sounds that fit your moment.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {moods.map((mood) => (
                  <MoodCard
                    key={mood}
                    mood={mood}
                    onSelect={() => {
                      setSelectedMood(mood)
                      setCurrentPage('discover')
                    }}
                  />
                ))}
              </div>

              <p className="mt-5 text-sm text-gray-500">
                Mood selection is a UI preview. AI-based emotion detection
                will be connected in a later integration step.
              </p>
            </div>
          </section>

          {listeningHistory.length > 0 && (
            <section
              id="recently-played"
              className="px-4 pb-14 pt-2 sm:px-6 sm:pb-20"
            >
              <div className="mx-auto max-w-7xl">
                <p className="text-sm font-semibold uppercase tracking-widest text-green-400">
                  PICK UP WHERE YOU LEFT OFF
                </p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                  Recently <span className="text-green-400">Played.</span>
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                  {listeningHistory.slice(0, 4).map((song) => (
                    <SongCard
                      key={`${song.title}-${song.artist}`}
                      {...song}
                      isFavorite={favoriteSongs.some(
                        (favorite) => favorite.title === song.title,
                      )}
                      onToggleFavorite={() => toggleFavorite(song)}
                      onPlay={() => playSong(song)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      {currentSong && (
        <MusicPlayer
          currentSong={currentSong}
          isPlaying={isPlaying}
          onTogglePlayback={() => setIsPlaying((playing) => !playing)}
          onClose={() => {
            setCurrentSong(null)
            setIsPlaying(false)
          }}
        />
      )}
      </main>
    )
  }

  return (
    <Routes>
      <Route path="/" element={renderPage('home')} />
      <Route path="/discover" element={renderPage('discover')} />
      <Route path="/library" element={renderPage('library')} />
      <Route path="/favorites" element={renderPage('favorites')} />
      <Route path="/playlists" element={renderPage('playlists')} />
      <Route path="/history" element={renderPage('history')} />
      <Route path="/profile" element={renderPage('profile')} />
      <Route path="/emotion" element={renderPage('emotion')} />
      <Route path="/recommendations" element={renderPage('recommendations')} />
      <Route path="/admin" element={renderPage('admin')} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App







