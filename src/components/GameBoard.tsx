import { useState, useEffect, useCallback, useRef } from 'react'
import Player from './Player'
import FallingObject from './FallingObject'
import { GameState } from '../App'

interface GameObject {
  id: number
  x: number
  y: number
  type: 'star' | 'meteor'
  speed: number
}

interface GameBoardProps {
  onScoreIncrease: (points: number) => void
  onLifeLost: () => void
  gameState: GameState
}

export default function GameBoard({ onScoreIncrease, onLifeLost, gameState }: GameBoardProps) {
  const [playerX, setPlayerX] = useState(50)
  const [objects, setObjects] = useState<GameObject[]>([])
  const [nextId, setNextId] = useState(0)
  const gameLoopRef = useRef<number>()
  const spawnTimerRef = useRef<number>()

  const spawnObject = useCallback(() => {
    const type = Math.random() > 0.35 ? 'star' : 'meteor'
    const newObject: GameObject = {
      id: nextId,
      x: Math.random() * 90 + 5,
      y: -5,
      type,
      speed: type === 'star' ? 2 + Math.random() * 2 : 3 + Math.random() * 3
    }
    setObjects(prev => [...prev, newObject])
    setNextId(prev => prev + 1)
  }, [nextId])

  const checkCollision = useCallback((obj: GameObject) => {
    const playerWidth = 8
    const objectWidth = 6
    const collisionThreshold = 8

    const distance = Math.abs(obj.x - playerX)
    const verticalRange = obj.y > 85 && obj.y < 95

    if (distance < collisionThreshold && verticalRange) {
      if (obj.type === 'star') {
        onScoreIncrease(10)
      } else {
        onLifeLost()
      }
      return true
    }
    return false
  }, [playerX, onScoreIncrease, onLifeLost])

  useEffect(() => {
    if (gameState !== 'playing') return

    const gameLoop = () => {
      setObjects(prev => {
        const updated = prev
          .map(obj => ({ ...obj, y: obj.y + obj.speed }))
          .filter(obj => {
            if (checkCollision(obj)) return false
            if (obj.y > 105) {
              if (obj.type === 'star') {
                onLifeLost()
              }
              return false
            }
            return true
          })
        return updated
      })
      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop)
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current)
    }
  }, [gameState, checkCollision, onLifeLost])

  useEffect(() => {
    if (gameState !== 'playing') return

    const spawnInterval = () => {
      spawnObject()
      const delay = 800 + Math.random() * 1200
      spawnTimerRef.current = window.setTimeout(spawnInterval, delay)
    }

    spawnTimerRef.current = window.setTimeout(spawnInterval, 1000)
    return () => {
      if (spawnTimerRef.current) clearTimeout(spawnTimerRef.current)
    }
  }, [gameState, spawnObject])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setPlayerX(prev => Math.max(5, prev - 5))
      } else if (e.key === 'ArrowRight') {
        setPlayerX(prev => Math.min(95, prev + 5))
      }
    }

    const handleMouseMove = (e: MouseEvent) => {
      const rect = document.getElementById('game-area')?.getBoundingClientRect()
      if (rect) {
        const x = ((e.clientX - rect.left) / rect.width) * 100
        setPlayerX(Math.max(5, Math.min(95, x)))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div className="min-h-screen pt-32 pb-16 px-8">
      <div 
        id="game-area"
        className="max-w-4xl mx-auto h-[600px] relative bg-gradient-to-b from-indigo-950/30 to-purple-950/30 backdrop-blur-sm rounded-3xl border border-white/10 shadow-2xl overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent pointer-events-none"></div>
        
        {objects.map(obj => (
          <FallingObject key={obj.id} x={obj.x} y={obj.y} type={obj.type} />
        ))}
        
        <Player x={playerX} />
      </div>

      <div className="max-w-4xl mx-auto mt-8 text-center">
        <p className="text-lg font-semibold text-purple-200">
          Use <span className="text-yellow-400 font-bold">Arrow Keys</span> or <span className="text-yellow-400 font-bold">Mouse</span> to move
        </p>
      </div>
    </div>
  )
}