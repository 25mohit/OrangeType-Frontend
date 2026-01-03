import { clearContent, setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const categories = [
  { key: 'normal', value: 'Normal' },
  { key: 'corporate', value: 'Corporate' },
  { key: 'govt', value: 'Govt.Jobs' },
  { key: 'coding', value: 'Coding' }
]
const CategorySection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.category
  )
  return (
    <div className='flex gap-5'>
      {
        categories?.map((category: any) => (
          <span onClick={() => [dispatch(setMenuSelection({ menu: 'category', value: category.key })), dispatch(clearContent())]} key={category.key} className={`${selected === category.key ? 'text-primary' : 'text-secondary'} text-sm cursor-pointer`}>{category.value}</span>
        ))
      }
    </div>
  )
}

export default CategorySection