'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

type Slide = {
  id: number
  asset?: any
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
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startAutoPlay = () => {
    if (!autoPlay) return
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, interval)
  }

  const stopAutoPlay = () => {
    if (timerRef.current) clearInterval(timerRef.current)
  }

  useEffect(() => {
    startAutoPlay()
    return stopAutoPlay
  }, [])

  return (
    <div
      className="relative border border-gray-700 shadow-3xl min-h-[820px] rounded-3xl bg-orange-100 overflow-hidden flex items-center justify-center"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`
            absolute inset-0
            transition-all duration-700 ease-in-out flex items-center justify-center
            ${index === activeIndex
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-95'}
          `}
        >
          {/* <Image
            src={slide.src}
            alt={slide.alt || 'slide'}
            fill
            className="object-cover"
            priority={index === 0}
          /> */}
          {slide?.asset}
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-5 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`
              h-2 rounded-full transition-all duration-300
              ${index === activeIndex
                ? 'w-6 bg-blue-500'
                : 'w-2 bg-gray-300'}
            `}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageSlider
