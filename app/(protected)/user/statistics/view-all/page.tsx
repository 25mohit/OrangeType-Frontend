import CardLayout from '@/app/Layout/HOC/CardLayout'
import React from 'react'
import FullHistoryTable from '../components/MySelf/Utils/FullHistoryTable'
import BackButton from '@/app/components/Utils/BackButton'

const ViewAll = () => {
  return (
    <>
      <BackButton />
      <CardLayout className='mt-3'>
        <section className='p-4 flex flex-col gap-4'>
          <nav className='flex items-center justify-between'>
            <h2 className='text-2xl font-bold'>Test History</h2>
            {/* <button className='px-2 py-1.5 bg-primary rounded-lg gap-2 flex cursor-pointer shadow-lg text-sm items-center'><DownArrow style={{fill:'white'}} /> Download</button> */}
          </nav>
          <FullHistoryTable />
        </section>
      </CardLayout>
    </>
  )
}

export default ViewAll