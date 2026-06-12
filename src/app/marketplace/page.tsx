import Link from 'next/link'
import { SiteNav } from '@/components/SiteNav'
import { MarketplaceClient } from '@/components/MarketplaceClient'
import { ASSET_CATEGORIES } from '@/lib/constants'
import { MOCK_ASSETS } from '@/lib/assets'

export const metadata = { title: 'Marketplace' }

export default async function MarketplacePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const activeCategory = category ?? null

  const filteredAssets = activeCategory
    ? MOCK_ASSETS.filter(a => a.category === activeCategory)
    : MOCK_ASSETS

  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)' }}>
      <SiteNav />

      <div style={{ paddingTop: '5rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: 'clamp(2rem, 4vw, 4rem) 1.5rem', display: 'grid', gridTemplateColumns: '220px 1fr', gap: '2rem' }}>

          {/* Sidebar */}
          <aside>
            <p style={{ fontSize:'0.75rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--color-text-faint)', marginBottom:'0.75rem' }}>Categories</p>
            <nav style={{ display:'flex', flexDirection:'column', gap:'0.125rem' }}>
              <Link href="/marketplace" style={{ padding:'0.375rem 0.625rem', borderRadius:'0.5rem', fontSize:'0.875rem', fontWeight:activeCategory===null?600:400, color:activeCategory===null?'var(--color-brand-500)':'var(--color-text-muted)', background:activeCategory===null?'var(--color-brand-100)':'transparent', textDecoration:'none' }}>All assets</Link>
              {ASSET_CATEGORIES.map(cat => {
                const isActive = activeCategory === cat
                return (
                  <Link key={cat} href={`/marketplace?category=${encodeURIComponent(cat)}`} style={{ padding:'0.375rem 0.625rem', borderRadius:'0.5rem', fontSize:'0.875rem', fontWeight:isActive?600:400, color:isActive?'var(--color-brand-500)':'var(--color-text-muted)', background:isActive?'var(--color-brand-100)':'transparent', textDecoration:'none', border:isActive?'1px solid color-mix(in oklch, var(--color-brand-500) 25%, transparent)':'1px solid transparent' }}>{cat}</Link>
                )
              })}
            </nav>
          </aside>

          {/* Grid */}
          <div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:'1.5rem', flexWrap:'wrap', gap:'0.75rem' }}>
              <h1 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.5rem, 1rem + 1.5vw, 2.25rem)' }}>{activeCategory ?? 'All Assets'}</h1>
              <span style={{ fontSize:'0.8125rem', color:'var(--color-text-faint)' }}>{filteredAssets.length} items</span>
            </div>

            {filteredAssets.length === 0 ? (
              <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'5rem 2rem', color:'var(--color-text-muted)', textAlign:'center' }}>
                <span style={{ fontSize:'3rem', marginBottom:'1rem', opacity:0.3 }}>🎨</span>
                <p style={{ fontWeight:600, marginBottom:'0.5rem' }}>No assets in this category yet</p>
                <p style={{ fontSize:'0.875rem' }}>Check back soon or browse all assets.</p>
                <Link href="/marketplace" style={{ marginTop:'1.25rem', fontSize:'0.875rem', color:'var(--color-brand-500)', textDecoration:'none', fontWeight:500 }}>View all assets →</Link>
              </div>
            ) : (
              <MarketplaceClient assets={filteredAssets} />
            )}
          </div>
        </div>
      </div>

      <footer style={{ borderTop:'1px solid color-mix(in oklch, var(--color-text-primary) 8%, transparent)', padding:'2rem 1.5rem', maxWidth:'1200px', margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem', fontSize:'0.8125rem', color:'var(--color-text-faint)' }}>
        <span>© 2026 ForgedBy</span>
        <div style={{ display:'flex', gap:'1.5rem' }}>
          <Link href="/" style={{ color:'inherit', textDecoration:'none' }}>Home</Link>
          <Link href="/artists" style={{ color:'inherit', textDecoration:'none' }}>Artists</Link>
          <Link href="/auth/signup" style={{ color:'inherit', textDecoration:'none' }}>Sign up</Link>
        </div>
      </footer>
    </main>
  )
}
