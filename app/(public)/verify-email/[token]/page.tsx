'use client'

import ButtonField from '@/app/components/Utils/ButtonField'
import axiosInstance from '@/lib/axios'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useState } from 'react'

export default function VerifyEmailPage() {
  const params = useParams()
  const token = params.token as string
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [message, setMessage] = useState('Confirm your email address to activate your OrangeType account.')

  const verify = async () => {
    if (!/^[a-f0-9]{64}$/i.test(token)) {
      setMessage('This verification link is invalid.')
      return
    }

    setLoading(true)
    try {
      const response = await axiosInstance.post(`/api/auth/verify-email/${token}`, {})
      setSuccess(Boolean(response.data?.success))
      setMessage(response.data?.message || 'Email verified successfully.')
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Unable to verify this email link.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-5 text-white">
      <section className="w-full max-w-lg rounded-3xl border border-gray-700 p-8 flex flex-col gap-5 text-center">
        <h1 className="text-3xl font-semibold">Verify your email</h1>
        <p className="text-gray-400">{message}</p>
        {success ? (
          <Link className="rounded-xl bg-primary px-5 py-3 font-semibold" href="/login">Continue to login</Link>
        ) : (
          <ButtonField loading={loading} onClick={verify} label="Verify email address" className="w-full" />
        )}
      </section>
    </main>
  )
}
