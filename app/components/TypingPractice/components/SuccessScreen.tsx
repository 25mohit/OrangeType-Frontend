import PageLayout from '@/app/Layout/PageLayout'
import { RefreshIcon } from '../../icons'
import { Tooltip } from 'antd'
import TimelineBar from './TimelineBar'

const SuccessScreen = () => {
    const timeline = [
        {
            sec: 2,
            wrong: true,
            backspace: false,
        },
        {
            sec: 14,
            wrong: false,
            backspace: true,
        },
        {
            sec: 16,
            wrong: true,
            backspace: false,
        },
        {
            sec: 19,
            wrong: false,
            backspace: true,
        },
    ]
    return (
        <PageLayout>
            <div className='text-white flex flex-col justify-between p-2 gap-10'>
                <div className='h-full flex min-w-4xl gap-10 mx-auto'>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-extrabold text-2xl'>WPM</h4>
                        <h1 className='text-primary text-7xl font-extrabold'>50</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-extrabold text-2xl'>Accuracy</h4>
                        <h1 className='text-primary text-7xl font-extrabold'>50%</h1>
                    </div>
                    <div className='flex flex-col items-center w-full'>
                        <h4 className='text-disabled font-extrabold text-2xl'>Time</h4>
                        <h1 className='text-primary text-7xl font-extrabold'>50s</h1>
                    </div>
                </div>
                <div className='h-full'>
                    <div className='flex flex-col gap-2'>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-error rounded-full' />
                            <p className='text-lg'>Wrong Word | 3</p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-warning rounded-full' />
                            <p className='text-lg'>Backspace | 3</p>
                        </div>
                        <div className='flex items-center gap-3'>
                            <span className='w-4 h-4 bg-information rounded-full' />
                            <p className='text-lg'>Missed | 3</p>
                        </div>
                    </div>
                </div>
                <div className='h-full flex flex-col gap-8'>
                    <div className='flex flex-col gap-3'>
                        <TimelineBar timeline={timeline} totalTime={30}/>
                    </div>
                    <div className='flex px-3 items-center justify-between'>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>Total Words</h5>
                            <p className='text-primary text-xl font-extrabold'>50</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>RAW WPM</h5>
                            <p className='text-primary text-xl font-extrabold'>50</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>Correct Word</h5>
                            <p className='text-primary text-xl font-extrabold'>50</p>
                        </div>
                        <div className='flex flex-col items-center'>
                            <h5 className='text-disabled'>Keystrokes</h5>
                            <p className='text-primary text-xl font-extrabold'>50</p>
                        </div>
                    </div>
                </div>
                <div className='h-full flex justify-center'>
                    <Tooltip title="Test Again" placement='top'>
                        <RefreshIcon className='w-8 h-8 cursor-pointer' />
                    </Tooltip>
                </div>
            </div>
        </PageLayout>
    )
}

export default SuccessScreen