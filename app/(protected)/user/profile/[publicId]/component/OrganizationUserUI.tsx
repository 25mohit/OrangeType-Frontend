import CardLayout from '@/app/Layout/HOC/CardLayout'
import React, { useEffect, useState } from 'react'
import { Image as ANTDImage, Dropdown, MenuProps, message, Skeleton, Tabs, TabsProps, Tag, Tooltip } from 'antd'
import { GiAmericanFootballPlayer } from 'react-icons/gi'
import { EditPencilIcon, ShareIcon } from '@/app/icons'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '@/store/store'
import moment from 'moment'
import { useParams } from 'next/navigation'
import InputField from '@/app/components/Utils/InputField'
import ButtonField from '@/app/components/Utils/ButtonField'
import { PiChalkboardTeacherFill, PiStudent } from 'react-icons/pi'
import { RiAdminLine } from 'react-icons/ri'
import { MdOutlinePendingActions } from 'react-icons/md'
import AllMemberTable from './Table/AllMemberTable'
import AchivementsSection from '../../component/Achivements/AchivementsSection'
import { getUserProfile } from '@/slices/userSlice'
import StudentsTable from './Table/StudentsTable'
import TeachersTable from './Table/TeachersTable'
import AdminTable from './Table/AdminTable'
import { getDashboardOverview, getOrganizationDetail } from '@/slices/organizationSlice'
import { FaUser, FaUserCheck } from 'react-icons/fa'
import { LuUser, LuUserCheck } from 'react-icons/lu'
import AddMemberModal from './Modals/AddMemberModal'
import { encryptData } from '@/lib/encryption.server'

