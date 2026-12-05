import { redirect } from 'next/navigation'

export default async function LegacyResetLink({ params }: { params: Promise<{ secureToken: string }> }) {
    const { secureToken } = await params
    redirect(/^[a-f0-9]{64}$/i.test(secureToken) ? `/set-password#${secureToken}` : '/set-password')
}
