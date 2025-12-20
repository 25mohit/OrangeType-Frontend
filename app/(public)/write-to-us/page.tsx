import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import TextareaField from '@/app/components/Utils/TextareaField'
import PageLayout from '@/app/Layout/PageLayout'
import React from 'react'

const WriteUs = () => {
  return (
    <PageLayout>
      <section className='w-1/2 mx-auto min-h-[700px] flex flex-col gap-8 justify-center'>
        <h3 className='text-2xl font-semibold'>Write to Us</h3>
        <form action="" className='flex flex-col gap-4'>
          <div className='flex justify-between gap-4'>
            <InputField className='w-full' label='Please enter email' />
            <InputField className='w-full' label='Please enter mobile (optional)' />
          </div>
          <InputField label='Enter a reason' />
          {/* <InputField label='Enter message' /> */}
          <TextareaField
            label="Message"
            // value={message}
            // onChange={(e) => setMessage(e.target.value)}
            className="h-[200px]"
          />
          <ButtonField label='Submit' />
        </form>
      </section>
    </PageLayout>
  )
}

export default WriteUs