const OrganizationUserUI = ({setProfileUpdateView, setProfieImg, profieImg}: {setProfileUpdateView: (value: boolean) => void, setProfieImg: (value: string) => void, profieImg: string}) => {
  const [addMemberModalOpen, setAddMemberModalOpen] = useState(false)

  const { isLoading, userProfile } = useSelector((state: RootState) => state.user);
  const { isCurrentOrgLoading, currentOrganization: org, dashboardOverview, isDashboardOverviewLoading } = useSelector((state: RootState) => state.organization);

  const params = useParams();
  const publicId = params.publicId as string;
  const dispatch = useDispatch<AppDispatch>();

  const profileUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/user/profile/${publicId}`
  const shareText = `Check out my typing profile on OrangeType 🚀`

  const socialLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(profileUrl)}&text=${encodeURIComponent(shareText)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(profileUrl)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + profileUrl)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`,

  }

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(profileUrl)
  }

  const shareItems: MenuProps['items'] = [
    {
      key: 'twitter',
      // icon: <XIcon />,
      label: (
        <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
          Share on X
        </a>
      ),
    },
    {
      key: 'facebook',
      // icon: <FacebookIcon />,
      label: (
        <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer">
          Share on Facebook
        </a>
      ),
    },
    {
      key: 'whatsapp',
      label: (
        <a href={socialLinks.whatsapp} target="_blank" rel="noopener noreferrer">
          Share on WhatsApp
        </a>
      ),
    },
    {
      key: 'linkedin',
      label: (
        <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
          Share on LinkedIn
        </a>
      ),
      // icon: <LinkedinIcon />,
    },
    {
      key: 'copy',
      label: 'Copy Profile Link',
      // icon: <CopyOutlined />,
      onClick: async () => {
        await handleCopyLink()
        message.success('Profile link copied!')
      },
    },
  ]

  const onChange = (key: string) => {
    console.log(key);
  };

  const items: TabsProps['items'] = [
    // {
    //   key: '1',
    //   label: 'All Members',
    //   children: <AllMemberTable />,
    // },
    {
      key: '2',
      label: 'Active Students',
      children: <StudentsTable />,
    },
    // {
    //   key: '3',
    //   label: 'Teachers',
    //   children: <TeachersTable />,
    // },
    {
      key: '4',
      label: 'Admins',
      children: <AdminTable />,
    },
  ];

  useEffect(() => {
    dispatch(getUserProfile(publicId))
    dispatch(getOrganizationDetail())
    dispatch(getDashboardOverview())
  }, [])

  const getRoleName = (role: string) => {
    switch (role) {
      case 'org_admin':
        return 'Organization Admin'
      case 'teacher':
        return 'Teacher'
    }
  }

  useEffect(() => {
    if (userProfile && Object.keys(userProfile).length > 0) {
      sessionStorage.setItem('v', JSON.stringify(encryptData(userProfile.socialLinks)));
      sessionStorage.setItem('m', JSON.stringify(encryptData(userProfile.mobile)));
      setProfieImg(userProfile?.avatar)
      if (publicId) {
        sessionStorage.setItem('u', JSON.stringify(encryptData({ publicId, username: userProfile?.username })));
      }
    }
  }, [userProfile])
  
  return (
    <>
      <AddMemberModal open={addMemberModalOpen} onClose={() => setAddMemberModalOpen(false)} onSuccess={() => setAddMemberModalOpen(false)} />
      <div className='flex gap-[20]'>
        <CardLayout className='p-4 h-fit max-md:w-full relative flex flex-col items-center gap-5 pb-6 w-1/4'>
          <div className="relative w-30.5 h-30.5 cursor-pointer group">

            {/* ANIMATED GRADIENT RING */}
            <div
              className=" absolute inset-0 rounded-full blur-lg"
              style={{
                background:
                  'conic-gradient(from 0deg, #22c55e,#4292c6, #fb923c, #ffffff, #22c55e)',
                animation: 'spinGradient 4s linear infinite',
              }}
            />

            {/* INNER CONTAINER */}
            <div className="relative z-10 w-full h-full rounded-full ">
              {!isLoading && (profieImg !== null && profieImg !== undefined) ? <ANTDImage
                src={`${process.env.NEXT_PUBLIC_AWS_S3_ENDPOINT}${profieImg}`}
                alt="User Profile Logo"
                className="object-cover rounded-full"
                height="100%"

              /> : <div title='Update Profile Avatar' className='h-full flex items-center justify-center'>
                <GiAmericanFootballPlayer className='text-7xl opacity-75' />
              </div>}
            </div>

            {/* EDIT ICON */}
            <Tooltip title="Edit Avatar" placement='right'>

              <EditPencilIcon onClick={() => setProfileUpdateView(true)}
                style={{ fill: '#ffffff' }}
                className="h-6.5 w-3.5 px-0.75 transition-transform duration-200 ease-in-out hover:scale-130 rounded-lg rotate-45 absolute bottom-0.5 right-4 bg-primary z-20" />
            </Tooltip>
          </div>
          <Dropdown menu={{ items: shareItems }} placement="bottomRight">
            <ShareIcon
              className="absolute right-4 top-4 cursor-pointer hover:scale-110 transition"
              style={{ fill: '#ffffff' }}
            />
          </Dropdown>
          <div className='flex flex-col gap-1 mt-2 items-center'>
            {
              userProfile?.username ?
                <>
                  <h3 title={org?.orgId?.code} className='text-lg  font-bold'>{userProfile?.username}</h3>
                  <span className='text-tertiary text-[10px]'>Since {moment(userProfile?.since).format('MMM YYYY')}</span>
                </>
                : <Skeleton className='h-5 w-25 mb-2' />
            }
            <span className='text-tertiary text-[12px]'>{userProfile?.email}</span>
            <Tag color='green' variant='solid'>{getRoleName(org?.role)}</Tag>
          </div>
        </CardLayout>
        <section className='max-md:w-full relative flex flex-col items-center gap-5 pb-6 w-3/4'>
          <CardLayout className='w-full flex flex-col gap-5 p-4'>

            <div className='flex justify-between w-full'>
              <div>
                <h1 className='text-[20px] font-bold'>Organization Management</h1>
                <p className='text-secondary text-sm'>Manage your organization's members</p>
              </div>
              <div className='flex w-fit items-center gap-2'>
                {/* <InputField small className='w-full' label='Search for students or teacher' /> */}
                <ButtonField onClick={() => setAddMemberModalOpen(true)} className='bg-success text-white h-8.5' small label='Add Member' />
              </div>
            </div>
            <div className='flex gap-2'>
              <section className='flex w-1/2 cursor-pointer p-2 border border-[#3A3F3C] gap-2 shadow-xl rounded-lg'>
                <LuUser className='text-3xl text-primary' />
                <div className='flex flex-col'>
                  <h2>{dashboardOverview?.totalStudents}</h2>
                  <span className='text-tertiary text-sm'>All Students</span>
                </div>
              </section>
              <section className='flex w-1/2 cursor-pointer p-2 border border-[#3A3F3C] gap-2 shadow-xl rounded-lg'>
                <LuUserCheck className='text-3xl text-primary' />
                <div className='flex flex-col'>
                  <h2>{dashboardOverview?.activeStudents}</h2>
                  <span className='text-tertiary text-sm'>Active Students</span>
                </div>
              </section>
              {/* <section className='flex w-1/2 cursor-pointer p-2 border border-[#3A3F3C] gap-2 shadow-xl rounded-lg'>
                <PiChalkboardTeacherFill className='text-3xl text-success' />
                <div className='flex flex-col'>
                  <h2>{dashboardOverview?.totalTeachers}</h2>
                  <span className='text-tertiary text-sm'>Teachers</span>
                </div>
              </section> */}
              <section className='flex w-1/2 cursor-pointer p-2 border border-[#3A3F3C] gap-2 shadow-xl rounded-lg'>
                <RiAdminLine className='text-3xl text-warning' />
                <div className='flex flex-col'>
                  <h2>{dashboardOverview?.totalPractices}</h2>
                  <span className='text-tertiary text-sm'>Practices</span>
                </div>
              </section>
              {/* <section className='flex w-1/2 cursor-pointer p-2 border border-[#3A3F3C] gap-2 shadow-xl rounded-lg'>
              <MdOutlinePendingActions className='text-3xl text-tertiary' />
              <div className='flex flex-col'>
                <h2>120</h2>
                <span className='text-tertiary text-sm'>Pending Invites</span>
              </div>
            </section> */}
            </div>

          </CardLayout>
          <CardLayout className='flex flex-col w-full px-4'>
            <Tabs defaultActiveKey="1" items={items} onChange={onChange} className="custom-org-tabs" />
          </CardLayout>
          <CardLayout className='w-full'>
            <AchivementsSection />
          </CardLayout>
        </section>
      </div>
    </>
  )
}

export default OrganizationUserUI
