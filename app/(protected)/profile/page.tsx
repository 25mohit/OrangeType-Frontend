"use client"
import PageLayout from '@/app/Layout/PageLayout'
import React, { useState } from 'react'
import Breadcrump from './Breadcrump'
import ProfileInfo from './Sections/ProfileInfo'
import ProfileStatistics from './Sections/ProfileStatistics'
import ProfileFriends from './Sections/ProfileFriends'
import AccountSettings from './Sections/AccountSettings'

const Profile = () => {
    const [activeTab, setActiveTab] = useState('pf')

    const renderSection = () => {
        switch (activeTab) {
            case 'pf':
                return <ProfileInfo />
            case 'st':
                return <ProfileStatistics />
            case 'fr':
                return <ProfileFriends />
            case 'as':
                return <AccountSettings />
            default:
                break;
        }
    }
    return (
        <PageLayout>
            <Breadcrump activeTab={activeTab} setActiveTab={setActiveTab} />
            <section className='text-white mt-[32.5px]'>
                {renderSection()}
            </section>
        </PageLayout>
    )
}

export default Profile