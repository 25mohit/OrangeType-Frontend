"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import Sidebar from "./Sidebar"; // ✅ add

import {
  BellIcon,
  HeartIcon,
  TutorialIcon,
  SwordsIcon,
  UserIcon,
} from "./icons";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { logout, logoutUser, setAuthFromStorage } from "@/slices/authSlice";
import { showNotification } from "@/slices/notificationSlice";
import { redirect } from "next/navigation";
import { checkLoginStatus, isJwtExpired, LoggedInUser } from "@/lib/function";
import { signOut } from "next-auth/react"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  // const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null)

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, isError, errorMessage, logoutResponse, isLoggedInUser } = useSelector(
    (state: RootState) => state.auth
  );
  const { isRunning } = useSelector((state: RootState) => state.test)
  
  useEffect(() => {
    const checkAuth = async () => {
      const data = await checkLoginStatus()

      if (!data.token) {
        setIsLoggedIn(false)
        return
      }

      const expired = isJwtExpired(data.token)

      if (expired) {
        dispatch(logoutUser())
        setIsLoggedIn(false)
        return
      }
      dispatch(
        setAuthFromStorage({
          user: data.user,
          token: data.token,
        })
      )
      // ✅ token valid
      setIsLoggedIn(true)

    }
    checkAuth()
  }, [])

  useEffect(() => {
    if (logoutResponse && Object.keys(logoutResponse).length > 0) {
      if (logoutResponse?.success) {
        dispatch(showNotification({
          message: logoutResponse.message,
          type: "success",
          placement: "bottomRight",
        }))
      }
      dispatch(logout())
      redirect('/login')
    }
  }, [logoutResponse])

  // const onLogoutClickHandler = () => {
  //   dispatch(logoutUser())
  //   signOut({redirect: true, callbackUrl: '/login'})
  // }
  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <div className="relative w-full  bg-gradient-to-b from-black/35 via-black/15 to-transparent backdrop-blur">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
            {/* Left */}
            <div className="flex items-center gap-8 lg:gap-16">
              <Link href="/" className="flex items-center gap-1">
                <HeartIcon className="h-5 w-5 text-amber-500" />
                <span className="text-base font-medium tracking-wide text-amber-500">
                  Orange Type
                </span>
              </Link>

              <Link
                href="#"
                className={`transition-opacity duration-300 ease-in-out ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'} hidden items-center gap-2 rounded-xl border border-amber-500/15 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-500 shadow-[0_0_0_1px_rgba(0,0,0,0.2)_inset] transition hover:bg-amber-500/15 md:inline-flex`}>
                <SwordsIcon className="h-4 w-4" />
                1v1 Battle
              </Link>
            </div>

            {/* Middle */}
            {/* <nav className="hidden items-center gap-8 text-sm md:flex">
              <Link
                href="#"
                className="inline-flex items-center gap-2 text-white/70 transition hover:text-white"
              >
                <TutorialIcon className="h-4 w-4" />
                Tutorial
              </Link>
            </nav> */}

            {/* Right */}
            {(isLoggedIn && isLoggedInUser) ?
              < div className={`flex items-center gap-5 transition-opacity duration-300 ease-in-out ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                {/* {isLoggedInUser?.username && <span className="text-gray-300 cursor-pointer" onClick={onLogoutClickHandler}>Logout</span>} */}
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/5 hover:text-white"
                  aria-label="Notifications"
                  onClick={() => setIsSidebarOpen(true)} // ✅ add
                >
                  <BellIcon className="h-5 w-5" />
                </button>

                <Link href={`${isLoggedInUser?.username ? `/user/profile/${isLoggedInUser.username}` : '/login'}`} className="hidden items-center gap-2 text-white/70 md:flex">
                  <UserIcon className="h-5 w-5" />
                  <span className="text-sm">{isLoggedInUser.username}</span>
                </Link>

                {/* Hamburger Menu Button */}
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/5 hover:text-white md:hidden"
                  aria-label="Menu"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {isMenuOpen ? (
                      <path d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div> :
              <Link className={`transition-opacity duration-300 ease-in-out ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`} href='/login'>
                <UserIcon className="h-5 w-5" />
              </Link>}

          </div>

          {/* Mobile Menu Dropdown */}
          {isMenuOpen && (
            <div className="border-t border-white/5 bg-black/40 backdrop-blur md:hidden">
              <nav className="mx-auto max-w-7xl px-6 py-4">
                <div className="flex flex-col gap-4">
                  <Link
                    href="#"
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-500/15 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-500 shadow-[0_0_0_1px_rgba(0,0,0,0.2)_inset] transition hover:bg-amber-500/15"
                  >
                    <SwordsIcon className="h-4 w-4" />
                    1v1 Battle
                  </Link>

                  <Link
                    href="#"
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white"
                  >
                    <TutorialIcon className="h-4 w-4" />
                    Tutorial
                  </Link>

                  <div className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm text-white/70">
                    <UserIcon className="h-5 w-5" />
                    {isLoggedInUser && <span>{isLoggedInUser?.user.username ?? ''}</span>}
                  </div>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header >

      {/* ✅ Sidebar */}
      < Sidebar open={isSidebarOpen} onClose={() => setIsSidebarOpen(false)
      } />
    </>
  );
}
