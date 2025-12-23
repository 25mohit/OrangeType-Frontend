import { setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ContentSection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.content
  )
  return (
    <div className='flex gap-5'>
      <span onClick={() => dispatch(setMenuSelection({menu: 'content', value: 'numbers'}))} className={`${selected === 'numbers' ? 'text-primary' : 'text-secondary'}`}>#Numbers</span>
      <span onClick={() => dispatch(setMenuSelection({menu: 'content', value: 'punctuation'}))} className={`${selected === 'punctuation' ? 'text-primary' : 'text-secondary'}`}>@Punctuation</span>
      <span onClick={() => dispatch(setMenuSelection({menu: 'content', value: 'caps'}))} className={`${selected === 'caps' ? 'text-primary' : 'text-secondary'}`}>CAPS</span>
    </div>
  )
}

export default ContentSection