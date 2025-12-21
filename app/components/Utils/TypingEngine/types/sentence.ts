export type SentenceCategory =
  | 'Normal'
  | 'Corporate'
  | 'Govt.Jobs'
  | 'Coding'

export interface SentenceItem {
  id: string
  text: string
  category: SentenceCategory
  hasNumbers: boolean
  hasCaps: boolean
  hasPunctuation: boolean
}
