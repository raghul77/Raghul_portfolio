import React, { useRef, useEffect } from 'react'

export default function NeuralBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    let stars = []
    const particleCount = 60
    const starCount = 80
    const connectionDistance = 110
    const mouseInfluenceRadius = 180

    const mouse = { x: null, y: null, targetX: null, targetY: null }
    let scrollY = 0

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initEntities()
    }

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX
      mouse.targetY = e.clientY
    }

    const handleMouseLeave = () => {
      mouse.targetX = null
      mouse.targetY = null
    }

    const handleScroll = () => {
      scrollY = window.scrollY
    }

    const initEntities = () => {
      particles = []
      stars = []
      // Init floating particles
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          glow: Math.random() * 0.5 + 0.3
        })
      }

      // Init background stars
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          alpha: Math.random() * 0.8 + 0.2,
          speed: Math.random() * 0.02 + 0.005,
          color: Math.random() > 0.5 ? 'rgba(0, 255, 212,' : 'rgba(58, 134, 255,'
        })
      }
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    initEntities()

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Smooth mouse coordinates lag
      if (mouse.targetX !== null && mouse.targetY !== null) {
        if (mouse.x === null) {
          mouse.x = mouse.targetX
          mouse.y = mouse.targetY
        } else {
          mouse.x += (mouse.targetX - mouse.x) * 0.1
          mouse.y += (mouse.targetY - mouse.y) * 0.1
        }
      } else {
        mouse.x = null
        mouse.y = null
      }

      // 1. Draw grid pattern (shifts with scroll)
      ctx.strokeStyle = 'rgba(0, 245, 212, 0.025)'
      ctx.lineWidth = 0.5
      const gridSize = 80
      const offsetX = 0
      const offsetY = -(scrollY * 0.15) % gridSize

      for (let x = offsetX; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = offsetY; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // 2. Draw stars (twinkling)
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        s.alpha += s.speed
        if (s.alpha > 0.95 || s.alpha < 0.15) {
          s.speed = -s.speed
        }
        // Parallax scroll effect on stars
        const starY = (s.y - scrollY * 0.05 + canvas.height) % canvas.height
        ctx.fillStyle = `${s.color}${s.alpha})`
        ctx.beginPath()
        ctx.arc(s.x, starY, s.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // 3. Draw particles & connection lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        
        // Parallax speed adjustments
        p.x += p.vx
        p.y += p.vy

        // Bound collision
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        let brightness = p.glow
        let distanceToMouse = Infinity

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          distanceToMouse = Math.sqrt(dx * dx + dy * dy)

          if (distanceToMouse < mouseInfluenceRadius) {
            const force = (1 - distanceToMouse / mouseInfluenceRadius)
            brightness = p.glow + force * 0.6
            // Subtle pull
            p.x -= dx * force * 0.02
            p.y -= dy * force * 0.02

            // Draw line to mouse
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(0, 245, 212, ${force * 0.12})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }

        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(58, 134, 255, ${brightness})`
        ctx.shadowBlur = 8
        ctx.shadowColor = 'rgba(58, 134, 255, 0.5)'
        ctx.fill()
        ctx.shadowBlur = 0 // reset shadow

        // Connections to other particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.08
            ctx.strokeStyle = `rgba(123, 44, 191, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <>
      {/* Background Aurora Gradient Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-2]">
        <div className="absolute top-[10%] left-[20%] w-[35rem] h-[35rem] bg-accent-violet/10 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[20%] right-[10%] w-[40rem] h-[40rem] bg-accent-cyan/5 rounded-full blur-[160px] animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-accent-blue/8 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '10s' }} />
      </div>
      
      {/* Interactive canvas grid and particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[-1]"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* Noise layer overlay */}
      <div className="noise-overlay" />
    </>
  )
}
