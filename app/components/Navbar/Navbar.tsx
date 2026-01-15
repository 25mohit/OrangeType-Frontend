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

  // useEffect(() => {
  //   if (openNotification) {
  //     document.body.style.overflowX = 'hidden';
  //   } else {
  //     document.body.style.overflowX = '';
  //   }

  //   return () => {
  //     document.body.style.overflowX = '';
  //   };
  // }, [openNotification]);
  
  console.log('isLoggedInUser', isLoggedInUser)
  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <div className="relative w-full backdrop-blur">
          <div className="mx-auto items-center flex h-16 max-w-7xl px-10 max-sm:px-5 xl:px-0 justify-between">
            {/* Left */}
            <div className="flex h-fit items-center">
              <OrangeTypeLogo onClick={() => redirect('/')} className={`w-40 h-fit cursor-pointer ${isRunning ? 'opacity-50 pointer-events-none' : 'opacity-100'}`} />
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
              <div className={`flex w-fit ${isLoggedInUser?.username?.length > 15 ? 'items-start mt-2' : 'items-center'} gap-5 max-sm:gap-1 h-fit max-sm:pt-1.5 transition-opacity duration-300 ease-in-out ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>

                <span onClick={() => setOpenNotification(true)} className="relative cursor-pointer">
                  <BellIcon className=""/>
                  {hasUnreadNotification ? <span className="absolute -top-1 right-0 h-3 w-3 rounded-full bg-error" /> : null}
                </span>
                <Link href={`${isLoggedInUser?.publicId ? `/user/profile/${isLoggedInUser.publicId}` : '/login'}`} className={`flex ${isLoggedInUser?.username?.length > 15 ? 'max-sm:flex-col ' : ''} items-center gap-2 text-white/70`}>
                  <UserIcon />
                  <span className={`text-sm ${isLoggedInUser?.username?.length > 15 ? 'max-sm:text-[12px]' : ''}`}>{isLoggedInUser.username}</span>
                </Link>

              </div> :
              <Link className={`transition-opacity flex items-center duration-300 ease-in-out ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`} href='/login'>
                {/* <button
                  onClick={() => setOpenNotification(true)}
                  className="text-white"
                >
                  <BellIcon className="h-5 w-5" />

                  <span className="h-4 w-4 bg-orange-500 rounded-full" >N</span>
                </button> */}
                {/* <BellIcon className="h-5 w-5" /> */}
                <UserIcon className="h-5 w-5" />
              </Link>}

          </div>
          <NotificationPanel notification={notification} open={openNotification} onClose={() => setOpenNotification(false)} />

        </div>
      </header >
    </>
  );
}
