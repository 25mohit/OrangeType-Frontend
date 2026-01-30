'use client'
import { Tabs, TabsProps } from 'antd';
import MySelf from './components/MySelf/MySelf'
import OrganizationStats from './components/OrganizationStats/OrganizationStats'
import { PADDING_TOP } from './student-leaderboard/page';
import { RootState } from '@/store/store';
import { useSelector } from 'react-redux';

const ProfileStatistics = () => {
  const items: TabsProps['items'] = [
    // {
    //   key: '1',
    //   label: 'All Members',
    //   children: <AllMemberTable />,
    // },
    {
      key: '1',
      label: 'Organization Stats',
      children: <OrganizationStats />,
    },
    {
      key: '2',
      label: 'My Self',
      children: <MySelf />,
    },
  ];
  const { isLoggedInUser } = useSelector(
    (state: RootState) => state.auth
  )
  console.log('isLoggedInUser',isLoggedInUser)
  return (
    <div className={`${PADDING_TOP}`}>
      {
        isLoggedInUser?.isOrg ? 
        <Tabs defaultActiveKey="1" items={items} className="custom-org-tabs" />
        : <MySelf />
      }
    </div>
  )
}

export default ProfileStatistics