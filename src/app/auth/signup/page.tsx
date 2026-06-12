'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function SignUpPage() {
  const [accountType, setAccountType] = useState<'buyer' | 'artist'>('buyer')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: wire up real auth
  }

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-surface-bg)' }}>
      {/* Nav */}
      <nav style={{ borderBottom: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: '0 1.5rem', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-label="ForgedBy">
            <rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" />
            <rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" />
            <rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" />
            <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem' }}>ForgedBy</span>
        </Link>
        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
          Already have an account?{' '}
          <Link href="/auth/signin" style={{ color: 'var(--color-brand-500)', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
        </span>
      </nav>

      {/* Form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1.5rem' }}>
        <div style={{ width: '100%', maxWidth: '440px' }}>
          <div style={{ display: 'inline-block', padding: '0.25rem 0.75rem', borderRadius: '9999px', background: 'var(--color-brand-100)', color: 'var(--color-brand-600)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>Early access</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>Join ForgedBy</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.9375rem' }}>Create your account and join a community of artists and collectors.</p>

          {/* Account type toggle */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <button
              type="button"
              onClick={() => setAccountType('buyer')}
              style={{
                display: 'flex', flexDirection: 'column', gap: '0.25rem',
                padding: '1rem', borderRadius: '0.75rem', textAlign: 'left', cursor: 'pointer',
                border: accountType === 'buyer' ? '2px solid var(--color-brand-500)' : '1px solid color-mix(in oklch, var(--color-text-primary) 12%, transparent)',
                background: accountType === 'buyer' ? 'var(--color-brand-100)' : 'var(--color-surface-1)',
                transition: 'all 180ms ease',
              }}
            >
              <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: accountType === 'buyer' ? 'var(--color-brand-600)' : 'var(--color-text-primary)' }}>🛒 Buyer</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>Browse &amp; purchase assets</span>
            </button>
            <button
              type="button"
              onClick={() => setAccountType('artist')}
              style={{
                display: 'flex', flexDirection: 'column', gap: '0.25rem',
                padding: '1rem', borderRadius: '0.75rem', textAlign: 'left', cursor: 'pointer',
                border: accountType === 'artist' ? '2px solid var(--color-brand-500)' : '1px solid color-mix(in oklch, var(--color-text-primary) 12%, transparent)',
                background: accountType === 'artist' ? 'var(--color-brand-100)' : 'var(--color-surface-1)',
                transition: 'all 180ms ease',
              }}
            >
              <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: accountType === 'artist' ? 'var(--color-brand-600)' : 'var(--color-text-primary)' }}>🎨 Artist</span>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>Sell your work &amp; commissions</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }} htmlFor="firstName">First name</label>
                <input id="firstName" type="text" placeholder="Aria" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }} htmlFor="lastName">Last name</label>
                <input id="lastName" type="text" placeholder="Voss" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }} htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }} htmlFor="username">Username</label>
              <input id="username" type="text" placeholder="@yourname" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
            </div>

            {/* Artist-only field */}
            {accountType === 'artist' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }} htmlFor="specialty">Your specialty</label>
                <input id="specialty" type="text" placeholder="e.g. 3D Environments, Illustration…" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
              </div>
            )}

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }} htmlFor="password">Password</label>
              <input id="password" type="password" placeholder="Min. 8 characters" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
            </div>

            <button type="submit" style={{ marginTop: '0.5rem', padding: '0.75rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', fontWeight: 600, fontSize: '1rem', border: 'none', cursor: 'pointer' }}>
              {accountType === 'artist' ? 'Start selling on ForgedBy' : 'Create account'}
            </button>
          </form>

          <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>
            By signing up you agree to our{' '}
            <Link href="/terms" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>Terms</Link>{' '}and{' '}
            <Link href="/privacy" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </main>
  )
}
