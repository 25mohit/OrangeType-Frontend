'use client'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import TextareaField from '@/app/components/Utils/TextareaField'
import PageLayout from '@/app/Layout/PageLayout'
import { showNotification } from '@/slices/notificationSlice'
import { resetUserState, sendUserQuery } from '@/slices/userSlice'
import { AppDispatch, RootState } from '@/store/store'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Write to Us",
  description:
    "Contact OrangeType for feedback, support or business inquiries. We’d love to hear from you.",
  openGraph: {
    title: "Contact OrangeType",
    description:
      "Have questions or feedback? Write to the OrangeType team.",
    url: "https://orangetype.in/write-us",
    siteName: "OrangeType",
  },
};

const WriteUs = () => {
  const [queryForm, setQueryForm] = useState({
    email: '',
    mobile: '',
    reason: '',
    message: ''
  })
  const [errors, setErrors] = useState({
    email: false,
    mobile: false,
    reason: false,
    message: false,
  })

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const isValidMobile = (mobile: string) =>
    /^[0-9]{10}$/.test(mobile)

  const dispatch = useDispatch<AppDispatch>();
  const { queryLoading, queryError, queryRes } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (queryError && queryError?.length && queryError !== null) {
      dispatch(showNotification({
        message: queryError || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
    }
    if (queryRes && Object.keys(queryRes).length > 0) {
      dispatch(showNotification({
        message: queryRes.message,
        type: "success",
        placement: "bottomRight",
      }))
    }
    dispatch(resetUserState())
  }, [queryRes, queryError])

  const validateForm = () => {
    const newErrors = {
      email: !isValidEmail(queryForm.email),
      mobile: queryForm.mobile ? !isValidMobile(queryForm.mobile) : false,
      reason: queryForm.reason.trim().length === 0,
      message: queryForm.message.trim().length < 10,
    }

    setErrors(newErrors)

    return !Object.values(newErrors).some(Boolean)
  }

  const onClickHandler = () => {
    const isValid = validateForm()
    if (!isValid) {
      dispatch(showNotification({
        message: 'Please fix the highlighted fields',
        type: 'error',
        placement: 'bottomRight',
      }))
      return
    }

    console.log("queryForm", queryForm);
    
    dispatch(sendUserQuery(queryForm));
  }
  return (
    <PageLayout>
      <section className='w-1/2 mx-auto min-h-[700px] flex flex-col gap-8 justify-center'>
        <h3 className='text-2xl font-semibold'>Write to Us</h3>
        <form action="" className='flex flex-col gap-4'>
          <div className='flex justify-between gap-4'>
            <InputField error={errors.email} value={queryForm.email} onChange={(e: any) => setQueryForm({ ...queryForm, 'email': e.target.value })} className='w-full' label='Please enter email' />
            <InputField error={errors.mobile} value={queryForm.mobile} onChange={(e: any) => setQueryForm({ ...queryForm, 'mobile': e.target.value })} className='w-full' label='Please enter mobile (optional)' />
          </div>
          <InputField error={errors.reason} value={queryForm.reason} onChange={(e: any) => setQueryForm({ ...queryForm, 'reason': e.target.value })} label='Enter a reason' />
          {/* <InputField label='Enter message' /> */}
          <TextareaField
            label="Message"
            error={errors.message}
            value={queryForm.message}
            onChange={(e: any) => setQueryForm({ ...queryForm, 'message': e.target.value })}
            className="h-[200px]"
          />
          <ButtonField loading={queryLoading} disabled={queryLoading} onClick={onClickHandler} label='Submit' />
        </form>
      </section>
    </PageLayout>
  )
}

export default WriteUs