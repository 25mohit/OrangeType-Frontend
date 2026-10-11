'use client'

import { motion, AnimatePresence } from 'framer-motion'
import TimeSection from './sections/TimeSection'
import ContentSection from './sections/ContentSection'
import CategorySection from './sections/CategorySection'
import CustomeSection from './sections/CustomeSection'
import {
  setActiveMenu,
  resetAll,
} from '@/slices/featuresSelectorSlice'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { Tooltip } from 'antd'
import { useEffect, useRef } from 'react'
import { resetDuration, resetTest } from '@/slices/testSlice'
import DifficultySection from './sections/DifficultySection'
import { FaUndoAlt } from 'react-icons/fa'
import LanguageSection from './sections/LanguageSection'

export type MenuKey = 'time' | 'content' | 'category' | 'custom' | 'difficulty' | 'language'

export type SelectedOptions = Partial<Record<MenuKey, string>>

const FeaturesSelector = () => {
  const dispatch = useDispatch()
  const containerRef = useRef<HTMLDivElement>(null)

  const { activeMenu, selected } = useSelector((state: RootState) => state.features)
  const { isRunning } = useSelector((state: RootState) => state.test)

  /* 🔹 CLICK OUTSIDE HANDLER */
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        dispatch(setActiveMenu(null))
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [dispatch])

  const options = [
    // { key: 'language', label: `${selected.language === 'hi' ? 'Hindi' : 'English'}` },
    { key: 'time', label: `${selected.time ? `T. ${selected.time}` : 'Time'}` },
    {
      key: 'content', label: `${selected.content.length
        ? `Content - ${selected.content.map((item) => item === 'caps' ? 'CAPS' : item[0].toUpperCase() + item.slice(1)).join(', ')}`
        : 'Content'
        }`
    },
    { key: 'difficulty', label: `Difficulty ${selected.difficulty ? `- ${selected.difficulty}` : ''}` },
    { key: 'category', label: `Category ${selected.category ? `- ${selected.category}` : ''}` },
    { key: 'custom', label: 'Custom' },
  ] as const

  const renderSection = () => {
    switch (activeMenu) {
      case 'language':
        return <LanguageSection />
      case 'time':
        return <TimeSection />
      case 'content':
        return <ContentSection />
      case 'category':
        return <CategorySection />
      case 'difficulty':
        return <DifficultySection />
      case 'custom':
        return <CustomeSection />
      default:
        return null
    }
  }

  return (
    <div ref={containerRef} className={`bg-surface mb-3 relative w-fit max-w-full ${activeMenu ? 'rounded-t-lg' : 'rounded-lg'} shadow-xl px-4 max-md:py-2 py-3 transition-opacity z-10 duration-300 ease-in-out ${isRunning ? 'hidden' : ''}`}>
      {/* OPTIONS */}
      <div className=" max-md:max-w-full max-md:overflow-auto flex max-md:gap-1 items-center">
        {options.map((opt, index) => {
          const hasSelection =
            opt.key === 'content'
              ? selected.content.length > 0
              : opt.key === 'custom'
                ? Boolean(selected.customText)
              : !!selected[opt.key as keyof typeof selected]

          return (
            <div key={opt.key} title={opt.key.toUpperCase()} className='flex items-center'>
              <button
                type="button"
                onClick={() => dispatch(setActiveMenu(activeMenu === opt.key ? null : opt.key))}
                aria-expanded={activeMenu === opt.key}
                aria-controls={`feature-panel-${opt.key}`}
                className={`relative flex items-center cursor-pointer gap-1 transition-colors
                ${hasSelection ? 'text-primary' : 'text-disabled'}
              `}
              >
                {activeMenu === opt.key && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-md"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`relative text-sm whitespace-nowrap capitalize ${activeMenu === opt.key ? 'text-primary' : ''}`}>{opt.label}</span>
              </button>
              {index < options.length - 1 && <span className='text-gray-700 mx-2'>|</span>}
            </div>
          )
        })}
        <Tooltip title="Reset settings and test" placement='top'>
          <button
            type="button"
            aria-label="Reset settings and test"
            onClick={() => {
              dispatch(resetAll())
              dispatch(resetDuration())
              dispatch(resetTest())
            }}
            className="ml-3 rounded p-1 text-secondary transition-colors hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <FaUndoAlt aria-hidden="true" />
          </button>
        </Tooltip>
      </div>
      {/* CONTENT (AUTO HEIGHT + SMOOTH) */}
      <AnimatePresence mode="wait">
        {activeMenu && (
          <motion.div
            key={activeMenu}
            id={`feature-panel-${activeMenu}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            layout
            className="absolute rounded-b-lg bg-surface px-4 left-0 top-full w-full border-t max-md:w-full border-disabled text-white py-4"
          >
            {renderSection()}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  )
}

export default FeaturesSelector
