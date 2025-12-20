import { DownArrow } from '@/app/icons'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import React from 'react'
import FullHistoryTable from '../Utils/FullHistoryTable'

const ViewAll = () => {
  return (
    <CardLayout>
        <section className='p-4 flex flex-col gap-4'>
            <nav className='flex items-center justify-between'>
                <h2 className='text-2xl font-bold'>Test History</h2>
                <button className='px-[10px] py-[8px] bg-primary rounded-[8px] gap-[8px] flex cursor-pointer shadow-lg font-[500] items-center'><DownArrow style={{fill:'white'}} /> Download</button>
            </nav>
            <FullHistoryTable />
        </section>
    </CardLayout>
  )
}

export default ViewAll