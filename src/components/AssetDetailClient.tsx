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

function StarRating({ rating }: { rating: number }) {
  return (
    <span style={{ display: 'inline-flex', gap: '0.1rem', color: '#f59e0b', fontSize: '0.875rem' }}>
      {[1,2,3,4,5].map(n => (
        <svg key={n} width="14" height="14" viewBox="0 0 24 24" fill={n <= Math.round(rating) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  )
}

function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderTop: '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 0',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
          fontSize: '0.9375rem',
          fontWeight: 600,
          color: 'var(--color-text-primary)',
          textAlign: 'left',
        }}
        aria-expanded={open}
      >
        {title}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ transition: 'transform 220ms ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div style={{ paddingBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
          {children}
        </div>
      )}
    </div>
  )
}

export function AssetDetailClient({ asset }: { asset: Asset }) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)
  const inCart = items.some(i => i.id === asset.id)

  const handleAdd = () => {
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
    setTimeout(() => setAdded(false), 2000)
  }

  const emoji = CATEGORY_EMOJI[asset.category] ?? '🎨'

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2rem, 4vw, 3.5rem) 1.5rem' }}>

      {/* Breadcrumb */}
      <nav style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8125rem', color: 'var(--color-text-faint)' }}>
        <Link href="/marketplace" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Back to Marketplace
        </Link>
        <span>/</span>
        <span>{asset.category}</span>
      </nav>

      {/* Main 2-col layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'clamp(280px, 45%, 520px) 1fr', gap: 'clamp(2rem, 5vw, 4rem)', alignItems: 'start' }}>

        {/* LEFT — image panel */}
        <div>
          <div style={{
            aspectRatio: '1 / 1',
            borderRadius: '1rem',
            background: `color-mix(in oklch, ${asset.color} 18%, var(--color-surface-offset))`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)',
          }}>
            <span style={{ fontSize: '6rem', opacity: 0.35 }}>{emoji}</span>
            {/* Category badge */}
            <div style={{
              position: 'absolute',
              top: '1rem',
              left: '1rem',
              padding: '0.25rem 0.625rem',
              borderRadius: '9999px',
              background: 'color-mix(in oklch, var(--color-surface-bg) 80%, transparent)',
              backdropFilter: 'blur(8px)',
              fontSize: '0.6875rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: 'var(--color-text-muted)',
            }}>{asset.category}</div>
          </div>

          {/* Mini thumbnail strip (decorative — same image tinted) */}
          <div style={{ display: 'flex', gap: '0.625rem', marginTop: '0.75rem' }}>
            {[1,2,3].map(n => (
              <div key={n} style={{
                flex: 1,
                aspectRatio: '1',
                borderRadius: '0.5rem',
                background: `color-mix(in oklch, ${asset.color} ${10 + n * 8}%, var(--color-surface-offset))`,
                border: n === 1 ? `2px solid var(--color-brand-500)` : '1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                opacity: n === 1 ? 1 : 0.65,
              }}>
                <span style={{ fontSize: '1.25rem', opacity: 0.4 }}>{emoji}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — product info */}
        <div>
          {/* Artist label */}
          <p style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-faint)', marginBottom: '0.5rem' }}>
            by{' '}
            <Link href={`/artists/${asset.artistId}`} style={{ color: 'var(--color-brand-500)', textDecoration: 'none' }}>
              {asset.artist}
            </Link>
          </p>

          {/* Title */}
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 1rem + 2vw, 2.75rem)', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '0.5rem' }}>
            {asset.title}
          </h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <StarRating rating={asset.rating} />
            <span style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>
              {asset.rating.toFixed(1)} ({asset.reviewCount} reviews)
            </span>
          </div>

          {/* Description */}
          <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-muted)', lineHeight: 1.75, marginBottom: '1.75rem', maxWidth: '52ch' }}>
            {asset.description}
          </p>

          {/* Price */}
          <p style={{ fontSize: 'clamp(1.5rem, 1rem + 1.5vw, 2rem)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '1.5rem' }}>
            {asset.price}
          </p>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginBottom: '1.75rem' }}>
            {asset.tags.map(t => (
              <span key={t} style={{ fontSize: '0.75rem', padding: '0.25rem 0.625rem', borderRadius: '9999px', background: 'var(--color-surface-offset)', color: 'var(--color-text-muted)', fontWeight: 500 }}>{t}</span>
            ))}
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
            <button
              onClick={handleAdd}
              style={{
                flex: '1 1 160px',
                padding: '0.75rem 1.5rem',
                borderRadius: '9999px',
                background: inCart ? 'var(--color-success, #437a22)' : 'var(--color-brand-500)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.9375rem',
                border: 'none',
                cursor: inCart ? 'default' : 'pointer',
                transition: 'background 200ms ease, transform 150ms ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem',
              }}
            >
              {inCart ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  In cart
                </>
              ) : added ? '✓ Added!' : 'Add to Cart'}
            </button>
            <button
              style={{
                flex: '1 1 120px',
                padding: '0.75rem 1.5rem',
                borderRadius: '9999px',
                background: 'transparent',
                color: 'var(--color-text-primary)',
                fontWeight: 500,
                fontSize: '0.9375rem',
                border: '1px solid color-mix(in oklch, var(--color-text-primary) 18%, transparent)',
                cursor: 'pointer',
              }}
            >
              Buy Now
            </button>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginBottom: '2rem' }}>
            {[
              { icon: '⚡', label: 'Instant download' },
              { icon: '🔒', label: 'Secure checkout' },
              { icon: '♾️', label: 'Lifetime access' },
              { icon: '✅', label: 'Commercial use' },
            ].map(b => (
              <div key={b.label} style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.25rem',
                padding: '0.625rem 0.375rem',
                borderRadius: '0.625rem',
                border: '1px solid color-mix(in oklch, var(--color-text-primary) 7%, transparent)',
                background: 'var(--color-surface-1)',
                textAlign: 'center',
              }}>
                <span style={{ fontSize: '1.125rem' }}>{b.icon}</span>
                <span style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', lineHeight: 1.3, fontWeight: 500 }}>{b.label}</span>
              </div>
            ))}
          </div>

          {/* Accordion sections */}
          <div>
            <Accordion title="Details">
              <p>{asset.details}</p>
            </Accordion>
            <Accordion title="What's Included">
              <p style={{ whiteSpace: 'pre-line' }}>{asset.included}</p>
            </Accordion>
            <Accordion title="How to Use">
              <p>{asset.howToUse}</p>
            </Accordion>
            <Accordion title="License">
              <p>{asset.license}</p>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  )
}
