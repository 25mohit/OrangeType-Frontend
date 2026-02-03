'use client'
import Lottie from "lottie-react"
import lottieUnsubscribed from "@/app/assets/lotties/sad-dragon.json"

const Unsubscribed = () => {
  return (
    <div className='flex max-md:flex-col max-md:min-h-[calc(100vh-11rem)] min-h-[calc(100vh-6.5rem)] max-w-7xl mx-auto'>
        <main className="py-12 px-10 xl:px-0 gap-4 max-md:flex-col max-sm:px-5 flex items-center justify-center w-full">
            <Lottie animationData={lottieUnsubscribed} loop autoplay className="w-70" />
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-bold text-primary">Unsubscribed</h1>
                <p className="text-disabled">You have been unsubscribed from the newsletter. You will no longer receive any emails from us.</p>
            </div>
        </main>
    </div>
  )
}

export default Unsubscribed