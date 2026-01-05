import PageLayout from '@/app/Layout/PageLayout'
import React from 'react'
import Breadcrump from './Breadcrump'

const layout = ({ children }: Readonly<{
    children: React.ReactNode;
}>) => {

    return (
        <PageLayout>
            <div className='px-10 xl:px-0 max-md:px-5 my-5'>
                <Breadcrump />
                {children}
            </div>
        </PageLayout>
    )
}

export default layout