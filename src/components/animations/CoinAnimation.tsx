import { useFlip } from '@/hooks/useFlip'
import type { PackItem } from '@/types/pack'
import type { AnimationProps } from '@/utils/animation'
import { faceLabel } from '@/utils/faceText'

export default function CoinAnimation(props: AnimationProps) {
  const { ref, front, back } = useFlip(props, props.durationMs ?? 1200)
  const lit = props.result !== null

  return (
    <div className="flex justify-center" style={{ perspective: '800px' }}>
      <div
        ref={ref}
        className="relative w-48 h-48 will-change-transform"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateY(0deg)' }}
      >
        <CoinFace side="front" item={front} lit={lit} />
        <CoinFace side="back" item={back} lit={lit} />
      </div>
    </div>
  )
}

function CoinFace({
  side,
  item,
  lit,
}: {
  side: 'front' | 'back'
  item: PackItem | null
  lit: boolean
}) {
  const { text, fontSize } = faceLabel(item, { maxChars: 14, sizes: ['1.5rem', '1.125rem', '0.875rem'] })
  const icon = item?.icon
  return (
    <div
      className={`absolute inset-0 rounded-full flex flex-col items-center justify-center text-display text-center px-5 leading-tight gap-1 ${
        lit
          ? 'bg-gradient-to-br from-neon-yellow via-neon-orange to-neon-magenta text-ink shadow-[0_0_60px_-8px_rgba(255,240,78,0.8)]'
          : 'bg-ink-veil ring-2 ring-white/20 text-white/40'
      }`}
      style={{
        transform: side === 'front' ? 'rotateY(0deg)' : 'rotateY(180deg)',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
      }}
    >
      {icon && <span className="text-4xl leading-none">{icon}</span>}
      {text && (
        <span style={{ fontSize }} className="line-clamp-2">
          {text}
        </span>
      )}
    </div>
  )
}
