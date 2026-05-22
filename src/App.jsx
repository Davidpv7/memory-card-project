import { useState, useEffect } from "react"
import CardGrid from './components/CardGrid'
import Scoreboard from './components/Scoreboard'
import styles from './App.module.css'


function App() {
  const [pokemon, setPokemon] = useState([])
  const [clickedIds, setClickedIds] = useState([])
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameOver, setGameover] = useState(false);

  const handleCardClick = (id) => {
    if(gameOver) setGameover(false)

    if (clickedIds.includes(id)){
      setScore(0)
      setClickedIds([])
      setGameover(true)
    } else {
      const newScore = score + 1
      setScore(newScore);
      if (newScore > bestScore) setBestScore(newScore);
      setClickedIds([...clickedIds, id])
      setPokemon([...pokemon].sort(() => Math.random() - 0.5))
    }
  }

  useEffect(() => {
    const fetchPokemon = async () => {
      const results = await Promise.all(
        Array.from( { length: 9 }, (_, i) =>
         fetch(`https://pokeapi.co/api/v2/pokemon/${i + 1}`).then(res => res.json())
      )
    )

    const formatted = results.map((p) => ({
      id: p.id,
      name: p.name,
      image: p.sprites.front_default
    }))

    setPokemon(formatted);
    
    }

    fetchPokemon()
  }, [])

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Pokemon Memory Game</h1>
      <Scoreboard score={score} bestScore={bestScore} />
      {gameOver && <p className={styles.gameOver}>Game Over! Try again.</p>}
      <CardGrid pokemon={pokemon} onCardClick={handleCardClick} />
    </div>
  )
}

export default App
