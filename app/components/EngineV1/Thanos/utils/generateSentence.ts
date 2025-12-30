import { Word } from "../snaps/lang/enWords"

interface GenerateOptions {
    maxWords?: number
    maxChars?: number
    category?: string
    content?: ('numbers' | 'punctuation' | 'caps')[]
}
const isPlainWord = (w: Word) =>
    !w.hasCaps && !w.hasNumbers && !w.hasPunctuation

const matchesExactContent = (
    w: Word,
    content: ('numbers' | 'punctuation' | 'caps')[]
) => {
    const flags = {
        numbers: !!w.hasNumbers,
        punctuation: !!w.hasPunctuation,
        caps: !!w.hasCaps,
    }

    // Must contain ALL selected
    for (const c of content) {
        if (!flags[c]) return false
    }

    // Must NOT contain anything extra
    const selected = new Set(content)
    for (const key of Object.keys(flags) as (keyof typeof flags)[]) {
        if (!selected.has(key) && flags[key]) return false
    }

    return true
}

export const generateSentence = (
    words: Word[],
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
    let pool: Word[] = []

    if (category) {
        pool = words.filter(
            w => w.category === category && isPlainWord(w)
        )
    }
    // ✅ CASE 2: Content selected → FULL pool, exact content match
    else if (content.length > 0) {
        pool = words.filter(w => matchesExactContent(w, content))
    }
    // ✅ CASE 3: Default → normal plain words
    else {
        pool = words.filter(
            w => w.category === 'normal' && isPlainWord(w)
        )
    }


    // 2️⃣ Content filter (OR logic)
    // if (content.length > 0) {
    //     pool = pool.filter((w) => {
    //         return content.some((c) => {
    //             if (c === 'numbers') return w.hasNumbers
    //             if (c === 'punctuation') return w.hasPunctuation
    //             if (c === 'caps') return w.hasCaps
    //             return false
    //         })
    //     })
    // }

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
