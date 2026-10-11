import { setMenuSelection } from "@/slices/featuresSelectorSlice"
import { RootState } from "@/store/store"
import { useDispatch, useSelector } from "react-redux"

const DifficultySection = () => {
    const dispatch = useDispatch()
    const selected = useSelector(
        (state: RootState) => state.features.selected.difficulty
    )
    return (
        <div className='flex text-sm gap-5'>
            {(['easy', 'medium', 'hard'] as const).map((difficulty) => (
                <button
                    type="button"
                    key={difficulty}
                    className={`${selected === difficulty ? 'text-primary' : 'text-secondary'} cursor-pointer capitalize`}
                    onClick={() => dispatch(setMenuSelection({ menu: 'difficulty', value: difficulty }))}
                    aria-pressed={selected === difficulty}
                >
                    {difficulty}
                </button>
            ))}
        </div>
    )
}

export default DifficultySection
