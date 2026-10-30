import type { NavigationItem } from './navigation'

export type FooterContactIcon = 'phone' | 'email' | 'location'

export interface FooterContactItem {
  label: string
  value: string
  icon: FooterContactIcon
  href?: string
}

export interface FooterLinkGroup {
  title: string
  links: NavigationItem[]
}
