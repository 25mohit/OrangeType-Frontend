import { AccountSettingIcon, StatsIcon, UserGroupIcon, UserIcon } from '@/app/icons'
import { decryptData } from '@/lib/encryption.server'
import Link from 'next/link'
import React, { ComponentType, SVGProps, useEffect, useState } from 'react'

/** Single breadcrumb item */
interface BreadcrumbOption {
    label: string
    icon?: ComponentType<SVGProps<SVGSVGElement>>,
    key: string,
    link: string
}

/** Component props */
interface BreadcrumpProps {
    activeTab: string,
    setActiveTab: React.Dispatch<React.SetStateAction<string>>
}

const Breadcrump: React.FC<BreadcrumpProps> = ({ activeTab, setActiveTab }) => {

    const [username, setUsername] = useState('')

    useEffect(() => {
        const u = sessionStorage.getItem('u');
        if (!u) return;

        const d = JSON.parse(u || '{}');
        const de = decryptData(d) as { username: string }
        if (de && Object.keys(de).length > 0) {
            setUsername(de.username)
        }
    }, [activeTab])

    const options: BreadcrumbOption[] = [
        { key: 'pf', label: 'Profile', icon: UserIcon, link: `/user/profile/${username}` },
        { key: 'st', label: 'Statistics', icon: StatsIcon, link: '/user/statistics' },
        { key: 'fr', label: 'Friends', icon: UserGroupIcon, link: '/user/friends' },
        { key: 'as', label: 'Account Settings', icon: AccountSettingIcon, link: '/user/account-settings' },
    ]

    return (
        <div className='border-b border-disabled pb-6 mb-6'>
            <section className='flex max-md:gap-4 max-md:w-full max-md:overflow-auto gap-8'>
                {
                    options?.map((option, index) => {
                        const Icon = option.icon
                        return (
                            <Link href={option.link} onClick={() => setActiveTab(option.key)} key={index} className={`flex items-center font-semibold whitespace-nowrap gap-2 cursor-pointer ${option.key === activeTab ? 'text-[#B65D1D]' : 'text-secondary hover:text-white'}`}>
                                {Icon && <Icon style={{ fill: option.key === activeTab ? '#B65D1D' : 'currentColor' }} />}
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