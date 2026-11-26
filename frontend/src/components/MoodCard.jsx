
const moodStyles = {
  Angry: {
    gradient: 'from-red-500/30 via-orange-950/60 to-[#0b0f0d]',
    symbol: 'ϟ',
    description: 'Turn up the intensity',
  },
  Happy: {
    gradient: 'from-yellow-400/30 via-lime-950/60 to-[#0b0f0d]',
    symbol: '☀',
    description: 'Keep the good vibes going',
  },
  Neutral: {
    gradient: 'from-teal-400/30 via-emerald-950/60 to-[#0b0f0d]',
    symbol: '〰',
    description: 'Find your natural rhythm',
  },
  Sad: {
    gradient: 'from-blue-500/30 via-indigo-950/60 to-[#0b0f0d]',
    symbol: '☾',
    description: 'Let the melodies flow',
  },
  Surprise: {
    gradient: 'from-purple-500/30 via-fuchsia-950/60 to-[#0b0f0d]',
    symbol: '✳',
    description: 'Discover something unexpected',
  },
}

function MoodCard({ mood, onSelect, compact = false }) {
  const style = moodStyles[mood] ?? moodStyles.Neutral
  const cardSizeStyles = compact
    ? 'min-h-16 w-full flex-row items-center justify-center gap-1.5 px-1.5 py-2 text-center md:min-h-44 md:flex-col md:items-stretch md:justify-between md:gap-0 md:p-5 md:text-left'
    : 'min-h-44 flex-col justify-between p-5 text-left'

  return (
    <button
      type="button"
      onClick={() => onSelect?.(mood)}
      className={`group relative flex ${cardSizeStyles} overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${style.gradient} transition duration-300 hover:-translate-y-1 hover:border-green-400/40 hover:shadow-lg hover:shadow-green-400/5 focus:outline-none focus:ring-2 focus:ring-green-400`}
      aria-label={`Explore ${mood} mood`}
    >
      <span
        className={`absolute -right-3 -top-8 text-8xl text-white/[0.06] transition duration-300 group-hover:scale-110 ${
          compact ? 'hidden md:block' : ''
        }`}
      >
        {style.symbol}
      </span>

      <div
        className={`relative flex shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/20 text-green-300 ${
          compact
            ? 'h-5 w-5 text-base md:h-11 md:w-11 md:text-2xl'
            : 'h-11 w-11 text-2xl'
        }`}
      >
        {style.symbol}
      </div>

      <div className={`relative ${compact ? 'mt-0 md:mt-6' : 'mt-6'}`}>
        <h3
          className={`font-bold text-white ${
            compact ? 'whitespace-nowrap text-xs md:text-xl' : 'text-xl'
          }`}
        >
          {mood}
        </h3>
        <p className={`mt-1 text-sm text-gray-400 ${compact ? 'hidden md:block' : ''}`}>
          {style.description}
        </p>
      </div>

      <span
        className={`absolute bottom-5 right-4 text-lg text-green-400 transition group-hover:translate-x-1 ${
          compact ? 'hidden md:block' : ''
        }`}
      >
        →
      </span>
    </button>
  )
}

export default MoodCard
