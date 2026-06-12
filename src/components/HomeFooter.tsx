import Link from 'next/link'
import { VIZVA_URL } from '@/lib/constants'

export function HomeFooter() {
  return (
    <>
      <style>{`
        .vizva-link {
          color: var(--color-text-muted);
          text-decoration: none;
          font-weight: 600;
          transition: color 180ms ease;
        }
        .vizva-link:hover { color: var(--color-brand-500); }
      `}</style>
      <footer style={{ borderTop: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <span>© 2026 ForgedBy. Built by artists, for artists.</span>
          <span>
            A product by{' '}
            <a href={VIZVA_URL} target="_blank" rel="noopener noreferrer" className="vizva-link">
              Vizva.Tech
            </a>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link href="/marketplace" style={{ color: 'inherit', textDecoration: 'none' }}>Marketplace</Link>
          <Link href="/artists" style={{ color: 'inherit', textDecoration: 'none' }}>Artists</Link>
          <Link href="/auth/signup" style={{ color: 'inherit', textDecoration: 'none' }}>Sign up</Link>
          <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</Link>
          <Link href="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</Link>
        </div>
      </footer>
    </>
  )
}
