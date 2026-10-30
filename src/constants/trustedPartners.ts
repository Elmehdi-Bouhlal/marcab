import afriquiaLogoUrl from '../assets/trusted-by/afriquia.webp'
import cepsaLogoUrl from '../assets/trusted-by/cepsa.webp'
import petromLogoUrl from '../assets/trusted-by/petrom.webp'
import repsolLogoUrl from '../assets/trusted-by/repsol.webp'
import vitolLogoUrl from '../assets/trusted-by/vitol.webp'
import type { TrustedPartner } from '../types/partner'

export const TRUSTED_PARTNERS: TrustedPartner[] = [
  {
    name: 'Afriquia',
    imageUrl: afriquiaLogoUrl,
    imageAlt: 'Afriquia logo',
  },
  {
    name: 'CEPSA',
    imageUrl: cepsaLogoUrl,
    imageAlt: 'CEPSA logo',
  },
  {
    name: 'Petrom',
    imageUrl: petromLogoUrl,
    imageAlt: 'Petrom logo',
  },
  {
    name: 'Repsol',
    imageUrl: repsolLogoUrl,
    imageAlt: 'Repsol logo',
  },
  {
    name: 'Vitol',
    imageUrl: vitolLogoUrl,
    imageAlt: 'Vitol logo',
  },
]
