import { ContentFilter, setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const ContentSection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.content
  )
  const isActive = (value: ContentFilter) => selected.includes(value)

  return (
    <div className='flex gap-5'>
      <span onClick={() => dispatch(setMenuSelection({ menu: 'content', value: 'numbers' }))} className={`${isActive('numbers') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>#Numbers</span>
      <span onClick={() => dispatch(setMenuSelection({ menu: 'content', value: 'punctuation' }))} className={`${isActive('punctuation') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>@Punctuation</span>
      <span onClick={() => dispatch(setMenuSelection({ menu: 'content', value: 'caps' }))} className={`${isActive('caps') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>CAPS</span>
    </div>
  )
}

export default ContentSection