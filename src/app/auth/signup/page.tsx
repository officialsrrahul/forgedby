import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Join ForgedBy as an artist or buyer.',
}

export default function SignUpPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-surface-bg)',
        padding: '1.5rem',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '400px',
          background: 'var(--color-surface-1)',
          border: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)',
          borderRadius: '1rem',
          padding: '2rem',
          boxShadow: '0 4px 12px oklch(0.2 0.01 80 / 0.08)',
        }}
      >
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit', marginBottom: '1.5rem' }}>
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
            <rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" />
            <rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" />
            <rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" />
            <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>ForgedBy</span>
        </Link>

        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.375rem' }}>Create your account</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Join as a buyer, or apply to sell as an artist.
        </p>

        <div
          style={{
            padding: '1rem',
            borderRadius: '0.5rem',
            background: 'var(--color-surface-offset)',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
            marginBottom: '1.5rem',
          }}
        >
          🔧 Full sign-up form will be wired in <strong>Phase 2</strong>.
        </div>

        {/* Role selector — preview */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {[
            { role: 'BUYER', label: 'Buyer', icon: '🛒', desc: 'Browse & purchase' },
            { role: 'ARTIST', label: 'Artist', icon: '🎨', desc: 'Sell & commission' },
          ].map((r) => (
            <div
              key={r.role}
              style={{
                padding: '1rem',
                borderRadius: '0.75rem',
                border: '1px solid color-mix(in oklch, var(--color-text-primary) 10%, transparent)',
                background: 'var(--color-surface-2)',
                textAlign: 'center',
                cursor: 'not-allowed',
                opacity: 0.7,
              }}
            >
              <div style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{r.icon}</div>
              <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{r.label}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{r.desc}</div>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
          Already have an account?{' '}
          <Link href="/auth/signin" style={{ color: 'var(--color-brand-500)', textDecoration: 'none', fontWeight: 500 }}>
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}
