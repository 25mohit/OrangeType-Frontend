'use client'

import React, { useEffect, useState } from 'react'

type Slide = {
  id: number
  asset?: React.ReactNode
}

type ImageSliderProps = {
  slides: Slide[]
  autoPlay?: boolean
  interval?: number
}

const ImageSlider: React.FC<ImageSliderProps> = ({
  slides,
  autoPlay = true,
  interval = 3500,
}) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const canRotate = autoPlay && slides.length > 1
  const currentSlide = activeIndex % (slides.length || 1)

  useEffect(() => {
    if (!canRotate || paused || hovered) return

    const timer = window.setInterval(() => {
      setActiveIndex(prev => (prev + 1) % slides.length)
    }, interval)
    return () => window.clearInterval(timer)
  }, [canRotate, hovered, interval, paused, slides.length])

  return (
    <div
      className="relative border border-gray-700 shadow-3xl min-h-145 rounded-3xl bg-orange-100 overflow-hidden flex items-center justify-center"
      role="region"
      aria-label="Account highlights"
      onFocusCapture={event => {
        if (event.target.matches(':focus-visible') && !event.currentTarget.contains(event.relatedTarget)) {
          setPaused(true)
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          aria-hidden={index !== currentSlide}
          className={`
            absolute inset-0
            transition-all duration-700 ease-in-out flex items-center justify-center
            ${index === currentSlide
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95'}
          `}
        >
          {slide?.asset}
        </div>
      ))}

      <div className="absolute bottom-3 flex flex-wrap items-center justify-center gap-1 px-2">
        {canRotate && (
          <button
            type="button"
            className="min-h-6 rounded-full bg-orange-100 px-2 text-xs font-medium text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
            onClick={() => setPaused(previous => !previous)}
          >
            {paused ? 'Start slideshow' : 'Pause slideshow'}
          </button>
        )}
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Show slide ${index + 1} of ${slides.length}`}
            aria-current={index === currentSlide ? true : undefined}
            onClick={() => {
              setActiveIndex(index)
              setPaused(true)
            }}
            className="flex min-h-6 min-w-6 items-center justify-center px-1 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            <span
              aria-hidden="true"
              className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-6 bg-blue-500' : 'w-2 bg-gray-300'}`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ImageSlider
