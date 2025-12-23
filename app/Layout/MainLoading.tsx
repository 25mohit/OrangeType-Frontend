'use client'
import React from 'react'
import handLoading from "@/app/assets/lotties/hand-loading.json";
import Lottie from 'lottie-react';

const MainLoading = () => {
    return (
        <section className='flex items-center justify-center z-10000 fixed top-0 left-0 w-screen h-screen'>
            <Lottie
                animationData={handLoading}
                loop
                autoplay
                className="w-100 h-100"
            />
        </section>
    )
}

export default MainLoading