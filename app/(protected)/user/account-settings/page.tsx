'use client'

import { isValidMobile } from '@/app/(public)/sign-up/component/SignUpUI'
import ButtonField from '@/app/components/Utils/ButtonField'
import InputField from '@/app/components/Utils/InputField'
import UsernameInputField from '@/app/components/Utils/UsernameInputField'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import { decryptData, encryptData } from '@/lib/encryption.server'
import { clearAuthSession } from '@/lib/authStorage'
import { clearAuthState, logoutUser, updateCurrentPassword, updateUsernameAfterUpdate } from '@/slices/authSlice'
import { showNotification } from '@/slices/notificationSlice'
import { addMobileNumber, addSocialMedia, addUserName, resetUserState } from '@/slices/userSlice'
import { AppDispatch, RootState } from '@/store/store'
import { useRouter } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axiosInstance from '@/lib/axios'
import OAuthConnections from './OAuthConnections'

const isValidUsername = (value: string) => {
  return /^[a-z0-9_]{3,20}$/.test(value);
};

const readSessionValue = <T,>(key: string): T | null => {
  const value = sessionStorage.getItem(key)
  if (!value || value === 'null') return null

  try {
    return decryptData<T>(JSON.parse(value))
  } catch {
    // Old or partially-written profile data must not crash the settings page.
    sessionStorage.removeItem(key)
    return null
  }
}

