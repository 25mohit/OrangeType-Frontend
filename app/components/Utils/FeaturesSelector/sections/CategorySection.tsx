import { setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

const categories = ['Normal', 'Corporate', 'Govt.Jobs', 'Coding']
const CategorySection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.category
  )
  return (
    <div className='flex gap-5'>
      {
        categories?.map((category) => (
          <span onClick={() => dispatch(setMenuSelection({menu: 'category', value: category}))} key={category} className={`${selected === category ? 'text-primary' : 'text-secondary'}`}>{category}</span>
        ))
      }
    </div>
  )
}

export default CategorySection