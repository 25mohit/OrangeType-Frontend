"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FaRedoAlt } from "react-icons/fa";

type TopTab = "Time" | "Content" | "Category" | "Custom";
type TimePreset = "15s" | "30s" | "1m" | "Custom";
type ContentPreset = "#Numbers" | "@Punctuation" | "Caps" | "All";
type CategoryPreset = "Normal" | "Corporate" | "Govt. Jobs" | "Coding";

const ORANGE = "text-[#d58a3a]";

export default function DemoWindow() {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<TopTab>("Time");

  // ✅ change: allow "unselect" for time also
  const [time, setTime] = useState<TimePreset | null>("15s");
  const [content, setContent] = useState<ContentPreset | null>(null);
  const [category, setCategory] = useState<CategoryPreset | null>(null);
  const [customText, setCustomText] = useState("");

  const rootRef = useRef<HTMLDivElement | null>(null);

  const topTabs: TopTab[] = useMemo(
    () => ["Time", "Content", "Category", "Custom"],
    []
  );
  const timePresets: TimePreset[] = useMemo(() => ["15s", "30s", "1m", "Custom"], []);
  const contentPresets: ContentPreset[] = useMemo(
    () => ["#Numbers", "@Punctuation", "Caps", "All"],
    []
  );
  const categoryPresets: CategoryPreset[] = useMemo(
    () => ["Normal", "Corporate", "Govt. Jobs", "Coding"],
    []
  );

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!isOpen) return;
      const el = rootRef.current;
      if (!el) return;
      if (!el.contains(e.target as Node)) setIsOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [isOpen]);

  // ✅ reset to initial state (page load)
  const resetAll = () => {
    setIsOpen(false);
    setTab("Time");
    setTime("15s");
    setContent(null);
    setCategory(null);
    setCustomText("");
  };

  // ✅ change: clicking Custom clears all selections (including time)
  const openTab = (t: TopTab) => {
    setTab(t);
    setIsOpen(true);

    if (t === "Custom") {
      setTime(null);
      setContent(null);
      setCategory(null);
      // (customText not cleared here; only refresh should fully reset)
    }
  };


// replace ONLY your topLabel() with this version

const topLabel = (t: TopTab) => {
  if (t === "Time") return time ? `Time | ${time}` : "Time";
  if (t === "Content") return content ? `Content | ${content}` : "Content";
  if (t === "Category") return category ? `Category | ${category}` : "Category";
  return "Custom";
};



  const hasSelection = (t: TopTab) => {
    if (t === "Time") return time !== null;
    if (t === "Content") return content !== null;
    if (t === "Category") return category !== null;
    if (t === "Custom") return customText.trim().length > 0;
    return false;
  };

  const isOrangeTab = (t: TopTab) => {
    if (!isOpen) return hasSelection(t);
    return t === tab || hasSelection(t);
  };

  const tabClass = (t: TopTab) =>
    ["relative transition", isOrangeTab(t) ? ORANGE : "text-white/35 hover:text-white/60"].join(" ");

  const optionBtn = (active: boolean) =>
    ["transition", active ? ORANGE : "text-white/55 hover:text-white/80"].join(" ");

  const dynamicWidthClass = useMemo(() => {
    const labels = topTabs.map((t) => topLabel(t));
    const maxLen = Math.max(...labels.map((s) => s.length));

    if (maxLen <= 12) return "w-[560px]";
    if (maxLen <= 18) return "w-[620px]";
    if (maxLen <= 24) return "w-[680px]";
    return "w-[760px]";
  }, [topTabs, time, content, category, customText]);

  return (
    <div
      ref={rootRef}
      className={`mx-auto ${dynamicWidthClass} rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-md`}
    >
      {/* Top row */}
      <div
        className={[
          "flex items-center justify-between",
          isOpen ? "border-b border-white/10 pb-3" : "",
        ].join(" ")}
      >
        <div className="flex items-center gap-8 text-sm">
          {topTabs.map((t) => (
            <button key={t} type="button" onClick={() => openTab(t)} className={tabClass(t)}>
              {topLabel(t)}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white/45 hover:bg-white/5 hover:text-white/80"
          aria-label="Refresh"
          onClick={resetAll} // ✅ change: full reset
        >
          <FaRedoAlt className="text-lg text-secondary hover:text-white" />
          {/* <RefreshIcon className="h-5 w-5" /> */}
        </button>
      </div>

      {/* Body hidden by default */}
      {isOpen ? (
        <div className="pt-4">
          {tab === "Time" ? (
            <div className="flex items-center gap-8 text-sm">
              {timePresets.map((p) => (
                <button
                  key={p}
                  type="button"
                  // ✅ change: clicking selected option toggles unselect
                  onClick={() => setTime((prev) => (prev === p ? null : p))}
                  className={optionBtn(time === p)}
                >
                  {p}
                </button>
              ))}
            </div>
          ) : null}

          {tab === "Content" ? (
            <div className="flex items-center gap-8 text-sm">
              {contentPresets.map((p) => (
                <button
                  key={p}
                  type="button"
                  // ✅ change: toggle unselect
                  onClick={() => setContent((prev) => (prev === p ? null : p))}
                  className={optionBtn(content === p)}
                >
                  {p}
                </button>
              ))}
            </div>
          ) : null}

          {tab === "Category" ? (
            <div className="flex items-center gap-8 text-sm">
              {categoryPresets.map((p) => (
                <button
                  key={p}
                  type="button"
                  // ✅ change: toggle unselect
                  onClick={() => setCategory((prev) => (prev === p ? null : p))}
                  className={optionBtn(category === p)}
                >
                  {p}
                </button>
              ))}
            </div>
          ) : null}

          {tab === "Custom" ? (
            <div className="pt-2">
              <div className="mt-2 rounded-xl border border-white/35 bg-black/10 p-4">
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter you custom text here..."
                  className="h-[100px] w-full resize-none bg-transparent text-sm text-white/75 outline-none placeholder:text-white/40"
                />
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    className="rounded-xl bg-[#b8681f] px-10 py-3 text-base font-medium text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)] hover:brightness-110 active:translate-y-[1px]"
                  >
                    Start Practicing
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
