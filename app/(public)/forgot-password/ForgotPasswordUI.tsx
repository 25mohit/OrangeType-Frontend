'use client'
import InputField from "@/app/components/Utils/InputField"
import { useEffect, useState } from "react"
import ImageSlider from "../login/component/ImageSlider"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/store/store"
import { clearAuthState, forgotPassword } from "@/slices/authSlice"
import ButtonField from "@/app/components/Utils/ButtonField"
import { showNotification } from "@/slices/notificationSlice"
import Lottie from "lottie-react"
import password4 from "@/app/assets/lotties/password4.json";
import password3 from "@/app/assets/lotties/password3.json";
import password2 from "@/app/assets/lotties/password2.json";
import password1 from "@/app/assets/lotties/password1.json";
import { redirect } from "next/navigation";
const slides = [
    {
        id: 1,
        asset: <Lottie
            animationData={password1}
            loop
            autoplay
            className="w-100 h-100"
        />
    },
    {
        id: 2,
        asset: <Lottie
            animationData={password2}
            loop
            autoplay
            className="w-100 h-100"
        />
    },
    {
        id: 3,
        asset: <Lottie
            animationData={password3}
            loop
            autoplay
            className="w-100 h-100"
        />
    },
    {
        id: 4,
        asset: <Lottie
            animationData={password4}
            loop
            autoplay
            className="w-100 h-100"
        />
    },
]

const ForgotPasswordUI = () => {

    const [signInForm, setSignInForm] = useState({
        email: '',
    })

    const dispatch = useDispatch<AppDispatch>();
    const { forgotLoading, forgotRes, forgotErr } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (forgotRes && Object.keys(forgotRes).length > 0) {
            if (!forgotRes.success) {
                dispatch(showNotification({
                    message: forgotRes.message || 'Error',
                    type: "error",
                    placement: "bottomRight",
                }))
            } else {
                dispatch(showNotification({
                    message: forgotRes.message || 'Success',
                    type: "success",
                    placement: "bottomRight",
                }))
            }
            dispatch(clearAuthState())
        }
        if (forgotErr && forgotErr?.length && forgotErr !== null) {
            dispatch(showNotification({
                message: forgotErr || 'Error',
                type: "error",
                placement: "bottomRight",
            }))
            dispatch(clearAuthState())
        }

    }, [forgotErr, forgotRes])

    const handleSubmit = () => {
        // (Optional) validate email here
        dispatch(forgotPassword({ email: signInForm.email }));
    }
    
    return (
        <section className='flex w-full pt-5 max-md:flex-col max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-8.5rem)] text-white max-w-7xl mx-auto max-lg:flex-col max-lg:py-10 px-10 max-sm:px-5 xl:px-0 gap-18'>
            <div className='w-1/2 flex flex-col max-md:my-auto justify-center max-lg:w-3/4 max-lg:mx-auto max-md:w-full'>
                <section className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-3xl">Forgot your password?</h1>
                        <p className="text-gray-500">Don't worry, happens to all of us. Enter your email below to recover your password</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        <InputField label="Email"
                            value={signInForm.email}
                            onChange={(e) => setSignInForm({ ...signInForm, 'email': e.target.value })} />
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <ButtonField loading={forgotLoading} onClick={handleSubmit} label="Submit" className="w-full" />
                        <ButtonField outlined onClick={() => redirect('/login')} label="Back to login" className="w-full" />
                    </div>
                    {/* <div className="flex my-4 whitespace-nowrap items-center gap-2 text-gray-500 text-sm">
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
                    </div> */}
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

export default ForgotPasswordUI