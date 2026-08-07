import React, { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export default function Cursor() {
  const [isEnabled, setIsEnabled] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [coords, setCoords] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState([])
  const shouldReduceMotion = useReducedMotion()

  // Track position
  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  // Spring positioning for lagging effect
  const coreX = useSpring(mouseX, { damping: 25, stiffness: 350 })
  const coreY = useSpring(mouseY, { damping: 25, stiffness: 350 })

  // Trailing springs for the outer HUD ring
  const ringX = useSpring(mouseX, { damping: 18, stiffness: 120 })
  const ringY = useSpring(mouseY, { damping: 18, stiffness: 120 })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)')
    setIsEnabled(mediaQuery.matches)

    if (mediaQuery.matches) {
      document.body.classList.add('custom-cursor-active')
    }

    const queryListener = (e) => {
      setIsEnabled(e.matches)
      if (e.matches) {
        document.body.classList.add('custom-cursor-active')
      } else {
        document.body.classList.remove('custom-cursor-active')
      }
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setCoords({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e) => {
      const target = e.target
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.project-card') ||
        target.closest('.interactive-element') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea')
      ) {
        setIsHovered(true)
      }
    }

    const handleMouseOut = (e) => {
      const target = e.target
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.project-card') ||
        target.closest('.interactive-element') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea')
      ) {
        setIsHovered(false)
      }
    }

    const handleMouseDown = (e) => {
      const newRipple = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY
      }
      setRipples(prev => [...prev, newRipple])
    }

    if (mediaQuery.matches) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseover', handleMouseOver)
      window.addEventListener('mouseout', handleMouseOut)
      window.addEventListener('mousedown', handleMouseDown)
    }

    mediaQuery.addEventListener('change', queryListener)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mouseout', handleMouseOut)
      window.removeEventListener('mousedown', handleMouseDown)
      mediaQuery.removeEventListener('change', queryListener)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [mouseX, mouseY])

  if (!isEnabled || shouldReduceMotion) return null

  const activeColor = isHovered ? '#00F5D4' : '#3A86FF' // Cyan on hover, blue otherwise
  const activeColorGlow = isHovered ? 'rgba(0, 245, 212, 0.4)' : 'rgba(58, 134, 255, 0.4)'

  return (
    <>
      {/* 1. Outer Cyber Ring with rotating notches */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          position: 'fixed',
          left: 0,
          top: 0,
          width: isHovered ? 48 : 36,
          height: isHovered ? 48 : 36,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9998,
          borderRadius: '50%',
          border: `1.5px dashed ${activeColor}`,
          borderColor: activeColor,
          opacity: 0.65
        }}
        animate={{
          rotate: 360,
          scale: isHovered ? [1, 1.15, 1] : 1
        }}
        transition={{
          rotate: { repeat: Infinity, duration: 6, ease: 'linear' },
          scale: { repeat: isHovered ? Infinity : 0, duration: 1.5, ease: 'easeInOut' }
        }}
      />

      {/* 2. Soft HUD Glow Sphere */}
      <motion.div
        style={{
          x: coreX,
          y: coreY,
          position: 'fixed',
          left: 0,
          top: 0,
          width: isHovered ? 80 : 40,
          height: isHovered ? 80 : 40,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9997,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${activeColorGlow} 0%, rgba(0, 245, 212, 0) 70%)`,
          opacity: 0.7
        }}
      />

      {/* 3. Core Solid Pointer Crosshair dot */}
      <motion.div
        style={{
          x: coreX,
          y: coreY,
          position: 'fixed',
          left: 0,
          top: 0,
          width: 6,
          height: 6,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9999,
          borderRadius: '50%',
          backgroundColor: activeColor,
          boxShadow: `0 0 10px ${activeColor}, 0 0 20px ${activeColor}`
        }}
      />

      {/* 4. Digital HUD coordinate readout label (extreme cyber touch) */}
      <motion.div
        style={{
          x: coreX,
          y: coreY,
          position: 'fixed',
          left: 20,
          top: 15,
          pointerEvents: 'none',
          zIndex: 9999,
          fontFamily: 'IBM Plex Mono, monospace',
          fontSize: '7px',
          color: activeColor,
          opacity: isHovered ? 0.9 : 0.4,
          letterSpacing: '1px'
        }}
      >
        [{coords.x}, {coords.y}]
      </motion.div>

      {/* 5. Sonar Click Ripples */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          initial={{ scale: 0.2, opacity: 1 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          onAnimationComplete={() => {
            setRipples(prev => prev.filter(r => r.id !== ripple.id))
          }}
          style={{
            position: 'fixed',
            left: ripple.x,
            top: ripple.y,
            x: '-50%',
            y: '-50%',
            width: 32,
            height: 32,
            borderRadius: '50%',
            border: `1.5px solid ${activeColor}`,
            boxShadow: `0 0 15px ${activeColor}`,
            pointerEvents: 'none',
            zIndex: 9996
          }}
        />
      ))}
    </>
  )
}

// Magnetic Wrapper Component
export function MagneticWrapper({ children, distance = 0.22 }) {
  const shouldReduceMotion = useReducedMotion()
  const ref = React.useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })

  if (shouldReduceMotion) return <>{children}</>

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const { clientX, clientY } = e
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    const centerX = left + width / 2
    const centerY = top + height / 2
    const dx = clientX - centerX
    const dy = clientY - centerY
    x.set(dx * distance)
    y.set(dy * distance)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block w-full h-full"
    >
      {children}
    </motion.div>
  )
}
