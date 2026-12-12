export type StudioVisualShape = 'wide' | 'portrait' | 'square' | 'landscape'

export type StudioSketchKind =
  | 'hop'
  | 'wave'
  | 'flock'
  | 'horizon'
  | 'stream'
  | 'sparks'

export interface StudioStoryItem {
  id: string
  title: string
  tool: string
  kind: 'wip' | 'experiment' | 'tool'
  shape: StudioVisualShape
  /** Vertical organic offset (px) to break linear rigidity */
  offsetY: number
  sketch: StudioSketchKind
  /**
   * Drop real images/GIFs/MP4s into `public/media/` and set `src`
   * (e.g. '/media/studio-01.mp4' or '/media/studio-01.jpg').
   * Leave empty (`''`) to render the live animated sketch.
   */
  mediaType: 'image' | 'video'
  src: string
  poster?: string
  alt: string
}

/**
 * Minimal, image-first showcase items for Page 4 (#studio).
 * Swap `src` anytime with real captures, clips, or prototype recordings.
 */
export const STUDIO_STORIES: StudioStoryItem[] = [
  {
    id: 'studio-hop',
    title: 'Tiled World',
    tool: 'Canvas 2D',
    kind: 'wip',
    shape: 'wide',
    offsetY: -20,
    sketch: 'hop',
    mediaType: 'video',
    src: '',
    alt: 'Tiled world locomotion & collision prototype',
  },
  {
    id: 'studio-wave',
    title: 'Audio Matrix',
    tool: 'Web Audio',
    kind: 'experiment',
    shape: 'portrait',
    offsetY: 26,
    sketch: 'wave',
    mediaType: 'image',
    src: '',
    alt: 'Harmonic lookahead audio waveform study',
  },
  {
    id: 'studio-flock',
    title: 'Compute Boids',
    tool: 'WebGPU',
    kind: 'tool',
    shape: 'square',
    offsetY: -12,
    sketch: 'flock',
    mediaType: 'video',
    src: '',
    alt: 'WGSL compute shader flocking particle simulation',
  },
  {
    id: 'studio-horizon',
    title: 'SDF Horizon',
    tool: 'GLSL',
    kind: 'experiment',
    shape: 'landscape',
    offsetY: 22,
    sketch: 'horizon',
    mediaType: 'image',
    src: '',
    alt: 'Raymarched signed distance field study',
  },
  {
    id: 'studio-stream',
    title: 'Spatial Hash',
    tool: 'Rust + Wasm',
    kind: 'tool',
    shape: 'portrait',
    offsetY: -24,
    sketch: 'stream',
    mediaType: 'image',
    src: '',
    alt: 'Wasm linear memory spatial hash visualization',
  },
  {
    id: 'studio-sparks',
    title: 'Dialogue Tree',
    tool: 'React',
    kind: 'wip',
    shape: 'wide',
    offsetY: 16,
    sketch: 'sparks',
    mediaType: 'image',
    src: '',
    alt: 'Branching narrative graph scratchpad',
  },
]
