import React, { useState } from 'react'
import { LucideIcon } from 'lucide-react'

interface AnimatedIconProps {
  Icon: LucideIcon
  size?: number
  className?: string
  hoverEffect?: 'scale' | 'rotate' | 'bounce' | 'pulse' | 'shake'
  color?: string
}

const AnimatedIcon: React.FC<AnimatedIconProps> = ({
  Icon,
  size = 24,
  className = '',
  hoverEffect = 'scale',
  color = 'currentColor'
}) => {
  const [isHovered, setIsHovered] = useState(false)

  const getHoverAnimation = () => {
    switch (hoverEffect) {
      case 'scale':
        return isHovered ? 'transform scale-110' : 'transform scale-100'
      case 'rotate':
        return isHovered ? 'transform rotate-12' : 'transform rotate-0'
      case 'bounce':
        return isHovered ? 'animate-bounce' : ''
      case 'pulse':
        return isHovered ? 'animate-pulse' : ''
      case 'shake':
        return isHovered ? 'animate-shake' : ''
      default:
        return 'transform scale-100'
    }
  }

  return (
    <div
      className={`inline-flex items-center justify-center transition-all duration-300 ease-out cursor-pointer ${getHoverAnimation()} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Icon 
        size={size} 
        color={color}
        className="transition-colors duration-300"
      />
    </div>
  )
}

export default AnimatedIcon