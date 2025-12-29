import TextareaField from '../../TextareaField'
import ButtonField from '../../ButtonField'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { useState } from 'react'
import { resetTest } from '@/slices/testSlice'
import { setActiveMenu, setCustomText } from '@/slices/featuresSelectorSlice'

const CustomeSection = () => {
  const dispatch = useDispatch()
  const [text, setText] = useState('')

  const { activeMenu, selected } = useSelector((state: RootState) => state.features)

  const handleStart = () => {
    if (!text.trim()) return
    dispatch(resetTest())
    dispatch(setCustomText(text.trim()))
    dispatch(setActiveMenu(null))
  }
  
  return (
    <div className='relative'>
      <TextareaField label='Enter your custom text here' rows={5} value={text} onChange={(e: any) => setText(e.target.value)} />
      <ButtonField className='absolute bottom-4 left-1/2 -translate-x-1/2' label='Start Practicing' small={true} onClick={handleStart} />
    </div>
  )
}

export default CustomeSection