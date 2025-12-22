'use client'
import InputField from "@/app/components/Utils/InputField"
import { AppleLogo, FacebookLogo, GoogleIcon } from "@/app/icons"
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

const slides = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=900',
        alt: 'Hacker using laptop in dark environment',
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=900',
        alt: 'Cybersecurity and hacking concept',
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=900',
        alt: 'Code and hacking screen',
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1548092372-0d1bd40894a3?q=80&w=900',
        alt: 'Anonymous hacker and cyber attack concept',
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?q=80&w=900',
        alt: 'Dark cybersecurity workspace',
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

                console.log("4a5sd54asd", dec);

                if (dec && dec.valid) {
                    setValidToken(dec.hashedToken);
                    setIsValid(true);
                } else {
                    setIsValid(false); // Link is invalid or tampered
                }
            } catch (err) {
                console.error("Parsing error", err);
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
            <section className='flex pt-5 text-white max-w-7xl mx-auto gap-18'>
                <div className='w-1/2 flex flex-col justify-center'>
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
                                    setErrors((prev) => ({ ...prev, password: undefined }))
                                }} />
                            <InputField label="Re-enter Password" type="password"
                                value={signInForm.rePassword}
                                onChange={(e) => {
                                    setSignInForm({ ...signInForm, rePassword: e.target.value })
                                    setErrors((prev) => ({ ...prev, rePassword: undefined }))
                                }} />
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <ButtonField loading={resetLoading}
                                disabled={
                                    !signInForm.password ||
                                    !signInForm.rePassword ||
                                    signInForm.password !== signInForm.rePassword
                                } onClick={onClickHandler} label="Set password" className="w-full" />
                        </div>
                        <div className="flex my-4 whitespace-nowrap items-center gap-2 text-gray-500 text-sm">
                            <span className="w-full h-[0.1px] bg-gray-700" />Or login with
                            <span className="w-full h-[0.1px] bg-gray-700" />
                        </div>
                        <div className="flex w-full items-center gap-3">
                            <div className="flex-1 justify-center flex rounded-lg h-11 items-center cursor-pointer border-gray-500 border">
                                <GoogleIcon />
                            </div>
                            <div className="flex-1 justify-center flex rounded-lg h-11 items-center cursor-pointer border-gray-500 border">
                                <FacebookLogo />
                            </div>
                            <div className="flex-1 justify-center flex rounded-lg h-11 items-center cursor-pointer border-gray-500 border">
                                <AppleLogo />
                            </div>
                        </div>
                    </section>
                </div>
                <div className='w-1/2'>
                    <section className="rounded-3xl">
                        <ImageSlider slides={slides} />
                    </section>
                </div>
            </section>
        )
    } else {
        return (
            <div className="h-140 my-10 flex flex-col items-center justify-center">
                <Lottie
                    animationData={notFountJson}
                    loop
                    autoplay
                    className="w-200 h-200"
                />
                <h1 className="text-gray-300 -mt-20 mb-20 select-none text-3xl font-bold">Not allowed to Perform this Action</h1>
            </div>
        )
    }
}

export default SetPassword