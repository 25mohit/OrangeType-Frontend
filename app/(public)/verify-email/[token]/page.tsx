import { redirect } from 'next/navigation'

export default async function LegacyVerificationLink({ params }: { params: Promise<{ token: string }> }) {
    const { token } = await params
    redirect(/^[a-f0-9]{64}$/i.test(token) ? `/verify-email#${token}` : '/verify-email')
}
