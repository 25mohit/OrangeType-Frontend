'use client'

import { motion, AnimatePresence } from 'framer-motion'
import TimeSection from './sections/TimeSection'
import ContentSection from './sections/ContentSection'
import CategorySection from './sections/CategorySection'
import CustomeSection from './sections/CustomeSection'
import { RefreshIcon } from '../../icons'
import {
  setActiveMenu,
  resetAll,
} from '@/slices/featuresSelectorSlice'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store/store'
import { Tooltip } from 'antd'
import { useEffect, useRef } from 'react'
import { resetDuration } from '@/slices/testSlice'
import DifficultySection from './sections/DifficultySection'

export type MenuKey = 'time' | 'content' | 'category' | 'custom' | 'difficulty'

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
    { key: 'time', label: `Time ${selected.time ? `| ${selected.time}` : ''}` },
    {
      key: 'content', label: `Content${selected.content.length
        ? ` | ${selected.content.join(', ')}`
        : ''
        }`
    },
    { key: 'difficulty', label: 'Difficulty' },
    { key: 'category', label: `Category ${selected.category ? `| ${selected.category}` : ''}` },
    { key: 'custom', label: 'Custom' },
  ] as const

  const renderSection = () => {
    switch (activeMenu) {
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
    <div ref={containerRef} className={`relative left-1/2 -translate-x-1/2 -top-20 bg-surface w-fit ${activeMenu ? 'rounded-t-lg' : 'rounded-lg'} shadow-xl px-8 max-md:px-4 max-md:py-2 py-4 transition-opacity z-100 duration-300 ease-in-out ${isRunning ? 'hidden' : ''}`}>
      {/* OPTIONS */}
      <div className="relative max-md:max-w-full max-md:overflow-auto flex gap-4 max-md:gap-1 items-center">
        {options.map(opt => {
          const hasSelection =
            opt.key === 'content'
              ? selected.content.length > 0
              : !!selected[opt.key as keyof typeof selected]

          return (
            <button
              key={opt.key}
              onClick={() => dispatch(setActiveMenu(opt.key))}
              className={`relative cursor-pointer px-2 py-1 transition-colors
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
              <span className={`relative max-md:text-sm whitespace-nowrap ${activeMenu === opt.key ? 'text-primary' : ''}`}>{opt.label}</span>
            </button>)
        })}
        <Tooltip title="Reset" placement='top'>
          <RefreshIcon onClick={() => {dispatch(resetAll()), dispatch(resetDuration())}} className="cursor-pointer" />
        </Tooltip>
      </div>

      {/* CONTENT (AUTO HEIGHT + SMOOTH) */}
      <AnimatePresence mode="wait">
        {activeMenu && (
          <motion.div
            key={activeMenu}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            layout
            className="absolute rounded-b-lg bg-surface px-8 pb-4 left-0 top-full w-full border-t max-md:w-full border-disabled text-white pt-6 max-md:pt-2 max-md:text-sm"
          >
            {renderSection()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default FeaturesSelector
