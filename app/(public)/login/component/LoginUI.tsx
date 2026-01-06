'use client'
import InputField from "@/app/components/Utils/InputField"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { clearAuthState, loginUser, socialMediaLogin } from "@/slices/authSlice"
import { showNotification } from "@/slices/notificationSlice"
import { redirect } from 'next/navigation'
import ButtonField from "@/app/components/Utils/ButtonField"
import { decryptData } from "@/lib/encryption.server"
import { signIn, useSession, signOut } from "next-auth/react"
import Lottie from "lottie-react"
import signin1 from "@/app/assets/lotties/signin1.json";
import signin2 from "@/app/assets/lotties/signin2.json";
import signin3 from "@/app/assets/lotties/signin3.json";
import ImageSlider from "./ImageSlider"
import { FaFacebookF, FaGithub, FaGitlab, FaGoogle } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { Tooltip } from "antd"
import { hideLoader, showLoader } from "@/slices/uiSlice"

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
  const [socialLoading, setSocialLoading] = useState<
    "google" | "github" | "facebook" | "gitlab" | "twitter" | null
  >(null)
  const { data: session, status } = useSession()

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, isError, errorMessage, user, socialRes, socialErr, socialLoading: socLoading } = useSelector((state: RootState) => state.auth);

  const getPlatform = () => {
    if (typeof window === 'undefined') return 'web'
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
      ? 'mob'
      : 'web'
  }
  console.log('socLoading', socLoading, socialRes, user);

  useEffect(() => {
    if (socLoading) {
      dispatch(showLoader())
    } else {
      dispatch(hideLoader())
    }
  }, [socLoading])

  useEffect(() => {
    if (session && Object.keys(session).length > 0 && session.expires !== null) {
      const platform = getPlatform()
      const baseProvider = session.user?.provider // google / github / etc

      const payload = {
        email: session?.user?.email,
        provider: baseProvider ? `${baseProvider}-${platform}` : platform,
        name: session?.user?.name,
        avatar: null,
        providerId: session?.user?.providerId,
        //  provider, providerId, name 
      }
      dispatch(socialMediaLogin({ payload }))
    }

    // signOut()

  }, [session, status])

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
      }))
      dispatch(clearAuthState())
    }
    if (socialErr && socialErr?.length && socialErr !== null) {
      dispatch(showNotification({
        message: socialErr || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
      signOut({ redirect: false })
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
    if (socialRes && Object.keys(socialRes).length > 0) {
      dispatch(showNotification({
        message: socialRes.message,
        type: "success",
        placement: "bottomRight",
      }))
      // dispatch(clearAuthState())
      redirect('/')
    }

  }, [user, errorMessage, socialErr, socialRes])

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


  const handleSocialLogin = async (
    provider: "google" | "github" | "facebook" | "gitlab" | "twitter"
  ) => {
    try {
      setSocialLoading(provider)
      const platform = getPlatform()

      await signIn(provider, {
        redirect: false, // 🔑 prevents auto redirect
      })
    } catch (err) {
      dispatch(
        showNotification({
          message: "Social login failed",
          type: "error",
          placement: "bottomRight",
        })
      )
    } finally {
      setSocialLoading(null)
    }
  }

  return (
    <section className='flex max-md:flex-col max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-6.5rem)] pt-5 text-white max-w-7xl max-lg:flex-col max-lg:py-10 px-10 max-sm:px-5 xl:px-0 mx-auto gap-18'>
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
          <div className="flex my-4 whitespace-nowrap items-center gap-2 text-gray-500 text-sm">
            <span className="w-full h-[0.1px] bg-gray-700" />Or login with
            <span className="w-full h-[0.1px] bg-gray-700" />
          </div>
          <div className="flex w-full items-center gap-3">
            {/* <Tooltip color="orange" title="Login with Google" placement="top"> */}
            <div onClick={() => handleSocialLogin('google')} className={`hover:text-primary ${socialLoading === 'google' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
              <FaGoogle />
            </div>
            {/* </Tooltip> */}
            {/* <Tooltip color="orange" title="Login with Github" placement="top"> */}
            <div onClick={() => signIn('github')} className={`hover:text-primary ${socialLoading === 'github' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
              <FaGithub />
            </div>
            {/* </Tooltip> */}
            {/* <Tooltip color="orange" title="Login with Gitlab" placement="top"> */}
            <div onClick={() => signIn('gitlab')} className={`hover:text-primary ${socialLoading === 'gitlab' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
              <FaGitlab />
            </div>
            {/* </Tooltip> */}
            {/* <Tooltip color="orange" title="Login with X" placement="top"> */}
            <div onClick={() => signIn('twitter')} className={`hover:text-primary ${socialLoading === 'twitter' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
              <FaXTwitter />
            </div>
            {/* </Tooltip> */}
          </div>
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