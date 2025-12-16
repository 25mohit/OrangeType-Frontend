import { AccountSettingIcon, StatsIcon, UserGroupIcon, UserIcon } from '@/app/icons'
import React, { ComponentType, SVGProps } from 'react'

/** Single breadcrumb item */
interface BreadcrumbOption {
    label: string
    icon?: ComponentType<SVGProps<SVGSVGElement>>,
    key: string
}

/** Component props */
interface BreadcrumpProps {
    activeTab: string,
    setActiveTab: React.Dispatch<React.SetStateAction<string>>
}

const Breadcrump: React.FC<BreadcrumpProps> = ({ activeTab, setActiveTab }) => {

    const options: BreadcrumbOption[] = [
        { key:'pf', label: 'Profile', icon: UserIcon },
        { key:'st', label: 'Statistics', icon: StatsIcon },
        { key:'fr', label: 'Friends', icon: UserGroupIcon },
        { key:'as', label: 'Account Settings', icon: AccountSettingIcon },
    ]

    return (
        <div className='border-b border-disabled pb-6'>
            <section className='flex gap-[32px]'>
                {
                    options?.map((option, index) => {
                        const Icon = option.icon
                        return (
                            <span onClick={() => setActiveTab(option.key)} key={index} className={`flex items-center font-semibold gap-2 cursor-pointer ${option.key === activeTab ? 'text-[#B65D1D]' : 'text-secondary hover:text-white'}`}>
                                {Icon && <Icon style={{ fill: option.key === activeTab ? '#B65D1D' : 'currentColor' }}/>}
                                <p>{option.label}</p>
                            </span>
                        );
                    })
                }
            </section>
        </div>
    )
}

export default Breadcrump