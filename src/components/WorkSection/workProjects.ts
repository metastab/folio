export type WorkImageSlot = 'hero' | 'portrait' | 'detail'

export type WorkTextAlign = 'left' | 'right'

export interface WorkImagePlaceholder {
  id: string
  index: string
  slot: WorkImageSlot
  /**
   * Drop real media files into `public/media/` and set the path below
   * (e.g. '/media/flagship-01.jpg').
   * Leave empty (`''`) to display a minimal image placeholder.
   */
  src: string
  alt: string
}

export interface FlagshipProjectData {
  id: string
  textAlign: WorkTextAlign
  title: string
  hook: string
  description: string
  /** Exactly 3 showcase images: [01 wide hero, 02 tall portrait under text, 03 compact detail] */
  images: [WorkImagePlaceholder, WorkImagePlaceholder, WorkImagePlaceholder]
}

export const FLAGSHIP_PROJECTS: FlagshipProjectData[] = [
  {
    id: 'flagship-01',
    textAlign: 'left',
    title: 'Phase Drift',
    hook: 'Deterministic orbital mechanics built to feel tactile under every frame.',
    description:
      'Engineered around a fixed-timestep Verlet solver, spatial quadtree partitioning, and zero-allocation entity pools. Every trajectory, gravitational pull, and audio modulation curve stays lockstepped at 120Hz without dropping a beat.',
    images: [
      {
        id: 'flagship-01-img-01',
        index: '01',
        slot: 'hero',
        src: '', // Replace with e.g. '/media/flagship-01-01.jpg'
        alt: 'Phase Drift primary gameplay viewport',
      },
      {
        id: 'flagship-01-img-02',
        index: '02',
        slot: 'portrait',
        src: '', // Replace with e.g. '/media/flagship-01-02.jpg'
        alt: 'Phase Drift vertical simulation study',
      },
      {
        id: 'flagship-01-img-03',
        index: '03',
        slot: 'detail',
        src: '', // Replace with e.g. '/media/flagship-01-03.jpg'
        alt: 'Phase Drift secondary system frame',
      },
    ],
  },
  {
    id: 'flagship-02',
    textAlign: 'right',
    title: 'Lattice Core',
    hook: 'Modular node-graph orchestration that makes complex pipelines inspectable.',
    description:
      'A high-craft visual runtime and incremental dependency compiler for authoring, profiling, and hot-swapping reactive graphs. Topological dirty-tracking ensures unchanged branches skip evaluation while heavy tasks stream across worker pools.',
    images: [
      {
        id: 'flagship-02-img-01',
        index: '01',
        slot: 'hero',
        src: '', // Replace with e.g. '/media/flagship-02-01.jpg'
        alt: 'Lattice Core node-graph topology overview',
      },
      {
        id: 'flagship-02-img-02',
        index: '02',
        slot: 'portrait',
        src: '', // Replace with e.g. '/media/flagship-02-02.jpg'
        alt: 'Lattice Core inspector panel vertical capture',
      },
      {
        id: 'flagship-02-img-03',
        index: '03',
        slot: 'detail',
        src: '', // Replace with e.g. '/media/flagship-02-03.jpg'
        alt: 'Lattice Core compiler profiling detail',
      },
    ],
  },
]
