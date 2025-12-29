import { Word } from "../snaps/lang/enWords"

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
        category = '',
        content = []
    } = options


    // 1️⃣ Category filter
    // 1️⃣ Decide base pool
    let pool: Word[] = []

    if (category) {
        // Case 1: Category selected
        pool = words.filter(w => w.category === category)
    } else if (content.length > 0) {
        // Case 2: No category, but content selected → FULL pool
        pool = words
    } else {
        // Case 3: No category, no content → ONLY normal
        pool = words.filter(w => w.category === 'normal')
    }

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
