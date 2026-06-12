'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from '@/components/ThemeToggle'
import { CartSidebar } from '@/components/CartSidebar'
import { SITE_NAME } from '@/lib/constants'
import { useCart } from '@/context/CartContext'
import { useEffect, useRef, useState } from 'react'

export function SiteNav() {
  const pathname = usePathname()
  const { count } = useCart()
  const [bump, setBump] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const prevCountRef = useRef(count)

  // Bump animation + auto-open ONLY when count actually increases (item added)
  useEffect(() => {
    if (count > prevCountRef.current) {
      setBump(true)
      setCartOpen(true)
      const t = setTimeout(() => setBump(false), 400)
      prevCountRef.current = count
      return () => clearTimeout(t)
    }
    prevCountRef.current = count
  }, [count])

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setCartOpen(false) }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const links = [
    { href: '/marketplace', label: 'Marketplace' },
    { href: '/artists', label: 'Artists' },
  ]

  return (
    <>
      <style>{`
        @keyframes cartBump {
          0%   { transform: scale(1); }
          40%  { transform: scale(1.35); }
          70%  { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .cart-btn { position:relative; display:flex; align-items:center; justify-content:center;
          width:36px; height:36px; border-radius:9999px; border:1px solid color-mix(in oklch,currentColor 14%,transparent);
          color:var(--color-text-muted); text-decoration:none; background:none; cursor:pointer;
          transition:background 180ms ease,color 180ms ease; }
        .cart-btn:hover { background:color-mix(in oklch,var(--color-text-primary) 7%,transparent); color:var(--color-text-primary); }
        .cart-badge { position:absolute; top:-4px; right:-4px; min-width:18px; height:18px;
          border-radius:9999px; background:var(--color-brand-500); color:#fff;
          font-size:0.6rem; font-weight:700; display:flex; align-items:center; justify-content:center;
          padding:0 4px; line-height:1; border:2px solid var(--color-surface-bg); }
        .cart-bump { animation: cartBump 400ms cubic-bezier(0.34,1.56,0.64,1) forwards; }
      `}</style>

      <div style={{ position:'fixed', top:'1rem', left:'50%', transform:'translateX(-50%)', width:'min(calc(100% - 2rem), 1160px)', zIndex:100 }}>
        <nav style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:'56px', padding:'0 1.25rem', borderRadius:'9999px', background:'color-mix(in oklch, var(--color-surface-bg) 72%, transparent)', backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)', border:'1px solid color-mix(in oklch, var(--color-text-primary) 9%, transparent)', boxShadow:'0 2px 16px color-mix(in oklch, var(--color-text-primary) 6%, transparent), 0 1px 2px color-mix(in oklch, var(--color-text-primary) 4%, transparent)' }}>
          {/* Logo */}
          <Link href="/" style={{ display:'flex', alignItems:'center', gap:'0.5rem', textDecoration:'none', color:'inherit', flexShrink:0 }}>
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-label="ForgedBy logo">
              <rect x="2" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.15" />
              <rect x="15" y="2" width="11" height="11" rx="2" fill="currentColor" opacity="0.35" />
              <rect x="2" y="15" width="11" height="11" rx="2" fill="currentColor" opacity="0.65" />
              <rect x="15" y="15" width="11" height="11" rx="2" fill="var(--color-brand-500)" />
            </svg>
            <span style={{ fontFamily:'var(--font-display)', fontSize:'1.125rem', letterSpacing:'-0.01em' }}>{SITE_NAME}</span>
          </Link>

          {/* Nav links */}
          <div style={{ display:'flex', alignItems:'center', gap:'0.25rem' }}>
            {links.map(({ href, label }) => {
              const active = pathname.startsWith(href)
              return (
                <Link key={href} href={href} style={{ fontSize:'0.875rem', fontWeight:active?600:400, color:active?'var(--color-text-primary)':'var(--color-text-muted)', textDecoration:'none', padding:'0.375rem 0.75rem', borderRadius:'9999px', background:active?'color-mix(in oklch, var(--color-text-primary) 7%, transparent)':'transparent', transition:'background 180ms ease, color 180ms ease' }}>
                  {label}
                </Link>
              )
            })}
          </div>

          {/* Right side */}
          <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', flexShrink:0 }}>
            <Link href="/auth/signin" style={{ fontSize:'0.875rem', color:'var(--color-text-muted)', textDecoration:'none', padding:'0.375rem 0.5rem' }}>Sign in</Link>
            <ThemeToggle />

            {/* Cart icon — opens sidebar */}
            <button
              className="cart-btn"
              onClick={() => setCartOpen(true)}
              aria-label={`Cart (${count} items)`}
            >
              <span className={bump ? 'cart-bump' : ''} style={{ display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
              </span>
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>

            <Link href="/auth/signup" style={{ fontSize:'0.875rem', padding:'0.4rem 1rem', borderRadius:'9999px', background:'var(--color-brand-500)', color:'#fff', textDecoration:'none', fontWeight:600, flexShrink:0 }}>Get started</Link>
          </div>
        </nav>
      </div>

      {/* Cart Sidebar */}
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
