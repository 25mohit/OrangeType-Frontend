import { Word } from "../snaps/words"

interface GenerateOptions {
    maxWords?: number
    maxChars?: number
    category?: string
    content?: ('numbers' | 'punctuation' | 'caps')[]
}

export const generateSentence = (
    words: Word[],
    options: GenerateOptions = {}
): string => {
    let num = 0
    const {
        maxWords = 12,
        maxChars = 80,
        category = 'normal',
        content = []
    } = options


    // 1️⃣ Category filter
    let pool = category
        ? words.filter(w => w.category === category)
        : words

    // 2️⃣ Content filter (OR logic)
    if (content.length > 0) {
        pool = pool.filter((w) => {
            return content.some((c) => {
                if (c === 'numbers') return w.hasNumbers
                if (c === 'punctuation') return w.hasPunctuation
                if (c === 'caps') return w.hasCaps
                return false
            })
        })
    }

    if (pool.length === 0) return ''

    const sentence: string[] = []
    let charCount = 0

    while (sentence.length < maxWords) {
        const randomWord = pool[Math.floor(Math.random() * pool.length)].text

        // +1 for space
        const nextLength =
            charCount + randomWord.length + (sentence.length > 0 ? 1 : 0)

        if (nextLength > maxChars) break

        sentence.push(randomWord)
        charCount = nextLength
    }

    return sentence.join(' ')
}
