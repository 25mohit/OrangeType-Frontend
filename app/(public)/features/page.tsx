import ButtonField from '@/app/components/Utils/ButtonField'
import PageLayout from '@/app/Layout/PageLayout'
import Image from 'next/image'
import React from 'react'
import { FaDownload, FaTrophy, FaUserFriends } from 'react-icons/fa'
import { ImStatsDots } from 'react-icons/im'
import { IoIosLink } from 'react-icons/io'
import { IoShareSocialSharp } from 'react-icons/io5'

const page = () => {
    return (
        <PageLayout>
            <div className='text-white'>
                <section className='flex pb-10 min-h-40 gap-2 justify-center flex-col items-center'>
                    <h1 className='text-3xl font-bold'>Features</h1>
                    <p className='px-10 text-center max-sm:px-4'>Connect, compete, and track your typeing journey with powerful features.</p>
                </section>
                <section className='flex flex-col gap-4'>
                    <div className='flex max-md:flex-col gap-4'>
                        <div className='flex max-md:w-3/4 max-md:mx-auto max-sm:w-full flex-col gap-4 w-1/2'>
                            <div className='border border-gray-800 shadow-2xl rounded-lg p-3'>
                                <div className='bg-[#15151A] flex flex-col gap-5 p-4 rounded-lg'>
                                    <div className='flex items-center gap-2'>
                                        <FaUserFriends className='text-primary' />
                                        <h3 className='text-lg text-gray-400'>Friend Requests</h3>
                                    </div>
                                    <p className='text-secondary w-3/4'>Add friends and compete by sending friend requests.</p>
                                    <div className='shadow-xl flex bg-[#23242C] items-center justify-between border border-gray-700 rounded-lg p-2'>
                                        <div className='flex items-center gap-2 text-sm'>
                                            <Image src="" width={30} height={30} alt='' className='rounded-full' />
                                            <span>AliceJ</span>
                                            <span className='text-secondary'>160 WPM</span>
                                        </div>
                                        <ButtonField label='Add Friend' small />
                                    </div>
                                </div>
                            </div>
                            <div className='border border-gray-800 shadow-2xl rounded-lg p-3'>
                                <div className='bg-[#15151A] flex flex-col gap-5 p-4 rounded-lg'>
                                    <div className='flex items-center gap-2'>
                                        <ImStatsDots className='text-primary' />
                                        <h3 className='text-lg text-gray-400'>Detailed Test Insights</h3>
                                    </div>
                                    <p className='text-secondary w-3/4'>Get in-dept stats for every typing test you take.</p>
                                    <div className='shadow-xl flex bg-[#23242C] items-center justify-between border border-gray-700 rounded-lg p-2'>
                                        <div className='flex items-center gap-2 text-sm'>
                                            <Image src="" width={30} height={30} alt='' className='rounded-full' />
                                            <span>orangetype.in/typingmaster25</span>
                                        </div>
                                        <ButtonField label='Download' small />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='border max-md:w-3/4 max-md:mx-auto max-sm:w-full w-1/2 border-gray-800 shadow-2xl rounded-lg p-3'>
                            <div className='bg-[#15151A] h-full justify-between flex flex-col gap-4 p-4 rounded-lg'>
                                <div className='flex items-center gap-2'>
                                    <IoShareSocialSharp className='text-primary' />
                                    <h3 className='text-lg text-gray-400'>Profile Sharing</h3>
                                </div>
                                <p className='text-secondary w-3/4'>Share your typing profile and achievements with others.</p>
                                <div className='shadow-xl h-full flex bg-[#23242C] flex-col justify-between border border-gray-700 rounded-lg p-2'>
                                    <div>
                                        Graph
                                    </div>
                                    <ButtonField label='Download' small />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex max-md:flex-col gap-4'>
                        <div className='flex max-md:w-3/4 max-md:mx-auto max-sm:w-full flex-col gap-4 w-1/2'>
                            <div className='border border-gray-800 shadow-2xl rounded-lg p-3'>
                                <div className='bg-[#15151A] flex flex-col gap-5 p-4 rounded-lg'>
                                    <div className='flex items-center gap-2'>
                                        <FaDownload className='text-primary' />
                                        <h3 className='text-lg text-gray-400'>Individual Test Downloads</h3>
                                    </div>
                                    <p className='text-secondary w-3/4'>Download your tests as a report for personal tracking.</p>
                                    <div className='shadow-xl flex bg-[#23242C] items-center justify-between border border-gray-700 rounded-lg p-2'>
                                        <div>
                                            F
                                        </div>
                                        <ButtonField label='Add Friend' small />
                                    </div>
                                </div>
                            </div>
                            <div className='border border-gray-800 shadow-2xl rounded-lg p-3'>
                                <div className='bg-[#15151A] flex flex-col gap-5 p-4 rounded-lg'>
                                    <div className='flex items-center gap-2'>
                                        <FaTrophy className='text-primary' />
                                        <h3 className='text-lg text-gray-400'>Compete & Compare</h3>
                                    </div>
                                    <p className='text-secondary w-3/4'>Compare your typing progress with friends and see how you stack up.</p>
                                    <div className='shadow-xl flex bg-[#23242C] items-center justify-between border border-gray-700 rounded-lg p-2'>
                                        <div>
                                            F
                                        </div>
                                        <ButtonField label='Add Friend' small />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='border max-md:w-3/4 max-md:mx-auto max-sm:w-full flex flex-col justify-between w-1/2 border-gray-800 shadow-2xl rounded-lg p-3 gap-4'>
                            <div className='flex items-center gap-2'>
                                <IoIosLink className='text-primary' />
                                <h3 className='text-lg text-gray-400'>Share Particular Test</h3>
                            </div>
                                <p className='text-secondary w-3/4'>Share your typing test results directly with a link</p>
                            <div className='shadow-xl h-full flex bg-[#23242C] border border-gray-700 rounded-lg p-2'>
                                D
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageLayout>
    )
}

export default page