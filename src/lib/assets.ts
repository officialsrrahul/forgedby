export interface Asset {
  id: string
  title: string
  artist: string
  artistId: string
  category: string
  price: string
  priceNum: number
  tags: string[]
  color: string
  rating: number
  reviewCount: number
  description: string
  details: string
  howToUse: string
  included: string
  license: string
}

export const MOCK_ASSETS: Asset[] = [
  {
    id: '1',
    title: 'Stylized Forest Pack',
    artist: 'Mara Voss',
    artistId: 'mara-voss',
    category: '3D Models',
    price: '€24',
    priceNum: 24,
    tags: ['Blender', 'glb'],
    color: '#2e8488',
    rating: 4.8,
    reviewCount: 42,
    description: 'A complete stylized forest environment pack featuring over 40 unique tree, rock, and foliage assets. Built for real-time use — optimized topology, clean UVs, and PBR-ready materials included.',
    details: 'Includes 40+ meshes (trees, shrubs, rocks, ground patches). All assets are game-ready with LODs. Blender 3.6+ source files included alongside exported .glb. Polycount range: 200–4 000 tris per asset.',
    howToUse: 'Import the .glb directly into your engine (Unity, Unreal, Godot) or open the .blend file to customize materials. All textures are packed inside the .glb for easy portability.',
    included: '40+ .glb meshes · Blender 3.6 source file · 4K PBR texture set (albedo, roughness, normal, AO) · Readme PDF',
    license: 'Single-user commercial license. You may use this asset in any number of personal or commercial projects. Redistribution or resale of the raw files is not permitted.',
  },
  {
    id: '2',
    title: 'Ink Character Sheet',
    artist: 'Demi Orlan',
    artistId: 'demi-orlan',
    category: 'Illustrations',
    price: '€12',
    priceNum: 12,
    tags: ['Procreate', 'png'],
    color: '#5a3e8a',
    rating: 4.9,
    reviewCount: 78,
    description: 'A full character concept sheet illustrated in expressive ink style — front, side, and 3/4 views plus closeup expressions and a detail study of costume elements.',
    details: '6 illustration views at 4000×5000px. Exported as high-res transparent PNG. Procreate source file with named layers included.',
    howToUse: 'Use the PNG directly for reference or import the Procreate file to edit layers. Ideal for game development, animation, or print.',
    included: '6 × PNG (4000×5000 transparent) · Procreate source file · Colour palette swatch sheet',
    license: 'Single-user commercial license. You may use this in games, animations, and print products. Credit appreciated but not required.',
  },
  {
    id: '3',
    title: 'Sci-Fi Texture Kit',
    artist: 'Yuko Tanaka',
    artistId: 'yuko-tanaka',
    category: 'Textures & Materials',
    price: '€18',
    priceNum: 18,
    tags: ['Substance Painter', 'png'],
    color: '#8a5a2e',
    rating: 4.7,
    reviewCount: 55,
    description: 'A tileable sci-fi surface texture kit featuring panel lines, grime layers, worn metal, and emissive grid details. Perfect for hard-surface and environment work.',
    details: '12 tileable texture sets, each at 4096×4096. Full PBR maps: albedo, metalness, roughness, normal (OpenGL & DirectX), height, emissive, AO. Substance Painter .spp source files included.',
    howToUse: 'Drag PNG maps into your material editor or import the .spp file into Substance Painter to tweak colours and wear. Tiling is seamless at any scale.',
    included: '12 texture sets (4K PNG) · Substance Painter .spp source files · Texture naming convention guide',
    license: 'Single-user commercial license. Unlimited projects allowed. Raw file redistribution prohibited.',
  },
  {
    id: '4',
    title: 'Low-Poly City Set',
    artist: 'Leon Brau',
    artistId: 'leon-brau',
    category: 'Game Assets',
    price: '€35',
    priceNum: 35,
    tags: ['Unity', 'fbx'],
    color: '#2e6e8a',
    rating: 4.6,
    reviewCount: 30,
    description: 'A charming low-poly city kit with modular buildings, roads, vehicles, props, and vegetation. Snap-together design makes building a full city scene in minutes.',
    details: '80+ modular prefabs. Unity package (.unitypackage) and raw .fbx files included. Single shared atlas texture (1024×1024) for maximum performance. Compatible with Unity 2022+.',
    howToUse: 'Import the .unitypackage into your Unity project and drag prefabs into the scene. Grid snapping is pre-configured. For other engines, import the .fbx files manually.',
    included: '80+ prefabs · Unity package · Raw .fbx files · 1024px atlas texture · Scene demo file',
    license: 'Single-user commercial license. May be used in shipped games and apps.',
  },
  {
    id: '5',
    title: 'Rigged Mech Drone',
    artist: 'Sara Melo',
    artistId: 'sara-melo',
    category: 'Rigged Characters',
    price: '€48',
    priceNum: 48,
    tags: ['Maya', 'fbx'],
    color: '#3e7a3e',
    rating: 4.9,
    reviewCount: 19,
    description: 'A fully rigged sci-fi mech drone ready for animation. Clean quad topology, IK/FK rig with controls, and a PBR material with panel colour variants.',
    details: '~18 000 quads. Maya 2024 rig file with custom control curves. Exported .fbx with embedded skeleton. 4K PBR textures (3 colour variants). Includes idle and hover animation clips.',
    howToUse: 'Open the Maya file to animate with the full rig. Import the .fbx into your engine for real-time use. Animation retargeting is supported.',
    included: 'Maya 2024 .ma rig file · .fbx (bind pose + animations) · 4K PBR texture set × 3 variants · Animation clips (idle, hover, fly)',
    license: 'Single-user commercial license. For use in games, film, and visualisation. No sublicensing.',
  },
  {
    id: '6',
    title: 'VFX Spark Particles',
    artist: 'Kai Dun',
    artistId: 'kai-dun',
    category: 'VFX & Particles',
    price: '€9',
    priceNum: 9,
    tags: ['Blender', 'blend'],
    color: '#8a2e5a',
    rating: 4.5,
    reviewCount: 61,
    description: 'A set of 8 spark and ember particle systems built in Blender\'s geometry nodes. Drop into any scene for instant VFX magic — fire trails, welding sparks, magic embers.',
    details: '8 pre-built particle systems. Blender 3.6+ source file. Each system is self-contained in a collection for easy append. Fully non-destructive via geometry nodes.',
    howToUse: 'Open the .blend file, select the desired particle collection, and append it into your scene. Adjust emission rate and velocity via driver controls on the emitter object.',
    included: 'Blender 3.6 .blend source · 8 particle presets · Custom sprite texture sheet · Quick-start PDF',
    license: 'Single-user commercial license. Use in games, film, and motion graphics.',
  },
  {
    id: '7',
    title: 'Medieval Props Bundle',
    artist: 'Anya Sev',
    artistId: 'anya-sev',
    category: 'Props & Objects',
    price: '€22',
    priceNum: 22,
    tags: ['Blender', 'obj'],
    color: '#7a6a2e',
    rating: 4.7,
    reviewCount: 47,
    description: 'Over 60 hand-crafted medieval props — barrels, crates, candles, weaponry, furniture, and market stall items. Clean, game-ready, and richly detailed.',
    details: '60+ props, each under 2 000 tris. Blender source + .obj exports. Shared 2K atlas texture per prop group. Suitable for RPG, strategy, and fantasy environments.',
    howToUse: 'Import the .obj files into any 3D application or game engine. Use the Blender source to modify geometry or UV maps.',
    included: '60+ .obj files · Blender 3.6 source file · 2K PBR texture atlases · Prop catalogue PDF',
    license: 'Single-user commercial license. Unlimited commercial projects.',
  },
  {
    id: '8',
    title: 'Abstract Concept Series',
    artist: 'Nico Frey',
    artistId: 'nico-frey',
    category: 'Concept Art',
    price: '€15',
    priceNum: 15,
    tags: ['Photoshop', 'psd'],
    color: '#2e5a8a',
    rating: 4.8,
    reviewCount: 33,
    description: 'A series of 10 abstract environmental concept paintings exploring organic architecture, bioluminescent caves, and impossible geometries. Layered .psd files with colour grading adjustments.',
    details: '10 concept paintings at 3840×2160 (16:9). Photoshop .psd with separated rendering passes (sketch, colour, lighting, atmosphere, effects). Ideal for pre-production reference.',
    howToUse: 'Open the .psd in Photoshop to explore individual layers. Use the JPG exports for quick reference in mood boards or presentations.',
    included: '10 × .psd layered files · 10 × JPG flat exports (3840×2160) · Colour palette reference sheet',
    license: 'Single-user commercial license. For use in games, film, and commercial presentations.',
  },
]

export function getAsset(id: string): Asset | undefined {
  return MOCK_ASSETS.find(a => a.id === id)
}
