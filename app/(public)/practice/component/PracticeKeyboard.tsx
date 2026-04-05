'use client';

import { useEffect, useMemo, useRef, useState } from "react";

import {
  KEYBOARD_ROWS,
  LANGUAGE_CONFIGS,
  type KeyboardCode,
  type Language,
} from "./language-configs";
import { AnimatePresence } from "framer-motion";
import LoginPopup from "../../test-result/components/LoginPopup";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { checkLoginStatus, isJwtExpired } from "@/lib/function";
import { logoutUser } from "@/slices/authSlice";

const KEYBOARD_CODES = new Set<KeyboardCode>(KEYBOARD_ROWS.flat());
const ENGLISH_HINT_LAYER = LANGUAGE_CONFIGS.en.layers.shift;
const PRACTICE_DURATIONS = [1, 5, 10, 15, 25] as const;

type PracticeResultPayload = {
  language: Language;
  startedAt: string;
  endedAt: string;
  durationSeconds: number;
  typedText: string;
  rightLetters: string[];
  wrongLetters: string[];
  completedLetters: number;
  canceled: boolean;
};

const getLanguagePracticePool = (language: Language) => {
  const config = LANGUAGE_CONFIGS[language];
  const values = [
    ...Object.values(config.layers.default),
    ...Object.values(config.layers.shift),
  ];

  return [...new Set(values)];
};

const getRandomItem = <T,>(items: T[]) => {
  return items[Math.floor(Math.random() * items.length)];
};

const formatCountdown = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

