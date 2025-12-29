'use client'
import { AccountSettingIcon, StatsIcon, UserGroupIcon, UserIcon } from '@/app/icons'
import { decryptData } from '@/lib/encryption.server'
import Link from 'next/link'
import React, { ComponentType, SVGProps, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useSelector } from 'react-redux'
import { RootState } from '@/store/store'

/** Single breadcrumb item */
interface BreadcrumbOption {
    label: string
    icon?: ComponentType<SVGProps<SVGSVGElement>>,
    key: string,
    link: string
}

const Breadcrump = () => {
    const pathname = usePathname()

    const [username, setUsername] = useState('')
    const { isLoggedInUser } = useSelector((state: RootState) => state.auth);

    console.log('isLoggedInUser', isLoggedInUser, username);
    
    useEffect(() => {
        const u = sessionStorage.getItem('u');
        if (!u) return;

        const d = JSON.parse(u || '{}');
        const de = decryptData(d) as { username: string }
        if (de && Object.keys(de).length > 0) {
            setUsername(de.username)
        }
    }, [])

    useEffect(() => {
        if(!username?.length && isLoggedInUser && Object.keys(isLoggedInUser).length > 0){
            setUsername(isLoggedInUser.username)
        }
    },[isLoggedInUser])
    
    const options: BreadcrumbOption[] = [
        { key: 'pf', label: 'Profile', icon: UserIcon, link: `/user/profile/${username}` },
        { key: 'st', label: 'Statistics', icon: StatsIcon, link: '/user/statistics' },
        { key: 'fr', label: 'Friends', icon: UserGroupIcon, link: '/user/friends' },
        { key: 'as', label: 'Account Settings', icon: AccountSettingIcon, link: '/user/account-settings' },
    ]
    const isActive = (option: BreadcrumbOption) => {
        return pathname.startsWith(option.link)
    }

    return (
        <div className='border-b border-disabled pb-6 mb-6'>
            <section className='flex max-md:gap-4 max-md:w-full max-md:overflow-auto gap-8'>
                {
                    options?.map((option, index) => {
                        const Icon = option.icon
                        const active = isActive(option)

                        return (
                            <Link href={option.link} key={index} className={`flex items-center font-semibold whitespace-nowrap gap-2 cursor-pointer ${active ? 'text-primary' : 'text-secondary hover:text-white'}`}>
                                {Icon && <Icon style={{ fill: active ? '#B65D1D' : 'currentColor' }} />}
                                <p>{option.label}</p>
                            </Link>
                        );
                    })
                }
            </section>
        </div>
    )
}

export default Breadcrump