'use client'
import { Tabs, TabsProps } from 'antd';
import MySelf from './components/MySelf/MySelf'
import OrganizationStats from './components/OrganizationStats/OrganizationStats'

const ProfileStatistics = () => {
  const items: TabsProps['items'] = [
    // {
    //   key: '1',
    //   label: 'All Members',
    //   children: <AllMemberTable />,
    // },
    {
      key: '2',
      label: 'My Self',
      children: <MySelf />,
    },
    {
      key: '3',
      label: 'Organization Stats',
      children: <OrganizationStats />,
    },
  ];
  return (
    <>
    <Tabs defaultActiveKey="1" items={items} className="custom-org-tabs" />
    </>
  )
}

export default ProfileStatistics