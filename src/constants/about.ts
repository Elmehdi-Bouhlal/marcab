import type { AboutFact, AboutStandard, AboutStat, AboutValue } from '../types/about'

export const ABOUT_STATS: AboutStat[] = [
  {
    value: '2002',
    label: 'Founded in Morocco',
  },
  {
    value: '2',
    label: 'Modern oil tankers',
  },
  {
    value: '14,000+ t',
    label: 'Combined static capacity',
  },
]

export const ABOUT_OPERATION_FACTS: AboutFact[] = [
  {
    eyebrow: '01 — Reach',
    title: 'From Moroccan ports to international routes',
    description: 'MARCAB supports national cabotage and international traffic across the Mediterranean, Europe, and West Africa.',
  },
  {
    eyebrow: '02 — Cargo',
    title: 'Specialists in liquid-bulk logistics',
    description: 'Our vessels are dedicated to refined petroleum products and chemical cargo, supported by experienced technical teams.',
  },
  {
    eyebrow: '03 — Coordination',
    title: 'One operation, carefully connected',
    description: 'From chartering to port calls, responsive teams coordinate every requirement with precision and regulatory care.',
  },
]

export const ABOUT_STANDARDS: AboutStandard[] = [
  {
    name: 'SOLAS',
    description: 'Safety of life at sea',
  },
  {
    name: 'MARPOL',
    description: 'Environmental protection',
  },
  {
    name: 'IACS',
    description: 'Recognized classification',
  },
]

export const ABOUT_VALUES: AboutValue[] = [
  {
    id: '01',
    title: 'Environmental stewardship',
    description: 'We place the protection of the marine environment at the heart of responsible vessel operations and long-term decision-making.',
    icon: 'environment',
    keywords: ['Responsible', 'Measured', 'Future-ready'],
  },
  {
    id: '02',
    title: 'Safety at sea',
    description: 'The safety of our seafarers, vessels, cargo, and partners guides the standards and discipline behind every operation.',
    icon: 'safety',
    keywords: ['Prepared', 'Vigilant', 'Human-first'],
  },
  {
    id: '03',
    title: 'Quality without compromise',
    description: 'We work to meet demanding customer requirements through clear coordination, compliance, and consistent operational performance.',
    icon: 'quality',
    keywords: ['Precise', 'Compliant', 'Dependable'],
  },
]
