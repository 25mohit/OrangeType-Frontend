import React from 'react'
import { redirect } from 'next/navigation'

const User = () => {
  redirect('/user/profile')
}

export default User