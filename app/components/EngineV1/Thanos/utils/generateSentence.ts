// import { Word } from "../snaps/lang/enWords"

interface GenerateOptions {
    maxWords?: number
    maxChars?: number
    category?: string
    content?: ('numbers' | 'punctuation' | 'caps')[]
}
const isPlainWord = (w: any) =>
    !w.hasCaps && !w.hasNumbers && !w.hasPunctuation

const matchesSelectedContent = (
    w: any,
    content: ('numbers' | 'punctuation' | 'caps')[]
) => {
    const flags = {
        numbers: !!w.hasNumbers,
        punctuation: !!w.hasPunctuation,
        caps: !!w.hasCaps,
    }

    return content.every((filter) => flags[filter])
}

export const generateSentence = (
    words: any[],
    options: GenerateOptions = {}
): string => {

    const {
        maxWords = 12,
        maxChars = 80,
        category = '',
        content = []
    } = options


    // 1️⃣ Category filter
    // 1️⃣ Decide base pool
    let pool: any[] = []

    if (category) {
        pool = words.filter(
            w => w.category === category && isPlainWord(w)
        )
    }
    // Content selections are inclusive: a word may contain additional features.
    else if (content.length > 0) {
        pool = words.filter(w => matchesSelectedContent(w, content))
    }
    // ✅ CASE 3: Default → normal plain words
    else {
        pool = words.filter(
            w => w.category === 'normal' && isPlainWord(w)
        )
    }

    if (pool.length === 0) return ''

    const sentence: string[] = []
    let charCount = 0

    while (sentence.length < maxWords) {
        const randomWord = pool[Math.floor(Math.random() * pool.length)].text
        const nextLength =
            charCount + randomWord.length + (sentence.length > 0 ? 1 : 0)

        if (nextLength > maxChars) break

        sentence.push(randomWord)
        charCount = nextLength
    }

    return sentence.join(' ')
}
