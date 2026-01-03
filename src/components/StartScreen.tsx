import { Sparkles, Trophy, Zap } from 'lucide-react'

interface StartScreenProps {
  onStart: () => void
  highScore: number
}

export default function StartScreen({ onStart, highScore }: StartScreenProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-12 opacity-0 translate-y-10 animate-[fadeIn_0.8s_ease-out_forwards]">
        <div className="text-center space-y-6">
          <div className="inline-block animate-float">
            <Sparkles className="w-24 h-24 text-purple-400 mx-auto drop-shadow-2xl" strokeWidth={1.5} />
          </div>
          
          <h1 className="text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 leading-none tracking-tight">
            Cosmic Collector
          </h1>
          
          <p className="text-2xl font-semibold text-purple-200 leading-relaxed max-w-xl mx-auto">
            Catch the falling stars and avoid the cosmic debris
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 transition-all duration-300">
            <Zap className="w-10 h-10 text-yellow-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">How to Play</h3>
            <p className="text-purple-200 leading-relaxed">Use arrow keys or mouse to move. Catch stars (+10 points). Avoid meteors or lose a life!</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 transition-all duration-300">
            <Trophy className="w-10 h-10 text-yellow-400 mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">High Score</h3>
            <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              {highScore}
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={onStart}
            className="group relative px-16 py-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-bold text-2xl text-white shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10">Start Game</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </div>
  )
}