function MusicPlayer({ currentSong, isPlaying, onTogglePlayback, onClose }) {
  return (
    <div
      role="region"
      aria-label="Music player demo"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#101411]/95 px-3 py-2.5 shadow-2xl backdrop-blur-lg sm:px-6 sm:py-3"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center gap-2 sm:gap-4 md:gap-5 lg:gap-6">
        <div
          aria-hidden="true"
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br text-lg text-green-100 sm:h-12 sm:w-12 sm:text-2xl md:h-13 md:w-13 lg:h-14 lg:w-14 ${
            currentSong.artwork ??
            'from-green-400/30 via-emerald-900/50 to-black'
          }`}
        >
          <span className="absolute h-8 w-8 rounded-full border border-white/20 sm:h-10 sm:w-10" />
          <span className="relative">♫</span>
        </div>

        <div className="flex min-w-0 flex-1 items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold leading-5 text-white sm:text-base">
              {currentSong.title}
            </p>
            <p className="truncate text-xs leading-4 text-gray-400 sm:text-sm">
              {currentSong.artist}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-green-400/20 bg-green-400/5 px-1.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-green-300 sm:px-2 sm:text-[10px]">
            Demo
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onTogglePlayback}
            aria-label={isPlaying ? 'Pause demo playback' : 'Play demo playback'}
            aria-pressed={isPlaying}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-green-400 text-lg text-black shadow-lg shadow-green-400/10 transition hover:bg-green-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101411] active:scale-95 sm:h-12 sm:w-12"
          >
            {isPlaying ? 'Ⅱ' : '▶'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close music player"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-lg text-gray-300 transition hover:border-white/25 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101411]"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}

export default MusicPlayer
