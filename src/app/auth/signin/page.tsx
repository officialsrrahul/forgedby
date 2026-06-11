import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your ForgedBy account.',
}

export default function SignInPage() {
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
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit', marginBottom: '1.5rem' }}>
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
            <rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" />
            <rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" />
            <rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" />
            <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>ForgedBy</span>
        </Link>

        <h1 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.375rem' }}>Welcome back</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Sign in to your account to continue.
        </p>

        {/* Auth will be wired in Phase 2 */}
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
          🔧 Authentication will be fully wired up in <strong>Phase 2</strong>. This page is a placeholder scaffold.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <button
            disabled
            style={{
              width: '100%',
              padding: '0.625rem',
              borderRadius: '9999px',
              background: 'var(--color-brand-500)',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.9375rem',
              border: 'none',
              cursor: 'not-allowed',
              opacity: 0.6,
            }}
          >
            Sign in with Email
          </button>
          <button
            disabled
            style={{
              width: '100%',
              padding: '0.625rem',
              borderRadius: '9999px',
              border: '1px solid color-mix(in oklch, var(--color-text-primary) 12%, transparent)',
              background: 'var(--color-surface-1)',
              color: 'var(--color-text-primary)',
              fontWeight: 500,
              fontSize: '0.9375rem',
              cursor: 'not-allowed',
              opacity: 0.6,
            }}
          >
            Continue with Google
          </button>
        </div>

        <p style={{ marginTop: '1.25rem', fontSize: '0.8125rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
          Don&apos;t have an account?{' '}
          <Link href="/auth/signup" style={{ color: 'var(--color-brand-500)', textDecoration: 'none', fontWeight: 500 }}>
            Sign up
          </Link>
        </p>
      </div>
    </main>
  )
}
