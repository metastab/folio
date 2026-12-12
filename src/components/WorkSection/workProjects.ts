export type WorkImageSlot = 'hero' | 'portrait' | 'detail'

export type WorkTextAlign = 'left' | 'right'

export interface WorkImagePlaceholder {
  id: string
  index: string
  slot: WorkImageSlot
  /**
   * Drop real media files into `public/media/` and set the path below
   * (e.g. '/media/fablekins-01.jpg').
   * Leave empty (`''`) to display a minimal image placeholder.
   */
  src: string
  alt: string
}

export interface WorkProjectLink {
  label: string
  url: string
}

export interface FlagshipProjectData {
  id: string
  textAlign: WorkTextAlign
  title: string
  hook: string
  description: string
  links: WorkProjectLink[]
  /** Exactly 3 showcase images: [01 wide hero, 02 tall portrait under text, 03 compact detail] */
  images: [WorkImagePlaceholder, WorkImagePlaceholder, WorkImagePlaceholder]
}

export const FLAGSHIP_PROJECTS: FlagshipProjectData[] = [
  {
    id: 'flagship-01',
    textAlign: 'left',
    title: 'Fablekins',
    hook: 'A 2D spritesheet locomotion engine built from scratch in vanilla JavaScript — zero AI used.',
    description:
      'Hand-crafted without AI assistance to deeply understand canvas rendering, fixed game loops, spritesheet locomotion, and clean system architecture from the ground up.',
    links: [
      { label: 'Live Demo', url: 'https://fablekins.vercel.app/' },
      { label: 'Itch.io', url: 'https://metastab.itch.io/fablekins' },
      { label: 'GitHub', url: 'https://github.com/metastab/Fablekins' },
    ],
    images: [
      {
        id: 'fablekins-img-01',
        index: '01',
        slot: 'hero',
        src: '', // Replace with e.g. '/media/fablekins-01.jpg'
        alt: 'Fablekins primary gameplay viewport',
      },
      {
        id: 'fablekins-img-02',
        index: '02',
        slot: 'portrait',
        src: '', // Replace with e.g. '/media/fablekins-02.jpg'
        alt: 'Fablekins 2D spritesheet locomotion study',
      },
      {
        id: 'fablekins-img-03',
        index: '03',
        slot: 'detail',
        src: '', // Replace with e.g. '/media/fablekins-03.jpg'
        alt: 'Fablekins rendering loop and animation detail',
      },
    ],
  },
  {
    id: 'flagship-02',
    textAlign: 'right',
    title: 'The Joker AI',
    hook: 'Ready for a custom joke, made out of your keywords.',
    description:
      'An interactive AI-driven joke generator built to take your chosen keywords and spin up tailored, punchy humor on demand.',
    links: [
      { label: 'Live Demo', url: 'https://the-joker-ai.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/metastab/theJokerAI' },
    ],
    images: [
      {
        id: 'joker-ai-img-01',
        index: '01',
        slot: 'hero',
        src: '', // Replace with e.g. '/media/joker-ai-01.jpg'
        alt: 'The Joker AI main interface preview',
      },
      {
        id: 'joker-ai-img-02',
        index: '02',
        slot: 'portrait',
        src: '', // Replace with e.g. '/media/joker-ai-02.jpg'
        alt: 'The Joker AI keyword prompt view',
      },
      {
        id: 'joker-ai-img-03',
        index: '03',
        slot: 'detail',
        src: '', // Replace with e.g. '/media/joker-ai-03.jpg'
        alt: 'The Joker AI generated joke output view',
      },
    ],
  },
]
