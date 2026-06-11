import Link from 'next/link'

export const metadata = { title: 'Terms of Service' }

export default function TermsPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)' }}>
      <nav style={{ borderBottom: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: '0 1.5rem', height: '60px', display: 'flex', alignItems: 'center' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" /><rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" /><rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" /><rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" /></svg>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem' }}>ForgedBy</span>
        </Link>
      </nav>
      <div style={{ maxWidth: '680px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 6rem) 1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 1rem + 2vw, 2.5rem)', marginBottom: '0.75rem' }}>Terms of Service</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2.5rem', fontSize: '0.875rem' }}>Last updated: June 2026</p>
        {[{ h: 'Using ForgedBy', p: 'By using ForgedBy, you agree to these terms. The platform is in early development; features may change.' }, { h: 'Artist obligations', p: 'Artists are responsible for the accuracy of their listings, ownership of all uploaded content, and timely delivery of commissions and physical goods.' }, { h: 'Buyer obligations', p: 'Buyers must use purchased digital assets within the scope of the licence granted. Redistribution or resale of assets is prohibited without explicit permission.' }, { h: 'Payments & fees', p: 'ForgedBy charges a platform commission on each sale. All payments are processed securely via Stripe. Refunds are subject to our refund policy.' }, { h: 'Termination', p: 'We reserve the right to suspend accounts that violate these terms. Users may delete their accounts at any time.' }, { h: 'Contact', p: 'For legal enquiries, email legal@forgedby.com.' }].map(s => (<div key={s.h} style={{ marginBottom: '2rem' }}><h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>{s.h}</h2><p style={{ color: 'var(--color-text-muted)', lineHeight: 1.75 }}>{s.p}</p></div>))}
        <Link href="/" style={{ fontSize: '0.875rem', color: 'var(--color-brand-500)', textDecoration: 'none' }}>← Back to home</Link>
      </div>
    </main>
  )
}
