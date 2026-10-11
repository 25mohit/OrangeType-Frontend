import { setMenuSelection } from '@/slices/featuresSelectorSlice'
import { setDuration } from '@/slices/testSlice'
import { RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'

const times = ['15s', '30s', '1m', '2m', '3m', '5m']

export const parseTimeToSeconds = (time: string): number => {
  if (time.endsWith('s')) return parseInt(time)
  if (time.endsWith('m')) return parseInt(time) * 60
  return 30
}
const TimeSection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.time
  )

  return (
    <div className='flex gap-5'>
      {times.map(time => (
        <button
          type="button"
          key={time}
          onClick={() => {
            dispatch(setMenuSelection({ menu: 'time', value: time }))
            dispatch(setDuration(parseTimeToSeconds(time)))
          }
          }
          className={`cursor-pointer text-sm transition-colors
            ${selected === time ? 'text-primary' : 'text-secondary'}
          `}
          aria-pressed={selected === time}
        >
          {time}
        </button>
      ))
      }
    </div >
  )
}

export default TimeSection
