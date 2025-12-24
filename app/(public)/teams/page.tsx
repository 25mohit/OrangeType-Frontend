import { Metadata } from "next";
import { InstagramIcon, LinkedinIcon, XIcon } from '@/app/icons'
import PageLayout from '@/app/Layout/PageLayout'
import Image from 'next/image'
import Link from 'next/link'
import founder from "@/app/assets/founders/mohit_agarwal.png";
import prince from "@/app/assets/founders/prince.jpeg";
import bhavana from "@/app/assets/founders/bhavana.png";
import mohini from "@/app/assets/founders/mohini.jpeg";

const isP = process.env.NEXT_PUBLIC_ENV === 'production'

export const metadata: Metadata = {
  metadataBase: new URL('https://orangetype.in'),

  title: 'Our Team | OrangeType',
  description:
    'Meet the founders and core team behind OrangeType, a modern typing practice platform built with passion and precision.',

  creator: 'OrangeType',

  robots: {
    index: isP,
    follow: isP,
    nocache: !isP,
  },

  alternates: {
    canonical: '/team',
  },

  openGraph: {
    title: 'Our Team | OrangeType',
    description:
      'Get to know the founders and people building OrangeType.',
    url: 'https://orangetype.in/team',
    siteName: 'OrangeType',
    type: 'website',
    images: [
      {
        url: '/og-default.png',
        width: 1200,
        height: 630,
        alt: 'OrangeType Team',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Our Team | OrangeType',
    description:
      'Meet the founders and team members behind OrangeType.',
    images: ['/og-default.png'],
  },
}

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
              src={founder}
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
                Founder & CTO
              </p>
              <div className='flex items-center gap-3'>
                <Link href="https://x.com/memohithun" target='_blank'><XIcon /></Link>
                <Link href="https://www.linkedin.com/in/agarwal24/" target='_blank'><LinkedinIcon /></Link>
                <Link href="https://www.instagram.com/memohithun/" target='_blank'><InstagramIcon /></Link>
              </div>
            </div>
          </div>
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src={prince}
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div
              className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 gap-2 flex flex-col">
              <h4 className="text-white whitespace-nowrap font-semibold text-sm">
                Prince Yaduwanshi
              </h4>
              <p className="text-gray-300 whitespace-nowrap text-xs">
                Co-Founder & Design Architect
              </p>
              <div className='flex items-center gap-3'>
                <Link href="https://x.com/Prince_x108" target='_blank'><XIcon /></Link>
                <Link href="" target='_blank'><LinkedinIcon /></Link>
                <Link href="https://www.instagram.com/prince.108x?igsh=MXJqbWVkNHp3bXV6Zw==" target='_blank'><InstagramIcon /></Link>
              </div>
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
              src={bhavana}
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div
              className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 gap-2 flex flex-col">
              <h4 className="text-white whitespace-nowrap font-semibold text-sm">
                Bhavana Khatri
              </h4>
              <p className="text-gray-300 whitespace-nowrap text-xs">
                AI-ML Developer & Technical Support
              </p>
              <div className='flex items-center gap-3 justify-center'>
                <Link target='_blank' href="https://www.linkedin.com/in/bhavana-khatri-1a7030221/"><LinkedinIcon /></Link>
              </div>
            </div>
          </div>
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src={mohini}
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div
              className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 gap-2 flex flex-col">
              <h4 className="text-white whitespace-nowrap font-semibold text-sm">
                Mohini Magar
              </h4>
              <p className="text-gray-300 whitespace-nowrap text-xs">Senior QA Tester</p>
              <div className='flex items-center gap-3 justify-center'>
                <Link target='_blank' href="https://www.linkedin.com/in/mohini-magar-506064298/"><LinkedinIcon /></Link>
              </div>
            </div>
          </div>
          <div
            className="group relative flex-1 overflow-hidden rounded-xl transition-all duration-500 ease-out hover:flex-[1.4]">
            {/* IMAGE */}
            <Image
              src={bhavana}
              alt="Founder"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* OVERLAY */}
            <div
              className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-out bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 gap-2 flex flex-col">
              <h4 className="text-white whitespace-nowrap font-semibold text-sm">
                Bhavana Khatri
              </h4>
              <p className="text-gray-300 whitespace-nowrap text-xs">
                AI-ML Developer & Technical Support
              </p>
              <div className='flex items-center gap-3 justify-center'>
                <Link target='_blank' href="https://www.linkedin.com/in/bhavana-khatri-1a7030221/"><LinkedinIcon /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}

export default Teams