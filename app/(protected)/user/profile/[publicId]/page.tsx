'use client'
import { EditPencilIcon, FacebookIcon, InstagramIcon, LinkedinIcon, SearchIcon, ShareIcon, XIcon } from '@/app/icons'
import CardLayout from '@/app/Layout/HOC/CardLayout'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import ProfileFriendsTable from '../component/ProfileFriendsTable'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import { getUserProfile } from '@/slices/userSlice'
import moment from 'moment'
import AchivementsSection from '../component/Achivements/AchivementsSection'
import Skeleton from '@/app/components/Utils/SkeltonLoader'
import { encryptData } from '@/lib/encryption.server'
import { useParams } from 'next/navigation'
import { Image as ANTDImage, Dropdown, MenuProps, message, Tooltip } from 'antd';
import ProfileUpdate from './component/ProfileUpdate'
import { GiAmericanFootballPlayer } from 'react-icons/gi'
import { getUserAchivements } from '@/slices/statisticsSlice'
import IndividualUserUI from './component/IndividualUserUI'
import OrganizationUserUI from './component/OrganizationUserUI'

const Profile = () => {

  const [profieImg, setProfieImg] = useState<string>('')
  const [profileUpdateView, setProfileUpdateView] = useState(false)


  const { isLoading, userProfile } = useSelector((state: RootState) => state.user);
  const { isLoggedInUser } = useSelector(
    (state: RootState) => state.auth
  )

  return (
    <div>
      <ProfileUpdate isOpen={profileUpdateView} setIsOpen={setProfileUpdateView} profieImg={profieImg} setProfieImg={setProfieImg} />
      {
        isLoggedInUser !== null ? (isLoggedInUser?.role === 'org_admin' ? <OrganizationUserUI profieImg={profieImg} setProfieImg={setProfieImg} setProfileUpdateView={setProfileUpdateView} /> : <IndividualUserUI profieImg={profieImg} setProfieImg={setProfieImg} setProfileUpdateView={setProfileUpdateView} />) : <div className='min-h-[500px] flex items-center justify-center w-full h-full'>
          <span className='text-disabled'>Loading...</span>
        </div>
      }
    </div>
  )
}

export default Profile