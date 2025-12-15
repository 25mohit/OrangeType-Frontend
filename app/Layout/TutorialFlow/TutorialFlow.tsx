import React from 'react'
import Keyboard from './components/Keyboard'

const TutorialFlow = () => {
  return (
    <div className="min-h-screen bg-red-100 fixed w-full !z-10 flex pt-40 justify-center">
      <Keyboard />
    </div>
  )
}

export default TutorialFlow