'use client';

import { useEffect, useMemo, useState } from "react";

import {
  KEYBOARD_ROWS,
  LANGUAGE_CONFIGS,
  type KeyboardCode,
  type Language,
} from "./language-configs";

const KEYBOARD_CODES = new Set<KeyboardCode>(KEYBOARD_ROWS.flat());
const ENGLISH_HINT_LAYER = LANGUAGE_CONFIGS.en.layers.shift;

export default function PracticeKeyboard() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");
  const [capsLock, setCapsLock] = useState(false);
  const [shift, setShift] = useState(false);
  const [language, setLanguage] = useState<Language>("en");

  const languageConfig = LANGUAGE_CONFIGS[language];
  const isAlternateLayerActive =
    language === "hi" ? capsLock || shift : capsLock !== shift;
  const activeLayer = isAlternateLayerActive
    ? languageConfig.layers.shift
    : languageConfig.layers.default;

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
        setTypedText((current) => current + " ");
        return;
      }

      if (event.key === "Backspace") {
        setActiveKey("backspace");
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
      setTypedText((current) => current + output);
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
  }, [activeLayer]);

  const typedLetters = useMemo(() => typedText.split(""), [typedText]);

  return (
    <section className="w-full rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(182,93,29,0.22),_transparent_32%),linear-gradient(180deg,_#161b1a_0%,_#0d1110_100%)] p-5 text-white shadow-[0_24px_80px_rgba(0,0,0,0.45)] md:p-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex gap-2">
              {(Object.keys(LANGUAGE_CONFIGS) as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`rounded-lg px-4 py-2 ${language === lang ? "bg-orange-500 text-black" : "bg-black/40"}`}
                >
                  <span className={LANGUAGE_CONFIGS[lang].fontClass}>
                    {LANGUAGE_CONFIGS[lang].label}
                  </span>
                </button>
              ))}
            </div>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
              Practice Typing
            </h1>
          </div>

          <div className="flex gap-4 rounded-2xl border border-white/10 p-4">
            <div className="border-r border-white/10 pr-2 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                Letters typed
              </p>
              <p className="mt-2 text-3xl font-bold text-white">{typedText.length}</p>
            </div>

            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                Last input
              </p>
              <p className={`mt-2 text-3xl font-bold text-white ${languageConfig.fontClass}`}>
                {typedText.at(-1) ?? "-"}
              </p>
            </div>
          </div>
        </div>

        <div className={`max-h-27 overflow-y-auto break-all text-lg ${languageConfig.fontClass}`}>
          <p>{typedLetters.join("") || "\u00A0"}</p>
        </div>

        <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-4 shadow-inner shadow-black/30 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm uppercase tracking-[0.3em] text-gray-500">
              Keyboard
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
              {activeKey ? `Active: ${activeKey.replace("Key", "").toUpperCase()}` : "Waiting for input"}
            </span>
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
                      onClick={() => setCapsLock((current) => !current)}
                      className={`relative flex h-14 w-20 select-none items-center justify-center rounded-2xl border md:h-18 md:w-25 ${capsLock ? "border-orange-400 bg-orange-500/20 text-orange-50" : "border-white/10 bg-[#151a19] text-gray-200"
                        }`}
                    >
                      <span className="font-sans">Caps</span>
                      {capsLock && (
                        <span className="absolute right-3 top-2 h-2 w-2 rounded-full bg-green-400" />
                      )}
                    </button>
                  )}

                  {rowIndex === 2 && (
                    <button
                      type="button"
                      onClick={() => setShift((current) => !current)}
                      className={`flex h-14 w-20 select-none items-center justify-center rounded-2xl border md:h-18 md:w-37 ${shift ? "border-orange-400 bg-orange-500/20 text-orange-50" : "border-white/10 bg-[#151a19] text-gray-200"
                        }`}
                    >
                      <span className="font-sans">Shift</span>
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
                    ? "border-orange-300 bg-orange-400 text-black"
                    : "border-white/10 bg-[#151a19] text-gray-200"
                  }`}
              >
                <span className="font-sans">Space</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
