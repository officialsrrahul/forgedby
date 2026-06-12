'use client'

import { useCart } from '@/context/CartContext'

interface CartSidebarProps {
  open: boolean
  onClose: () => void
}

export function CartSidebar({ open, onClose }: CartSidebarProps) {
  const { items, removeItem, count, total } = useCart()

  // Format cents-safe euro price
  const fmt = (n: number) => `€${n.toFixed(0)}`

  return (
    <>
      <style>{`
        @keyframes slideInCart {
          from { transform: translateX(100%); opacity: 0.6; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes slideOutCart {
          from { transform: translateX(0);    opacity: 1; }
          to   { transform: translateX(100%); opacity: 0.6; }
        }
        .cart-sidebar {
          position: fixed; top: 0; right: 0; height: 100dvh;
          width: min(420px, 100vw);
          background: var(--color-surface-bg, #f9f8f5);
          border-left: 1px solid color-mix(in oklch, var(--color-text-primary, #28251d) 9%, transparent);
          box-shadow: -8px 0 40px color-mix(in oklch, var(--color-text-primary, #28251d) 12%, transparent);
          display: flex; flex-direction: column;
          z-index: 200;
          animation: slideInCart 280ms cubic-bezier(0.16,1,0.3,1) forwards;
        }
        .cart-sidebar.closing {
          animation: slideOutCart 220ms cubic-bezier(0.4,0,1,1) forwards;
        }
        .cart-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,0.35);
          backdrop-filter: blur(2px); z-index: 199;
          animation: fadeIn 200ms ease forwards;
        }
        @keyframes fadeIn { from { opacity:0 } to { opacity:1 } }
        .cart-item-row { display:flex; align-items:flex-start; gap:0.875rem; padding:1rem 0; border-bottom:1px solid color-mix(in oklch, var(--color-text-primary,#28251d) 7%, transparent); }
        .cart-item-thumb { width:64px; height:64px; border-radius:0.5rem; background:var(--color-surface-offset,#f3f0ec); flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:1.5rem; overflow:hidden; }
        .qty-btn { width:28px; height:28px; border-radius:6px; border:1px solid color-mix(in oklch,var(--color-text-primary,#28251d) 14%,transparent); background:transparent; cursor:pointer; display:flex; align-items:center; justify-content:center; font-size:1rem; color:var(--color-text-primary); transition:background 150ms ease; }
        .qty-btn:hover { background:color-mix(in oklch,var(--color-text-primary,#28251d) 8%,transparent); }
        .remove-btn { background:none; border:none; cursor:pointer; color:var(--color-text-faint,#bab9b4); padding:4px; border-radius:4px; transition:color 150ms ease; }
        .remove-btn:hover { color:var(--color-error,#a12c7b); }
        .checkout-btn { width:100%; padding:0.875rem; border-radius:9999px; border:none; background:var(--color-brand-500,#01696f); color:#fff; font-size:1rem; font-weight:600; cursor:pointer; transition:background 180ms ease, transform 120ms ease; }
        .checkout-btn:hover { background:var(--color-brand-600,#0c4e54); }
        .checkout-btn:active { transform:scale(0.98); }
        .continue-btn { width:100%; padding:0.75rem; border-radius:9999px; border:1px solid color-mix(in oklch,var(--color-text-primary,#28251d) 14%,transparent); background:transparent; color:var(--color-text-primary); font-size:0.9375rem; font-weight:500; cursor:pointer; transition:background 180ms ease; }
        .continue-btn:hover { background:color-mix(in oklch,var(--color-text-primary,#28251d) 6%,transparent); }
      `}</style>

      {/* Overlay */}
      {open && <div className="cart-overlay" onClick={onClose} aria-hidden="true" />}

      {/* Drawer */}
      {open && (
        <aside className="cart-sidebar" role="dialog" aria-modal="true" aria-label="Shopping cart">
          {/* Header */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'1.25rem 1.5rem', borderBottom:'1px solid color-mix(in oklch,var(--color-text-primary,#28251d) 7%,transparent)' }}>
            <div>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.375rem', fontWeight:600, margin:0 }}>Cart</h2>
              <p style={{ fontSize:'0.8125rem', color:'var(--color-text-muted)', margin:0 }}>{count} {count === 1 ? 'item' : 'items'}</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close cart"
              style={{ width:32, height:32, borderRadius:'9999px', border:'1px solid color-mix(in oklch,var(--color-text-primary,#28251d) 12%,transparent)', background:'transparent', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--color-text-muted)' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          {/* Items */}
          <div style={{ flex:1, overflowY:'auto', padding:'0 1.5rem' }}>
            {items.length === 0 ? (
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'100%', gap:'0.75rem', color:'var(--color-text-faint)', paddingBottom:'4rem' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.4">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                <p style={{ fontSize:'0.9375rem', fontWeight:500 }}>Your cart is empty</p>
                <p style={{ fontSize:'0.8125rem', color:'var(--color-text-faint)', textAlign:'center', maxWidth:'20ch' }}>Add assets from the marketplace to get started</p>
              </div>
            ) : (
              items.map(item => (
                <div key={item.id} className="cart-item-row">
                  <div className="cart-item-thumb">
                    <span style={{ opacity:0.3 }}>🎨</span>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:'0.9375rem', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{item.title}</div>
                    <div style={{ fontSize:'0.8125rem', color:'var(--color-text-muted)', marginBottom:'0.5rem' }}>by {item.artist}</div>
                    <div style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}>
                      {/* Quantity — items are unique licenses so qty is always 1 */}
                      <div style={{ display:'flex', alignItems:'center', gap:'0.375rem', background:'color-mix(in oklch,var(--color-text-primary,#28251d) 5%,transparent)', borderRadius:'8px', padding:'2px 6px' }}>
                        <span style={{ fontSize:'0.75rem', color:'var(--color-text-muted)' }}>Qty</span>
                        <span style={{ fontSize:'0.875rem', fontWeight:600 }}>1</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'0.5rem', flexShrink:0 }}>
                    <span style={{ fontWeight:700, fontSize:'1rem', color:'var(--color-brand-500,#01696f)' }}>{item.price}</span>
                    <button className="remove-btn" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.title}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"/>
                        <path d="M19 6l-1 14H6L5 6"/>
                        <path d="M10 11v6M14 11v6"/>
                        <path d="M9 6V4h6v2"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer — totals + CTA */}
          {items.length > 0 && (
            <div style={{ padding:'1.25rem 1.5rem', borderTop:'1px solid color-mix(in oklch,var(--color-text-primary,#28251d) 7%,transparent)', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.875rem', color:'var(--color-text-muted)' }}>
                <span>Subtotal</span><span>{fmt(total)}</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.875rem', color:'var(--color-text-muted)' }}>
                <span>Shipping</span><span style={{ color:'var(--color-success,#437a22)', fontWeight:500 }}>Free</span>
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:'1rem', fontWeight:700, paddingTop:'0.5rem', borderTop:'1px solid color-mix(in oklch,var(--color-text-primary,#28251d) 7%,transparent)' }}>
                <span>Total</span><span>{fmt(total)}</span>
              </div>
              <button className="checkout-btn" onClick={() => { window.location.href = '/checkout' }}>Checkout</button>
              <button className="continue-btn" onClick={onClose}>Continue Shopping</button>
            </div>
          )}
        </aside>
      )}
    </>
  )
}
