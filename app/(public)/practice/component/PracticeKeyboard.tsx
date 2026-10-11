'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import axiosInstance from '@/lib/axios'
import { AUTH_CHANGED_EVENT } from '@/lib/authStorage'
import { checkLoginStatus } from '@/lib/function'
import {
  KEYBOARD_ROWS,
  LANGUAGE_CONFIGS,
  type KeyboardCode,
  type Language,
} from './language-configs'

const KEYBOARD_CODES = new Set<KeyboardCode>(KEYBOARD_ROWS.flat())
const ENGLISH_HINT_LAYER = LANGUAGE_CONFIGS.en.layers.shift
const PRACTICE_DURATIONS = [1, 5, 10, 15, 25] as const
const SESSION_STORAGE_KEY = 'orangetype_practice_session'
const MAX_RESTORED_ATTEMPTS = 100_000

type Attempt = {
  expected: string
  entered: string
  correct: boolean
}

type SaveStatus = 'saving' | 'saved' | 'failed' | 'guest' | 'not-saved'

type PracticeSummary = {
  language: Language
  durationSeconds: number
  total: number
  correct: number
  wrong: number
  accuracy: number
  cpm: number
  rawWpm: number
  netWpm: number
  canceled: boolean
  saveStatus: SaveStatus
}

type StoredPracticeSession = {
  language: Language
  durationMinutes: number
  startedAt: string
  endAt: number
  practiceText: string
  attempts: Attempt[]
  testSessionId: string | null
}

const getLanguagePracticePool = (language: Language) => {
  const config = LANGUAGE_CONFIGS[language]
  return [...new Set([
    ...Object.values(config.layers.default),
    ...Object.values(config.layers.shift),
  ])]
}

const getNextPracticeItem = (items: string[], current?: string) => {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]

  let next = items[Math.floor(Math.random() * items.length)]
  while (next === current) next = items[Math.floor(Math.random() * items.length)]
  return next
}

const formatCountdown = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
}

const displayCharacter = (character: string) => {
  if (character === ' ') return '·'
  // Standalone Devanagari vowel signs/virama need a dotted base to be legible.
  if (/^[\u093A-\u094D\u0951-\u0957\u0962-\u0963]$/u.test(character)) {
    return `◌${character}`
  }
  return character
}

const calculateSummary = (
  attempts: Attempt[],
  language: Language,
  durationSeconds: number,
  canceled: boolean,
  saveStatus: SaveStatus,
): PracticeSummary => {
  const total = attempts.length
  const correct = attempts.filter((attempt) => attempt.correct).length
  const wrong = total - correct
  const minutes = Math.max(durationSeconds / 60, 1 / 60)
  const rawWpm = total / 5 / minutes
  const netWpm = correct / 5 / minutes

  return {
    language,
    durationSeconds: Math.max(1, Math.round(durationSeconds)),
    total,
    correct,
    wrong,
    accuracy: total === 0 ? 0 : Math.round((correct / total) * 100),
    cpm: Math.round(correct / minutes),
    rawWpm: Math.round(rawWpm),
    netWpm: Math.round(netWpm),
    canceled,
    saveStatus,
  }
}

const isEditableTarget = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
}

const readStoredSession = (): StoredPracticeSession | null => {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<StoredPracticeSession>
    const validDuration = PRACTICE_DURATIONS.includes(parsed.durationMinutes as typeof PRACTICE_DURATIONS[number])
    const validAttempts = Array.isArray(parsed.attempts) && parsed.attempts.length <= MAX_RESTORED_ATTEMPTS &&
      parsed.attempts.every((attempt) =>
        attempt && typeof attempt.expected === 'string' && typeof attempt.entered === 'string' &&
        typeof attempt.correct === 'boolean')

    if ((parsed.language !== 'en' && parsed.language !== 'hi') || !validDuration ||
      typeof parsed.startedAt !== 'string' || typeof parsed.endAt !== 'number' ||
      typeof parsed.practiceText !== 'string' || !validAttempts || parsed.endAt <= Date.now()) {
      sessionStorage.removeItem(SESSION_STORAGE_KEY)
      return null
    }

    return parsed as StoredPracticeSession
  } catch {
    sessionStorage.removeItem(SESSION_STORAGE_KEY)
    return null
  }
}