export default function PracticeKeyboard() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");
  const [capsLock, setCapsLock] = useState(false);
  const [shift, setShift] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [practiceText, setPracticeText] = useState("");
  const [sessionStartedAt, setSessionStartedAt] = useState<string | null>(null);
  const [selectedDurationMinutes, setSelectedDurationMinutes] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isPracticeActive, setIsPracticeActive] = useState(false);
  const [rightLetters, setRightLetters] = useState<string[]>([]);
  const [wrongLetters, setWrongLetters] = useState<string[]>([]);
  const [isSavingResult, setIsSavingResult] = useState(false);
  const [showPracticeError, setShowPracticeError] = useState(false);

  const [isUserLoggedIn, setisUserLoggedIn] = useState(false)
  const [showLoginPopup, setShowLoginPopup] = useState(false)

  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const checkAuth = async () => {
      const data = await checkLoginStatus()

      if (!data || !data.token) {
        setisUserLoggedIn(false)
        return
      }

      const expired = isJwtExpired(data.token)

      if (expired) {
        dispatch(logoutUser())
        setisUserLoggedIn(false)
        return
      }

      setisUserLoggedIn(true)
    }

    checkAuth()
  }, [dispatch])

  useEffect(() => {
    if (!isUserLoggedIn) {
      const timer = setTimeout(() => {
        setShowLoginPopup(true)
      }, 8000) // ⏱️ 3 seconds

      return () => clearTimeout(timer)
    }
  }, [isUserLoggedIn])

  const languageConfig = LANGUAGE_CONFIGS[language];
  const isAlternateLayerActive =
    language === "hi" ? capsLock || shift : capsLock !== shift;
  const activeLayer = isAlternateLayerActive
    ? languageConfig.layers.shift
    : languageConfig.layers.default;
  const hintLayer =
    language === "en"
      ? null
      : isAlternateLayerActive
        ? languageConfig.layers.default
        : languageConfig.layers.shift;

  const practicePool = useMemo(() => getLanguagePracticePool(language), [language]);
  const finishReasonRef = useRef<"completed" | "canceled" | null>(null);
  const errorTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPracticeActive || practiceText) {
      return;
    }

    setPracticeText(getRandomItem(practicePool));
  }, [isPracticeActive, practicePool, practiceText]);

  useEffect(() => {
    if (!isPracticeActive) {
      return;
    }

    if (remainingSeconds <= 0) {
      void finishPractice(false);
      return;
    }

    const timer = window.setInterval(() => {
      setRemainingSeconds((current) => current - 1);
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [isPracticeActive, remainingSeconds]);

  const resetPracticeState = () => {
    setIsPracticeActive(false);
    setSelectedDurationMinutes(null);
    setRemainingSeconds(0);
    setSessionStartedAt(null);
    setPracticeText(getRandomItem(practicePool));
    setShowPracticeError(false);
    finishReasonRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (errorTimeoutRef.current) {
        window.clearTimeout(errorTimeoutRef.current);
      }
    };
  }, []);

  const savePracticeResult = async (payload: PracticeResultPayload) => {
    setIsSavingResult(true);

    try {
      await fetch("/api/save-practice-result", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("Failed to save practice result", error);
    } finally {
      setIsSavingResult(false);
    }
  };

  const finishPractice = async (canceled: boolean) => {
    if (!isPracticeActive || !sessionStartedAt) {
      return;
    }

    if (finishReasonRef.current) {
      return;
    }

    finishReasonRef.current = canceled ? "canceled" : "completed";

    const endedAt = new Date().toISOString();
    const durationSeconds = selectedDurationMinutes
      ? selectedDurationMinutes * 60 - remainingSeconds
      : 0;

    const payload: PracticeResultPayload = {
      language,
      startedAt: sessionStartedAt,
      endedAt,
      durationSeconds,
      typedText,
      rightLetters,
      wrongLetters,
      completedLetters: rightLetters.length,
      canceled,
    };

    await savePracticeResult(payload);
    resetPracticeState();
  };

  const startPractice = (minutes: (typeof PRACTICE_DURATIONS)[number]) => {
    setTypedText("");
    setRightLetters([]);
    setWrongLetters([]);
    setActiveKey(null);
    setCapsLock(false);
    setShift(false);
    setSelectedDurationMinutes(minutes);
    setRemainingSeconds(minutes * 60);
    setSessionStartedAt(new Date().toISOString());
    setIsPracticeActive(true);
    setShowPracticeError(false);
    setPracticeText(getRandomItem(getLanguagePracticePool(language)));
    finishReasonRef.current = null;
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === "CapsLock") {
        setCapsLock(event.getModifierState("CapsLock"));
        setActiveKey("capslock");
        return;
      }

      if (event.key === "Shift") {
        setShift(true);
        setActiveKey("shift");
        return;
      }

      if (event.code === "Space") {
        setActiveKey("space");

        if (!isPracticeActive) {
          return;
        }

        return;
      }

      if (event.key === "Backspace") {
        setActiveKey("backspace");

        if (!isPracticeActive) {
          return;
        }

        setTypedText((current) => current.slice(0, -1));
        return;
      }

      if (!KEYBOARD_CODES.has(event.code as KeyboardCode)) {
        return;
      }

      const output = activeLayer[event.code as KeyboardCode];

      if (!output) {
        return;
      }

      setActiveKey(event.code);

      if (!isPracticeActive) {
        return;
      }

      setTypedText((current) => current + output);

      if (output === practiceText) {
        setShowPracticeError(false);
        setRightLetters((current) => [...current, output]);
        setPracticeText(getRandomItem(getLanguagePracticePool(language)));
        return;
      }

      if (errorTimeoutRef.current) {
        window.clearTimeout(errorTimeoutRef.current);
      }

      setShowPracticeError(true);
      errorTimeoutRef.current = window.setTimeout(() => {
        setShowPracticeError(false);
      }, 220);

      setWrongLetters((current) => [...current, output]);
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === "Shift") {
        setShift(false);
      }

      setActiveKey(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [activeLayer, isPracticeActive, language, practiceText]);

  useEffect(() => {
    if (isPracticeActive) {
      return;
    }

    setPracticeText(getRandomItem(practicePool));
  }, [isPracticeActive, practicePool]);

  const typedLetters = useMemo(() => typedText.split(""), [typedText]);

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
                    onClick={() => {
                      if (isPracticeActive) {
                        return;
                      }

                      setLanguage(lang);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-sm ${language === lang ? "bg-orange-500 text-black" : "bg-black/40"} ${isPracticeActive ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <span className={LANGUAGE_CONFIGS[lang].fontClass}>
                      {LANGUAGE_CONFIGS[lang].label}
                    </span>
                  </button>
                ))}

                {!isPracticeActive ? <></>
                  : (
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

            <div className="flex gap-4 rounded-2xl border border-white/10 p-4">
              <div className="border-r border-white/10 pr-2 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                  typed
                </p>
                <p className="mt-2 text-3xl font-bold text-white">{typedText.length}</p>
              </div>

              <div className="border-r border-white/10 pr-2 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                  correct
                </p>
                <p className="mt-2 text-3xl font-bold text-white">{rightLetters.length}</p>
              </div>

              <div className="text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                  wrong
                </p>
                <p className="mt-2 text-3xl font-bold text-white">{wrongLetters.length}</p>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.5rem] border border-white/8 bg-black/20 p-4 shadow-inner shadow-black/30 md:p-6">
            <div className="flex items-center gap-4">
              <div className="w-full">
                <span className="text-sm uppercase tracking-[0.3em] text-gray-500">
                  Practice alphabet
                </span>
                <div className="flex mt-2 mb-4 w-full gap-4">
                  <div
                    className={`w-17 h-14 flex items-center justify-center rounded-2xl border border-white/10 bg-black/25 px-5 text-4xl font-bold transition-colors duration-200 ${languageConfig.fontClass} ${showPracticeError ? "text-error" : "text-white"
                      }`}
                  >
                    {practiceText || "\u00A0"}
                  </div>
                  <div className={`max-h-27 h-14 h-fit w-full rounded-2xl border border-white/10 bg-black/20 p-3 overflow-y-auto break-all text-lg ${languageConfig.fontClass}`}>
                    <p>{typedLetters.join("") || "\u00A0"}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`flex flex-col items-center ${languageConfig.fontClass}`}>
              <div className="flex w-fit flex-col gap-3">
                {KEYBOARD_ROWS.map((row, rowIndex) => (
                  <div key={row.join("-")} className="flex w-fit flex-wrap gap-2 md:gap-3">
                    {rowIndex === 0 && (
                      <div className="flex h-14 w-20 rounded-2xl border border-white/10 bg-[#151a19] md:h-18 md:w-15" />
                    )}

                    {rowIndex === 1 && (
                      <button
                        type="button"
                        className={`relative flex h-14 w-20 select-none items-center justify-center rounded-2xl border md:h-18 md:w-25 ${capsLock ? "border-orange-400 bg-orange-500/20 text-orange-50" : "border-white/10 bg-[#151a19] text-gray-200"
                          }`}
                      >
                        <span className="font-sans">caps</span>
                        {capsLock && (
                          <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-green-400" />
                        )}
                      </button>
                    )}

                    {rowIndex === 2 && (
                      <button
                        type="button"
                        className={`flex h-14 w-20 select-none items-center justify-center rounded-2xl border md:h-18 md:w-37 ${shift ? "border-orange-400 bg-orange-500/20 text-orange-50" : "border-white/10 bg-[#151a19] text-gray-200"
                          }`}
                      >
                        <span className="font-sans">shift</span>
                      </button>
                    )}

                    {row.map((code) => {
                      const isActive = activeKey === code;

                      return (
                        <div
                          key={code}
                          className={`relative flex h-14 w-12 select-none items-center justify-center rounded-2xl border text-lg font-bold transition duration-150 md:h-18 md:w-20 ${isActive
                            ? "scale-105 border-orange-300 bg-orange-400 text-black shadow-[0_0_30px_rgba(251,146,60,0.45)]"
                            : "border-white/10 bg-[#151a19] text-gray-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                            }`}
                        >
                          <div className="flex flex-col items-center leading-none">
                            <span>{activeLayer[code]}</span>
                            {hintLayer && (
                              <span className="absolute bottom-2 left-3 mt-1 text-[0.9rem] font-semibold text-gray-400">
                                {hintLayer[code]}
                              </span>
                            )}
                            {language !== "en" && (
                              <span className="absolute bottom-2 right-3 mt-1 font-sans text-[0.65rem] font-semibold tracking-[0.2em] text-gray-400">
                                {ENGLISH_HINT_LAYER[code]}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-center gap-3">
                <div
                  className={`flex h-14 w-[420px] select-none items-center justify-center rounded-2xl border text-lg transition ${activeKey === "space"
                    ? "border-orange-400 bg-orange-500/20"
                    : "border-white/10 bg-[#151a19] text-gray-200"
                    }`}
                >
                  <span className="font-sans">Space</span>
                </div>
              </div>

            </div>

            <div
              className={`absolute inset-0 z-20 flex items-center justify-center px-6 max-sm:px-3 transition-all duration-300 ease-out ${isPracticeActive
                ? "pointer-events-none bg-black/0 opacity-0 backdrop-blur-none"
                : "bg-black/70 opacity-100 backdrop-blur-[2px]"
                }`}
            >
              <div
                className={`w-full max-w-md rounded-[1.75rem] border border-white/10 bg-[#121715]/95 p-6 text-center shadow-[0_24px_70px_rgba(0,0,0,0.45)] transition-all duration-300 ease-out ${isPracticeActive
                  ? "translate-y-3 scale-95 opacity-0"
                  : "translate-y-0 scale-100 opacity-100"
                  }`}
              >
                <p className="text-sm uppercase tracking-[0.35em] text-gray-500">
                  Start Practice
                </p>
                <p className="mt-3 text-sm text-gray-300">
                  Choose a timer to begin and the keyboard will unlock for the practice session.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {PRACTICE_DURATIONS.map((duration) => (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => startPractice(duration)}
                      className="rounded-full cursor-pointer border border-white/10 bg-black/30 px-4 py-2 text-sm text-white transition hover:border-orange-300/60 hover:bg-orange-500/20"
                    >
                      {duration}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {isSavingResult && (
              <p className="mt-4 text-sm text-gray-400">Saving practice result...</p>
            )}
          </div>
        </div>

        <AnimatePresence>
          {!isUserLoggedIn && showLoginPopup && <LoginPopup label="practice result" onClose={() => setShowLoginPopup(false)} />}
        </AnimatePresence>
      </section>
    </div>
  );
}
