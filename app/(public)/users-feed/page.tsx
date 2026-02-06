'use client'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import SelectField from '@/app/components/Utils/SelectField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import PageLayout from '@/app/Layout/PageLayout'
import React from 'react'

const UsersFeed = () => {
  return (
    <PageLayout>
        <div className='flex justify-between my-4'>
            <h2 className='text-2xl font-bold'>Find Friends</h2>
            <div>Grid</div>
        </div>
        <CardLayout className='flex items-center justify-between p-3'>
            <InputField className='w-1/4' label='Search by username or email'/>
            <div className='flex items-center w-1/2 justify-between gap-5'>
                <SelectField className='w-full' options={[]} label='Sort by'/>
                <SelectField className='w-full' options={[]} label='WPM'/>
                <SelectField className='w-full' options={[]} label='Achivements'/>
                <ButtonField label='Reset'/>
            </div>
        </CardLayout>
    </PageLayout>
  )
}

export default UsersFeed