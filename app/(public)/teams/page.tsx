import { FacebookIcon, InstagramIcon, XIcon } from '@/app/icons'
import PageLayout from '@/app/Layout/PageLayout'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Teams = () => {
  return (
    <PageLayout>
      <section className='flex justify-between my-35'>
        <div className='flex flex-col justify-between w-1/2'>
          <div>
            <h2 className='text-7xl font-bold mb-2'>MEET</h2>
            <h2 className='text-7xl font-bold mb-2'>THE</h2>
            <h2 className='text-7xl font-bold mb-2'>TEAM</h2>
          </div>
          <p className='text-gray-300'>A passionate group of builders, designers, and problem-solvers dedicated to crafting a fast, focused, and delightful typing experience. Every feature is shaped by precision, performance, and a love for continuous improvement.</p>
        </div>
        <div className="flex h-[420px] w-[420px] gap-4">

          {/* IMAGE 1 */}
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src="https://plus.unsplash.com/premium_photo-1689570350306-3aa2bc42189e?q=80&w=1170&auto=format&fit=crop"
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div
              className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 gap-2 flex flex-col">
              <h4 className="text-white whitespace-nowrap font-semibold text-sm">
                Mohit Agarwal
              </h4>
              <p className="text-gray-300 whitespace-nowrap text-xs">
                Founder & Frontend Engineer
              </p>
              <div className='flex items-center gap-3'>
                <Link href=""><XIcon /></Link>
                <Link href=""><FacebookIcon /></Link>
                <Link href=""><InstagramIcon /></Link>
              </div>
            </div>
          </div>
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src="https://plus.unsplash.com/premium_photo-1689570350306-3aa2bc42189e?q=80&w=1170&auto=format&fit=crop"
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4">
              <h4 className="text-white font-semibold text-sm">
                Mohit Agarwal
              </h4>
              <p className="text-gray-300 text-xs">
                Founder & Frontend Engineer
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className='text-center mt-10'>
        <h2 className='text-7xl font-bold mb-2'>OUR CORE TEAM</h2>
        <p className='text-gray-300'>Meet the dedicated team behind OrangeType, where passion meets performance. Each member brings unique skills and a shared commitment to delivering exceptional typing experiences.</p>
        <div className="flex h-[420px] gap-6 mt-10">

          {/* IMAGE 1 */}
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src="https://plus.unsplash.com/premium_photo-1689570350306-3aa2bc42189e?q=80&w=1170&auto=format&fit=crop"
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div
              className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 gap-2 flex flex-col">
              <h4 className="text-white whitespace-nowrap font-semibold text-sm">
                Mohit Agarwal
              </h4>
              <p className="text-gray-300 whitespace-nowrap text-xs">
                Founder & Frontend Engineer
              </p>
              <div className='flex items-center gap-3'>
                <Link href=""><XIcon /></Link>
                <Link href=""><FacebookIcon /></Link>
                <Link href=""><InstagramIcon /></Link>
              </div>
            </div>
          </div>
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src="https://plus.unsplash.com/premium_photo-1689570350306-3aa2bc42189e?q=80&w=1170&auto=format&fit=crop"
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4">
              <h4 className="text-white font-semibold text-sm">
                Mohit Agarwal
              </h4>
              <p className="text-gray-300 text-xs">
                Founder & Frontend Engineer
              </p>
            </div>
          </div>
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src="https://plus.unsplash.com/premium_photo-1689570350306-3aa2bc42189e?q=80&w=1170&auto=format&fit=crop"
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4">
              <h4 className="text-white font-semibold text-sm">
                Mohit Agarwal
              </h4>
              <p className="text-gray-300 text-xs">
                Founder & Frontend Engineer
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}

export default Teams