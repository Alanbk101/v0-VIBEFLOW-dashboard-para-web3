"use client"

import { useEffect, useRef, useCallback } from "react"

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  connections: number[]
  pulsePhase: number
  isBlock: boolean
}

interface Particle {
  fromNode: number
  toNode: number
  progress: number
  speed: number
}

export function BlockchainBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<Node[]>([])
  const particlesRef = useRef<Particle[]>([])
  const animFrameRef = useRef<number>(0)
  const timeRef = useRef(0)

  const initNodes = useCallback((width: number, height: number) => {
    const count = Math.min(Math.floor((width * height) / 25000), 60)
    const nodes: Node[] = []

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() > 0.7 ? 3 : 1.5,
        connections: [],
        pulsePhase: Math.random() * Math.PI * 2,
        isBlock: Math.random() > 0.75,
      })
    }

    // Pre-compute nearby connections
    const maxDist = 200
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        if (dx * dx + dy * dy < maxDist * maxDist) {
          nodes[i].connections.push(j)
        }
      }
    }

    nodesRef.current = nodes
  }, [])

  const spawnParticle = useCallback(() => {
    const nodes = nodesRef.current
    if (nodes.length < 2) return

    const fromIdx = Math.floor(Math.random() * nodes.length)
    const node = nodes[fromIdx]
    if (node.connections.length === 0) return

    const toIdx = node.connections[Math.floor(Math.random() * node.connections.length)]

    particlesRef.current.push({
      fromNode: fromIdx,
      toNode: toIdx,
      progress: 0,
      speed: 0.005 + Math.random() * 0.01,
    })

    // Limit particles
    if (particlesRef.current.length > 30) {
      particlesRef.current.shift()
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.scale(dpr, dpr)
      initNodes(window.innerWidth, window.innerHeight)
    }

    resize()
    window.addEventListener("resize", resize)

    let lastParticleSpawn = 0

    const draw = (timestamp: number) => {
      timeRef.current = timestamp * 0.001
      const t = timeRef.current
      const w = window.innerWidth
      const h = window.innerHeight

      ctx.clearRect(0, 0, w, h)

      const nodes = nodesRef.current
      const particles = particlesRef.current

      // Spawn particles periodically
      if (timestamp - lastParticleSpawn > 400) {
        spawnParticle()
        lastParticleSpawn = timestamp
      }

      // Update node positions
      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy

        if (node.x < 0 || node.x > w) node.vx *= -1
        if (node.y < 0 || node.y > h) node.vy *= -1

        node.x = Math.max(0, Math.min(w, node.x))
        node.y = Math.max(0, Math.min(h, node.y))
      }

      // Draw connections
      const maxDist = 200
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i]
        for (const j of nodeA.connections) {
          const nodeB = nodes[j]
          const dx = nodeA.x - nodeB.x
          const dy = nodeA.y - nodeB.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.12
            ctx.beginPath()
            ctx.moveTo(nodeA.x, nodeA.y)
            ctx.lineTo(nodeB.x, nodeB.y)
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        const pulse = Math.sin(t * 1.5 + node.pulsePhase) * 0.5 + 0.5
        const alpha = 0.15 + pulse * 0.2

        if (node.isBlock) {
          // Draw as a small block/square for "blockchain blocks"
          const s = node.size + pulse * 1.5
          ctx.save()
          ctx.translate(node.x, node.y)
          ctx.rotate(t * 0.3 + node.pulsePhase)

          ctx.fillStyle = `rgba(16, 185, 129, ${alpha * 0.5})`
          ctx.fillRect(-s, -s, s * 2, s * 2)

          ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`
          ctx.lineWidth = 0.5
          ctx.strokeRect(-s, -s, s * 2, s * 2)

          ctx.restore()
        } else {
          // Draw as circle node
          ctx.beginPath()
          ctx.arc(node.x, node.y, node.size + pulse * 0.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(16, 185, 129, ${alpha * 0.6})`
          ctx.fill()

          // Glow
          ctx.beginPath()
          ctx.arc(node.x, node.y, node.size + 3 + pulse * 2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(16, 185, 129, ${alpha * 0.08})`
          ctx.fill()
        }
      }

      // Update and draw particles (data flowing through the chain)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.progress += p.speed

        if (p.progress >= 1) {
          particles.splice(i, 1)
          continue
        }

        const from = nodes[p.fromNode]
        const to = nodes[p.toNode]
        if (!from || !to) {
          particles.splice(i, 1)
          continue
        }

        const x = from.x + (to.x - from.x) * p.progress
        const y = from.y + (to.y - from.y) * p.progress

        // Bright moving dot
        const particleAlpha = Math.sin(p.progress * Math.PI) * 0.7
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(52, 211, 153, ${particleAlpha})`
        ctx.fill()

        // Trail glow
        ctx.beginPath()
        ctx.arc(x, y, 5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(16, 185, 129, ${particleAlpha * 0.15})`
        ctx.fill()
      }

      // Subtle floating hex grid pattern overlay (very faint)
      const hexSize = 60
      const hexAlpha = 0.02 + Math.sin(t * 0.5) * 0.008
      ctx.strokeStyle = `rgba(16, 185, 129, ${hexAlpha})`
      ctx.lineWidth = 0.3
      const cols = Math.ceil(w / (hexSize * 1.5)) + 2
      const rows = Math.ceil(h / (hexSize * Math.sqrt(3))) + 2

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const offsetX = col * hexSize * 1.5
          const offsetY = row * hexSize * Math.sqrt(3) + (col % 2 === 1 ? (hexSize * Math.sqrt(3)) / 2 : 0)
          drawHexagon(ctx, offsetX, offsetY, hexSize * 0.5)
        }
      }

      animFrameRef.current = requestAnimationFrame(draw)
    }

    animFrameRef.current = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener("resize", resize)
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [initNodes, spawnParticle])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  )
}

function drawHexagon(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6
    const x = cx + r * Math.cos(angle)
    const y = cy + r * Math.sin(angle)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.closePath()
  ctx.stroke()
}
