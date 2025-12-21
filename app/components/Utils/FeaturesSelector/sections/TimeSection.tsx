import { setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'

const times = ['15s', '30s', '1m']

const TimeSection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.time
  )
  return (
    <div className='flex gap-5'>
      {times.map(time => (
        <span
          key={time}
          onClick={() =>
            dispatch(setMenuSelection({ menu: 'time', value: time }))
          }
          className={`cursor-pointer transition-colors
            ${selected === time ? 'text-primary' : 'text-secondary'}
          `}
        >
          {time}
        </span>
      ))}
    </div>
  )
}

export default TimeSection