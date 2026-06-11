import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { SITE_NAME, SITE_DESCRIPTION, ASSET_CATEGORIES } from '@/lib/constants'

const SHOWCASE_ITEMS = [
  { label: 'Stylized Forest Pack', artist: 'Mara Voss', cat: '3D Models', color: '#2e8488' },
  { label: 'Ink Character Sheet', artist: 'Demi Orlan', cat: 'Illustration', color: '#5a3e8a' },
  { label: 'Sci-Fi Texture Kit', artist: 'Yuko Tanaka', cat: 'Textures', color: '#8a5a2e' },
  { label: 'Low-Poly City Set', artist: 'Leon Brau', cat: 'Game Assets', color: '#2e6e8a' },
  { label: 'Rigged Mech Drone', artist: 'Sara Melo', cat: 'Rigged', color: '#3e7a3e' },
  { label: 'VFX Spark Particles', artist: 'Kai Dun', cat: 'VFX', color: '#8a2e5a' },
  { label: 'Medieval Props Bundle', artist: 'Anya Sev', cat: 'Props', color: '#7a6a2e' },
  { label: 'Abstract Concept Series', artist: 'Nico Frey', cat: 'Concept Art', color: '#2e5a8a' },
  { label: 'Cyberpunk Street Kit', artist: 'Jana Wu', cat: 'Environment', color: '#4a2e8a' },
  { label: 'Handpainted Foliage', artist: 'Elsa Nord', cat: 'Textures', color: '#2e8a5a' },
]

