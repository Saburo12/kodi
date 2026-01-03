import { Star, Flame } from 'lucide-react'

interface FallingObjectProps {
  x: number
  y: number
  type: 'star' | 'meteor'
}

export default function FallingObject({ x, y, type }: FallingObjectProps) {
  return (
    <div
      className="absolute transition-all duration-75 ease-linear"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translateX(-50%)'
      }}
    >
      {type === 'star' ? (
        <div className="relative group">
          <div className="absolute inset-0 bg-yellow-400 blur-lg opacity-50 group-hover:opacity-75 animate-pulse-slow"></div>
          <Star 
            className="w-12 h-12 text-yellow-400 fill-yellow-400 relative z-10 drop-shadow-2xl animate-spin" 
            style={{ animationDuration: '3s' }}
          />
        </div>
      ) : (
        <div className="relative group">
          <div className="absolute inset-0 bg-orange-500 blur-lg opacity-50 group-hover:opacity-75"></div>
          <Flame 
            className="w-12 h-12 text-orange-500 fill-orange-500 relative z-10 drop-shadow-2xl animate-pulse" 
          />
        </div>
      )}
    </div>
  )
}