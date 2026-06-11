import type { User, ArtistProfile, Asset, Order, Commission, Review } from '@prisma/client'

// Artist with profile included
export type ArtistWithProfile = User & {
  artistProfile: ArtistProfile | null
}

// Asset with artist info
export type AssetWithArtist = Asset & {
  artist: ArtistWithProfile
}

// Order with items
export type OrderWithItems = Order & {
  items: Array<{
    id: string
    price: number
    asset: Asset
    downloadUrl: string | null
    downloadExpiresAt: Date | null
  }>
}

// Commission with participants
export type CommissionWithUsers = Commission & {
  artist: User
  buyer: User
}

// Review with reviewer
export type ReviewWithReviewer = Review & {
  reviewer: User
  asset: Asset | null
}

// API response wrapper
export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string }

// Pagination
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}
