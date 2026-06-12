'use client'

import Link from 'next/link'
import { SiteNav } from '@/components/SiteNav'
import { useCart } from '@/context/CartContext'

export default function CartPage() {
  const { items, removeItem, clearCart, total, count } = useCart()

  return (
    <main style={{ minHeight:'100vh', background:'var(--color-surface-bg)' }}>
      <SiteNav />
      <style>{`
        @keyframes slideIn {
          from { opacity:0; transform:translateY(8px); }
          to   { opacity:1; transform:translateY(0); }
        }
        .cart-row { animation: slideIn 220ms ease both; }
        .remove-btn { opacity:0.4; transition:opacity 180ms ease, color 180ms ease; background:none; border:none; cursor:pointer; padding:0.25rem; }
        .remove-btn:hover { opacity:1; color:var(--color-notification,#a13544); }
      `}</style>

      <div style={{ maxWidth:'720px', margin:'0 auto', padding:'clamp(2rem,4vw,4rem) 1.5rem', paddingTop:'clamp(5rem,8vw,7rem)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'2rem', flexWrap:'wrap', gap:'1rem' }}>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.75rem,1rem+2vw,2.75rem)', letterSpacing:'-0.02em' }}>Your cart</h1>
          {count > 0 && (
            <button onClick={clearCart} style={{ fontSize:'0.8125rem', color:'var(--color-text-faint)', background:'none', border:'none', cursor:'pointer', padding:'0.25rem 0.5rem', borderRadius:'0.375rem', transition:'color 180ms ease' }}>Clear all</button>
          )}
        </div>

        {count === 0 ? (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'5rem 2rem', textAlign:'center', color:'var(--color-text-muted)' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity:0.25, marginBottom:'1rem' }}>
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <p style={{ fontWeight:600, marginBottom:'0.5rem', color:'var(--color-text-primary)' }}>Your cart is empty</p>
            <p style={{ fontSize:'0.875rem', marginBottom:'1.5rem' }}>Browse the marketplace and hover over any product to add it.</p>
            <Link href="/marketplace" style={{ padding:'0.625rem 1.5rem', borderRadius:'9999px', background:'var(--color-brand-500)', color:'#fff', textDecoration:'none', fontWeight:600, fontSize:'0.9375rem' }}>Browse marketplace</Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div style={{ display:'flex', flexDirection:'column', gap:'0.75rem', marginBottom:'2rem' }}>
              {items.map((item, i) => (
                <div
                  key={item.id}
                  className="cart-row"
                  style={{
                    animationDelay: `${i * 40}ms`,
                    display:'flex', alignItems:'center', gap:'1rem',
                    background:'var(--color-surface-1)',
                    border:'1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)',
                    borderRadius:'0.875rem',
                    padding:'1rem 1.25rem',
                  }}
                >
                  {/* Thumbnail placeholder */}
                  <div style={{ width:'52px', height:'52px', borderRadius:'0.5rem', background:'var(--color-surface-offset)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <span style={{ fontSize:'1.5rem', opacity:0.3 }}>🎨</span>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:'0.9375rem', marginBottom:'0.125rem', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{item.title}</div>
                    <div style={{ fontSize:'0.8125rem', color:'var(--color-text-muted)' }}>by {item.artist} &middot; {item.category}</div>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:'1rem', flexShrink:0 }}>
                    <span style={{ fontWeight:700, fontSize:'1rem', color:'var(--color-brand-500)' }}>{item.price}</span>
                    <button className="remove-btn" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.title}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div style={{ background:'var(--color-surface-1)', border:'1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)', borderRadius:'1rem', padding:'1.5rem', marginBottom:'1rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.9375rem', color:'var(--color-text-muted)', marginBottom:'0.75rem' }}>
                <span>Subtotal ({count} {count === 1 ? 'item' : 'items'})</span>
                <span>\u20ac{total}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.9375rem', color:'var(--color-text-muted)', marginBottom:'1.25rem' }}>
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <div style={{ height:'1px', background:'color-mix(in oklch, var(--color-text-primary) 8%, transparent)', marginBottom:'1.25rem' }} />
              <div style={{ display:'flex', justifyContent:'space-between', fontWeight:700, fontSize:'1.125rem', marginBottom:'1.5rem' }}>
                <span>Total</span>
                <span style={{ color:'var(--color-brand-500)' }}>\u20ac{total}</span>
              </div>

              {/* Checkout CTA */}
              <Link
                href="/auth/signup"
                style={{
                  display:'block', textAlign:'center',
                  padding:'0.875rem',
                  borderRadius:'9999px',
                  background:'var(--color-brand-500)',
                  color:'#fff',
                  textDecoration:'none',
                  fontWeight:700,
                  fontSize:'1rem',
                  letterSpacing:'-0.01em',
                  transition:'opacity 180ms ease',
                }}
              >
                Continue to checkout
              </Link>
              <p style={{ textAlign:'center', fontSize:'0.8125rem', color:'var(--color-text-faint)', marginTop:'0.75rem' }}>
                You'll create / log into your account during checkout.
              </p>
            </div>

            <Link href="/marketplace" style={{ display:'inline-flex', alignItems:'center', gap:'0.375rem', fontSize:'0.875rem', color:'var(--color-text-muted)', textDecoration:'none' }}>
              \u2190 Continue shopping
            </Link>
          </>
        )}
      </div>
    </main>
  )
}
