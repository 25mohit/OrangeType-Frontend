'use client'

import { isValidMobile } from '@/app/(public)/sign-up/page'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import UsernameInputField from '@/app/components/Utils/UsernameInputField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import { decryptData } from '@/lib/encryption.server'
import { showNotification } from '@/slices/notificationSlice'
import { addMobileNumber, addSocialMedia } from '@/slices/userSlice'
import { AppDispatch, RootState } from '@/store/store'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const AccountSettings = () => {
  const [socialMediaLink, setSocialMediaLink] = useState({
    facebook: '',
    instagram: '',
    twitter: '',
  })
  const [mobile, setMobile] = useState('')
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | null
    text: string
  }>({ type: null, text: '' })

  const dispatch = useDispatch<AppDispatch>()
  const { isSocialLoading, isError, socialError, socialResponse, isMobileLoading, mobileResponse } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    if (socialResponse && Object.keys(socialResponse).length > 0 && socialResponse.success) {
      dispatch(showNotification({
        message: socialResponse.message || 'Success',
        type: "success",
        placement: "bottomRight",
      }))
    }
    if (mobileResponse && Object.keys(mobileResponse).length > 0 && mobileResponse.success) {
      dispatch(showNotification({
        message: mobileResponse.message || 'Success',
        type: "success",
        placement: "bottomRight",
      }))
    }

  }, [socialResponse, mobileResponse])

  useEffect(() => {
    const v = sessionStorage.getItem('v');
    const m = sessionStorage.getItem('m');

    if (!v || !m) return;

    const mo = JSON.parse(m);
    
    const d = decryptData(JSON.parse(v)) as { facebook?: string; instagram?: string; twitter?: string };
    const d2 = decryptData(mo) as any
    if (d2 && d2.length > 0) {
      setMobile(d2);
    }
    if (d && Object.keys(d).length > 0) {
      setSocialMediaLink({
        facebook: d.facebook || '',
        instagram: d.instagram || '',
        twitter: d.twitter || '',
      })
    }
  }, [])

  const handleAddSocial = async (
    type: 'instagram' | 'facebook' | 'twitter'
  ) => {
    const value = socialMediaLink[type]

    if (!value.trim()) {
      setStatus({ type: 'error', text: 'Please enter a value' })
      return
    }

    const res = await dispatch(addSocialMedia({ [type]: value }))

    if (addSocialMedia.fulfilled.match(res)) {
      setStatus({ type: 'success', text: 'Social handle updated' })
      setSocialMediaLink((prev) => ({ ...prev, [type]: '' }))
    } else {
      setStatus({
        type: 'error',
        text: (res.payload as string) || 'Something went wrong',
      })
    }
  }

  const onMobileAdd = () => {
    if (!isValidMobile(mobile)) {
      dispatch(showNotification({
        message: 'Enter a valid 10-digit mobile number',
        type: 'error',
        placement: 'bottomLeft',
      }));
      return;
    }
    dispatch(addMobileNumber({ mobile }));
  }

  return (
    <section className='mb-26'>
      <div className='flex gap-5'>
        <div className='w-1/2 flex flex-col gap-5 h-fit '>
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
            <UsernameInputField label='Enter new username'/>
            <ButtonField label='Update' />
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Want to logout ?</h3>
            <ButtonField danger label='Logout' />
          </CardLayout>
        </div>
        <div className='w-1/2 flex flex-col gap-5'>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Add Mobile</h3>
            <InputField onChange={(e) => setMobile(e.target.value)} value={mobile} label='Enter your mobile' type="number" />
            <ButtonField loading={isMobileLoading} onClick={onMobileAdd} label='Add' />
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Select Coutry</h3>
            <InputField label='Enter your mobile' type="number" />
            <ButtonField label='Change' />
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Add Social handle</h3>
            <div className='flex gap-3 items-center'>
              <InputField value={socialMediaLink.instagram} onChange={(e) => setSocialMediaLink({ ...socialMediaLink, 'instagram': e.target.value })} className='w-full' label='Enter Instagram user name' type="text" />
              <ButtonField loading={isSocialLoading} onClick={() => handleAddSocial('instagram')} label='Add' />
            </div>
            <div className='flex gap-3 items-center'>
              <InputField value={socialMediaLink.facebook} onChange={(e) => setSocialMediaLink({ ...socialMediaLink, 'facebook': e.target.value })} className='w-full' label='Enter Facebook user name' type="text" />
              <ButtonField loading={isSocialLoading} onClick={() => handleAddSocial('facebook')} label='Add' />
            </div>
            <div className='flex gap-3 items-center'>
              <InputField value={socialMediaLink.twitter} onChange={(e) => setSocialMediaLink({ ...socialMediaLink, 'twitter': e.target.value })} className='w-full' label='Enter Twitter user name' type="text" />
              <ButtonField loading={isSocialLoading} onClick={() => handleAddSocial('twitter')} label='Add' />
            </div>
          </CardLayout>
        </div>
      </div>
    </section>
  )
}

export default AccountSettings