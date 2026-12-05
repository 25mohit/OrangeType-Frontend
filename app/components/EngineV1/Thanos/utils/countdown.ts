// Recalculate from the deadline after every wake-up, including background-tab delays.
export function startCountdown(endsAt: number, render: (seconds: number) => void, finish: () => void) {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
        const remaining = Math.max(0, endsAt - Date.now())
        render(Math.ceil(remaining / 1000))
        if (remaining === 0) {
            finish()
            return
        }
        timer = setTimeout(tick, remaining % 1000 || 1000)
    }
    tick()
    return () => clearTimeout(timer)
}
