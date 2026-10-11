export const buildCustomLines = (text: string, maxChars: number): string[] => {
    const lines: string[] = []

    for (const paragraph of text.split(/\r?\n/u)) {
        const words = paragraph.trim().split(/\s+/u).filter(Boolean)
        let currentLine = ''

        for (const word of words) {
            const characters = Array.from(word)

            if (characters.length > maxChars) {
                if (currentLine) {
                    lines.push(currentLine)
                    currentLine = ''
                }

                for (let index = 0; index < characters.length; index += maxChars) {
                    lines.push(characters.slice(index, index + maxChars).join(''))
                }
                continue
            }

            const candidate = currentLine ? `${currentLine} ${word}` : word
            if (Array.from(candidate).length <= maxChars) {
                currentLine = candidate
            } else {
                lines.push(currentLine)
                currentLine = word
            }
        }

        if (currentLine) lines.push(currentLine)
    }

    return lines
}
