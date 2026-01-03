import { Heart, Star } from 'lucide-react'

interface HUDProps {
  score: number
  lives: number
}

export default function HUD({ score, lives }: HUDProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 p-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl px-8 py-4 border border-white/20 shadow-2xl">
          <div className="flex items-center gap-3">
            <Star className="w-8 h-8 text-yellow-400 fill-yellow-400" />
            <div>
              <p className="text-sm font-semibold text-purple-200 uppercase tracking-wider">Score</p>
              <p className="text-4xl font-extrabold text-white">{score}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl px-8 py-4 border border-white/20 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart
                  key={i}
                  className={`w-8 h-8 transition-all duration-300 ${
                    i < lives 
                      ? 'text-red-400 fill-red-400 scale-100' 
                      : 'text-gray-600 scale-75'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}