import { setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'

const languages = [
  { key: 'en', value: 'English' },
  { key: 'hi', value: 'Hindi' },
] as const

const LanguageSection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.language
  )

  return (
    <div className='flex text-sm gap-5'>
      {languages.map((language) => (
        <span
          key={language.key}
          className={`${selected === language.key ? 'text-primary' : 'text-secondary'} cursor-pointer`}
          onClick={() =>
            dispatch(setMenuSelection({ menu: 'language', value: language.key }))
          }
        >
          {language.value}
        </span>
      ))}
    </div>
  )
}

export default LanguageSection
