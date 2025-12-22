'use client'
import PageLayout from '@/app/Layout/PageLayout'
import React, { useState } from 'react'
import Breadcrump from './Breadcrump'

const layout = ({ children }: Readonly<{
    children: React.ReactNode;
}>) => {
    const [activeTab, setActiveTab] = useState('pf')

    return (
        <PageLayout>
            <Breadcrump activeTab={activeTab} setActiveTab={setActiveTab} />
            {/* <section className='text-white mt-[32.5px]'>
                {renderSection()}
            </section> */}
            {children}
        </PageLayout>
    )
}

export default layout