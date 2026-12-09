export type CategorySlug =
  | 'flats'
  | 'heels'
  | 'pumps'
  | 'wedges'
  | 'last-pairs'
  | 'shoe-bag-combo'
  | 'new-arrivals'

export interface ProductColor {
  name: string
  hex: string
  images: string[]
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  category: CategorySlug
  price: number
  oldPrice?: number
  colors: ProductColor[]
  sizes: number[]
  soldOut: boolean
  hidden?: boolean
  tags: string[]
  createdAt: string
}

export interface HeroSlide {
  id: string
  headline: string
  subtext: string
  buttonText: string
  buttonLink: string
  imageDesktop: string
  imageMobile: string
  order: number
}

export interface StoryItem {
  id: string
  title: string
  cover: string
  media: string
  mediaType: 'image' | 'video'
  order: number
}

export interface ReelItem {
  id: string
  title: string
  video: string
  poster: string
  order: number
}

export interface CollectionTile {
  id: string
  title: string
  link: string
  image: string
  order: number
}

export interface Review {
  id: string
  name: string
  city: string
  rating: number
  text: string
  sample?: boolean
  hidden?: boolean
}

export interface HomeSections {
  stories: boolean
  hero: boolean
  collections: boolean
  newArrivals: boolean
  heels: boolean
  wedges: boolean
  flats: boolean
  reels: boolean
  reviews: boolean
  benefits: boolean
}

export interface SiteSettings {
  announcement: string
  freeDeliveryAmount: number
  deliveryFee: number
  whatsapp: string
  email: string
  phone: string
  social: {
    instagram: string
    facebook: string
    tiktok: string
  }
  logoUrl?: string
  logoDarkUrl?: string
  contentVersion: number
}

export interface SiteContent {
  settings: SiteSettings
  products: Product[]
  heroSlides: HeroSlide[]
  stories: StoryItem[]
  reels: ReelItem[]
  collectionTiles: CollectionTile[]
  reviews: Review[]
  homeSections: HomeSections
  pages: {
    about: { title: string; story: string; values: string[] }
    faq: { q: string; a: string }[]
    returnExchange: string
    privacy: string
    terms: string
  }
  sizeGuide: {
    rows: { eu: number; uk: number; us: number; cm: number }[]
    howToMeasure: string
  }
}
