import ButtonField from '@/app/components/Utils/ButtonField'
import { CrossIcon } from '@/app/icons'
import { motion, Variants } from 'framer-motion'
import { useRouter } from 'next/navigation'

const popupVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 40,
        scale: 0.9,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 300,
            damping: 20,
        },
    },
    exit: {
        opacity: 0,
        y: 40,
        scale: 0.9,
        transition: {
            duration: 0.2,
        },
    },
}

const LoginPopup = ({ onClose, label = 'result' }: { onClose: any, label?: string }) => {
    const router = useRouter()

    return (
        <motion.div
            variants={popupVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-surface fixed bottom-15 right-20 p-4 flex flex-col gap-3
  rounded-lg z-50
  shadow-[0_0_10px_0px_rgba(255,136,0,0.2),0_0_150px_50px_rgba(255,136,0,0.35)]"
        >
            <button
                type='button'
                aria-label='Close login reminder'
                onClick={onClose}
                className='absolute -top-3 bg-surface p-2 rounded-full -left-3 cursor-pointer'
            >
                <CrossIcon aria-hidden='true' />
            </button>
            <h3 className='text-sm select-none'>Login to Save your {label}.</h3>
            <div className='flex gap-3'>
                <ButtonField onClick={() => router.push('/sign-up')} className='w-1/2 select-none' small label='Signup' />
                <button onClick={() => router.push('/login')} className='rounded-lg cursor-pointer select-none w-1/2 text-[12px] text-white font-[500] shadow-2xl border border-disabled'>Login</button>
            </div>
        </motion.div>
    )
}

export default LoginPopup
