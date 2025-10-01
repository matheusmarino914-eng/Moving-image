"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"

export function MovingImage() {
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const [isExploded, setIsExploded] = useState(false)
  const [velocity, setVelocity] = useState({ x: 2, y: 2 })
  const animationRef = useRef<number>()

  useEffect(() => {
    if (isExploded) return

    const moveImage = () => {
      setPosition((prev) => {
        let newX = prev.x + velocity.x
        let newY = prev.y + velocity.y
        let newVelX = velocity.x
        let newVelY = velocity.y

        // Bounce off edges with random direction change
        if (newX <= 0 || newX >= 90) {
          newVelX = -velocity.x + (Math.random() - 0.5) * 2
          newX = newX <= 0 ? 0 : 90
        }
        if (newY <= 0 || newY >= 90) {
          newVelY = -velocity.y + (Math.random() - 0.5) * 2
          newY = newY <= 0 ? 0 : 90
        }

        if (newVelX !== velocity.x || newVelY !== velocity.y) {
          setVelocity({ x: newVelX, y: newVelY })
        }

        return { x: newX, y: newY }
      })

      animationRef.current = requestAnimationFrame(moveImage)
    }

    animationRef.current = requestAnimationFrame(moveImage)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [velocity, isExploded])

  const handleClick = () => {
    setIsExploded(true)

    // Reset after 5 seconds
    setTimeout(() => {
      setIsExploded(false)
      setPosition({ x: 50, y: 50 })
      setVelocity({
        x: (Math.random() - 0.5) * 4,
        y: (Math.random() - 0.5) * 4,
      })
    }, 5000)
  }

  if (isExploded) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="animate-explosion">
          <h1 className="text-6xl md:text-9xl font-bold text-white text-center animate-bounce">HAHA OTÁRIO! 😂</h1>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed cursor-pointer transition-transform hover:scale-110"
      style={{
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      onClick={handleClick}
    >
      <div className="relative w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden shadow-2xl border-4 border-white animate-pulse">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot_20250930-205400~2.png-hPrviYGNUssA7G7iwyG9OvuRJuQrMS.jpeg"
          alt="Moving image"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  )
}
