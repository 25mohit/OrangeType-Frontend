import { updateProfilePicture } from '@/slices/userSlice'
import { AppDispatch, RootState } from '@/store/store'
import { Image, Modal } from 'antd'
import React, { useEffect, useState } from 'react'
import { GiAmericanFootballPlayer } from 'react-icons/gi'
import { useDispatch, useSelector } from 'react-redux'

interface ProfileUpdateProps {
    isOpen: boolean
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
    profieImg: string
    setProfieImg: React.Dispatch<React.SetStateAction<string>>
}

const images = Array.from({ length: 87 }).map(
    (_, i) =>
        `https://orangetype-avatar.s3.ap-south-1.amazonaws.com/avatars/avatar_+(${i + 1}).png`
)
const ProfileUpdate: React.FC<ProfileUpdateProps> = ({ isOpen, setIsOpen, setProfieImg, profieImg }) => {
    const [previewSrc, setPreviewSrc] = useState<string | null>(null)

    const dispatch = useDispatch<AppDispatch>();
    const { avatarLoading, avatarRes } = useSelector((state: RootState) => state.user);

    useEffect(() => {
        if (avatarRes && Object.keys(avatarRes)?.length > 0) {
            if (avatarRes.success) {
                setIsOpen(false)
                setProfieImg(avatarRes.avatarUrl)
                setPreviewSrc('')
            }
        }
    }, [avatarRes])

    return (
        <Modal open={isOpen} width={1400} onCancel={() => setIsOpen(false)} footer={null}>
            <div className='mt-5 flex flex-col gap-8'>
                <div className='w-30 h-30 mx-auto'>
                    {
                        profieImg ?
                            <Image width="100%" height="100%" style={{ objectFit: 'cover', borderRadius: "50%" }} src={`https://orangetype-avatar.s3.ap-south-1.amazonaws.com/avatars/${profieImg}`} />
                            : <GiAmericanFootballPlayer className='text-7xl text-gray-400' title="Set a Avatar" />
                    }
                </div>
                <Image.PreviewGroup
                    preview={{
                        onChange: (current) => {
                            // setPreviewIndex(current)
                            setPreviewSrc(images[current])
                        },
                        actionsRender: (_, { transform }) => (
                            <div className="flex gap-3 items-center">
                                <span className="text-white text-sm">
                                    {transform.scale.toFixed(1)}x
                                </span>

                                <button
                                    disabled={!previewSrc || avatarLoading}
                                    onClick={() => {
                                        if (!previewSrc) return
                                        dispatch(updateProfilePicture({ avatarUrl: previewSrc?.split('/')[4] }))
                                    }}
                                    className="px-4 py-1 rounded-md bg-primary text-white text-sm
                     hover:bg-primary/80 disabled:opacity-50"
                                >
                                    {avatarLoading ? 'Setting...' : 'Set Avatar'}
                                </button>
                            </div>
                        ),
                    }}
                >
                    <section className="justify-center flex flex-wrap gap-1">
                        {images.map((src, index) => (
                            <div
                                key={index}
                                onClick={() => {
                                    // setPreviewIndex(index)
                                    setPreviewSrc(src)
                                }}
                                className="w-20 h-20 max-sm:w-13 max-sm:h-13 aspect-square rounded-lg overflow-hidden cursor-pointer
                 hover:scale-105 transition-transform duration-200"
                            >
                                <Image src={src} />
                            </div>
                        ))}
                    </section>

                </Image.PreviewGroup>
            </div >
        </Modal >
    )
}

export default ProfileUpdate