'use client'
import InputField from "@/app/components/Utils/InputField"
import { useEffect, useState } from "react"
import ImageSlider from "../../login/component/ImageSlider"
import { useParams } from 'next/navigation'
import { decryptData } from "@/lib/encryption.server"
import Lottie from "lottie-react";
import notFountJson from "@/app/assets/lotties/not-found.json";
import ButtonField from "@/app/components/Utils/ButtonField"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { clearAuthState, resetPassword } from "@/slices/authSlice"
import { showNotification } from "@/slices/notificationSlice"
import { redirect } from 'next/navigation'
import register1 from "@/app/assets/lotties/register1.json";
import register2 from "@/app/assets/lotties/register2.json";
import register3 from "@/app/assets/lotties/register3.json";

const slides = [
    {
        id: 2,
        asset: <Lottie
            animationData={register3}
            loop
            autoplay
            className="w-250 h-250"
        />
    },
    {
        id: 3,
        asset: <Lottie
            animationData={register2}
            loop
            autoplay
            className="w-100 h-100"
        />
    },
    {
        id: 4,
        asset: <Lottie
            animationData={register1}
            loop
            autoplay
            className="w-100 h-100"
        />
    },
    {
        id: 5,
        asset: <Lottie
            animationData={register3}
            loop
            autoplay
            className="w-100 h-100"
        />
    },
]

const SetPassword = () => {

    const [isValid, setIsValid] = useState(false)
    const [validToken, setValidToken] = useState('')
    const [checking, setChecking] = useState(true)

    const params = useParams();
    const token = params.secureToken as string;

    useEffect(() => {
        if (!token) {
            setIsValid(false)
            setChecking(false)
            return
        }
        if (token) {
            try {
                const decodedStr = decodeURIComponent(token);
                const data = JSON.parse(decodedStr);

                const dec = decryptData(data) as { valid: any; hashedToken: string } // This now returns T | null

                if (dec && dec.valid) {
                    setValidToken(dec.hashedToken);
                    setIsValid(true);
                } else {
                    setIsValid(false); // Link is invalid or tampered
                }
            } catch (err) {
                setIsValid(false);
            } finally {
                setChecking(false) // ✅ validation finished
            }
        }
    }, [token]);

    const [signInForm, setSignInForm] = useState({
        password: '',
        rePassword: '',
    })
    const [errors, setErrors] = useState<{
        password?: string
        rePassword?: string
    }>({})

    const dispatch = useDispatch<AppDispatch>();
    const { resetLoading, resetRes, resetErr } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if(errors && Object.values(errors).some(Boolean)) {
            dispatch(showNotification({
                message: errors.password || 'Please fix the error',
                type: "error",
                placement: "bottomRight",
            }))
        }
    },[errors])

    useEffect(() => {
        if (resetErr && resetErr?.length && resetErr !== null) {
            dispatch(showNotification({
                message: resetErr || 'Error',
                type: "error",
                placement: "bottomRight",
            }))
            dispatch(clearAuthState())
        }
        if (resetRes && Object.keys(resetRes).length > 0) {
            dispatch(showNotification({
                message: resetRes.message,
                type: "success",
                placement: "bottomRight",
            }))
            redirect('/login')

        }
        setSignInForm({ password: '', rePassword: '' })
    }, [resetRes, resetErr])

    const validateForm = () => {
        const newErrors: typeof errors = {}

        if (!signInForm.password.trim()) {
            newErrors.password = 'Password is required'
        } else if (signInForm.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters'
        } else if (
            !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(signInForm.password)
        ) {
            newErrors.password =
                'Password must contain uppercase, lowercase & number'
        }

        if (!signInForm.rePassword.trim()) {
            newErrors.rePassword = 'Please re-enter password'
        } else if (signInForm.password !== signInForm.rePassword) {
            newErrors.rePassword = 'Passwords do not match'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const onClickHandler = () => {
        const isValid = validateForm()
        if (!isValid) return

        dispatch(resetPassword({ password: signInForm.password, token: validToken }))
    }
    if (checking) {
        return (
            <div className="h-140 flex items-center justify-center text-gray-400">
                Validating link...
            </div>
        )
    }

    if (isValid) {
        return (
            <section className='flex max-md:flex-col max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-8.5rem)] w-full pt-5 text-white max-w-7xl max-lg:flex-col max-lg:py-10 px-10 max-sm:px-5 xl:px-0 mx-auto gap-18'>
                <div className='w-1/2 flex flex-col max-md:my-auto justify-center max-lg:w-3/4 max-lg:mx-auto max-md:w-full'>
                    <section className="flex flex-col gap-6">
                        <div className="flex flex-col gap-4">
                            <h1 className="text-3xl">Set a password</h1>
                            <p className="text-gray-500">Your previous password has been reseted. Please set a new password for your account.</p>
                        </div>
                        <div className="flex flex-col gap-6">
                            <InputField label="Create Password" type="password"
                                value={signInForm.password}
                                onChange={(e) => {
                                    setSignInForm({ ...signInForm, password: e.target.value })
                                    setErrors((prev) => ({ ...prev, password: '' }))
                                }} />
                            <InputField label="Re-enter Password" type="password"
                                value={signInForm.rePassword}
                                onChange={(e) => {
                                    setSignInForm({ ...signInForm, rePassword: e.target.value })
                                    setErrors((prev) => ({ ...prev, rePassword: '' }))
                                }} />
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <ButtonField loading={resetLoading}
                                disabled={
                                    !signInForm.password ||
                                    !signInForm.rePassword ||
                                    signInForm.password !== signInForm.rePassword
                                } onClick={onClickHandler} label="Set password" className="w-full" />
                            <ButtonField outlined onClick={() => redirect('/login')} label="Back to login" className="w-full" />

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
    } else {
        return (
            <div className="max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-6.5rem)] flex flex-col items-center justify-center">
                <Lottie
                    animationData={notFountJson}
                    loop
                    autoplay
                    className="w-200"
                />
                <h1 className="text-gray-300 select-none text-2xl font-bold">Not allowed to Perform this Action</h1>
            </div>
        )
    }
}

export default SetPassword