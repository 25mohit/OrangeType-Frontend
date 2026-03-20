import { clearAuthState, socialMediaLogin } from '@/slices/authSlice'
import { showNotification } from '@/slices/notificationSlice'
import { hideLoader, showLoader } from '@/slices/uiSlice'
import { AppDispatch, RootState } from '@/store/store'
import { signIn, signOut, useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { FaGithub, FaGitlab, FaGoogle } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { useDispatch, useSelector } from 'react-redux'
import { redirect } from 'next/navigation'

const SocialLoginSection = ({ label }: { label: 'login' | 'sign up' }) => {
    const [socialLoading, setSocialLoading] = useState<
        "google" | "github" | "facebook" | "gitlab" | "twitter" | null
    >(null)

    const dispatch = useDispatch<AppDispatch>();
    const { data: session, status } = useSession()

    const { socialRes, socialErr, socialLoading: socLoading } = useSelector((state: RootState) => state.auth);

    useEffect(() => {
        if (socLoading) {
            dispatch(showLoader())
        } else {
            dispatch(hideLoader())
        }
    }, [socLoading])

    const getPlatform = () => {
        if (typeof window === 'undefined') return 'web'
        return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
            ? 'mob'
            : 'web'
    }

    useEffect(() => {
        if (session && Object.keys(session).length > 0 && session.expires !== null) {
            const platform = getPlatform()
            const baseProvider = session.user?.provider // google / github / etc

            const payload = {
                email: session?.user?.email,
                provider: baseProvider ? `${baseProvider}-${platform}` : platform,
                name: session?.user?.name,
                avatar: null,
                providerId: session?.user?.providerId,
                //  provider, providerId, name 
            }
            dispatch(socialMediaLogin({ payload }))
        }

        // signOut()

    }, [session, status])

    useEffect(() => {
        if (socialErr && socialErr?.length && socialErr !== null) {
            dispatch(showNotification({
                message: socialErr || 'Error',
                type: "error",
                placement: "bottomRight",
                duration: 20
            }))
            signOut({ redirect: false })
            dispatch(clearAuthState())
        }
        if (socialRes && Object.keys(socialRes).length > 0) {
            dispatch(showNotification({
                message: socialRes.message,
                type: "success",
                placement: "bottomRight",
            }))
            // dispatch(clearAuthState())
            redirect('/')
        }
    }, [socialErr, socialRes])

    const handleSocialLogin = async (
        provider: "google" | "github" | "facebook" | "gitlab" | "twitter"
    ) => {
        try {
            setSocialLoading(provider)

            await signIn(provider, {
                redirect: false, // 🔑 prevents auto redirect
            })
        } catch (err) {
            dispatch(
                showNotification({
                    message: "Social login failed",
                    type: "error",
                    placement: "bottomRight",
                })
            )
        } finally {
            setSocialLoading(null)
        }
    }

    return (
        <>
            <div className="flex my-4 whitespace-nowrap items-center gap-2 text-gray-500 text-sm">
                <span className="w-full h-[0.1px] bg-gray-700" />Or {label} with
                <span className="w-full h-[0.1px] bg-gray-700" />
            </div>

            <div className="flex w-full items-center gap-3">
                {/* <Tooltip color="orange" title="Login with Google" placement="top"> */}
                <div onClick={() => handleSocialLogin('google')} className={`hover:text-primary ${socialLoading === 'google' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
                    <FaGoogle />
                </div>
                {/* </Tooltip> */}
                {/* <Tooltip color="orange" title="Login with Github" placement="top"> */}
                <div onClick={() => signIn('github')} className={`hover:text-primary ${socialLoading === 'github' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
                    <FaGithub />
                </div>
                {/* </Tooltip> */}
                {/* <Tooltip color="orange" title="Login with Gitlab" placement="top"> */}
                <div onClick={() => signIn('gitlab')} className={`hover:text-primary ${socialLoading === 'gitlab' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
                    <FaGitlab />
                </div>
                {/* </Tooltip> */}
                {/* <Tooltip color="orange" title="Login with X" placement="top"> */}
                <div onClick={() => signIn('twitter')} className={`hover:text-primary ${socialLoading === 'twitter' ? 'cursor-not-allowed bg-gray-700' : 'cursor-pointer'} flex-1 justify-center flex rounded-lg h-11 items-center border-gray-500 border`}>
                    <FaXTwitter />
                </div>
                {/* </Tooltip> */}
            </div>
        </>
    )
}

export default SocialLoginSection