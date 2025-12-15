import React, { useEffect, useState } from 'react'

interface MousePosition {
  x: number
  y: number
}

const MouseTracker: React.FC = () => {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      {/* Main cursor effect */}
      <div 
        className={`fixed pointer-events-none z-50 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="w-8 h-8 border-2 border-teal-400/30 rounded-full animate-pulse" />
      </div>

      {/* Trailing effect */}
      <div 
        className={`fixed pointer-events-none z-40 transition-all duration-500 ease-out ${isVisible ? 'opacity-60' : 'opacity-0'}`}
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="w-12 h-12 bg-gradient-to-r from-teal-500/10 to-teal-400/10 rounded-full blur-sm" />
      </div>

      {/* Dot trail */}
      <div 
        className={`fixed pointer-events-none z-45 transition-all duration-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="w-2 h-2 bg-teal-400 rounded-full" />
      </div>
    </>
  )
}

export default MouseTracker