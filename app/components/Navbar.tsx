"use client";

import Image from "next/image";
import Link from "next/link";
import { BellIcon, HeartIcon, TutorialIcon, UserIcon } from "./icons";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="h-[64px] w-full border-b border-white/10 bg-black/35 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
          {/* Left: Brand */}
          <Link href="/" className="flex items-center gap-2">
            <HeartIcon className="h-5 w-5 text-[#d58a3a]" />
            <span className="text-[15px] font-medium tracking-wide text-[#d58a3a]">
              Orange Type
            </span>
          </Link>

          {/* Center */}
          <div className="flex items-center gap-50">
            <button
              type="button"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#2a1c10] to-[#19110a] px-4 py-2 text-sm font-medium text-[#d58a3a] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_10px_24px_rgba(0,0,0,0.45)] hover:brightness-110 active:translate-y-[1px]"
            >
              <Image
                src="/sword.png"
                alt="Sword"
                width={16}
                height={16}
                className="opacity-90"
                priority
              />
              <span>1v1 Battle</span>
            </button>

            <Link
              href="/tutorial"
              className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"
            >
              <TutorialIcon className="h-5 w-5" />
              <span>Tutorial</span>
            </Link>
          </div>

          {/* Right */}
          <div className="flex items-center gap-5 text-white/70">
            <button
              type="button"
              className="rounded-lg p-2 hover:bg-white/5 hover:text-white"
              aria-label="Notifications"
            >
              <BellIcon className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              <UserIcon className="h-5 w-5" />
              <span className="text-sm">Username</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
