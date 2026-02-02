'use client'

import { isValidMobile } from '@/app/(public)/sign-up/component/SignUpUI'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import UsernameInputField from '@/app/components/Utils/UsernameInputField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import { decryptData, encryptData } from '@/lib/encryption.server'
import { checkCurrentPasswordForUpdate, clearAuthState, logoutUser, updateCurrentPassword, updateUsernameAfterUpdate } from '@/slices/authSlice'
import { showNotification } from '@/slices/notificationSlice'
import { addMobileNumber, addSocialMedia, addUserName, getUserProfile, resetUserState } from '@/slices/userSlice'
import { AppDispatch, RootState } from '@/store/store'
import { debounce } from 'lodash'
import { signOut } from 'next-auth/react'
import { redirect } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

const isValidUsername = (value: string) => {
  return /^[a-z0-9_]{3,20}$/.test(value);
};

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
  const [username, setUsername] = useState('');
  const [passwordForm, setPasswordForm] = useState({
    old: '',
    new: '',
    confirm: '',
  })
  const [country, setCountry] = useState('')

  const dispatch = useDispatch<AppDispatch>()
  const { isSocialLoading, isError, socialError, socialResponse, isMobileLoading, mobileResponse, isUserLoading, mobileRes, usernameError, usernameRes, mobileError } = useSelector((state: RootState) => state.user);
  const { logoutResponse, checkPassLoading, isValidPassRes, passError, isUpdateRes, updatePassErr, updatePassLoad, socialRes } = useSelector((state: RootState) => state.auth);

  console.log('socialRes', socialResponse, mobileError)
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
    if (mobileRes && Object.keys(mobileRes).length > 0 && mobileRes.success) {
      dispatch(showNotification({
        message: mobileRes.message || 'Success',
        type: "success",
        placement: "bottomRight",
      }))
    }
    if (usernameRes && Object.keys(usernameRes).length > 0 && usernameRes.success) {
      dispatch(showNotification({
        message: usernameRes.message || 'Success',
        type: "success",
        placement: "bottomRight",
      }))
      dispatch(updateUsernameAfterUpdate({ username }))
    }
    if (isValidPassRes && Object.keys(isValidPassRes).length > 0 && isValidPassRes.success) {
      dispatch(showNotification({
        message: isValidPassRes.message || 'Success',
        type: "success",
        placement: "bottomRight",
      }))
    }
    if (isUpdateRes && Object.keys(isUpdateRes).length > 0 && isUpdateRes.success) {
      dispatch(showNotification({
        message: isUpdateRes.message || 'Success',
        type: "success",
        placement: "bottomRight",
      }))
      setPasswordForm({ old: '', new: '', confirm: '' })
      dispatch(clearAuthState())
    }
    if (usernameError && usernameError.length) {
      dispatch(showNotification({
        message: usernameError || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
    }
    if (usernameError && usernameError.length) {
      dispatch(showNotification({
        message: usernameError || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
    }
    if (passError && passError.length) {
      dispatch(showNotification({
        message: passError || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
      dispatch(clearAuthState())
    }
    if (updatePassErr && updatePassErr.length) {
      dispatch(showNotification({
        message: updatePassErr || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
    }
    dispatch(resetUserState());
    if (mobileError && mobileError.length) {
      dispatch(showNotification({
        message: mobileError || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
    }
  }, [socialResponse, mobileResponse, mobileRes, usernameRes, usernameError, isValidPassRes, passError, updatePassErr, isUpdateRes, mobileError])

  useEffect(() => {

    const v = sessionStorage.getItem('v');
    const m = sessionStorage.getItem('m');
    const u = sessionStorage.getItem('u');

    if (!v || !m || !u) return;

    const mo = JSON.parse(m);
    const us = JSON.parse(u);

    const d = v !== 'null' && decryptData(JSON.parse(v)) as { facebook?: string; instagram?: string; twitter?: string };
    const d2 = m !== 'null' && decryptData(mo) as any
    const d3 = u !== 'null' && decryptData(us) as { username: string }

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

    if (d3 && Object.keys(d3).length > 0 && d3.username) {
      setUsername(d3.username);
    }
  }, [])

  useEffect(() => {
    if (logoutResponse && Object.keys(logoutResponse).length > 0) {
      redirect('/login')
    }
  }, [logoutResponse])

  const debouncedCheck = useRef(
    debounce((value: string) => {
      dispatch(
        checkCurrentPasswordForUpdate({
          currentPassword: value,
        })
      )
    }, 600)
  ).current

  const handlePasswordChange = (
    key: 'old' | 'new' | 'confirm',
    value: string
  ) => {
    setPasswordForm((prev) => ({
      ...prev,
      [key]: value,
    }))

    if (key === 'old' && value.trim()) {
      debouncedCheck(value)
    }
  }

  const handleAddSocial = async (
    type: 'instagram' | 'facebook' | 'twitter'
  ) => {
    const value = socialMediaLink[type];
    if (!value) return null;

    // if (!value.trim()) {
    //   setStatus({ type: 'error', text: 'Please enter a value' })
    //   return
    // }

    const res = await dispatch(addSocialMedia({ [type]: value }))

    if (addSocialMedia.fulfilled.match(res)) {
      // sessionStorage.setItem('v', JSON.stringify(encryptData(userProfile.socialLinks)));
      setStatus({ type: 'success', text: 'Social handle updated' })
      setSocialMediaLink((prev) => ({ ...prev, [type]: '' }))


      const previousSocialLinks = sessionStorage.getItem('v');
      let decryptedPreviousSocialLinks: Record<string, any> = {};

      console.log('previousSocialLinks', previousSocialLinks)
      if (previousSocialLinks) {
        const parsed = JSON.parse(previousSocialLinks);
        const decrypted = decryptData(parsed);

        if (decrypted && typeof decrypted === "object" && !Array.isArray(decrypted)) {
          decryptedPreviousSocialLinks = decrypted as Record<string, any>;
        }
      }
      console.log('decryptedPreviousSocialLinks', decryptedPreviousSocialLinks,  type, value)

      setSocialMediaLink((prev) => ({ ...prev, [type]: value }))
      sessionStorage.setItem(
        "v",
        JSON.stringify(
          encryptData({
            ...decryptedPreviousSocialLinks,
            [type]: value,
          })
        )
      );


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

  const onUsernameUpdate = () => {
    if (!username.trim()) {
      dispatch(showNotification({
        message: 'Username is required',
        type: 'error',
        placement: 'bottomLeft',
      }));
      return;
    }

    if (!isValidUsername(username)) {
      dispatch(showNotification({
        message: 'Username must be 3–20 chars, lowercase, numbers or _',
        type: 'error',
        placement: 'bottomLeft',
      }));
      return;
    }

    dispatch(addUserName({ username }));
  };

  const onLogoutClickHandler = () => {
    localStorage.clear()
    dispatch(clearAuthState())
    dispatch(logoutUser())
    signOut({ redirect: false })
    // signOut({ redirect: true, callbackUrl: '/login' })
  }

  return (
    <section>
      <div className='flex max-md:flex-col gap-5'>
        <div className='w-1/2 max-md:w-full flex flex-col gap-5 h-fit '>
          <CardLayout className='p-4 flex flex-col gap-5 pb-6'>
            <h3 className='text-xl font-semibold'>Change Password</h3>
            <div className='flex flex-col gap-4'>
              <UsernameInputField disabled={socialRes !== null && socialRes?.user?.type !== 'web'} value={passwordForm.old} onChange={(e) => handlePasswordChange('old', e.target.value)}
                loading={checkPassLoading || false} label='Enter your old Password' />
              <InputField value={passwordForm.new} onChange={(e) => handlePasswordChange('new', e.target.value)} disabled={!isValidPassRes?.success} label='Enter your new Password' type="password" />
              <InputField value={passwordForm.confirm} onChange={(e) => handlePasswordChange('confirm', e.target.value)} disabled={!isValidPassRes?.success} label='Confirm your new Password' type="password" />
              <ButtonField loading={updatePassLoad} onClick={() => dispatch(updateCurrentPassword({ newPassword: passwordForm.new }))} disabled={
                passwordForm.new !== passwordForm.confirm ||
                !passwordForm.new
              } label='Update Password' />
            </div>
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Change Username</h3>
            <UsernameInputField loading={isUserLoading} value={username} onChange={(e) => setUsername(e.target.value)} label='Enter new username' />
            <ButtonField loading={isUserLoading} onClick={onUsernameUpdate} label='Update' />
          </CardLayout>
          {/* <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Select Coutry</h3>
            <InputField disabled label='Enter your mobile' type="number" />
            <ButtonField disabled label='Change' />
          </CardLayout> */}
        </div>
        <div className='w-1/2 max-md:w-full flex flex-col gap-5'>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Add Mobile</h3>
            <InputField onChange={(e) => setMobile(e.target.value)} value={mobile} label='Enter your mobile' type="number" />
            <ButtonField disabled={mobile?.length < 10} loading={isMobileLoading} onClick={onMobileAdd} label='Add' />
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Add Social Media handle</h3>
            <div className='flex gap-3 items-center'>
              <InputField value={socialMediaLink.instagram} onChange={(e) => setSocialMediaLink({ ...socialMediaLink, 'instagram': e.target.value })} className='w-full' label='Enter Instagram handle' type="text" />
              <ButtonField loading={isSocialLoading} onClick={() => handleAddSocial('instagram')} label='Add' />
            </div>
            <div className='flex gap-3 items-center'>
              <InputField value={socialMediaLink.facebook} onChange={(e) => setSocialMediaLink({ ...socialMediaLink, 'facebook': e.target.value })} className='w-full' label='Enter Facebook handle' type="text" />
              <ButtonField loading={isSocialLoading} onClick={() => handleAddSocial('facebook')} label='Add' />
            </div>
            <div className='flex gap-3 items-center'>
              <InputField value={socialMediaLink.twitter} onChange={(e) => setSocialMediaLink({ ...socialMediaLink, 'twitter': e.target.value })} className='w-full' label='Enter Twitter handle' type="text" />
              <ButtonField loading={isSocialLoading} onClick={() => handleAddSocial('twitter')} label='Add' />
            </div>
          </CardLayout>
          <CardLayout className='p-4 flex flex-col gap-5 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Want to logout ?</h3>
            <ButtonField onClick={onLogoutClickHandler} danger label='Logout' />
          </CardLayout>
        </div>
      </div>
    </section>
  )
}

export default AccountSettings