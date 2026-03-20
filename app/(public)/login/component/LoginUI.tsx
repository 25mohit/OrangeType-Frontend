'use client'
import InputField from "@/app/components/Utils/InputField"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { clearAuthState, loginUser } from "@/slices/authSlice"
import { showNotification } from "@/slices/notificationSlice"
import { redirect } from 'next/navigation'
import ButtonField from "@/app/components/Utils/ButtonField"
import { decryptData } from "@/lib/encryption.server"
import { signOut } from "next-auth/react"
import Lottie from "lottie-react"
import signin1 from "@/app/assets/lotties/signin1.json";
import signin2 from "@/app/assets/lotties/signin2.json";
import signin3 from "@/app/assets/lotties/signin3.json";
import ImageSlider from "./ImageSlider"
import SocialLoginSection from "@/app/components/SocialLoginSection"

const slides = [
  {
    id: 2,
    asset: <Lottie
      animationData={signin1}
      loop
      autoplay
      className="w-100 h-100"
    />
  },
  {
    id: 3,
    asset: <Lottie
      animationData={signin2}
      loop
      autoplay
      className="w-100 h-100"
    />
  },
  {
    id: 4,
    asset: <Lottie
      animationData={signin3}
      loop
      autoplay
      className="w-100 h-100"
    />
  },
  {
    id: 5,
    asset: <Lottie
      animationData={signin1}
      loop
      autoplay
      className="w-100 h-100"
    />
  },
]

type LoginErrors = {
  email: boolean
  password: boolean
}
type DecryptedLoginData = {
  email: string
}

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const LoginUI = () => {
  const [signInForm, setSignInForm] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState<LoginErrors>({
    email: false,
    password: false,
  })


  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, isError, errorMessage, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    signOut({ redirect: false })
    const a = sessionStorage.getItem('b');
    if (!a) return

    const encryptedPayload = JSON.parse(a) as {
      e: string
      i: string
      a: string
    }

    const d = decryptData<DecryptedLoginData>(encryptedPayload)

    if (d?.email) {
      setSignInForm((prev) => ({ ...prev, email: d.email }))
      sessionStorage.removeItem('b');
    }
  }, [])

  useEffect(() => {
    if (errorMessage && errorMessage?.length && errorMessage !== null) {
      dispatch(showNotification({
        message: errorMessage || 'Error',
        type: "error",
        placement: "bottomRight",
        duration: 20
      }))
      dispatch(clearAuthState())
    }

    if (user && Object.keys(user).length > 0) {
      dispatch(showNotification({
        message: user.message,
        type: "success",
        placement: "bottomRight",
      }))
      // dispatch(clearAuthState())
      redirect('/')
    }


  }, [user, errorMessage])

  const validateLoginForm = () => {
    const newErrors: LoginErrors = {
      email: false,
      password: false,
    }

    if (!isValidEmail(signInForm.email)) {
      newErrors.email = true
    }

    if (!signInForm.password) {
      newErrors.password = true
    }

    setErrors(newErrors)

    return !Object.values(newErrors).some(Boolean)
  }

  const onClickHandler = () => {
    const isValid = validateLoginForm()
    if (!isValid) return

    dispatch(loginUser(signInForm))
    sessionStorage.removeItem('b');
  }


  return (
    <section className='flex w-full max-md:flex-col max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-8.5rem)] pt-5 text-white max-w-7xl max-lg:flex-col max-lg:py-10 px-10 max-sm:px-5 xl:px-0 mx-auto gap-18'>
      <div className='w-1/2 flex flex-col max-md:my-auto justify-center max-lg:w-3/4 max-lg:mx-auto max-md:w-full'>
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-3xl">Login</h1>
            <p className="text-gray-500">Login to access your Orange account</p>
          </div>
          <div className="flex flex-col gap-6">
            <InputField label="Email"
              value={signInForm.email} error={errors.email}
              onChange={(e) => setSignInForm({ ...signInForm, 'email': e.target.value })} />
            <InputField label="Password" type="password"
              value={signInForm.password} error={errors.password}
              onChange={(e) => setSignInForm({ ...signInForm, 'password': e.target.value })} />
            <div className="flex items-center justify-between text-[14px]">
              <div className="flex gap-2 items-center">
                <input type="checkbox" name="" id="" />
                <span>Remember me</span>
              </div>
              <Link href='forgot-password' className="text-error">Forgot Password</Link>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <ButtonField loading={isLoading} onClick={onClickHandler} className="w-full" label="Login" />

            <span className="text-[14px] font-semibold text-gray-200">Don't have an account? <Link href="sign-up" className="text-primary">Sign up</Link></span>
          </div>
          <SocialLoginSection label="login"/>
        </section>
      </div>
      <div className='w-1/2 flex flex-col justify-center max-lg:w-3/4 max-lg:mx-auto max-md:hidden'>
        <section className="rounded-3xl">
          <ImageSlider slides={slides} />
        </section>
      </div>
    </section>
  )
}

export default LoginUI