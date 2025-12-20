'use client'
import InputField from "@/app/components/Utils/InputField"
import { AppleLogo, FacebookLogo, GoogleIcon } from "@/app/icons"
import { useState } from "react"
import ImageSlider from "../login/component/ImageSlider"

const SetPassword = () => {

    const [signInForm, setSignInForm] = useState({
        password: '',
        rePassword: '',
    })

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

    return (
        <section className='flex pt-5 text-white max-w-7xl mx-auto gap-18'>
            <div className='w-1/2 flex flex-col justify-center'>
                <section className="flex flex-col gap-6">
                    <div className="flex flex-col gap-4">
                        <h1 className="text-3xl">Set a password</h1>
                        <p className="text-gray-500">Your previous password has been reseted. Please set a new password for your account.</p>
                    </div>
                    <div className="flex flex-col gap-6">
                        <InputField label="Create Password"
                            value={signInForm.password}
                            onChange={(e) => setSignInForm({ ...signInForm, 'password': e.target.value })} />
                        <InputField label="Re-enter Password"
                            value={signInForm.rePassword}
                            onChange={(e) => setSignInForm({ ...signInForm, 'rePassword': e.target.value })} />
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <button className='h-11 w-full justify-center bg-primary rounded-[8px] gap-[8px] flex cursor-pointer shadow-lg font-[500] items-center'>Set password</button>
                    </div>
                    <div className="flex my-4 whitespace-nowrap items-center gap-2 text-gray-500 text-sm">
                        <span className="w-full h-[0.1px] bg-gray-700" />Or login with
                        <span className="w-full h-[0.1px] bg-gray-700" />
                    </div>
                    <div className="flex w-full items-center gap-3">
                        <div className="flex-1 justify-center flex rounded-[8px] h-11 items-center cursor-pointer border-gray-500 border">
                            <GoogleIcon />
                        </div>
                        <div className="flex-1 justify-center flex rounded-[8px] h-11 items-center cursor-pointer border-gray-500 border">
                            <FacebookLogo />
                        </div>
                        <div className="flex-1 justify-center flex rounded-[8px] h-11 items-center cursor-pointer border-gray-500 border">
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
}

export default SetPassword