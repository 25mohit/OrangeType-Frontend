import { setMenuSelection } from '@/slices/featuresSelectorSlice'
import { RootState } from '@/store/store'
import { useDispatch, useSelector } from 'react-redux'

const modes = [
  { key: 'combined', value: 'Combined' },
  { key: 'individual', value: 'Individual' },
] as const

const HindiModeSection = () => {
  const dispatch = useDispatch()
  const selected = useSelector(
    (state: RootState) => state.features.selected.hindiMode
  )

  return (
    <div className='flex text-sm gap-5'>
      {modes.map((mode) => (
        <span
          key={mode.key}
          className={`${selected === mode.key ? 'text-primary' : 'text-secondary'} cursor-pointer`}
          onClick={() =>
            dispatch(setMenuSelection({ menu: 'hindiMode', value: mode.key }))
          }
        >
          {mode.value}
        </span>
      ))}
    </div>
  )
}

export default HindiModeSection
