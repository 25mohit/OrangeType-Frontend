"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { logout, setAuthFromStorage } from "@/slices/authSlice";
import { showNotification } from "@/slices/notificationSlice";
import { useRouter } from "next/navigation";
import { checkLoginStatus } from "@/lib/function";
import { getStoredUser } from "@/lib/authStorage";
import { BellIcon, OrangeTypeLogo } from "@/app/icons";
import NotificationPanel from "./components/NotificationPanel";
import { getNotification } from "@/slices/notificationAuth";
import { Twirl as Hamburger } from 'hamburger-react'
import { LuUser } from "react-icons/lu";
import { GoOrganization } from "react-icons/go";
import { LiaHandPeace } from "react-icons/lia";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [openNotification, setOpenNotification] = useState(false)
  const router = useRouter()

  // const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null)

  const dispatch = useDispatch<AppDispatch>();
  const { logoutResponse, isLoggedInUser } = useSelector(
    (state: RootState) => state.auth
  );
  const { isRunning } = useSelector((state: RootState) => state.test)
  const { notification } = useSelector((state: RootState) => state.notifyAuth)

  useEffect(() => {
    let active = true
    if (isLoggedIn) return

    // Public pages do not need to probe protected auth endpoints for guests.
    // OAuth completion still performs its explicit session check on /login.
    if (!getStoredUser()) {
      setIsLoggedIn(false)
      return
    }

    const checkAuth = async () => {
      const data = await checkLoginStatus()
      if (!active) return
      if (!data?.isLoggedIn || !data.user) {
        setIsLoggedIn(false)
        return
      }
      dispatch(setAuthFromStorage({ user: data.user }))
      setIsLoggedIn(true)
    }

    void checkAuth()
    return () => { active = false }
  }, [dispatch, isLoggedIn, isLoggedInUser])

  useEffect(() => {
    if (isLoggedInUser && Object.keys(isLoggedInUser).length > 0) {
      dispatch(getNotification())
    }
  }, [dispatch, isLoggedInUser])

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
      router.push('/login')
    }
  }, [dispatch, logoutResponse, router])

  const hasUnreadNotification = notification?.some(
    (n: any) => n.isRead === false
  );

  const loggedInUser = isLoggedIn && isLoggedInUser

  return (
    <header className="z-50 sticky w-full">
      <div className="relative w-full backdrop-blur">
        <div className="mx-auto items-center flex h-16 max-w-7xl px-10 max-sm:px-5 xl:px-0 justify-between">
          {/* Left */}
          <div className="flex items-center">
            <OrangeTypeLogo.OrangeTypeLogo onClick={() => router.push('/')} className={`w-40 max-sm:hidden h-full cursor-pointer ${isRunning ? 'opacity-50 pointer-events-none' : 'opacity-100'}`} />
            <OrangeTypeLogo.OrangeTypeLogoMobile onClick={() => router.push('/')} className={`w-17 max-sm:block hidden h-full cursor-pointer ${isRunning ? 'opacity-50 pointer-events-none' : 'opacity-100'}`} />
          </div>

          <div className={`text-white/70 text-sm duration-300 ease-in-out ${isRunning ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>

            <Link href="/practice" className="flex items-center gap-1">
              <LiaHandPeace className="text-lg" />
              Practice
            </Link>
          </div>

          {/* Right */}
          <div className="flex items-center text-white/70 gap-4 max-sm:gap-1">
            {loggedInUser ?
              <>
                <div className={`flex max-sm:hidden w-fit gap-3 h-fit duration-300 ease-in-out ${isRunning ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
                  <Link className="text-sm" href="/users-feed">Feed</Link>
                  <span onClick={() => setOpenNotification(true)} className="relative cursor-pointer">
                    <BellIcon className="" />
                    {hasUnreadNotification ? <span className="absolute -top-1 right-0 h-3 w-3 rounded-full bg-error" /> : null}
                  </span>
                  <Link aria-label="Login to your account" href={`${isLoggedInUser?.publicId ? `/user/profile/${isLoggedInUser.publicId}` : '/login'}`} className={`flex items-center gap-2`}>
                    {
                      isLoggedInUser?.role === 'org_admin' ?
                        <GoOrganization className="text-2xl" />
                        :
                        <LuUser className="text-2xl" />
                    }
                    <span className="text-sm">{isLoggedInUser.username}</span>
                  </Link>

                </div>
                <div className="max-sm:block hidden">
                  <Hamburger size={23} color="rgba(255, 255, 255, 0.8)" toggled={openNotification} toggle={setOpenNotification} />
                </div>
              </>
              :
              <span className={`flex items-center gap-3 duration-300 ease-in-out ${isRunning ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
                <Link className="text-sm" href="/users-feed">Feed</Link>
                <Link className="transition-opacity flex items-center gap-3 " aria-label="Login to your account" href='/login'>
                  <LuUser className="h-5 w-5" />
                </Link>
              </span>}
          </div>
        </div>
        <NotificationPanel profileUrl={`/user/profile/${isLoggedInUser?.publicId || ''}`} notification={notification} open={openNotification} onClose={() => setOpenNotification(false)} />

      </div>
    </header >
  );
}