export default function PracticeKeyboard() {
  const router = useRouter()
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const [capsLock, setCapsLock] = useState(false)
  const [shift, setShift] = useState(false)
  const [language, setLanguage] = useState<Language>('en')
  const [practiceText, setPracticeText] = useState('')
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [selectedDurationMinutes, setSelectedDurationMinutes] = useState<number | null>(null)
  const [remainingSeconds, setRemainingSeconds] = useState(0)
  const [isPracticeActive, setIsPracticeActive] = useState(false)
  const [showPracticeError, setShowPracticeError] = useState(false)
  const [showSuggestedKeyHint, setShowSuggestedKeyHint] = useState(false)
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false)
  const [summary, setSummary] = useState<PracticeSummary | null>(null)

  const attemptsRef = useRef<Attempt[]>([])
  const practiceTextRef = useRef('')
  const sessionStartedAtRef = useRef<string | null>(null)
  const testSessionIdRef = useRef<string | null>(null)
  const sessionEndAtRef = useRef<number | null>(null)
  const languageRef = useRef<Language>('en')
  const isPracticeActiveRef = useRef(false)
  const isUserLoggedInRef = useRef(false)
  const finishReasonRef = useRef<'completed' | 'canceled' | null>(null)
  const errorTimeoutRef = useRef<number | null>(null)
  const activeKeyTimeoutRef = useRef<number | null>(null)
  const finishPracticeRef = useRef<(canceled: boolean) => void>(() => undefined)
  const mountedRef = useRef(true)

  const languageConfig = LANGUAGE_CONFIGS[language]
  const isAlternateLayerActive = language === 'en' ? capsLock !== shift : shift
  const activeLayer = isAlternateLayerActive
    ? languageConfig.layers.shift
    : languageConfig.layers.default
  const hintLayer = language === 'en'
    ? null
    : isAlternateLayerActive
      ? languageConfig.layers.default
      : languageConfig.layers.shift
  const suggestedKey = useMemo(() => {
    const defaultEntry = Object.entries(languageConfig.layers.default)
      .find(([, value]) => value === practiceText)
    if (defaultEntry) {
      return { code: defaultEntry[0] as KeyboardCode, alternateLayer: false }
    }

    const alternateEntry = Object.entries(languageConfig.layers.shift)
      .find(([, value]) => value === practiceText)
    return alternateEntry
      ? { code: alternateEntry[0] as KeyboardCode, alternateLayer: true }
      : null
  }, [languageConfig, practiceText])
  const suggestedKeyNeedsShift = Boolean(
    isPracticeActive && showSuggestedKeyHint && suggestedKey &&
    suggestedKey.alternateLayer !== isAlternateLayerActive,
  )
  const updatePracticeText = useCallback((value: string) => {
    practiceTextRef.current = value
    setPracticeText(value)
  }, [])

  const updateAttempts = useCallback((value: Attempt[]) => {
    attemptsRef.current = value
    setAttempts(value)
  }, [])

  const flashActiveKey = useCallback((key: string) => {
    setActiveKey(key)
    if (activeKeyTimeoutRef.current) window.clearTimeout(activeKeyTimeoutRef.current)
    activeKeyTimeoutRef.current = window.setTimeout(() => setActiveKey(null), 130)
  }, [])

  const showErrorFlash = useCallback(() => {
    if (errorTimeoutRef.current) window.clearTimeout(errorTimeoutRef.current)
    setShowPracticeError(true)
    errorTimeoutRef.current = window.setTimeout(() => setShowPracticeError(false), 220)
  }, [])

  const syncAuthentication = useCallback(async () => {
    try {
      const session = await checkLoginStatus()
      if (!mountedRef.current) return
      const loggedIn = Boolean(session?.isLoggedIn)
      isUserLoggedInRef.current = loggedIn
      setIsUserLoggedIn(loggedIn)
    } catch {
      if (!mountedRef.current) return
      isUserLoggedInRef.current = false
      setIsUserLoggedIn(false)
    }
  }, [])

  useEffect(() => {
    void syncAuthentication()
    const handleStorage = () => void syncAuthentication()
    window.addEventListener(AUTH_CHANGED_EVENT, handleStorage)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener(AUTH_CHANGED_EVENT, handleStorage)
      window.removeEventListener('storage', handleStorage)
    }
  }, [syncAuthentication])

  useEffect(() => {
    const restored = readStoredSession()
    if (!restored) {
      updatePracticeText(getNextPracticeItem(getLanguagePracticePool('en')))
      return
    }

    languageRef.current = restored.language
    setLanguage(restored.language)
    updatePracticeText(restored.practiceText)
    updateAttempts(restored.attempts)
    setSelectedDurationMinutes(restored.durationMinutes)
    sessionStartedAtRef.current = restored.startedAt
    testSessionIdRef.current = restored.testSessionId || null
    sessionEndAtRef.current = restored.endAt
    isPracticeActiveRef.current = true
    setIsPracticeActive(true)
    setRemainingSeconds(Math.max(0, Math.ceil((restored.endAt - Date.now()) / 1000)))
  }, [updateAttempts, updatePracticeText])

  useEffect(() => {
    languageRef.current = language
  }, [language])

  useEffect(() => {
    setShowSuggestedKeyHint(false)
    if (!isPracticeActive || !practiceText) return

    const hintTimer = window.setTimeout(() => {
      setShowSuggestedKeyHint(true)
    }, 4_000)

    return () => window.clearTimeout(hintTimer)
  }, [isPracticeActive, practiceText])

  useEffect(() => {
    if (!isPracticeActive || !sessionStartedAtRef.current || !sessionEndAtRef.current ||
      !selectedDurationMinutes || !practiceText) return

    const stored: StoredPracticeSession = {
      language,
      durationMinutes: selectedDurationMinutes,
      startedAt: sessionStartedAtRef.current,
      endAt: sessionEndAtRef.current,
      practiceText,
      attempts,
      testSessionId: testSessionIdRef.current,
    }
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(stored))
  }, [attempts, isPracticeActive, language, practiceText, selectedDurationMinutes])

  const savePracticeResult = useCallback(async (result: PracticeSummary) => {
    await axiosInstance.post('/api/test', {
      mode: 'custom',
      duration: result.durationSeconds,
      language: result.language,
      netWPM: result.netWpm,
      rawWPM: result.rawWpm,
      accuracy: result.accuracy,
      correctChars: result.correct,
      wrongChars: result.wrong,
      totalCharsServed: result.total,
      totalKeyPresses: result.total,
      correctWords: [],
      wrongWords: [],
      isCompleted: true,
      selectedOption: {
        category: 'alphabet',
        difficulty: 'practice',
        content: [],
      },
      testSessionId: testSessionIdRef.current,
    })
  }, [])

  const finishPractice = useCallback(async (canceled: boolean) => {
    if (!isPracticeActiveRef.current || !sessionStartedAtRef.current || finishReasonRef.current) return

    finishReasonRef.current = canceled ? 'canceled' : 'completed'
    isPracticeActiveRef.current = false
    setIsPracticeActive(false)
    setRemainingSeconds(0)
    setShift(false)
    setActiveKey(null)
    sessionStorage.removeItem(SESSION_STORAGE_KEY)

    const elapsedSeconds = Math.max(1, (Date.now() - Date.parse(sessionStartedAtRef.current)) / 1000)
    const initialStatus: SaveStatus = canceled
      ? 'not-saved'
      : isUserLoggedInRef.current
        ? 'saving'
        : 'guest'
    const result = calculateSummary(
      attemptsRef.current,
      languageRef.current,
      elapsedSeconds,
      canceled,
      initialStatus,
    )
    setSummary(result)

    if (!canceled && isUserLoggedInRef.current) {
      try {
        await savePracticeResult(result)
        if (mountedRef.current) {
          setSummary((current) => current ? { ...current, saveStatus: 'saved' } : current)
        }
      } catch {
        if (mountedRef.current) {
          setSummary((current) => current ? { ...current, saveStatus: 'failed' } : current)
        }
      }
    }
  }, [savePracticeResult])

  useEffect(() => {
    finishPracticeRef.current = (canceled) => { void finishPractice(canceled) }
  }, [finishPractice])

  useEffect(() => {
    if (!isPracticeActive) return

    const tick = () => {
      const endAt = sessionEndAtRef.current
      if (!endAt) return
      const next = Math.max(0, Math.ceil((endAt - Date.now()) / 1000))
      setRemainingSeconds(next)
      if (next === 0) finishPracticeRef.current(false)
    }

    tick()
    const timer = window.setInterval(tick, 250)
    return () => window.clearInterval(timer)
  }, [isPracticeActive])

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!isPracticeActiveRef.current) return
      event.preventDefault()
      // Browsers intentionally ignore custom text and display their standard
      // unsaved-changes message when returnValue is set.
      event.returnValue = true
    }

    const handleNavigationClick = (event: MouseEvent) => {
      if (!isPracticeActiveRef.current || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest<HTMLAnchorElement>('a[href]')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return

      const destination = new URL(anchor.href, window.location.href)
      if (destination.href === window.location.href) return

      // Next.js links normally use client-side navigation, which does not fire
      // beforeunload. Promote the click to a document navigation so the browser
      // can show its native leave-page confirmation.
      event.preventDefault()
      event.stopPropagation()
      window.location.assign(destination.href)
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    document.addEventListener('click', handleNavigationClick, true)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      document.removeEventListener('click', handleNavigationClick, true)
    }
  }, [])

  const registerInput = useCallback((entered: string, key: string) => {
    if (!isPracticeActiveRef.current) return

    const expected = practiceTextRef.current
    const attempt: Attempt = { expected, entered, correct: entered === expected }
    updateAttempts([...attemptsRef.current, attempt])
    flashActiveKey(key)

    if (attempt.correct) {
      setShowPracticeError(false)
      const pool = getLanguagePracticePool(languageRef.current)
      updatePracticeText(getNextPracticeItem(pool, expected))
    } else {
      showErrorFlash()
    }
  }, [flashActiveKey, showErrorFlash, updateAttempts, updatePracticeText])

  const undoLastAttempt = useCallback(() => {
    if (!isPracticeActiveRef.current || attemptsRef.current.length === 0) return
    const next = attemptsRef.current.slice(0, -1)
    const removed = attemptsRef.current[attemptsRef.current.length - 1]
    updateAttempts(next)
    if (removed.correct) updatePracticeText(removed.expected)
    setShowPracticeError(false)
  }, [updateAttempts, updatePracticeText])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return

      const currentCapsLock = event.getModifierState('CapsLock')
      setCapsLock(currentCapsLock)
      setShift(event.shiftKey)

      if (event.code === 'CapsLock') {
        setActiveKey('capslock')
        return
      }

      if (event.key === 'Shift') {
        setActiveKey('shift')
        return
      }

      if (event.code === 'Space') {
        if (isPracticeActiveRef.current) event.preventDefault()
        registerInput(' ', 'space')
        return
      }

      if (event.key === 'Backspace') {
        if (isPracticeActiveRef.current) event.preventDefault()
        flashActiveKey('backspace')
        undoLastAttempt()
        return
      }

      if (!KEYBOARD_CODES.has(event.code as KeyboardCode)) return
      if (isPracticeActiveRef.current) event.preventDefault()

      const selectedLanguage = languageRef.current
      const config = LANGUAGE_CONFIGS[selectedLanguage]
      const alternateLayer = selectedLanguage === 'en'
        ? currentCapsLock !== event.shiftKey
        : event.shiftKey
      const layer = alternateLayer ? config.layers.shift : config.layers.default
      const output = layer[event.code as KeyboardCode]
      if (output) registerInput(output, event.code)
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      setCapsLock(event.getModifierState('CapsLock'))
      setShift(event.shiftKey)
      setActiveKey(null)
    }

    const handleBlur = () => {
      setShift(false)
      setActiveKey(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('blur', handleBlur)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('blur', handleBlur)
    }
  }, [flashActiveKey, registerInput, undoLastAttempt])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (errorTimeoutRef.current) window.clearTimeout(errorTimeoutRef.current)
      if (activeKeyTimeoutRef.current) window.clearTimeout(activeKeyTimeoutRef.current)
    }
  }, [])

  const startPractice = async (minutes: typeof PRACTICE_DURATIONS[number]) => {
    const now = Date.now()
    const nextPracticeText = getNextPracticeItem(getLanguagePracticePool(language))
    updateAttempts([])
    updatePracticeText(nextPracticeText)
    setSummary(null)
    setActiveKey(null)
    setShift(false)
    setSelectedDurationMinutes(minutes)
    sessionStartedAtRef.current = new Date(now).toISOString()
    sessionEndAtRef.current = now + minutes * 60_000
    setRemainingSeconds(minutes * 60)
    finishReasonRef.current = null
    isPracticeActiveRef.current = true
    setIsPracticeActive(true)
    setShowPracticeError(false)
    try {
      const response = await axiosInstance.post('/api/test/session', {
        mode: 'custom',
        duration: minutes * 60,
      })
      testSessionIdRef.current = response.data.testSessionId
      const current = sessionStorage.getItem(SESSION_STORAGE_KEY)
      if (current) {
        const stored = JSON.parse(current) as StoredPracticeSession
        sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
          ...stored,
          testSessionId: testSessionIdRef.current,
        }))
      }
    } catch {
      testSessionIdRef.current = null
      setShowPracticeError(true)
    }
  }

  const changeLanguage = (nextLanguage: Language) => {
    if (isPracticeActive) return
    languageRef.current = nextLanguage
    setLanguage(nextLanguage)
    updateAttempts([])
    setSummary(null)
    updatePracticeText(getNextPracticeItem(getLanguagePracticePool(nextLanguage)))
  }

  const handleVirtualKey = (code: KeyboardCode) => {
    const output = activeLayer[code]
    if (output) registerInput(output, code)
    if (shift) setShift(false)
  }

  const retrySave = async () => {
    if (!summary || summary.canceled || !isUserLoggedIn) return
    setSummary({ ...summary, saveStatus: 'saving' })
    try {
      await savePracticeResult(summary)
      if (mountedRef.current) setSummary((current) => current ? { ...current, saveStatus: 'saved' } : current)
    } catch {
      if (mountedRef.current) setSummary((current) => current ? { ...current, saveStatus: 'failed' } : current)
    }
  }

  const typedCharacters = attempts.map((attempt) => displayCharacter(attempt.entered)).join('')
  const correctCount = attempts.filter((attempt) => attempt.correct).length
  const wrongCount = attempts.length - correctCount

  return (
    <div className="flex px-10 max-sm:px-5 xl:px-0 my-6 flex-col justify-center">
      <section className="w-full rounded-[2rem] max-sm:rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(182,93,29,0.22),_transparent_32%),linear-gradient(180deg,_#161b1a_0%,_#0d1110_100%)] p-5 max-sm:p-3 text-white shadow-[0_24px_80px_rgba(0,0,0,0.45)] md:p-8">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                {(Object.keys(LANGUAGE_CONFIGS) as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    disabled={isPracticeActive}
                    onClick={() => changeLanguage(lang)}
                    className={`rounded-lg px-2.5 py-1 text-sm ${language === lang ? 'bg-orange-500 text-black' : 'bg-black/40'} ${isPracticeActive ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                  >
                    <span className={LANGUAGE_CONFIGS[lang].fontClass}>{LANGUAGE_CONFIGS[lang].label}</span>
                  </button>
                ))}

                {isPracticeActive && (
                  <div className="flex items-center gap-2">
                    <span className="animate-pulse rounded-full border border-orange-300/40 bg-orange-500/15 px-3 py-1 text-sm font-semibold text-orange-100 shadow-[0_0_24px_rgba(242,192,55,0.32)]">
                      {formatCountdown(remainingSeconds)}
                    </span>
                    <button
                      type="button"
                      onClick={() => void finishPractice(true)}
                      className="rounded-full cursor-pointer border border-white/10 bg-black/30 px-3 py-1 text-sm text-white transition hover:border-red-300/60 hover:bg-red-500/20"
                    >
                      Cancel practice
                    </button>
                  </div>
                )}
              </div>

              <h1 className={`mt-3 text-4xl max-sm:text-3xl font-bold tracking-tight text-white md:text-5xl transition duration-300 ${isPracticeActive ? 'opacity-60' : ''}`}>
                Practice Typing
              </h1>
            </div>

            <div className="flex gap-4 rounded-2xl border border-white/10 p-4" aria-live="polite">
              <Metric label="typed" value={attempts.length} bordered />
              <Metric label="correct" value={correctCount} bordered />
              <Metric label="wrong" value={wrongCount} />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/8 bg-black/20 p-4 shadow-inner shadow-black/30 md:p-6">
            <div className="flex items-center gap-4">
              <div className="w-full">
                <span className="text-sm uppercase tracking-[0.3em] text-gray-500">Practice alphabet</span>
                <div className="flex mt-2 mb-4 w-full gap-4">
                  <div className={`min-w-17 h-14 flex items-center justify-center rounded-2xl border border-white/10 bg-black/25 px-5 text-4xl font-bold transition-colors duration-200 ${languageConfig.fontClass} ${showPracticeError ? 'text-error' : 'text-white'}`}>
                    {practiceText ? displayCharacter(practiceText) : '\u00A0'}
                  </div>
                  <div className={`min-h-14 max-h-27 w-full rounded-2xl border border-white/10 bg-black/20 p-3 overflow-y-auto break-all text-lg ${languageConfig.fontClass}`}>
                    <p>{typedCharacters || '\u00A0'}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`flex w-full overflow-x-auto pb-2 ${languageConfig.fontClass}`}>
              <div className="mx-auto flex w-fit min-w-max flex-col gap-3">
                {KEYBOARD_ROWS.map((row, rowIndex) => (
                  <div key={row.join('-')} className="flex w-fit flex-wrap gap-2 md:gap-3">
                    {rowIndex === 0 && <div className="flex h-14 w-20 rounded-2xl border border-white/10 bg-[#151a19] md:h-18 md:w-15" />}

                    {rowIndex === 1 && (
                      <button
                        type="button"
                        disabled={!isPracticeActive}
                        onClick={() => {
                          if (language === 'en') setCapsLock((current) => !current)
                          flashActiveKey('capslock')
                        }}
                        className={`relative flex h-14 w-20 select-none items-center justify-center rounded-2xl border md:h-18 md:w-25 ${language !== 'en' ? 'cursor-not-allowed opacity-50' : ''} ${capsLock && language === 'en' ? 'border-orange-400 bg-orange-500/20 text-orange-50' : 'border-white/10 bg-[#151a19] text-gray-200'}`}
                      >
                        <span className="font-sans">caps</span>
                        {capsLock && language === 'en' && <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-green-400" />}
                      </button>
                    )}

                    {rowIndex === 2 && (
                      <button
                        type="button"
                        disabled={!isPracticeActive}
                        onClick={() => {
                          setShift((current) => !current)
                          flashActiveKey('shift')
                        }}
                        className={`flex h-14 w-20 select-none items-center justify-center rounded-2xl border md:h-18 md:w-37 ${shift ? 'border-orange-400 bg-orange-500/20 text-orange-50' : suggestedKeyNeedsShift ? 'animate-pulse border-amber-300 bg-amber-500/20 text-amber-50 shadow-[0_0_28px_rgba(251,191,36,0.3)]' : 'border-white/10 bg-[#151a19] text-gray-200'}`}
                      >
                        <span className="font-sans">shift</span>
                      </button>
                    )}

                    {row.map((code) => (
                      <button
                        type="button"
                        disabled={!isPracticeActive}
                        aria-label={`Type ${displayCharacter(activeLayer[code])}`}
                        key={code}
                        onClick={() => handleVirtualKey(code)}
                        className={`relative flex h-14 w-12 select-none items-center justify-center rounded-2xl border text-lg font-bold transition duration-150 md:h-18 md:w-20 ${activeKey === code ? 'scale-105 border-orange-300 bg-orange-400 text-black shadow-[0_0_30px_rgba(251,146,60,0.45)]' : isPracticeActive && showSuggestedKeyHint && suggestedKey?.code === code ? 'animate-pulse border-amber-300 bg-amber-500/20 text-amber-50 shadow-[0_0_30px_rgba(251,191,36,0.35)]' : 'border-white/10 bg-[#151a19] text-gray-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'}`}
                      >
                        <span>{displayCharacter(activeLayer[code])}</span>
                        {hintLayer && <span className="absolute bottom-2 left-3 text-[0.9rem] font-semibold text-gray-400">{displayCharacter(hintLayer[code])}</span>}
                        {language !== 'en' && <span className="absolute bottom-2 right-3 font-sans text-[0.65rem] font-semibold tracking-[0.2em] text-gray-400">{ENGLISH_HINT_LAYER[code]}</span>}
                      </button>
                    ))}
                  </div>
                ))}

              <div className="mt-3 flex justify-center gap-3">
                <button
                  type="button"
                  disabled={!isPracticeActive}
                  onClick={() => registerInput(' ', 'space')}
                  className={`flex h-14 w-[420px] max-w-full select-none items-center justify-center rounded-2xl border text-lg transition ${activeKey === 'space' ? 'border-orange-400 bg-orange-500/20' : 'border-white/10 bg-[#151a19] text-gray-200'}`}
                >
                  <span className="font-sans">Space</span>
                </button>
              </div>
              </div>
            </div>

            {!isPracticeActive && (
              <div className="absolute inset-0 z-20 flex items-center justify-center overflow-y-auto bg-black/70 px-6 py-4 backdrop-blur-[2px] max-sm:px-3">
                {summary ? (
                  <ResultSummary
                    summary={summary}
                    isLoggedIn={isUserLoggedIn}
                    onRetry={() => void retrySave()}
                    onLogin={() => router.push('/login')}
                    onSignUp={() => router.push('/sign-up')}
                    onNewPractice={() => setSummary(null)}
                  />
                ) : (
                  <div className="w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#121715]/95 p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
                    <p className="text-sm uppercase tracking-[0.35em] text-gray-500">Start Practice</p>
                    <p className="mt-3 text-sm text-gray-300">Choose a timer to begin. Your progress is restored if this page is refreshed.</p>
                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      {PRACTICE_DURATIONS.map((duration) => (
                        <button
                          key={duration}
                          type="button"
                          onClick={(event) => {
                            setCapsLock(event.getModifierState('CapsLock'))
                            startPractice(duration)
                          }}
                          className="rounded-full cursor-pointer border border-white/10 bg-black/30 px-4 py-2 text-sm text-white transition hover:border-orange-300/60 hover:bg-orange-500/20"
                        >
                          {duration}m
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

function Metric({ label, value, bordered = false }: { label: string; value: number; bordered?: boolean }) {
  return (
    <div className={bordered ? 'border-r border-white/10 pr-4 text-center' : 'text-center'}>
      <p className="text-xs uppercase tracking-[0.3em] text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
    </div>
  )
}

function ResultSummary({
  summary,
  isLoggedIn,
  onRetry,
  onLogin,
  onSignUp,
  onNewPractice,
}: {
  summary: PracticeSummary
  isLoggedIn: boolean
  onRetry: () => void
  onLogin: () => void
  onSignUp: () => void
  onNewPractice: () => void
}) {
  const statusMessage = summary.canceled
    ? 'Canceled sessions are not saved.'
    : summary.saveStatus === 'saved'
      ? 'Result saved to your profile.'
      : summary.saveStatus === 'saving'
        ? 'Saving your result…'
        : summary.saveStatus === 'failed'
          ? 'The result could not be saved.'
          : isLoggedIn
            ? 'You are signed in. Save this result to your profile.'
            : 'Sign in to save future practice results.'

  return (
    <div className="w-full max-w-2xl rounded-[1.75rem] border border-white/10 bg-[#121715]/95 p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
      <p className="text-sm uppercase tracking-[0.35em] text-gray-500">{summary.canceled ? 'Practice canceled' : 'Practice complete'}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <ResultMetric label="WPM" value={summary.netWpm} />
        <ResultMetric label="CPM" value={summary.cpm} />
        <ResultMetric label="Accuracy" value={`${summary.accuracy}%`} />
        <ResultMetric label="Time" value={formatCountdown(summary.durationSeconds)} />
        <ResultMetric label="Typed" value={summary.total} />
        <ResultMetric label="Correct" value={summary.correct} />
        <ResultMetric label="Wrong" value={summary.wrong} />
        <ResultMetric label="Language" value={LANGUAGE_CONFIGS[summary.language].label} />
      </div>
      <p className={`mt-4 text-sm ${summary.saveStatus === 'failed' ? 'text-red-300' : 'text-gray-300'}`} aria-live="polite">
        {statusMessage}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {summary.saveStatus === 'failed' && isLoggedIn && (
          <button type="button" onClick={onRetry} className="rounded-full border border-red-300/40 bg-red-500/15 px-4 py-2 text-sm hover:bg-red-500/25">Retry save</button>
        )}
        {summary.saveStatus === 'guest' && !isLoggedIn && (
          <>
            <button type="button" onClick={onSignUp} className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black">Sign up</button>
            <button type="button" onClick={onLogin} className="rounded-full border border-white/15 px-4 py-2 text-sm">Log in</button>
          </>
        )}
        {summary.saveStatus === 'guest' && isLoggedIn && (
          <button type="button" onClick={onRetry} className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black">Save result</button>
        )}
        <button type="button" onClick={onNewPractice} disabled={summary.saveStatus === 'saving'} className="rounded-full border border-white/15 px-4 py-2 text-sm disabled:cursor-wait disabled:opacity-50">Practice again</button>
      </div>
    </div>
  )
}

function ResultMetric({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/20 p-3">
      <p className="text-[0.65rem] uppercase tracking-[0.25em] text-gray-500">{label}</p>
      <p className="mt-1 text-xl font-bold text-white">{value}</p>
    </div>
  )
}