export default function HomePage() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)', overflow: 'hidden' }}>
      {/* Nav */}
      <nav style={{ borderBottom: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', background: 'color-mix(in oklch, var(--color-surface-bg) 90%, transparent)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-label="ForgedBy logo">
              <rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" />
              <rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" />
              <rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" />
              <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" />
            </svg>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', letterSpacing: '-0.01em' }}>{SITE_NAME}</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <Link href="/marketplace" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Marketplace</Link>
            <Link href="/artists" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Artists</Link>
            <Link href="/auth/signin" style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none' }}>Sign in</Link>
            <ThemeToggle />
            <Link href="/auth/signup" style={{ fontSize: '0.875rem', padding: '0.375rem 0.875rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 500 }}>Get started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: 'clamp(4rem, 8vw, 8rem) 1.5rem 0', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '9999px', background: 'var(--color-brand-100)', color: 'var(--color-brand-600)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>Now in development</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 1rem + 4vw, 5rem)', letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: '1.5rem', maxWidth: '14ch' }}>
          The marketplace{' '}<em style={{ color: 'var(--color-brand-500)', fontStyle: 'italic' }}>forged</em>{' '}by artists.
        </h1>
        <p style={{ fontSize: 'clamp(1.125rem, 1rem + 0.75vw, 1.5rem)', color: 'var(--color-text-muted)', maxWidth: '52ch', marginBottom: '2.5rem', lineHeight: 1.7 }}>{SITE_DESCRIPTION}</p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: 'clamp(3rem, 6vw, 5rem)' }}>
          <Link href="/marketplace" style={{ padding: '0.625rem 1.5rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '0.9375rem' }}>Browse marketplace</Link>
          <Link href="/auth/signup" style={{ padding: '0.625rem 1.5rem', borderRadius: '9999px', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', color: 'var(--color-text-primary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.9375rem', background: 'var(--color-surface-1)' }}>Become an artist</Link>
        </div>
      </section>

      {/* Showcase marquee */}
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden', paddingBottom: 'clamp(3rem, 6vw, 5rem)' }}>
        {/* Fade edges */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '120px', background: 'linear-gradient(to right, var(--color-surface-bg), transparent)', zIndex: 2, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '120px', background: 'linear-gradient(to left, var(--color-surface-bg), transparent)', zIndex: 2, pointerEvents: 'none' }} />
        <style>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            gap: 1rem;
            width: max-content;
            animation: marquee 32s linear infinite;
          }
          .marquee-track:hover { animation-play-state: paused; }
        `}</style>
        <div className="marquee-track">
          {[...SHOWCASE_ITEMS, ...SHOWCASE_ITEMS].map((item, i) => (
            <div key={i} style={{ width: '220px', flexShrink: 0, borderRadius: '1rem', overflow: 'hidden', background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)' }}>
              <div style={{ height: '160px', background: `color-mix(in oklch, ${item.color} 18%, var(--color-surface-offset))`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '0.75rem', background: `color-mix(in oklch, ${item.color} 35%, var(--color-surface-1))`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem' }}>
                  {item.cat === '3D Models' || item.cat === 'Environment' || item.cat === 'Props' ? '📷' :
                   item.cat === 'Illustration' || item.cat === 'Concept Art' ? '🎨' :
                   item.cat === 'Textures' ? '🧨' :
                   item.cat === 'Game Assets' ? '🎮' :
                   item.cat === 'Rigged' ? '🤖' : '✨'}
                </div>
                <div style={{ position: 'absolute', top: '0.625rem', right: '0.625rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', background: 'color-mix(in oklch, var(--color-surface-bg) 85%, transparent)', backdropFilter: 'blur(6px)', fontSize: '0.6875rem', fontWeight: 600, color: 'var(--color-text-muted)' }}>{item.cat}</div>
              </div>
              <div style={{ padding: '0.875rem' }}>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>by {item.artist}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section style={{ padding: '0 1.5rem clamp(4rem, 8vw, 8rem)', maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-faint)', marginBottom: '1rem' }}>Browse by category</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {ASSET_CATEGORIES.map((cat) => (
            <Link key={cat} href={`/marketplace?category=${encodeURIComponent(cat)}`} style={{ padding: '0.375rem 0.875rem', borderRadius: '9999px', border: '1px solid color-mix(in oklch, var(--color-text-primary) 10%, transparent)', fontSize: '0.8125rem', color: 'var(--color-text-muted)', textDecoration: 'none', background: 'var(--color-surface-1)' }}>{cat}</Link>
          ))}
        </div>
      </section>

      {/* Feature pillars */}
      <section style={{ borderTop: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: 'clamp(3rem, 6vw, 6rem) 1.5rem', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(240px, 100%), 1fr))', gap: '1.5rem' }}>
          {[
            { icon: '🎨', title: 'Artist Storefronts', desc: 'Every creator gets a portfolio profile, commission availability, and their own shop.' },
            { icon: '📁', title: 'Digital Assets', desc: 'Blender files, 3D models, textures, and design packs as instant digital downloads.' },
            { icon: '✏️', title: 'Custom Commissions', desc: 'Request bespoke work from any artist — tracked milestones, secure escrow.' },
            { icon: '📦', title: 'Physical Delivery', desc: 'Prints, figurines, and handcrafted goods shipped to your door via courier.' },
          ].map((item) => (
            <div key={item.title} style={{ background: 'var(--color-surface-1)', border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius: '1rem', padding: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{item.icon}</div>
              <div style={{ fontWeight: 600, marginBottom: '0.375rem', fontSize: '0.9375rem' }}>{item.title}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Signup / Waitlist section */}
      <section style={{ borderTop: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: 'clamp(4rem, 8vw, 8rem) 1.5rem', background: 'var(--color-surface-1)' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '9999px', background: 'var(--color-brand-100)', color: 'var(--color-brand-600)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem' }}>Early access</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 1rem + 2.5vw, 3rem)', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '1rem' }}>Be the first to know when we launch.</h2>
          <p style={{ fontSize: '1.0625rem', color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: 1.7, maxWidth: '44ch', margin: '0 auto 2rem' }}>Join the waitlist and get early access, plus exclusive perks for founding artists and buyers.</p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/auth/signup" style={{ padding: '0.75rem 2rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', textDecoration: 'none', fontWeight: 600, fontSize: '1rem' }}>Create your account</Link>
            <Link href="/artists" style={{ padding: '0.75rem 1.5rem', borderRadius: '9999px', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', color: 'var(--color-text-primary)', textDecoration: 'none', fontWeight: 500, fontSize: '1rem', background: 'var(--color-surface-bg)' }}>Browse artists</Link>
          </div>
          <p style={{ marginTop: '1.5rem', fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>No spam, no credit card required.</p>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>
        <span>© 2026 ForgedBy. Built by artists, for artists.</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link href="/marketplace" style={{ color: 'inherit', textDecoration: 'none' }}>Marketplace</Link>
          <Link href="/artists" style={{ color: 'inherit', textDecoration: 'none' }}>Artists</Link>
          <Link href="/auth/signup" style={{ color: 'inherit', textDecoration: 'none' }}>Sign up</Link>
          <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</Link>
          <Link href="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</Link>
        </div>
      </footer>
    </main>
  )
}
