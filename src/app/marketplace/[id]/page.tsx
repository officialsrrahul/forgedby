import { notFound } from 'next/navigation'
import { SiteNav } from '@/components/SiteNav'
import { AssetDetailClient } from '@/components/AssetDetailClient'
import { getAsset, MOCK_ASSETS } from '@/lib/assets'

export async function generateStaticParams() {
  return MOCK_ASSETS.map(a => ({ id: a.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const asset = getAsset(id)
  return { title: asset ? `${asset.title} — ForgedBy` : 'Asset Not Found' }
}

export default async function AssetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const asset = getAsset(id)
  if (!asset) notFound()

  return (
    <main style={{ minHeight: '100vh', background: 'var(--color-surface-bg)' }}>
      <SiteNav />
      <div style={{ paddingTop: '5rem' }}>
        <AssetDetailClient asset={asset} />
      </div>
    </main>
  )
}
