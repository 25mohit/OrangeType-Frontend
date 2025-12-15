import Link from "next/link";

import {
  BellIcon,
  HeartIcon,
  TutorialIcon,
  SwordsIcon,
  UserIcon,
} from "./icons";

type NavbarProps = {
  username?: string;
};

export default function Navbar({ username = "Username" }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="relative w-full border-b border-white/5 bg-gradient-to-b from-black/35 via-black/15 to-transparent backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Left */}
          <div className="flex items-center gap-16">
            <Link href="/" className="flex items-center gap-1">
              <HeartIcon className="h-5 w-5 text-amber-500" />
              <span className="text-base font-medium tracking-wide text-amber-500">
                Orange Type
              </span>
            </Link>

            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-amber-500/15 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-500 shadow-[0_0_0_1px_rgba(0,0,0,0.2)_inset] transition hover:bg-amber-500/15"
            >
              <SwordsIcon className="h-4 w-4" />
              1v1 Battle
            </Link>
          </div>

          {/* Middle */}
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-white/70 transition hover:text-white"
            >
              <TutorialIcon className="h-4 w-4" />
              Tutorial
            </Link>
          </nav>

          {/* Right */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/5 hover:text-white"
              aria-label="Notifications"
            >
              <BellIcon className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2 text-white/70">
              <UserIcon className="h-5 w-5" />
              <span className="text-sm">{username}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
