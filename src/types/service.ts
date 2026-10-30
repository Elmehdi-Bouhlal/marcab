export type ServiceTone = 'mist' | 'navy' | 'warm' | 'sage'
export type ServiceVisual = 'ship' | 'logistics' | 'port' | 'route'

export interface ServiceItem {
  id: string
  title: string
  description: string
  href: string
  tone: ServiceTone
  visual: ServiceVisual
  imageUrl?: string
  tags?: string[]
}

