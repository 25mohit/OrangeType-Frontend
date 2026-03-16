import { enWords } from './languages/en'
import { hiWords } from './languages/hi'
import { Difficulty, Language } from './languages/en/easy'
import { Word } from './languages/en/easy'

export const getWords = (
    language: Language,
    difficulty: Difficulty
): Word[] => {
    switch (language) {
        case 'hi':
            return hiWords[difficulty]
        case 'en':
        default:
            return enWords[difficulty]
    }
}
