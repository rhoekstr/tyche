import { useFlip } from '@/hooks/useFlip'
import type { PackItem } from '@/types/pack'
import type { AnimationProps } from '@/utils/animation'

const RED_SUITS = new Set(['♥', '♦', '❤️', '♦️', '♥️'])

export default function CardAnimation(props: AnimationProps) {
  const { ref, front } = useFlip(props, props.durationMs ?? 1000)
  const lit = props.result !== null

  return (
    <div className="flex justify-center" style={{ perspective: '900px' }}>
      <div
        ref={ref}
        className="relative w-36 h-52 will-change-transform"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateY(0deg)' }}
      >
        <CardFront item={front} lit={lit} />
        <CardBack />
      </div>
    </div>
  )
}

function CardFront({ item, lit }: { item: PackItem | null; lit: boolean }) {
  const icon = item?.icon
  const valueText = item?.shortLabel ?? item?.value ?? '?'
  const isRed = icon ? RED_SUITS.has(icon) : false
  const cornerText = valueText.length <= 3 ? valueText : ''

  return (
    <div
      className={`absolute inset-0 rounded-2xl flex flex-col items-center justify-center px-3 text-display ${
        lit
          ? 'bg-white text-gray-900 shadow-[0_0_50px_-10px_rgba(255,43,214,0.55)]'
          : 'bg-ink-veil ring-2 ring-white/20 text-white/40'
      }`}
      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
    >
      {cornerText && (
        <span className={`absolute top-2 left-3 text-sm ${isRed ? 'text-red-600' : ''}`}>
          {cornerText}
        </span>
      )}
      {icon ? (
        <>
          <span className={`text-6xl leading-none ${isRed ? 'text-red-600' : ''}`}>{icon}</span>
          {valueText && cornerText !== valueText && (
            <span className={`mt-2 text-xl ${isRed ? 'text-red-600' : ''}`}>{valueText}</span>
          )}
        </>
      ) : (
        <span
          className="text-center leading-tight"
          style={{ fontSize: valueText.length > 12 ? '1rem' : valueText.length > 6 ? '1.25rem' : '1.75rem' }}
        >
          {valueText}
        </span>
      )}
      {cornerText && (
        <span className={`absolute bottom-2 right-3 text-sm rotate-180 ${isRed ? 'text-red-600' : ''}`}>
          {cornerText}
        </span>
      )}
    </div>
  )
}

function CardBack() {
  return (
    <div
      className="absolute inset-0 rounded-2xl flex items-center justify-center bg-gradient-to-br from-neon-violet via-neon-magenta to-neon-cobalt shadow-2xl"
      style={{
        transform: 'rotateY(180deg)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
    >
      <div className="absolute inset-2 rounded-xl ring-2 ring-white/30" />
      <span className="text-display text-white/80 text-3xl">✦</span>
    </div>
  )
}
