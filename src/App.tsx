import Pages from '@/components/layout/Pages'
import Shell from '@/components/layout/Shell'
import Home from '@/components/layout/Home'
import About from '@/components/layout/About'
import Settings from '@/components/layout/Settings'
import Randomizer from '@/components/randomizer/Randomizer'
import MultiSlot from '@/components/randomizer/MultiSlot'
import CustomPackBuilder from '@/components/browser/CustomPackBuilder'
import CoinFlip from '@/components/utilities/CoinFlip'
import DiceRoll from '@/components/utilities/DiceRoll'
import RPS from '@/components/utilities/RPS'
import CardDraw from '@/components/utilities/CardDraw'
import SlotPicker from '@/components/utilities/SlotPicker'
import type { PagePath } from '@/utils/pageInfo'
import type { ReactNode } from 'react'

export default function App() {
  return (
    <Shell>
      <Pages
        pages={{
          '/': <Home />,
          '/pack/:id': <Randomizer />,
          '/multi': <MultiSlot />,
          '/custom': <CustomPackBuilder />,
          '/settings': <Settings />,
          '/about': <About />,
          '/utility/coin': <CoinFlip />,
          '/utility/dice': <DiceRoll />,
          '/utility/rps': <RPS />,
          '/utility/card': <CardDraw />,
          '/utility/slot': <SlotPicker />,
        } satisfies Record<PagePath | '/pack/:id', ReactNode>}
      />
    </Shell>
  )
}
