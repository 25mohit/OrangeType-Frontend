import TextareaField from '../../TextareaField'
import ButtonField from '../../ButtonField'
import { useDispatch } from 'react-redux'
import { useState } from 'react'
import { resetTest } from '@/slices/testSlice'
import { setActiveMenu, setCustomText } from '@/slices/featuresSelectorSlice'

const MAX_CUSTOM_TEXT_LENGTH = 5000

const CustomeSection = () => {
  const dispatch = useDispatch()
  const [text, setText] = useState('')

  const handleStart = () => {
    if (!text.trim()) return
    dispatch(resetTest())
    dispatch(setCustomText(text.trim()))
    dispatch(setActiveMenu(null))
  }
  
  return (
    <div className='relative'>
      <TextareaField label='Enter your custom text here' rows={5} maxLength={MAX_CUSTOM_TEXT_LENGTH} value={text} onChange={(event) => setText(event.target.value)} />
      <span className='absolute bottom-4 right-3 text-xs text-disabled' aria-live='polite'>
        {text.length}/{MAX_CUSTOM_TEXT_LENGTH}
      </span>
      <ButtonField className='absolute bottom-4 left-1/2 -translate-x-1/2' label='Start Practicing' small={true} disabled={!text.trim()} onClick={handleStart} />
    </div>
  )
}

export default CustomeSection
