import type { FooterContactItem, FooterLinkGroup } from '../types/footer'
import { MAIN_NAVIGATION } from './navigation'

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: 'Explore',
    links: MAIN_NAVIGATION.slice(0, 4),
  },
  {
    title: 'Company',
    links: MAIN_NAVIGATION.slice(4),
  },
]

export const FOOTER_CONTACT_ITEMS: FooterContactItem[] = [
  {
    label: 'Phone',
    value: '+212 (0) 522 437 350',
    icon: 'phone',
    href: 'tel:+212522437350',
  },
  {
    label: 'Email',
    value: 'fleet@marcab.ma',
    icon: 'email',
    href: 'mailto:fleet@marcab.ma',
  },
  {
    label: 'Liaison office',
    value: '12, Rue Oraibi Jilali, 5th floor — Casablanca',
    icon: 'location',
  },
  {
    label: 'Head office',
    value: 'Bd. Es-Semara, Hay Moulay Rachid, Bloc C No. 53, Apartment No. 2 — Laâyoune',
    icon: 'location',
  },
]
