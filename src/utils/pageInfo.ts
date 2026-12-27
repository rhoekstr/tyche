/** Names and descriptions of the app's pages, used by the app and by the build
 *  (scripts/pages.ts), so this file must not import anything from the app. */

export const SITE_URL = 'https://tyche.awrylabs.com'

interface PageInfo {
  title: string
  description: string
}

const titled = (name: string) => `${name} · Tyche`

/** Every page except the lists. App.tsx fails to compile if its routes differ. */
export const PAGES = {
  '/': {
    title: 'Tyche: spin to decide what to eat, play or do',
    description:
      'Stuck on a small decision? Pick a list, hit spin and get an answer: food, games, workouts, Disney rides and more, or a list of your own.',
  },
  '/multi': {
    title: titled('Custom Roll: several random picks at once'),
    description:
      'Combine up to 8 lists, coins, dice or cards into one roll, such as a cuisine, a cocktail and a party game. Save the rolls you like.',
  },
  '/custom': {
    title: titled('Make your own random list'),
    description:
      'Type in your own options, add icons and filters if you want them, then spin to pick one. Your lists stay on your device.',
  },
  '/settings': {
    title: titled('Settings'),
    description:
      'Change the sound, animation speed and motion in Tyche, and back up or restore your own lists and saved rolls.',
  },
  '/about': {
    title: titled('About'),
    description:
      'How Tyche picks for you, why it is named after the Greek goddess of fortune, and why it needs no account and does no tracking.',
  },
  '/utility/coin': {
    title: titled('Flip a coin'),
    description: 'Flip a 3D coin in your browser: heads or tails, with even odds.',
  },
  '/utility/dice': {
    title: titled('Roll a die, from d4 to d1000'),
    description: 'Roll one 3D die in your browser. Pick a common size such as d6 or d20, or set your own number of sides up to 1000.',
  },
  '/utility/rps': {
    title: titled('Rock, paper, scissors'),
    description: 'Let a spinning prism throw rock, paper or scissors for you, with even odds.',
  },
  '/utility/card': {
    title: titled('Draw a random card'),
    description: 'Draw from a 52-card deck in your browser. Put each card back, or keep drawing until the deck runs out.',
  },
  '/utility/slot': {
    title: titled('Slot machine for any list'),
    description: 'Pick any list, built-in or your own, and let a slot machine reel choose from it.',
  },
} satisfies Record<string, PageInfo>

export type PagePath = keyof typeof PAGES

export const listTitle = (name: string) => titled(`${name}: random picker`)

export const pageTitle = (path: string): string | undefined =>
  Object.hasOwn(PAGES, path) ? PAGES[path as PagePath].title : undefined
