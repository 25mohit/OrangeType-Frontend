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
import Lottie from "lottie-react"
import signin1 from "@/app/assets/lotties/signin1.json";
import signin2 from "@/app/assets/lotties/signin2.json";
import signin3 from "@/app/assets/lotties/signin3.json";
import ImageSlider from "./ImageSlider"
import axiosInstance from '@/lib/axios'
import SocialLoginSection from '@/app/components/SocialLoginSection'
import { checkLoginStatus } from '@/lib/function'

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
  const [needsVerification, setNeedsVerification] = useState(false)
  const [resendingVerification, setResendingVerification] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)


  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, errorMessage, user } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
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
    const params = new URLSearchParams(window.location.search)
    const oauthError = params.get('oauth_error')
    const oauthSuccess = params.get('oauth') === 'success'
    if (!oauthError && !oauthSuccess) return

    window.history.replaceState({}, '', window.location.pathname)
    if (oauthError) {
      const messages: Record<string, string> = {
        account_link_required: 'An account already uses this email. Sign in with its existing method first.',
        account_disabled: 'This account is disabled.',
        oauth_cancelled: 'Social sign-in was cancelled.',
        verified_email_required: 'The provider did not supply a verified email address.',
        expired_oauth_state: 'Social sign-in expired. Please try again.',
        invalid_oauth_state: 'Social sign-in could not be verified. Please try again.',
        account_not_found: 'No account is connected to that provider. Use Sign up first.',
        oauth_conflict: 'The account was created by another request. Please try signing in again.',
      }
      dispatch(showNotification({
        message: messages[oauthError] || 'Social sign-in failed. Please try again.',
        type: 'error',
        placement: 'bottomRight',
      }))
      return
    }

    checkLoginStatus()
      .then((session) => {
        if (!session?.isLoggedIn || !session.user) throw new Error('Session could not be loaded')
        dispatch(showNotification({
          message: 'Login successful',
          type: 'success',
          placement: 'bottomRight',
        }))
        window.location.assign('/')
      })
      .catch(() => {
        dispatch(showNotification({
          message: 'Social sign-in completed, but the session could not be loaded.',
          type: 'error',
          placement: 'bottomRight',
        }))
      })
  }, [dispatch])

  useEffect(() => {
    if (errorMessage && errorMessage?.length && errorMessage !== null) {
      setNeedsVerification(errorMessage.toLowerCase().includes('verify your email'))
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


  }, [dispatch, user, errorMessage])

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

    dispatch(loginUser({ ...signInForm, rememberMe }))
    sessionStorage.removeItem('b');
  }

  const resendVerification = async () => {
    if (!isValidEmail(signInForm.email)) {
      setErrors((current) => ({ ...current, email: true }))
      return
    }
    setResendingVerification(true)
    try {
      const response = await axiosInstance.post('/api/auth/resend-verification', { email: signInForm.email })
      dispatch(showNotification({
        message: response.data?.message || 'Verification email requested',
        type: 'success',
        placement: 'bottomRight',
      }))
    } catch (error: any) {
      dispatch(showNotification({
        message: error.response?.data?.message || 'Unable to resend verification email',
        type: 'error',
        placement: 'bottomRight',
      }))
    } finally {
      setResendingVerification(false)
    }
  }


  return (
    <section className='flex w-full max-md:flex-col max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-8.5rem)] pt-5 text-white max-w-7xl max-lg:flex-col max-lg:py-10 px-10 max-sm:px-5 xl:px-0 mx-auto gap-18'>
      <div className='w-1/2 flex flex-col max-md:my-auto justify-center max-lg:w-3/4 max-lg:mx-auto max-md:w-full'>
        <form className="flex flex-col gap-6" onSubmit={(event) => {
          event.preventDefault()
          onClickHandler()
        }}>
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
                <input
                  type="checkbox"
                  id="remember-me"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                />
                <label htmlFor="remember-me">Remember me</label>
              </div>
              <Link href='forgot-password' className="text-error">Forgot Password</Link>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
            <ButtonField type="submit" loading={isLoading} className="w-full" label="Login" />
            {needsVerification && (
              <ButtonField outlined loading={resendingVerification} onClick={resendVerification} className="w-full" label="Resend verification email" />
            )}

            <span className="text-[14px] font-semibold text-gray-200">Don't have an account? <Link href="sign-up" className="text-primary">Sign up</Link></span>
          </div>
          <SocialLoginSection intent="login" rememberMe={rememberMe} />
        </form>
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
