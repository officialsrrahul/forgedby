'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from '@/components/ThemeToggle'
import { SITE_NAME } from '@/lib/constants'

export function SiteNav() {
  const pathname = usePathname()

  const links = [
    { href: '/marketplace', label: 'Marketplace' },
    { href: '/artists', label: 'Artists' },
  ]

  return (
    <div
      style={{
        position: 'fixed',
        top: '1rem',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'min(calc(100% - 2rem), 1160px)',
        zIndex: 100,
      }}
    >
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '56px',
          padding: '0 1.25rem',
          borderRadius: '9999px',
          background: 'color-mix(in oklch, var(--color-surface-bg) 72%, transparent)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid color-mix(in oklch, var(--color-text-primary) 9%, transparent)',
          boxShadow: '0 2px 16px color-mix(in oklch, var(--color-text-primary) 6%, transparent), 0 1px 2px color-mix(in oklch, var(--color-text-primary) 4%, transparent)',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit', flexShrink: 0 }}
        >
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-label="ForgedBy logo">
            <rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" />
            <rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" />
            <rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" />
            <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', letterSpacing: '-0.01em' }}>
            {SITE_NAME}
          </span>
        </Link>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          {links.map(({ href, label }) => {
            const active = pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: active ? 600 : 400,
                  color: active ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                  textDecoration: 'none',
                  padding: '0.375rem 0.75rem',
                  borderRadius: '9999px',
                  background: active ? 'color-mix(in oklch, var(--color-text-primary) 7%, transparent)' : 'transparent',
                  transition: 'background 180ms ease, color 180ms ease',
                }}
              >
                {label}
              </Link>
            )
          })}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
          <Link
            href="/auth/signin"
            style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', textDecoration: 'none', padding: '0.375rem 0.5rem' }}
          >
            Sign in
          </Link>
          <ThemeToggle />
          <Link
            href="/auth/signup"
            style={{
              fontSize: '0.875rem',
              padding: '0.4rem 1rem',
              borderRadius: '9999px',
              background: 'var(--color-brand-500)',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            Get started
          </Link>
        </div>
      </nav>
    </div>
  )
}
