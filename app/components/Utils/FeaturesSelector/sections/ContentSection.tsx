import { type ContentFilter, setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'

const ContentSection = () => {
  const dispatch = useDispatch()
  const { content: selected, language } = useSelector(
    (state: RootState) => state.features.selected
  )
  const isActive = (value: ContentFilter) => selected.includes(value)

  if (language && language !== 'en') {
    return (
      <div className='text-sm text-secondary'>
        Content filters are available for English only right now.
      </div>
    )
  }

  return (
    <div className='flex gap-5 text-sm'>
      <button type="button" onClick={() => dispatch(setMenuSelection({ menu: 'content', value: 'numbers' }))} aria-pressed={isActive('numbers')} className={`${isActive('numbers') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>#Numbers</button>
      <button type="button" onClick={() => dispatch(setMenuSelection({ menu: 'content', value: 'punctuation' }))} aria-pressed={isActive('punctuation')} className={`${isActive('punctuation') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>@Punctuation</button>
      <button type="button" onClick={() => dispatch(setMenuSelection({ menu: 'content', value: 'caps' }))} aria-pressed={isActive('caps')} className={`${isActive('caps') ? 'text-primary' : 'text-secondary'} cursor-pointer`}>CAPS</button>
    </div>
  )
}

export default ContentSection
