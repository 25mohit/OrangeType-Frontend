import { clearContent, setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'

const categories = [
  { key: 'normal', value: 'Normal' },
  { key: 'corporate', value: 'Corporate' },
  { key: 'govt', value: 'Govt.Jobs' },
  { key: 'coding', value: 'Coding' }
]
const CategorySection = () => {
  const dispatch = useDispatch()
  const { category: selected, language } = useSelector(
    (state: RootState) => state.features.selected
  )

  const visibleCategories =
    language === 'en'
      ? categories
      : categories.filter((category) => category.key === 'normal')

  return (
    <div className='flex gap-5'>
      {
        visibleCategories?.map((category: any) => (
          <span onClick={() => [dispatch(setMenuSelection({ menu: 'category', value: category.key })), dispatch(clearContent())]} key={category.key} className={`${selected === category.key ? 'text-primary' : 'text-secondary'} text-sm cursor-pointer`}>{category.value}</span>
        ))
      }
    </div>
  )
}

export default CategorySection
