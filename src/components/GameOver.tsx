import { Trophy, RotateCcw, TrendingUp } from 'lucide-react'

interface GameOverProps {
  score: number
  highScore: number
  onRestart: () => void
}

export default function GameOver({ score, highScore, onRestart }: GameOverProps) {
  const isNewHighScore = score === highScore && score > 0

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-12 opacity-0 translate-y-10 animate-[fadeIn_0.8s_ease-out_forwards]">
        <div className="text-center space-y-6">
          {isNewHighScore ? (
            <div className="inline-block animate-float">
              <Trophy className="w-32 h-32 text-yellow-400 fill-yellow-400 mx-auto drop-shadow-2xl" />
            </div>
          ) : (
            <div className="inline-block">
              <TrendingUp className="w-32 h-32 text-purple-400 mx-auto drop-shadow-2xl" />
            </div>
          )}
          
          <h1 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 leading-none">
            {isNewHighScore ? 'New High Score!' : 'Game Over'}
          </h1>
          
          {isNewHighScore && (
            <p className="text-2xl font-semibold text-yellow-400 animate-pulse">
              🎉 Congratulations! 🎉
            </p>
          )}
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-12 border border-white/10 shadow-2xl space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center space-y-2">
              <p className="text-lg font-semibold text-purple-200 uppercase tracking-wider">Your Score</p>
              <p className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                {score}
              </p>
            </div>

            <div className="text-center space-y-2">
              <p className="text-lg font-semibold text-purple-200 uppercase tracking-wider">High Score</p>
              <p className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                {highScore}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <div className="flex justify-center">
              <button
                onClick={onRestart}
                className="group relative px-12 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl font-bold text-xl text-white shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 flex items-center gap-3"
              >
                <RotateCcw className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
                <span>Play Again</span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center">
          <p className="text-lg font-medium text-purple-300 leading-relaxed">
            Keep playing to beat your high score!
          </p>
        </div>
      </div>
    </div>
  )
}