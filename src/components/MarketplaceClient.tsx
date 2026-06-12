'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import type { Asset } from '@/lib/assets'

const CATEGORY_EMOJI: Record<string, string> = {
  '3D Models': '🗿',
  'Illustrations': '🎨',
  'Textures & Materials': '🧩',
  'Game Assets': '🎮',
  'Rigged Characters': '🤖',
  'VFX & Particles': '✨',
  'Props & Objects': '📦',
  'Concept Art': '🖼️',
}

function ProductCard({ asset }: { asset: Asset }) {
  const { addItem, items } = useCart()
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)
  const inCart = items.some(i => i.id === asset.id)
  const emoji = CATEGORY_EMOJI[asset.category] ?? '🎨'

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inCart) return
    addItem({
      id: asset.id,
      title: asset.title,
      artist: asset.artist,
      price: asset.price,
      priceNum: asset.priceNum,
      category: asset.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <Link
      href={`/marketplace/${asset.id}`}
      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: 'var(--color-surface-1)',
          border: `1px solid ${inCart ? 'color-mix(in oklch, var(--color-brand-500) 35%, transparent)' : 'color-mix(in oklch, var(--color-text-primary) 7%, transparent)'}`,
          borderRadius: '0.875rem',
          overflow: 'hidden',
          transition: 'box-shadow 260ms ease, transform 260ms ease, border-color 260ms ease',
          transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
          boxShadow: hovered
            ? '0 12px 32px color-mix(in oklch, var(--color-text-primary) 14%, transparent)'
            : '0 1px 3px color-mix(in oklch, var(--color-text-primary) 5%, transparent)',
        }}
      >
        {/* Thumbnail */}
        <div
          style={{
            aspectRatio: '4/3',
            overflow: 'hidden',
            position: 'relative',
            background: `color-mix(in oklch, ${asset.color} 18%, var(--color-surface-offset))`,
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: hovered ? 'scale(1.08)' : 'scale(1)',
              transition: 'transform 380ms cubic-bezier(0.34, 1.2, 0.64, 1)',
            }}
          >
            <span style={{ fontSize: '3rem', opacity: 0.3 }}>{emoji}</span>
          </div>

          {/* Cart overlay button */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.375rem',
              background: 'color-mix(in oklch, var(--color-surface-bg) 55%, transparent)',
              backdropFilter: hovered ? 'blur(4px)' : 'blur(0px)',
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(6px)',
              transition: 'opacity 220ms ease, transform 260ms ease, backdrop-filter 260ms ease',
              pointerEvents: hovered ? 'auto' : 'none',
            }}
          >
            <div
              onClick={handleAdd}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '9999px',
                background: inCart ? 'var(--color-success, #437a22)' : 'var(--color-brand-500)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                transform: hovered ? 'scale(1)' : 'scale(0.7)',
                transition: 'transform 300ms cubic-bezier(0.34,1.56,0.64,1), background 200ms ease',
                color: '#fff',
                cursor: 'pointer',
              }}
            >
              {inCart ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
              )}
            </div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
              {inCart ? 'In cart' : 'Add to cart'}
            </span>
          </div>

          {added && (
            <div style={{ position:'absolute', bottom:'0.5rem', left:'50%', transform:'translateX(-50%)', background:'var(--color-brand-500)', color:'#fff', fontSize:'0.75rem', fontWeight:600, padding:'0.25rem 0.75rem', borderRadius:'9999px', whiteSpace:'nowrap', boxShadow:'0 2px 8px rgba(0,0,0,0.2)', pointerEvents:'none', animation:'fadeUp 200ms ease forwards' }}>
              ✓ Added to cart
            </div>
          )}
        </div>

        {/* Card body */}
        <div style={{ padding: '1rem' }}>
          <div style={{ fontSize:'0.6875rem', color:'var(--color-text-faint)', textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:'0.25rem' }}>{asset.category}</div>
          <div style={{ fontWeight:600, fontSize:'0.9375rem', marginBottom:'0.25rem' }}>{asset.title}</div>
          <div style={{ fontSize:'0.8125rem', color:'var(--color-text-muted)', marginBottom:'0.75rem' }}>by {asset.artist}</div>
          <div style={{ display:'flex', gap:'0.375rem', flexWrap:'wrap', marginBottom:'0.75rem' }}>
            {asset.tags.map(t => <span key={t} style={{ fontSize:'0.6875rem', padding:'0.125rem 0.5rem', borderRadius:'9999px', background:'var(--color-surface-offset)', color:'var(--color-text-muted)' }}>{t}</span>)}
          </div>
          <span style={{ fontWeight:700, fontSize:'1rem', color:'var(--color-brand-500)' }}>{asset.price}</span>
        </div>
      </div>
    </Link>
  )
}

export function MarketplaceClient({ assets }: { assets: Asset[] }) {
  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translate(-50%, 6px); }
          to   { opacity:1; transform:translate(-50%, 0); }
        }
      `}</style>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(min(220px,100%),1fr))', gap:'1.25rem' }}>
        {assets.map(asset => <ProductCard key={asset.id} asset={asset} />)}
      </div>
    </>
  )
}
