import { SelectedOptions } from "../FeaturesSelector/FeaturesSelector"
import { SentenceItem } from "./types/sentence"

export const getSentences = (
    selected: SelectedOptions,
    allSentences: SentenceItem[],
): SentenceItem[] => {
    // 🟡 No filters selected → RANDOM sentences
    if (Object.keys(selected).length === 0) {
        return shuffle(allSentences).slice(0, 50)
    }

    // 🟢 Apply filters → FILTERED sentences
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

    // fallback if filters too strict
    return filtered.length
        ? shuffle(filtered)
        : shuffle(allSentences)
}

const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr]
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
            ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
}
