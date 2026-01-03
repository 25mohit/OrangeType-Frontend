import { clearCategory, ContentFilter, setMenuSelection } from '@/slices/featuresSelectorSlice'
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
    <div className='flex gap-5 text-sm'>
      <span onClick={() => [dispatch(setMenuSelection({ menu: 'content', value: 'numbers' })), dispatch(clearCategory())]} className={`${isActive('numbers') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>#Numbers</span>
      <span onClick={() => [dispatch(setMenuSelection({ menu: 'content', value: 'punctuation' })), dispatch(clearCategory())]} className={`${isActive('punctuation') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>@Punctuation</span>
      <span onClick={() => [dispatch(setMenuSelection({ menu: 'content', value: 'caps' })), dispatch(clearCategory())]} className={`${isActive('caps') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>CAPS</span>
    </div>
  )
}

export default ContentSection