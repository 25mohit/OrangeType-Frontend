import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import React from 'react'

const AccountSettings = () => {
  return (
    <section className='mb-26'>
      <div className='flex gap-[20px]'>
        <div className='w-1/2 flex flex-col gap-[20px] h-fit '>
          <CardLayout className='p-4 flex flex-col gap-5 pb-6'>
            <h3 className='text-xl font-semibold'>Change Password</h3>
            <div className='flex flex-col gap-4'>
              <InputField label='Enter your old Password' type="password" />
              <InputField disabled label='Enter your new Password' type="password" />
              <InputField disabled label='Confirm your new Password' type="password" />
              <ButtonField label='Update Password' />
            </div>
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Change Username</h3>
            <InputField label='Enter new username' type="text" />
            <ButtonField label='Update' />
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Change Username</h3>
            <ButtonField danger label='Logout' />
          </CardLayout>
        </div>
        <div className='w-1/2 flex flex-col gap-[20px]'>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Add Mobile</h3>
            <InputField label='Enter your mobile' type="number" />
            <ButtonField label='Add' />
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Select Coutry</h3>
            <InputField label='Enter your mobile' type="number" />
            <ButtonField label='Change' />
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Add Social handle</h3>
            <div className='flex gap-3 items-center'>
              <InputField className='w-full' label='Enter Instagram user name' type="text" />
              <ButtonField label='Add' />
            </div>
            <div className='flex gap-3 items-center'>
              <InputField className='w-full' label='Enter Facebook user name' type="text" />
              <ButtonField label='Add' />
            </div>
            <div className='flex gap-3 items-center'>
              <InputField className='w-full' label='Enter Twitter user name' type="text" />
              <ButtonField label='Add' />
            </div>
          </CardLayout>
        </div>
      </div>
    </section>
  )
}

export default AccountSettings