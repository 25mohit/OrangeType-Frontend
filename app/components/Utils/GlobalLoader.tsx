'use client'

import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import Lottie from 'lottie-react'
import MainLoading from '@/app/Layout/MainLoading'

const GlobalLoader = () => {
    const isLoading = useSelector(
        (state: RootState) => state.ui.globalLoading
    )

    if (!isLoading) return null

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="w-32 h-32">
                <MainLoading />
                {/* <Lottie animationData={loaderAnimation} loop autoplay /> */}
            </div>
        </div>
    )
}

export default GlobalLoader
