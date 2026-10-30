export type ServiceIcon = 'maritime' | 'chartering' | 'agency' | 'performance'

export interface ServiceItem {
  id: string
  title: string
  description: string
  icon: ServiceIcon
}

