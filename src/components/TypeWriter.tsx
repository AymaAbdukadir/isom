import React, { useState, useEffect } from 'react'

interface TypeWriterProps {
  texts: string[]
  className?: string
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}

const TypeWriter: React.FC<TypeWriterProps> = ({
  texts,
  className = '',
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = texts[currentTextIndex]
      
      if (isPaused) {
        setIsPaused(false)
        setIsDeleting(true)
        return
      }

      if (isDeleting) {
        // Deleting characters
        if (currentText.length > 0) {
          setCurrentText(prev => prev.slice(0, -1))
        } else {
          // Move to next text
          setIsDeleting(false)
          setCurrentTextIndex(prev => (prev + 1) % texts.length)
        }
      } else {
        // Typing characters
        if (currentText.length < fullText.length) {
          setCurrentText(prev => fullText.slice(0, prev.length + 1))
        } else {
          // Finished typing, pause before deleting
          setIsPaused(true)
        }
      }
    }, 
      isPaused ? pauseDuration :
      isDeleting ? deletingSpeed :
      typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [currentText, currentTextIndex, isDeleting, isPaused, texts, typingSpeed, deletingSpeed, pauseDuration])

  return (
    <span className={className}>
      {currentText}
      <span className="typewriter-cursor inline-block w-1 h-[1em] bg-teal-400 ml-1"></span>
    </span>
  )
}

export default TypeWriter