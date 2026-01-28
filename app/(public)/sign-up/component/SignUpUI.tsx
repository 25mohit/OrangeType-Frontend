'use client'
import React, { useEffect, useState } from 'react'
import ImageSlider from '../../login/component/ImageSlider'
import Link from 'next/link'
import InputField from '@/app/components/Utils/InputField'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { checkUserName, clearAuthState, registerUser, resetRegisterState } from '@/slices/authSlice'
import ButtonField from '@/app/components/Utils/ButtonField'
import { showNotification } from '@/slices/notificationSlice'
import { redirect } from 'next/navigation'
import { useRef } from 'react'
import debounce from 'lodash/debounce'
import UsernameInputField from '@/app/components/Utils/UsernameInputField'
import { encryptData } from '@/lib/encryption.server'
import Lottie from "lottie-react"
import register1 from "@/app/assets/lotties/register1.json";
import register2 from "@/app/assets/lotties/register2.json";
import register3 from "@/app/assets/lotties/register3.json";
import SelectField from '@/app/components/Utils/SelectField'
import { countries } from './countriesList'
import { FaGithub, FaGitlab, FaGoogle } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { signIn } from 'next-auth/react'
import { registerOrganization } from '@/slices/organizationSlice'

type FormErrors = {
    username: boolean
    email: boolean
    mobile: boolean
    password: boolean
    confirmPassword: boolean
    // country: boolean
    termsAndConditions: boolean
    orgName: boolean
}
export const isValidMobile = (mobile: string) =>
    /^\d{10}$/.test(mobile)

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
const SignUpUI = () => {

    const [signUpForm, setSignUpForm] = useState({
        username: '',
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
        country: 'IN',
        type: 'web',
        termsAndConditions: false,
        usertype: 'individual',
        orgName: '',
        address: '',
    })
    const [errors, setErrors] = useState<FormErrors>({
        email: false,
        mobile: false,
        password: false,
        confirmPassword: false,
        username: false,
        termsAndConditions: false,
        orgName: false,

    })

    const [socialLoading, setSocialLoading] = useState<
        "google" | "github" | "facebook" | "gitlab" | "twitter" | null
    >(null)

    const isValidEmail = (email: string) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    const dispatch = useDispatch<AppDispatch>();
    const { isLoading, isError, errorMessage, user, checkUsernameLoading, isValidUserName } = useSelector((state: RootState) => state.auth);
    const { isorganizationLoading, organizationError, organizationRes } = useSelector((state: RootState) => state.organization);

    useEffect(() => {
        if (isValidUserName && Object.keys(isValidUserName).length > 0) {
            if (!isValidUserName.available) {
                dispatch(showNotification({
                    message: 'Username not available',
                    type: "error",
                    placement: "bottomRight",
                }))
            } else {
                dispatch(showNotification({
                    message: 'Username available',
                    type: "success",
                    placement: "bottomRight",
                }))
            }
            // dispatch(resetRegisterState())

        }
        if (errorMessage && errorMessage?.length && errorMessage !== null) {
            dispatch(showNotification({
                message: errorMessage || 'Error',
                type: "error",
                placement: "bottomRight",
            }))
            dispatch(resetRegisterState())
        }
        if (user && Object.keys(user).length > 0 && user.success) {
            dispatch(showNotification({
                message: user.message,
                type: "success",
                placement: "bottomRight",
            }))
            const a = encryptData({ email: signUpForm.email });
            sessionStorage.setItem('b', JSON.stringify(a));
            dispatch(clearAuthState())
            redirect(`/login`)
        }
        if (organizationRes && Object.keys(organizationRes).length > 0 && organizationRes.success) {
            dispatch(showNotification({
                message: organizationRes.message,
                type: "success",
                placement: "bottomRight",
            }))
            const a = encryptData({ email: signUpForm.email });
            sessionStorage.setItem('b', JSON.stringify(a));
            dispatch(clearAuthState())
            redirect(`/login`)
        }
        if (organizationError && organizationError?.length && organizationError !== null) {
            dispatch(showNotification({
                message: organizationError || 'Error',
                type: "error",
                placement: "bottomRight",
            }))
            dispatch(resetRegisterState())
        }
    }, [user, errorMessage, isValidUserName, organizationRes, organizationError])

    console.log("isorganizationLoading", isorganizationLoading, organizationError, organizationRes, errors, isValidUserName, checkUsernameLoading)

    const validateForm = () => {
        const newErrors = {
            email: false,
            mobile: false,
            password: false,
            confirmPassword: false,
            username: false,
            termsAndConditions: false,
            orgName: false,

            // country: false,
        }

        // Username validation
        if (!signUpForm.username || !isValidUserName?.available) {
            newErrors.username = true
        }

        // Email validation
        if (!isValidEmail(signUpForm.email)) {
            newErrors.email = true
        }

        // Mobile validation (only if entered)
        if (signUpForm.mobile && !isValidMobile(signUpForm.mobile)) {
            newErrors.mobile = true
        }

        // Password match
        if (
            !signUpForm.password ||
            signUpForm.password !== signUpForm.confirmPassword
        ) {
            newErrors.password = true
            newErrors.confirmPassword = true
        }

        // ✅ Organization Name required only for organization
        if (signUpForm.usertype === "organization" && !signUpForm.orgName.trim()) {
            newErrors.orgName = true
        }

        setErrors(newErrors)

        // Return overall validity
        return !Object.values(newErrors).some(Boolean)
    }

    const onRegisterHandler = () => {
        const isValid = validateForm()

        if (!isValid) return

        if (!signUpForm.termsAndConditions) {
            setErrors({ ...errors, 'termsAndConditions': true })
            return
        }

        const payload = {
            ...signUpForm,
            mobile: signUpForm.mobile.length ? signUpForm.mobile : undefined,
        }

        console.log("payload", payload)
        // ✅ dispatch based on usertype
        if (signUpForm.usertype === "organization") {
            dispatch(registerOrganization(payload))
        } else {
            dispatch(registerUser(payload))
        }
    }

    const debouncedCheckUsername = useRef(
        debounce((username: string) => {
            if (username.trim().length >= 3) {
                dispatch(checkUserName(username))
            }
        }, 500)
    ).current

    useEffect(() => {
        return () => {
            debouncedCheckUsername.cancel()
        }
    }, [debouncedCheckUsername])

    const onUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setSignUpForm((prev) => ({
            ...prev,
            username: value,
        }))
        debouncedCheckUsername(value)
    }

    const userTypes = [
        { label: 'Individual', value: 'individual' },
        { label: 'Organization', value: 'organization' },
    ]

    const handleSocialLogin = async (
        provider: "google" | "github" | "facebook" | "gitlab" | "twitter"
    ) => {
        try {
            setSocialLoading(provider)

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
        <section className='flex max-md:flex-col max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-6.5rem)] pt-5 text-white max-w-7xl max-lg:flex-col-reverse max-lg:py-10 px-10 max-sm:px-5 xl:px-0 mx-auto gap-18'>
            <div className='w-1/2 flex flex-col justify-center max-lg:w-3/4 max-lg:mx-auto max-md:hidden'>
                <section className="bg-gray-400 rounded-3xl">
                    <ImageSlider slides={slides} />
                </section>
            </div>
            <div className='w-1/2 flex flex-col my-auto h-full justify-center max-lg:w-3/4 max-lg:mx-auto max-md:w-full'>
                <section className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-3xl">Sign up</h1>
                        <p className="text-gray-500">Let's get you all setup so you can access your account.</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        <div className='flex gap-6'>

                            <UsernameInputField className='w-1/2' isValidUserName={isValidUserName} loading={checkUsernameLoading || false} error={errors.username} label="User name" value={signUpForm.username} onChange={onUsernameChange} />
                            <SelectField className='w-1/2' label='User Type' options={userTypes} value={signUpForm.usertype} onChange={(e) => setSignUpForm({ ...signUpForm, 'usertype': e.target.value })} />
                        </div>
                        {
                            signUpForm.usertype === 'organization' && (
                                <div className='flex gap-6'>
                                    <InputField error={errors.orgName} className='w-1/2' label='Organization Name' value={signUpForm.orgName} onChange={(e) => setSignUpForm({ ...signUpForm, 'orgName': e.target.value })} />
                                    <InputField className='w-1/2' label='Address (optional)' value={signUpForm.address} onChange={(e) => setSignUpForm({ ...signUpForm, 'address': e.target.value })} />
                                </div>

                            )
                        }
                        <InputField error={errors.email} label="Email" type="email" value={signUpForm.email} onChange={(e) => setSignUpForm({ ...signUpForm, 'email': e.target.value })} />
                        <div className='flex gap-6 items-center'>
                            <SelectField label='Country' value={signUpForm.country} options={countries} onChange={(e) => setSignUpForm({ ...signUpForm, 'country': e.target.value })} />
                            <InputField className='w-full' error={errors.mobile} label="Mobile (optional)" type="number" min={0} value={signUpForm.mobile} onChange={(e) => setSignUpForm({ ...signUpForm, 'mobile': e.target.value.slice(0, 10) })} />
                        </div>
                        <InputField error={errors.password} label="Password" type="password" value={signUpForm.password} onChange={(e) => setSignUpForm({ ...signUpForm, 'password': e.target.value })} />
                        <InputField error={errors.confirmPassword} label="Confirm Password" type="password" value={signUpForm.confirmPassword} onChange={(e) => setSignUpForm({ ...signUpForm, 'confirmPassword': e.target.value })} />
                        <div className="flex flex-col w-full justify-between text-[14px]">
                            <div className="flex gap-2 items-center">
                                <input checked={signUpForm.termsAndConditions} onChange={(e) => setSignUpForm({ ...signUpForm, 'termsAndConditions': e.target.checked })} type="checkbox" name="terms-and-conditions" id="terms-and-conditions" />
                                <label htmlFor="terms-and-conditions">I agree to all the <Link className='text-primary' href="/terms-&-conditions">Terms</Link> and <Link className='text-primary' href="privacy-policy">Privacy Policy</Link></label>
                            </div>
                            {errors.termsAndConditions && <span className="text-error text-xs">Please agree to the terms and conditions</span>}
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <ButtonField disabled={isLoading || isorganizationLoading} loading={isLoading || isorganizationLoading} className='w-full' onClick={onRegisterHandler} label='Create account' />
                        <span className="text-[14px] font-semibold text-gray-200">Already have an account? <Link href="login" className="text-primary">Login</Link></span>
                    </div>
                    <div className="flex my-4 whitespace-nowrap items-center gap-2 text-gray-500 text-sm">
                        <span className="w-full h-[0.1px] bg-gray-700" />Or sign up with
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
        </section>
    )
}

export default SignUpUI