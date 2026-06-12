export const SITE_NAME = 'ForgedBy'
export const SITE_DESCRIPTION =
  'A creator-first marketplace for artists, 3D designers, illustrators, and makers.'
export const SITE_URL = process.env.NEXTAUTH_URL ?? 'http://localhost:3000'

export const VIZVA_URL = 'https://vizva.tech'

export const PLATFORM_COMMISSION_RATE = 0.15 // 15%

export const ASSET_CATEGORIES = [
  '3D Models',
  'Blender Assets',
  'Textures & Materials',
  'Concept Art',
  'Illustrations',
  'Character Design',
  'Environment & Architecture',
  'Props & Objects',
  'VFX & Particles',
  'Rigged Characters',
  'Game Assets',
  'Print & Physical',
] as const

export const SOFTWARE_TAGS = [
  'Blender',
  'Maya',
  'Cinema 4D',
  'ZBrush',
  'Substance Painter',
  'Unreal Engine',
  'Unity',
  'Photoshop',
  'Illustrator',
  'Procreate',
] as const

export const FILE_FORMATS = [
  'blend',
  'fbx',
  'obj',
  'gltf',
  'glb',
  'stl',
  'psd',
  'png',
  'jpg',
  'svg',
  'zip',
] as const

export const MAX_FILE_SIZE_MB = 500
export const MAX_PREVIEW_IMAGES = 8
export const COMMISSION_STAGES = [
  'PENDING',
  'ACCEPTED',
  'IN_PROGRESS',
  'IN_REVIEW',
  'DELIVERED',
] as const
