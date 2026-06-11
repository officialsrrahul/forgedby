import Link from 'next/link'

export const metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)' }}>
      <nav style={{ borderBottom: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding: '0 1.5rem', height: '60px', display: 'flex', alignItems: 'center' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none"><rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" /><rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" /><rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" /><rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" /></svg>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem' }}>ForgedBy</span>
        </Link>
      </nav>
      <div style={{ maxWidth: '680px', margin: '0 auto', padding: 'clamp(3rem, 6vw, 6rem) 1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 1rem + 2vw, 2.5rem)', marginBottom: '0.75rem' }}>Privacy Policy</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '2.5rem', fontSize: '0.875rem' }}>Last updated: June 2026</p>
        {[{ h: 'Information we collect', p: 'We collect information you provide directly (name, email, profile data) and usage data to improve the platform.' }, { h: 'How we use it', p: 'We use your data to operate ForgedBy, process transactions, send important notices, and improve our services. We never sell your data.' }, { h: 'Data storage', p: 'Your data is stored securely on servers in the EU. We use industry-standard encryption for all sensitive information.' }, { h: 'Your rights', p: 'You can access, correct, or delete your personal data at any time from your account settings, or by contacting us.' }, { h: 'Contact', p: 'For privacy questions, email privacy@forgedby.com.' }].map(s => (<div key={s.h} style={{ marginBottom: '2rem' }}><h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: '0.5rem' }}>{s.h}</h2><p style={{ color: 'var(--color-text-muted)', lineHeight: 1.75 }}>{s.p}</p></div>))}
        <Link href="/" style={{ fontSize: '0.875rem', color: 'var(--color-brand-500)', textDecoration: 'none' }}>← Back to home</Link>
      </div>
    </main>
  )
}
