import { Image, Modal } from 'antd'
import React from 'react'

interface ProfileUpdateProps {
    isOpen: boolean
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const images = Array.from({ length: 100 }).map(
    (_, i) =>
        `https://picsum.photos/seed/avatar-${i}/200/200`
)
const ProfileUpdate: React.FC<ProfileUpdateProps> = ({ isOpen, setIsOpen }) => {
    return (
        <Modal open={isOpen} width={1400} onCancel={() => setIsOpen(false)} footer={null}>
            <div className='mt-5 flex flex-col gap-8'>
                <div className='w-30 h-30 mx-auto'>
                    <Image width="100%" height="100%" style={{ objectFit: 'cover', borderRadius: "50%" }} src="https://plus.unsplash.com/premium_photo-1739538279172-9bd4d900e60e?q=80&w=1074&auto=format&fit=crop" />
                </div>
                <section className='grid grid-cols-14 gap-3'>
                    {images.map((src, index) => (
                        <div
                            key={index}
                            className="w-full aspect-square rounded-lg overflow-hidden cursor-pointer
                         hover:scale-105 transition-transform duration-200"
                        >
                            <Image
                                src={src}
                                // preview={false}
                            />
                        </div>
                    ))}
                </section>
            </div>
        </Modal>
    )
}

export default ProfileUpdate