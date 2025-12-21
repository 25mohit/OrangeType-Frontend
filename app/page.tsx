'use client'
import { useSelector } from "react-redux";
import FeaturesSelector, { SelectedOptions } from "./components/Utils/FeaturesSelector/FeaturesSelector";
import TypingEngine from "./components/Utils/TypingEngine/TypingEngine";
import { RootState } from "@/store/store";
import allSentences from "./sampleData.json"

export const CATEGORIES = [
  'Normal',
  'Corporate',
  'Govt.Jobs',
  'Coding',
] as const

const typedSentences: SentenceItem[] = allSentences.map(s => ({
  id: s.id,
  text: s.text,
  category: CATEGORIES.includes(s.category as Category)
    ? (s.category as Category)
    : 'Normal', // safe fallback
  hasNumbers: s.hasNumbers,
  hasCaps: s.hasCaps,
  hasPunctuation: s.hasPunctuation,
}))


export type Category = typeof CATEGORIES[number]

export interface SentenceItem {
  id: string
  text: string
  category: Category
  hasNumbers: boolean
  hasCaps: boolean
  hasPunctuation: boolean
}

export const shuffle = <T,>(arr: T[]): T[] => {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function Home() {
  const selected = useSelector(
    (state: RootState) => state.features.selected
  )
  const getSentences = (selected: SelectedOptions,
    allSentences: SentenceItem[]): SentenceItem[] => {
    // No selection → RANDOM sentences
    if (Object.keys(selected).length === 0) {
      return shuffle(allSentences).slice(0, 50)
    }

    // 🟢 Apply filters
    const filtered = allSentences.filter(sentence => {
      if (selected.category && sentence.category !== selected.category) {
        return false
      }

      if (selected.content?.includes('Numbers') && !sentence.hasNumbers) {
        return false
      }

      if (selected.content?.includes('CAPS') && !sentence.hasCaps) {
        return false
      }

      if (
        selected.content?.includes('Punctuation') &&
        !sentence.hasPunctuation
      ) {
        return false
      }

      return true
    })

    return filtered.length
      ? shuffle(filtered)
      : shuffle(allSentences)
  }
  const sentencePool = getSentences(selected, typedSentences)

  return (
    <div className="flex flex-col items-center">
      <FeaturesSelector />
      <TypingEngine sentences={sentencePool} />
    </div>
  );
}
