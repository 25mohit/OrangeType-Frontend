'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import ButtonField from './ButtonField'
import { IoCaretBackOutline, IoChevronBack } from "react-icons/io5";

const BackButton = () => {
    const router = useRouter()

    return (
        <ButtonField icon={<IoCaretBackOutline />} small label="Back" outlined onClick={() => router.push('/user/statistics')} />
    )
}

export default BackButton