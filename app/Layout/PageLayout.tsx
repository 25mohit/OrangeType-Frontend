import React, { ReactNode } from 'react'

interface PageLayoutProps {
  children: ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <main className='flex w-full flex-col max-w-7xl mx-auto text-white'>{children}</main>
  )
}

export default PageLayout