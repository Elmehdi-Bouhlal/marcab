export type ContentTileTone = 'paper' | 'navy' | 'mist'

export interface ContentImagePairItem {
  id: string
  imageUrl: string
  imageAlt: string
  title: string
  description: string
  href: string
  tone: ContentTileTone
  reverse?: boolean
  titleMaxLength?: number
  descriptionMaxLength?: number
}

