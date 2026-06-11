import Link from 'next/link'

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--color-surface-bg)',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(4rem, 12vw, 10rem)',
          lineHeight: 1,
          color: 'var(--color-surface-dynamic)',
          marginBottom: '1rem',
        }}
      >
        404
      </p>
      <h1 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Page not found</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9375rem', marginBottom: '2rem', maxWidth: '36ch' }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        style={{
          padding: '0.625rem 1.5rem',
          borderRadius: '9999px',
          background: 'var(--color-brand-500)',
          color: '#fff',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '0.9375rem',
        }}
      >
        Back to home
      </Link>
    </main>
  )
}
