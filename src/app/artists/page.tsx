import Link from 'next/link'

export const metadata = { title: 'Artists' }

const MOCK_ARTISTS = [
  { id: 'mara-voss', name: 'Mara Voss', specialty: '3D Environments', items: 12, location: 'Berlin, DE', tags: ['Blender', 'glTF', 'Unreal'] },
  { id: 'demi-orlan', name: 'Demi Orlan', specialty: 'Character Illustration', items: 8, location: 'Lyon, FR', tags: ['Procreate', 'Photoshop'] },
  { id: 'yuko-tanaka', name: 'Yuko Tanaka', specialty: 'PBR Textures', items: 24, location: 'Tokyo, JP', tags: ['Substance Painter', 'Maya'] },
  { id: 'leon-brau', name: 'Leon Brau', specialty: 'Game Assets', items: 31, location: 'Vienna, AT', tags: ['Unity', 'Blender'] },
  { id: 'sara-melo', name: 'Sara Melo', specialty: 'Rigged Characters', items: 6, location: 'Lisbon, PT', tags: ['Maya', 'ZBrush'] },
  { id: 'kai-dun', name: 'Kai Dun', specialty: 'VFX & Particles', items: 15, location: 'Seoul, KR', tags: ['Blender', 'Houdini'] },
]

export default function ArtistsPage() {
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
            <Link href="/artists" style={{ fontSize: '0.875rem', color: 'var(--color-brand-500)', fontWeight: 600, textDecoration: 'none' }}>Artists</Link>
            <Link href="/auth/signin" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Sign in</Link>
            <Link href="/auth/signup" style={{ fontSize: '0.875rem', padding: '0.375rem 0.875rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Get started</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(2rem, 4vw, 4rem) 1.5rem' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 1rem + 2.5vw, 3.5rem)', letterSpacing: '-0.02em', marginBottom: '0.75rem' }}>Meet the artists</h1>
          <p style={{ fontSize: '1.0625rem', color: 'var(--color-text-muted)', maxWidth: '48ch' }}>Discover creators selling digital assets, taking commissions, and shipping handcrafted goods worldwide.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))', gap: '1.25rem' }}>
          {MOCK_ARTISTS.map((artist) => (
            <div key={artist.id} style={{ background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius: '1rem', padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '9999px', background: 'var(--color-surface-offset)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '1.125rem', fontWeight: 600, color: 'var(--color-brand-500)', flexShrink: 0 }}>
                  {artist.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1rem' }}>{artist.name}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{artist.specialty}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {artist.tags.map(t => <span key={t} style={{ fontSize: '0.6875rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', background: 'var(--color-surface-offset)', color: 'var(--color-text-muted)' }}>{t}</span>)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>{artist.location} · {artist.items} assets</span>
                <Link
                  href={`/artists/${artist.id}`}
                  style={{ fontSize: '0.8125rem', padding: '0.3rem 0.75rem', borderRadius: '9999px', border: '1px solid color-mix(in oklch, var(--color-text-primary) 12%, transparent)', color: 'var(--color-text-primary)', textDecoration: 'none', fontWeight: 500 }}
                >
                  View profile
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: '3rem', padding: '2.5rem', borderRadius: '1.25rem', background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 1rem + 1.5vw, 2.25rem)', marginBottom: '0.75rem' }}>Are you an artist?</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem', maxWidth: '40ch', margin: '0 auto 1.5rem' }}>Open your storefront, sell digital assets, accept commissions, and ship physical goods — all in one place.</p>
          <Link href="/auth/signup" style={{ padding: '0.75rem 2rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1rem' }}>Start selling on ForgedBy</Link>
        </div>
      </div>

      <footer style={{ borderTop: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>
        <span>© 2026 ForgedBy</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <Link href="/marketplace" style={{ color: 'inherit', textDecoration: 'none' }}>Marketplace</Link>
          <Link href="/auth/signup" style={{ color: 'inherit', textDecoration: 'none' }}>Sign up</Link>
        </div>
      </footer>
    </main>
  )
}
