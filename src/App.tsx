import { useState, useEffect, useCallback } from 'react'
import GameBoard from './components/GameBoard'
import GameOver from './components/GameOver'
import HUD from './components/HUD'
import StartScreen from './components/StartScreen'

export type GameState = 'start' | 'playing' | 'gameover'

function App() {
  const [gameState, setGameState] = useState<GameState>('start')
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [lives, setLives] = useState(3)

  useEffect(() => {
    const savedHighScore = localStorage.getItem('cosmicHighScore')
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore))
    }
  }, [])

  const startGame = useCallback(() => {
    setScore(0)
    setLives(3)
    setGameState('playing')
  }, [])

  const endGame = useCallback(() => {
    setGameState('gameover')
    if (score > highScore) {
      setHighScore(score)
      localStorage.setItem('cosmicHighScore', score.toString())
    }
  }, [score, highScore])

  const addScore = useCallback((points: number) => {
    setScore(prev => prev + points)
  }, [])

  const loseLife = useCallback(() => {
    setLives(prev => {
      const newLives = prev - 1
      if (newLives <= 0) {
        endGame()
      }
      return newLives
    })
  }, [endGame])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 animate-gradient font-[Poppins] overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&h=1080')] bg-cover bg-center opacity-10"></div>
      
      <div className="relative z-10">
        {gameState === 'start' && (
          <StartScreen onStart={startGame} highScore={highScore} />
        )}

        {gameState === 'playing' && (
          <>
            <HUD score={score} lives={lives} />
            <GameBoard 
              onScoreIncrease={addScore} 
              onLifeLost={loseLife}
              gameState={gameState}
            />
          </>
        )}

        {gameState === 'gameover' && (
          <GameOver 
            score={score} 
            highScore={highScore} 
            onRestart={startGame} 
          />
        )}
      </div>
    </div>
  )
}

export default App