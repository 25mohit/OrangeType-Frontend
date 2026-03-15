"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import {
  UserIcon,
} from "./icons";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { logout, logoutUser, setAuthFromStorage } from "@/slices/authSlice";
import { showNotification } from "@/slices/notificationSlice";
import { redirect } from "next/navigation";
import { checkLoginStatus, isJwtExpired, LoggedInUser } from "@/lib/function";
import { BellIcon, OrangeTypeLogo } from "@/app/icons";
import NotificationPanel from "./components/NotificationPanel";
import { getNotification } from "@/slices/notificationAuth";
import { Twirl as Hamburger } from 'hamburger-react'
import { LuType, LuUser } from "react-icons/lu";
import { GoOrganization } from "react-icons/go";
import { LiaHandPeace } from "react-icons/lia";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [openNotification, setOpenNotification] = useState(false)

  // const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null)

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, isError, errorMessage, logoutResponse, isLoggedInUser } = useSelector(
    (state: RootState) => state.auth
  );
  const { isRunning } = useSelector((state: RootState) => state.test)
  const { notification } = useSelector((state: RootState) => state.notifyAuth)

  const checkAuth = async () => {
    const data = await checkLoginStatus()
    // ✅ HANDLE NULL FIRST

    if (!data) {
      setIsLoggedIn(false)
      return
    }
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

  useEffect(() => {

    !isLoggedIn && checkAuth()
  }, [isLoggedInUser, isLoggedIn])

  useEffect(() => {
    if (isLoggedInUser && Object.keys(isLoggedInUser).length > 0) {
      dispatch(getNotification())
    }
  }, [isLoggedInUser])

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

  const hasUnreadNotification = notification?.some(
    (n: any) => n.isRead === false
  );

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <div className="relative w-full backdrop-blur">
          <div className="mx-auto items-center flex h-16 max-w-7xl px-10 max-sm:px-5 xl:px-0 justify-between">
            {/* Left */}
            <div className="flex items-center">
              <OrangeTypeLogo onClick={() => redirect('/')} className={`w-40 h-full cursor-pointer ${isRunning ? 'opacity-50 pointer-events-none' : 'opacity-100'}`} />
            </div>

            <div className={`text-white text-sm duration-300 ease-in-out ${isRunning ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>

              <Link href="/practice" className="flex items-center gap-1"><LiaHandPeace className="text-lg" />
                Practice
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
            <div className="flex items-center text-white/70 gap-4 max-sm:gap-1">

              {(isLoggedIn && isLoggedInUser) ?
                <>
                  <div className={`flex max-sm:hidden w-fit gap-3 h-fit duration-300 ease-in-out ${isRunning ? 'opacity-30 pointer-events-none' : 'opacity-100'}`}>
                    <Link className="text-sm" href="/users-feed">feed</Link>
                    <span onClick={() => setOpenNotification(true)} className="relative cursor-pointer">
                      <BellIcon className="" />
                      {hasUnreadNotification ? <span className="absolute -top-1 right-0 h-3 w-3 rounded-full bg-error" /> : null}
                    </span>
                    <Link href={`${isLoggedInUser?.publicId ? `/user/profile/${isLoggedInUser.publicId}` : '/login'}`} className={`flex items-center gap-2`}>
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
                <Link className={`transition-opacity flex text-white items-center gap-3 duration-300 ease-in-out ${isRunning ? 'opacity-30 pointer-events-none' : 'opacity-100'}`} href='/login'>
                  {/* {
                  isLoggedInUser?.role === 'org_admin' ?
                    <GoOrganization className="text-2xl" />
                    : */}
                  <Link className="text-sm" href="/users-feed">feed</Link>
                  <LuUser className="h-5 w-5" />
                  {/* } */}
                </Link>}
            </div>
          </div>
          <NotificationPanel profileUrl={`/user/profile/${isLoggedInUser?.publicId || ''}`} notification={notification} open={openNotification} onClose={() => setOpenNotification(false)} />

        </div>
      </header >
    </>
  );
}
