import React, { ReactNode } from 'react'

interface PageLayoutProps {
  children: ReactNode;
}

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <main className='mt-10 mb-10 flex flex-col max-w-7xl mx-auto text-white'>{children}</main>
  )
}

export default PageLayout