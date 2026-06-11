import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Artists',
  description: 'Discover talented artists, 3D modellers, illustrators and makers on ForgedBy.',
}

export default function ArtistsPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)',
              letterSpacing: '-0.01em',
              marginBottom: '0.5rem',
            }}
          >
            Artists
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem' }}>
            Browse creator storefronts and find the perfect artist for your project.
          </p>
        </div>

        {/* Empty state */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '5rem 2rem',
            color: 'var(--color-text-muted)',
          }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👤</div>
          <h2 style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
            Artist profiles coming in Phase 3
          </h2>
          <p style={{ maxWidth: '36ch', fontSize: '0.9375rem' }}>
            Public storefronts will be built in Phase 3.{' '}
            <Link href="/auth/signup" style={{ color: 'var(--color-brand-500)' }}>
              Apply as an artist now.
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
