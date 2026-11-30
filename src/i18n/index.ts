import { en } from './en'
import { sv } from './sv'

export type Locale = 'en' | 'sv'
export type SectionKey = 'about' | 'career' | 'education' | 'nonProfit' | 'techStack' | 'links'

export type AboutSection = {
  label: string
  title: string
  bio: string
  portraitAlt: string
  contactLabel: string
}

export type ListSection = {
  label: string
  title: string
  items: string[]
}

type EntryListDetail = {
  text: string
  period?: string | string[]
  logo?: string
}

type EntryListGroup = EntryListDetail & {
  items: (string | EntryListDetail)[]
}

export type EntryListItem = string | EntryListDetail | EntryListGroup

export type RoleEntry = {
  role: string
  logo?: string
  period?: string
  current?: boolean
  items?: EntryListItem[]
}

export type CareerEmployer = {
  employer: string
  logo: string
  roles: RoleEntry[]
}

export type CareerSection = {
  label: string
  title: string
  entries: CareerEmployer[]
}

export type EducationEntry = {
  institution: string
  programme: string
  degree: string
  credits: string
  period: string
  logo: string
  items: EntryListItem[]
}

export type EducationSection = {
  label: string
  title: string
  entries: EducationEntry[]
}

export type VoluntaryOrganisation = {
  organisation: string
  logo: string
  roles: RoleEntry[]
}

export type VoluntarySection = {
  label: string
  title: string
  entries: VoluntaryOrganisation[]
}

export type TechStackSection = {
  label: string
  title: string
}

export type LinkItem = {
  label: string
  url: string
  logo: string
  description?: string
}

export type LinksSection = {
  label: string
  title: string
  items: LinkItem[]
}

export type TranslationDictionary = {
  appTitle: string
  languageLabel: string
  sections: {
    about: AboutSection
    career: CareerSection
    education: EducationSection
    nonProfit: VoluntarySection
    techStack: TechStackSection
    links: LinksSection
  }
}

export const translations: Record<Locale, TranslationDictionary> = {
  en,
  sv,
}

export const DEFAULT_LOCALE: Locale = 'en'
export const localeValues: Locale[] = ['en', 'sv']

export function isLocale(value: string | null): value is Locale {
  return value !== null && localeValues.includes(value as Locale)
}

