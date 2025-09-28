import { useState, useEffect } from 'react'
import './App.css'
import CardContainer from './components/CardContainer'
import ScoreContainer from './components/ScoreContainer'

function App() {
  const [cards, setCards] = useState([]);


  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [allCards, _appendCard] = useState([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_POKE_API_URL}/pokemon?limit=35`)
      .then(response => response.json())
      .then(data => {
        const processedCards = data.results.map((pokemon) => {
          const pokemonId = pokemon.url.split('/')[6];
          const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
          return {
            ...pokemon,
            imageUrl,
          };
        });
        setCards(processedCards);
      });
  }, []);

  console.log("cards: ", cards);

  const updateScore = (currentCard) => {
    if (allCards.includes(currentCard)) {
      if (score > bestScore) {
        setBestScore(score);
      }
      _appendCard([]); // Reset the cards
      setScore(0);
    } else {
      setScore(score + 1);
      _appendCard([ ...allCards, currentCard ]); // Append the new card
    }
  }

  console.log("allCards: ", allCards);


  return (
    <>
      <ScoreContainer currentScore={score} bestScore={bestScore} />
      <CardContainer cards={cards} updateScore={updateScore} />
    </>
  )
}

export default App
