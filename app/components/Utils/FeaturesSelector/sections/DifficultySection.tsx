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
            <span className={`${selected === 'easy' ? 'text-primary' : 'text-secondary'} cursor-pointer`} onClick={() => dispatch(setMenuSelection({ menu: 'difficulty', value: 'easy' }))}>Easy</span>
            <span className={`${selected === 'medium' ? 'text-primary' : 'text-secondary'} cursor-pointer`} onClick={() => dispatch(setMenuSelection({ menu: 'difficulty', value: 'medium' }))}>Medium</span>
            <span className={`${selected === 'hard' ? 'text-primary' : 'text-secondary'} cursor-pointer`} onClick={() => dispatch(setMenuSelection({ menu: 'difficulty', value: 'hard' }))}>Hard</span>
        </div>
    )
}

export default DifficultySection