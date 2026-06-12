import Link from 'next/link'
import { notFound } from 'next/navigation'

const MOCK_ARTISTS = [
  { id: 'mara-voss', name: 'Mara Voss', specialty: '3D Environments', items: 12, location: 'Berlin, DE', tags: ['Blender', 'glTF', 'Unreal'], bio: 'Creating immersive 3D environments for games and real-time applications. 8+ years in the industry.' },
  { id: 'demi-orlan', name: 'Demi Orlan', specialty: 'Character Illustration', items: 8, location: 'Lyon, FR', tags: ['Procreate', 'Photoshop'], bio: 'Character designer specialising in stylised illustrations for games, comics, and branding.' },
  { id: 'yuko-tanaka', name: 'Yuko Tanaka', specialty: 'PBR Textures', items: 24, location: 'Tokyo, JP', tags: ['Substance Painter', 'Maya'], bio: 'Texture artist focused on physically-based rendering pipelines for AAA game production.' },
  { id: 'leon-brau', name: 'Leon Brau', specialty: 'Game Assets', items: 31, location: 'Vienna, AT', tags: ['Unity', 'Blender'], bio: 'Full-stack game asset creator — from concept to engine-ready, optimised meshes.' },
  { id: 'sara-melo', name: 'Sara Melo', specialty: 'Rigged Characters', items: 6, location: 'Lisbon, PT', tags: ['Maya', 'ZBrush'], bio: 'Rigging specialist with a passion for expressive character animation setups.' },
  { id: 'kai-dun', name: 'Kai Dun', specialty: 'VFX & Particles', items: 15, location: 'Seoul, KR', tags: ['Blender', 'Houdini'], bio: 'Visual effects artist creating stunning particle systems and simulations for film and games.' },
]

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const artist = MOCK_ARTISTS.find(a => a.id === id)
  if (!artist) return { title: 'Artist not found' }
  return { title: `${artist.name} — ForgedBy` }
}

export default async function ArtistProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const artist = MOCK_ARTISTS.find(a => a.id === id)

  if (!artist) notFound()

  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)' }}>
      {/* Nav */}
      <nav style={{ borderBottom: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', background: 'color-mix(in oklch, var(--color-surface-bg) 92%, transparent)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-label="ForgedBy">
              <rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" />
              <rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" />
              <rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" />
              <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" />
            </svg>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem' }}>ForgedBy</span>
          </Link>
          <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
            <Link href="/marketplace" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Marketplace</Link>
            <Link href="/artists" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Artists</Link>
            <Link href="/auth/signin" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Sign in</Link>
            <Link href="/auth/signup" style={{ fontSize: '0.875rem', padding: '0.375rem 0.875rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Get started</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: 'clamp(2rem, 4vw, 4rem) 1.5rem' }}>
        {/* Back */}
        <Link href="/artists" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none', marginBottom: '2rem' }}>
          ← Back to artists
        </Link>

        {/* Profile header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '9999px', background: 'var(--color-surface-offset)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 600, color: 'var(--color-brand-500)', flexShrink: 0 }}>
            {artist.name.split(' ').map((n: string) => n[0]).join('')}
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 1rem + 1.5vw, 2.25rem)', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>{artist.name}</h1>
            <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-muted)' }}>{artist.specialty} · {artist.location}</p>
          </div>
        </div>

        {/* Bio */}
        <div style={{ background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--color-text-primary)' }}>{artist.bio}</p>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {artist.tags.map((t: string) => (
            <span key={t} style={{ fontSize: '0.8125rem', padding: '0.25rem 0.75rem', borderRadius: '9999px', background: 'var(--color-surface-offset)', color: 'var(--color-text-muted)' }}>{t}</span>
          ))}
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          <div style={{ background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius: '0.75rem', padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-brand-500)' }}>{artist.items}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Assets</div>
          </div>
          <div style={{ background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius: '0.75rem', padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-brand-500)' }}>4.9</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Rating</div>
          </div>
          <div style={{ background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius: '0.75rem', padding: '1.25rem', textAlign: 'center' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--color-brand-500)' }}>Open</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>Commissions</div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/auth/signup" style={{ padding: '0.75rem 1.75rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '0.9375rem' }}>Commission {artist.name.split(' ')[0]}</Link>
          <Link href="/auth/signup" style={{ padding: '0.75rem 1.75rem', borderRadius: '9999px', border: '1px solid color-mix(in oklch, var(--color-text-primary) 12%, transparent)', color: 'var(--color-text-primary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9375rem' }}>Browse assets</Link>
        </div>
      </div>
    </main>
  )
}