const AccountSettings = () => {
  const router = useRouter()
  const [socialMediaLink, setSocialMediaLink] = useState({
    facebook: '',
    instagram: '',
    twitter: '',
  })
  const [mobile, setMobile] = useState('')
  const [username, setUsername] = useState('');
  const usernameRef = useRef(username)
  usernameRef.current = username
  const [passwordForm, setPasswordForm] = useState({
    old: '',
    new: '',
    confirm: '',
  })
  const [emailPreferences, setEmailPreferences] = useState({
    achievements: true,
    friends: true,
    product: true,
  })
  const [emailPreferencesLoading, setEmailPreferencesLoading] = useState(false)

  const dispatch = useDispatch<AppDispatch>()
  const { isSocialLoading, socialResponse, isMobileLoading, mobileResponse, isUserLoading, mobileRes, usernameError, usernameRes, mobileError } = useSelector((state: RootState) => state.user);
  const { logoutResponse, isUpdateRes, updatePassErr, updatePassLoad } = useSelector((state: RootState) => state.auth);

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
      dispatch(updateUsernameAfterUpdate({ username: usernameRef.current }))
    }
    if (isUpdateRes && Object.keys(isUpdateRes).length > 0 && isUpdateRes.success) {
      dispatch(showNotification({
        message: isUpdateRes.message || 'Success',
        type: "success",
        placement: "bottomRight",
      }))
      setPasswordForm({ old: '', new: '', confirm: '' })
      clearAuthSession()
      dispatch(clearAuthState())
      router.replace('/login')
    }
    if (usernameError && usernameError.length) {
      dispatch(showNotification({
        message: usernameError || 'Error',
        type: "error",
        placement: "bottomRight",
      }))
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
  }, [dispatch, router, socialResponse, mobileResponse, mobileRes, usernameRes, usernameError, updatePassErr, isUpdateRes, mobileError])

  useEffect(() => {
    const d = readSessionValue<{ facebook?: string; instagram?: string; twitter?: string }>('v')
    const d2 = readSessionValue<unknown>('m')
    const d3 = readSessionValue<{ username?: string }>('u')

    if (typeof d2 === 'string' && d2.length > 0) {
      setMobile(d2);
    }
    if (d && typeof d === 'object' && !Array.isArray(d)) {
      setSocialMediaLink({
        facebook: d.facebook || '',
        instagram: d.instagram || '',
        twitter: d.twitter || '',
      })
    }

    if (d3 && typeof d3 === 'object' && d3.username) {
      setUsername(d3.username);
    }
  }, [])

  useEffect(() => {
    axiosInstance.get('/api/user/email-preferences')
      .then((response) => {
        if (response.data?.preferences) setEmailPreferences(response.data.preferences)
      })
      .catch(() => undefined)
  }, [])

  const updateEmailPreference = async (key: keyof typeof emailPreferences) => {
    const nextValue = !emailPreferences[key]
    setEmailPreferencesLoading(true)
    try {
      const response = await axiosInstance.put('/api/user/email-preferences', { [key]: nextValue })
      if (response.data?.preferences) setEmailPreferences(response.data.preferences)
      dispatch(showNotification({
        message: 'Email preferences updated',
        type: 'success',
        placement: 'bottomRight',
      }))
    } catch (error: any) {
      dispatch(showNotification({
        message: error.response?.data?.message || 'Unable to update email preferences',
        type: 'error',
        placement: 'bottomRight',
      }))
    } finally {
      setEmailPreferencesLoading(false)
    }
  }

  useEffect(() => {
    if (logoutResponse && Object.keys(logoutResponse).length > 0) {
      router.replace('/login')
    }
  }, [logoutResponse, router])

  const handlePasswordChange = (
    key: 'old' | 'new' | 'confirm',
    value: string
  ) => {
    setPasswordForm((prev) => ({
      ...prev,
      [key]: value,
    }))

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
      setSocialMediaLink((prev) => ({ ...prev, [type]: '' }))


      const previousSocialLinks = sessionStorage.getItem('v');
      let decryptedPreviousSocialLinks: Record<string, any> = {};

      if (previousSocialLinks) {
        const decrypted = readSessionValue<unknown>('v')

        if (decrypted && typeof decrypted === "object" && !Array.isArray(decrypted)) {
          decryptedPreviousSocialLinks = decrypted as Record<string, any>;
        }
      }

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
      dispatch(showNotification({
        message: (res.payload as string) || 'Something went wrong',
        type: 'error',
        placement: 'bottomRight',
      }))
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
    dispatch(clearAuthState())
    dispatch(logoutUser())
    // signOut({ redirect: true, callbackUrl: '/login' })
  }

  return (
    <section>
      <div className='flex max-md:flex-col gap-5'>
        <div className='w-1/2 max-md:w-full flex flex-col gap-5 h-fit '>
          <CardLayout className='p-4 flex flex-col gap-5 pb-6'>
            <h3 className='text-xl font-semibold'>Change Password</h3>
            <div className='flex flex-col gap-4'>
              <UsernameInputField value={passwordForm.old} onChange={(e) => handlePasswordChange('old', e.target.value)} label='Enter your old Password' />
              <InputField value={passwordForm.new} onChange={(e) => handlePasswordChange('new', e.target.value)} label='Enter your new Password' type="password" />
              <InputField value={passwordForm.confirm} onChange={(e) => handlePasswordChange('confirm', e.target.value)} label='Confirm your new Password' type="password" />
              <ButtonField loading={updatePassLoad} onClick={() => dispatch(updateCurrentPassword({ currentPassword: passwordForm.old, newPassword: passwordForm.new }))} disabled={
                passwordForm.new !== passwordForm.confirm ||
                !passwordForm.new || !passwordForm.old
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
            <h3 className='text-xl font-semibold'>Connected login providers</h3>
            <OAuthConnections />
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
          <CardLayout className='p-4 flex flex-col gap-4 h-fit pb-6'>
            <h3 className='text-xl font-semibold'>Email notifications</h3>
            {([
              ['achievements', 'Achievement emails'],
              ['friends', 'Friend activity emails'],
              ['product', 'Product updates'],
            ] as const).map(([key, label]) => (
              <label key={key} className='flex items-center justify-between gap-4 text-sm'>
                <span>{label}</span>
                <input
                  type='checkbox'
                  checked={emailPreferences[key]}
                  disabled={emailPreferencesLoading}
                  onChange={() => updateEmailPreference(key)}
                  className='h-4 w-4'
                />
              </label>
            ))}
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
