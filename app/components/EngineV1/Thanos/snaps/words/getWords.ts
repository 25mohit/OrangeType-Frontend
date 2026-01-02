import { Word } from '../lang/enWords1'
import { enWords } from './languages/en'
import { Difficulty, Language } from './languages/en/easy'

export const getWords = (
    language: Language,
    difficulty: Difficulty
): Word[] => {
    switch (language) {
        case 'en':
        default:
            return enWords[difficulty]
    }
}
