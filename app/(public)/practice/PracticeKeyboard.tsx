'use client';

import { useEffect, useMemo, useRef, useState } from "react";

const KEYBOARD_LAYOUT = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["z", "x", "c", "v", "b", "n", "m"],
] as const;

const VALID_KEYS: Set<string> = new Set(KEYBOARD_LAYOUT.flat());

export default function PracticeKeyboard() {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");
  const [capsLock, setCapsLock] = useState(false);
  const [shift, setShift] = useState(false);

  const capsRef = useRef(false);
  const shiftRef = useRef(false);

  useEffect(() => {
    capsRef.current = capsLock;
  }, [capsLock]);

  useEffect(() => {
    shiftRef.current = shift;
  }, [shift]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();

      if (key === "capslock") {
        setCapsLock((prev) => !prev);
        setActiveKey("capslock");
        return;
      }

      if (key === "shift") {
        setShift(true);
        setActiveKey("shift");
        return;
      }
      if (key === " ") {
        setActiveKey("space");
        setTypedText((current) => current + " ");
        return;
      }

      if (VALID_KEYS.has(key)) {
        const isUpperCase = capsRef.current !== shiftRef.current;
        const output = isUpperCase ? key.toUpperCase() : key;

        setActiveKey(key);
        setTypedText((current) => current + output);

        return;
      }

      if (key === "backspace") {
        setActiveKey("backspace");
        setTypedText((current) => current.slice(0, -1));
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();

      if (key === "shift") {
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
  }, []);

  const typedLetters = useMemo(() => typedText.split(""), [typedText]);

  return (
    <section className="w-full rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(182,93,29,0.22),_transparent_32%),linear-gradient(180deg,_#161b1a_0%,_#0d1110_100%)] p-5 text-white shadow-[0_24px_80px_rgba(0,0,0,0.45)] md:p-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.35em] text-orange-300/80">
              Hindi
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
              Practice Typing
            </h1>
          </div>

          <div className="flex gap-4 border border-white/10 rounded-2xl p-4">

            <div className="text-center border-r border-white/10 pr-2">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                Letters typed
              </p>
              <p className="mt-2 text-3xl font-bold text-white">{typedText.length}</p>
            </div>

            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                Last input
              </p>
              <p className="mt-2 text-3xl font-bold uppercase text-white">
                {typedText.at(-1) ?? "-"}
              </p>
            </div>

          </div>

          {/* <button
            type="button"
            onClick={() => {
              setTypedText("");
              setActiveKey(null);
            }}
            className="inline-flex h-11 items-center justify-center rounded-full border border-orange-400/30 bg-orange-500/10 px-5 text-sm font-semibold text-orange-200 transition hover:border-orange-300/60 hover:bg-orange-500/20"
          >
            Clear text
          </button> */}
        </div>

        <p className="break-all">{typedLetters.join('') || " "}</p>

        <div className="rounded-[1.5rem] border border-white/8 bg-black/20 p-4 shadow-inner shadow-black/30 md:p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm uppercase tracking-[0.3em] text-gray-500">
              Keyboard
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-300">
              {activeKey ? `Active: ${activeKey.toUpperCase()}` : "Waiting for input"}
            </span>
          </div>

          <div className="flex items-center flex-col">
            <div className="flex w-fit flex-col gap-3">
              {KEYBOARD_LAYOUT.map((row, rowIndex) => (
                <div
                  key={row.join("-")}
                  className="flex w-fit flex-wrap gap-2 md:gap-3">

                  {rowIndex === 0 && (
                    <div className="flex bg-[#151a19] border border-white/10 rounded-2xl h-14 w-20 md:h-18 md:w-15" />
                  )}

                  {rowIndex === 1 && (
                    <div
                      onClick={() => setCapsLock(!capsLock)}
                      className="flex select-none h-14 w-20 items-center justify-center rounded-2xl border border-white/10 bg-[#151a19] text-gray-200 relative md:h-18 md:w-25"
                    >
                      Caps
                      {capsLock && (
                        <span className="absolute top-2 right-3 h-2 w-2 rounded-full bg-green-400"></span>
                      )}
                    </div>
                  )}

                  {rowIndex === 2 && (
                    <div
                      onClick={() => setShift(true)}
                      className={`flex select-none h-14 w-20 items-center justify-center rounded-2xl border md:h-18 md:w-37
                      ${shift ? "border-orange-400 bg-orange-500/20" : "border-white/10 bg-[#151a19]"}
                      `}
                    >
                      Shift
                    </div>
                  )}
                  {row.map((key) => {
                    const isActive = activeKey === key;

                    return (
                      <div
                        key={key}
                        className={`flex select-none h-14 w-12 items-center justify-center rounded-2xl border text-lg font-bold ${ capsLock !== shift ? "uppercase" : ""} transition duration-150 md:h-18 md:w-20 ${isActive
                          ? "scale-105 border-orange-300 bg-orange-400 text-black shadow-[0_0_30px_rgba(251,146,60,0.45)]"
                          : "border-white/10 bg-[#151a19] text-gray-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                          }`}
                      >
                        {capsLock !== shift ? key.toUpperCase() : key}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-3 justify-center">
              <div
                className={`flex select-none h-14 w-[420px] items-center justify-center rounded-2xl border text-lg transition
                ${activeKey === "space"
                    ? "border-orange-300 bg-orange-400 text-black"
                    : "border-white/10 bg-[#151a19] text-gray-200"}
                `}
              >
                SPACE
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
