"use client";

import { useMemo, useState } from "react";
import { RefreshIcon } from "./icons";

type TopTab = "Time" | "Content" | "Category" | "Custom";
type TimePreset = "15s" | "30s" | "1m" | "Custom";

export default function DemoWindow() {
  const [tab, setTab] = useState<TopTab>("Time");
  const [preset, setPreset] = useState<TimePreset>("15s");

  const topTabs: TopTab[] = useMemo(() => ["Time", "Content", "Category", "Custom"], []);
  const timePresets: TimePreset[] = useMemo(() => ["15s", "30s", "1m", "Custom"], []);

  return (
    <div className="mx-auto w-[560px] rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.55)] backdrop-blur-md">
      {/* Top row */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-8 text-sm">
          {topTabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={[
                "relative pb-2 transition",
                t === tab ? "text-white" : "text-white/35 hover:text-white/60",
              ].join(" ")}
            >
              {t}
              {t === tab ? (
                <span className="absolute -bottom-[13px] left-0 h-[2px] w-full rounded-full bg-white/40" />
              ) : null}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-white/45 hover:bg-white/5 hover:text-white/80"
          aria-label="Refresh"
          onClick={() => {
            // hook your refresh logic here
          }}
        >
          <RefreshIcon className="h-5 w-5" />
        </button>
      </div>

      {/* Content */}
      <div className="pt-4">
        {tab === "Time" ? (
          <div className="flex items-center gap-8 text-sm">
            {timePresets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPreset(p)}
                className={[
                  "transition",
                  p === preset ? "text-[#d58a3a]" : "text-white/55 hover:text-white/80",
                ].join(" ")}
              >
                {p}
              </button>
            ))}
          </div>
        ) : (
          <div className="text-sm text-white/45">
            {/* Placeholder for other tabs (Content/Category/Custom) */}
            {tab} settings will go here.
          </div>
        )}
      </div>
    </div>
  );
}
