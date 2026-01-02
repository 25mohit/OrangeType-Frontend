// import { Word } from "../snaps/lang/enWords"

interface GenerateOptions {
    maxWords?: number
    maxChars?: number
    category?: string
    content?: ('numbers' | 'punctuation' | 'caps')[]
}

const matchesContent = (w: any, content: GenerateOptions['content']) => {
    if (!content || content.length === 0) return true

    const flags = {
        numbers: !!w.hasNumbers,
        punctuation: !!w.hasPunctuation,
        caps: !!w.hasCaps,
    }

    return content.every(c => flags[c])
}

export const generateSentence = (
    words: any[],
    options: GenerateOptions = {}
): string => {
    const {
        maxWords = 10,
        maxChars = 80,
        category,
        content = [],
    } = options

    let pool = words

    if (category) {
        pool = pool.filter(w => w.category === category)
    }

    if (content.length > 0) {
        pool = pool.filter(w => matchesContent(w, content))
    }

    if (pool.length === 0) return ''

    const sentence: string[] = []
    let charCount = 0

    while (sentence.length < maxWords) {
        const word = pool[Math.floor(Math.random() * pool.length)].text
        const next = charCount + word.length + (sentence.length ? 1 : 0)
        if (next > maxChars) break
        sentence.push(word)
        charCount = next
    }

    return sentence.join(' ')
}
