import PageLayout from '@/app/Layout/PageLayout'
import React from 'react'
import Breadcrump from './Breadcrump'
import AuthGuard from '@/app/components/AuthGuard'

const layout = ({ children }: Readonly<{
    children: React.ReactNode;
}>) => {

    return (
        <AuthGuard>
          <PageLayout>
            <div className='px-10 xl:px-0 max-md:px-5 my-5'>
                <Breadcrump />
                {children}
            </div>
          </PageLayout>
        </AuthGuard>
    )
}

export default layout
