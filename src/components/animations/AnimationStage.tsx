import type { AnimationMode } from '@/types/pack'
import type { AnimationProps } from '@/utils/animation'
import SlotMachine from './SlotMachine'
import CoinAnimation from './CoinAnimation'
import DiceAnimation from './DiceAnimation'
import CardAnimation from './CardAnimation'
import RPSAnimation from './RPSAnimation'

type Props = AnimationProps & { mode: AnimationMode }

export default function AnimationStage(props: Props) {
  switch (props.mode) {
    case 'coin':
      return <CoinAnimation {...props} />
    case 'dice':
      return <DiceAnimation {...props} />
    case 'card':
      return <CardAnimation {...props} />
    case 'rps':
      return <RPSAnimation {...props} />
    default:
      return <SlotMachine {...props} />
  }
}
