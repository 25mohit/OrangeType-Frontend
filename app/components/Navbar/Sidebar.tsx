"use client";

import { useEffect } from "react";

import {
  BellsIcon,
  FriendRequest,
  TextIcon,
  AnnouncementIcon,
//   UserIcon,
} from "./icons";

type SidebarProps = {
  open: boolean;
  onClose: () => void;
};

export default function Sidebar({ open, onClose }: SidebarProps) {
  // ESC to close
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={[
          "fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm transition-opacity duration-200",
          open ? "opacity-50 pointer-events-auto" : "opacity-0 pointer-events-none",
        ].join(" ")}
      />

      {/* Panel */}
      <aside
        className={[
          "fixed right-0 top-0 z-[70] h-screen w-[320px] max-w-[90vw]",
          "border-l border-white/10 bg-[#151b18]/95 shadow-[0_20px_80px_rgba(0,0,0,0.65)] backdrop-blur-md",
          "transition-transform duration-250 ease-out",
          open ? "translate-x-0" : "translate-x-full",
        ].join(" ")}
        aria-hidden={!open}
      >
        <div className="px-5 py-5">
          {/* Header */}
          <div className="flex items-center gap-2 text-md font-medium">
            <BellsIcon className="h-5 w-5" />
            <span className="text-[#B65D1D]">Notifications</span>
          </div>

          {/* Friend Requests */}
          <div className="mt-6">
            <div className="flex items-center gap-2 text-md text-white/70">
                          <FriendRequest className="h-5 w-5" />
              <span>Friend Requests</span>
            </div>

            <div className="mt-3 space-y-3">
              {["typing-master69", "typing-master69"].map((name, i) => (
                <div key={i} className="flex items-center justify-between text-md max-w-2/3">
                  <span className="text-white/70">{name}</span>

                  {/* <div className="flex items-center gap-4"> */}
                    <button
                      type="button"
                      className="text-white/70 hover:text-white"
                      aria-label="Accept"
                      onClick={() => {}}
                    >
                      ✓
                    </button>
                    <button
                      type="button"
                      className="text-white/70 hover:text-white"
                      aria-label="Reject"
                      onClick={() => {}}
                    >
                      ×
                    </button>
                  {/* </div> */}
                </div>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-dashed border-white/15" />

          {/* Notifications block */}
          <div className="flex items-center gap-2 text-md text-white/70">
                        <TextIcon className="h-4 w-4" />
            <span>Notifications</span>
          </div>

          <div className="py-6 text-center text-md text-white/40">
            Nothing to show here
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-dashed border-white/15" />

          {/* Announcements */}
          <div className="flex items-center gap-2 text-md text-white/70">
            <AnnouncementIcon className="h-4 w-4" />
            <span>Announcements</span>
          </div>

          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex gap-2">
              <span className="mt-[6px] h-[4px] w-[4px] rounded-full bg-white/60" />
              <span>You can practice typing in tutorial section</span>
            </li>
            <li className="flex gap-2">
              <span className="mt-[6px] h-[4px] w-[4px] rounded-full bg-white/60" />
              <span>You can challenge you friends</span>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
}
