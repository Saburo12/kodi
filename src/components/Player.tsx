import { Rocket } from 'lucide-react'

interface PlayerProps {
  x: number
}

export default function Player({ x }: PlayerProps) {
  return (
    <div 
      className="absolute bottom-8 transition-all duration-100 ease-out"
      style={{ 
        left: `${x}%`,
        transform: 'translateX(-50%)'
      }}
    >
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-500 to-transparent blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
        <Rocket 
          className="w-16 h-16 text-purple-400 fill-purple-400 relative z-10 drop-shadow-2xl transform rotate-0 group-hover:scale-110 transition-transform" 
          strokeWidth={1.5}
        />
      </div>
    </div>
  )
}