import type { Metadata } from 'next'
import Link from 'next/link'
import { ASSET_CATEGORIES, SOFTWARE_TAGS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Marketplace',
  description: 'Browse 3D models, Blender assets, concept art, and more from independent artists.',
}

export default function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>
}) {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        {/* Page header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)',
              letterSpacing: '-0.01em',
              marginBottom: '0.5rem',
            }}
          >
            Marketplace
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem' }}>
            Digital assets, Blender files, commissions &amp; physical goods from independent artists.
          </p>
        </div>

        {/* Search bar */}
        <div style={{ marginBottom: '1.5rem' }}>
          <input
            type="search"
            placeholder="Search assets, artists, or tags…"
            style={{
              width: '100%',
              maxWidth: '480px',
              padding: '0.625rem 1rem',
              borderRadius: '9999px',
              border: '1px solid color-mix(in oklch, var(--color-text-primary) 12%, transparent)',
              background: 'var(--color-surface-1)',
              fontSize: '0.9375rem',
              color: 'var(--color-text-primary)',
              outline: 'none',
            }}
          />
        </div>

        {/* Category filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
          <Link
            href="/marketplace"
            style={{
              padding: '0.3rem 0.75rem',
              borderRadius: '9999px',
              fontSize: '0.8125rem',
              textDecoration: 'none',
              background: 'var(--color-brand-500)',
              color: '#fff',
              fontWeight: 500,
            }}
          >
            All
          </Link>
          {ASSET_CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={`/marketplace?category=${encodeURIComponent(cat)}`}
              style={{
                padding: '0.3rem 0.75rem',
                borderRadius: '9999px',
                border: '1px solid color-mix(in oklch, var(--color-text-primary) 10%, transparent)',
                fontSize: '0.8125rem',
                color: 'var(--color-text-muted)',
                textDecoration: 'none',
                background: 'var(--color-surface-1)',
              }}
            >
              {cat}
            </Link>
          ))}
        </div>

        {/* Empty state — assets will populate here in Phase 4 */}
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
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🗂️</div>
          <h2 style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>
            Assets coming in Phase 4
          </h2>
          <p style={{ maxWidth: '36ch', fontSize: '0.9375rem' }}>
            The upload system and asset listings will be built in Phase 4.{' '}
            <Link href="/auth/signup" style={{ color: 'var(--color-brand-500)' }}>
              Join the waitlist as an artist.
            </Link>
          </p>
        </div>
      </div>
    </main>
  )
}
