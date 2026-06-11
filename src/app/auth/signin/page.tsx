import Link from 'next/link'

export const metadata = { title: 'Sign in' }

export default function SignInPage() {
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
        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>No account? <Link href="/auth/signup" style={{ color: 'var(--color-brand-500)', textDecoration: 'none', fontWeight: 500 }}>Sign up</Link></span>
      </nav>

      {/* Form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1.5rem' }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>Welcome back</h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', fontSize: '0.9375rem' }}>Sign in to your ForgedBy account.</p>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.375rem' }} htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="you@example.com" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 500 }} htmlFor="password">Password</label>
                <Link href="#" style={{ fontSize: '0.8125rem', color: 'var(--color-brand-500)', textDecoration: 'none' }}>Forgot password?</Link>
              </div>
              <input id="password" type="password" placeholder="••••••••" style={{ width: '100%', padding: '0.625rem 0.875rem', borderRadius: '0.625rem', border: '1px solid color-mix(in oklch, var(--color-text-primary) 15%, transparent)', background: 'var(--color-surface-1)', color: 'var(--color-text-primary)', fontSize: '0.9375rem', outline: 'none' }} />
            </div>
            <button type="submit" style={{ marginTop: '0.5rem', padding: '0.75rem', borderRadius: '9999px', background: 'var(--color-brand-500)', color: '#fff', fontWeight: 600, fontSize: '1rem', border: 'none', cursor: 'pointer' }}>Sign in</button>
          </form>

          <div style={{ margin: '1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ flex: 1, height: '1px', background: 'color-mix(in oklch, var(--color-text-primary) 10%, transparent)' }} />
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>or</span>
            <div style={{ flex: 1, height: '1px', background: 'color-mix(in oklch, var(--color-text-primary) 10%, transparent)' }} />
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Don&apos;t have an account? <Link href="/auth/signup" style={{ color: 'var(--color-brand-500)', textDecoration: 'none', fontWeight: 500 }}>Sign up free</Link></p>
        </div>
      </div>
    </main>
  )
}
