export type AboutValueIcon = 'environment' | 'safety' | 'quality'

export interface AboutStat {
  value: string
  label: string
}

export interface AboutFact {
  eyebrow: string
  title: string
  description: string
}

export interface AboutStandard {
  name: string
  description: string
}

export interface AboutValue {
  id: string
  title: string
  description: string
  icon: AboutValueIcon
  keywords: string[]
}
