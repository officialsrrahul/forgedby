import Link from 'next/link'
import { ASSET_CATEGORIES } from '@/lib/constants'

export const metadata = { title: 'Marketplace' }

const MOCK_ASSETS = [
  { id: '1', title: 'Stylized Forest Pack', artist: 'Mara Voss', category: '3D Models', price: '€24', tags: ['Blender', 'glb'] },
  { id: '2', title: 'Ink Character Sheet', artist: 'Demi Orlan', category: 'Illustrations', price: '€12', tags: ['Procreate', 'png'] },
  { id: '3', title: 'Sci-Fi Texture Kit', artist: 'Yuko Tanaka', category: 'Textures & Materials', price: '€18', tags: ['Substance Painter', 'png'] },
  { id: '4', title: 'Low-Poly City Set', artist: 'Leon Brau', category: 'Game Assets', price: '€35', tags: ['Unity', 'fbx'] },
  { id: '5', title: 'Rigged Mech Drone', artist: 'Sara Melo', category: 'Rigged Characters', price: '€48', tags: ['Maya', 'fbx'] },
  { id: '6', title: 'VFX Spark Particles', artist: 'Kai Dun', category: 'VFX & Particles', price: '€9', tags: ['Blender', 'blend'] },
  { id: '7', title: 'Medieval Props Bundle', artist: 'Anya Sev', category: 'Props & Objects', price: '€22', tags: ['Blender', 'obj'] },
  { id: '8', title: 'Abstract Concept Series', artist: 'Nico Frey', category: 'Concept Art', price: '€15', tags: ['Photoshop', 'psd'] },
]

export default function MarketplacePage() {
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
            <Link href="/marketplace" style={{ fontSize: '0.875rem', color: 'var(--color-brand-500)', fontWeight: 600, textDecoration: 'none' }}>Marketplace</Link>
            <Link href="/artists" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Artists</Link>
            <Link href="/auth/signin" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Sign in</Link>
            <Link href="/auth/signup" style={{ fontSize: '0.875rem', padding: '0.375rem 0.875rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Get started</Link>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(2rem, 4vw, 4rem) 1.5rem', display: 'grid', gridTemplateColumns: '220px 1fr', gap: '2rem' }}>
        {/* Sidebar */}
        <aside>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-faint)', marginBottom: '0.75rem' }}>Categories</p>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
            <Link href="/marketplace" style={{ padding: '0.375rem 0.625rem', borderRadius: '0.5rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-brand-500)', background: 'var(--color-brand-100)', textDecoration: 'none' }}>All assets</Link>
            {ASSET_CATEGORIES.map((cat) => (
              <Link key={cat} href={`/marketplace?category=${encodeURIComponent(cat)}`} style={{ padding: '0.375rem 0.625rem', borderRadius: '0.5rem', fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>{cat}</Link>
            ))}
          </nav>
        </aside>

        {/* Grid */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 1rem + 1.5vw, 2.25rem)' }}>All Assets</h1>
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>{MOCK_ASSETS.length} items</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(220px, 100%), 1fr))', gap: '1.25rem' }}>
            {MOCK_ASSETS.map((asset) => (
              <div key={asset.id} style={{ background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius: '0.875rem', overflow: 'hidden' }}>
                <div style={{ aspectRatio: '4/3', background: 'var(--color-surface-offset)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '2.5rem', opacity: 0.3 }}>🎨</span>
                </div>
                <div style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.6875rem', color: 'var(--color-text-faint)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.25rem' }}>{asset.category}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: '0.25rem' }}>{asset.title}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginBottom: '0.75rem' }}>by {asset.artist}</div>
                  <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                    {asset.tags.map(t => <span key={t} style={{ fontSize: '0.6875rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', background: 'var(--color-surface-offset)', color: 'var(--color-text-muted)' }}>{t}</span>)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-brand-500)' }}>{asset.price}</span>
                    <Link href={`/auth/signup`} style={{ fontSize: '0.8125rem', padding: '0.3rem 0.75rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Buy</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>
        <span>© 2026 ForgedBy</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <Link href="/artists" style={{ color: 'inherit', textDecoration: 'none' }}>Artists</Link>
          <Link href="/auth/signup" style={{ color: 'inherit', textDecoration: 'none' }}>Sign up</Link>
        </div>
      </footer>
    </main>
  )
}
