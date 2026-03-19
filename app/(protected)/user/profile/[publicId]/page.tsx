'use client'
import { useState } from 'react'
import {  useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import ProfileUpdate from './component/ProfileUpdate'
import IndividualUserUI from './component/IndividualUserUI'
import OrganizationUserUI from './component/OrganizationUserUI'
import ApiWaitLoader from '@/app/components/Loaders/ApiWaitLoader'

const Profile = () => {

  const [profieImg, setProfieImg] = useState<string>('')
  const [profileUpdateView, setProfileUpdateView] = useState(false)

  const { isLoggedInUser } = useSelector(
    (state: RootState) => state.auth
  )

  return (
    <div>
      <ProfileUpdate isOpen={profileUpdateView} setIsOpen={setProfileUpdateView} profieImg={profieImg} setProfieImg={setProfieImg} />
      {
        isLoggedInUser !== null ? (isLoggedInUser?.role === 'org_admin' ? <OrganizationUserUI profieImg={profieImg} setProfieImg={setProfieImg} setProfileUpdateView={setProfileUpdateView} /> : <IndividualUserUI profieImg={profieImg} setProfieImg={setProfieImg} setProfileUpdateView={setProfileUpdateView} />) : <div className='min-h-[500px] flex items-center justify-center w-full h-full'>
          <ApiWaitLoader />
        </div>
      }
    </div>
  )
}

export default Profile