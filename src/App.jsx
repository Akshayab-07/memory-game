import React, { useState, useEffect } from 'react';
import Card from './components/card';
import ScoreBoard from './components/ScoreBoard';
import GameResult from './components/GameResult';

function App() {
  // Game state
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [disabled, setDisabled] = useState(false);
  
  // Score and chances
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [chances, setChances] = useState(10);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  // Card symbols
  const cardSymbols = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍊', '🍓', '🥭'];

  // Initialize game
  const initializeGame = () => {
    // Create pairs of cards
    const doubledCards = [...cardSymbols, ...cardSymbols];
    
    // Shuffle cards
    const shuffledCards = doubledCards
      .map((symbol, index) => ({
        id: index,
        symbol,
        isFlipped: false,
        isMatched: false
      }))
      .sort(() => Math.random() - 0.5);
    
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedCards([]);
    setDisabled(false);
    setScore(0);
    setChances(10);
    setGameOver(false);
    setGameWon(false);
  };

  // Initialize on first render
  useEffect(() => {
    initializeGame();
    
    // Load high score from localStorage
    const savedHighScore = localStorage.getItem('memoryGameHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  // Debug: log cards to help diagnose rendering issues
  useEffect(() => {
    console.log('cards count:', cards.length, 'sample:', cards.slice(0,4));
  }, [cards]);

  // Check for match when two cards are flipped
  useEffect(() => {
    if (flippedCards.length === 2) {
      setDisabled(true);
      
      const [firstId, secondId] = flippedCards;
      const firstCard = cards.find(card => card.id === firstId);
      const secondCard = cards.find(card => card.id === secondId);
      
      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        // Match found
        setMatchedCards(prev => [...prev, firstId, secondId]);
        setScore(prevScore => {
          const newScore = prevScore + 10;
          // Update high score if needed
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('memoryGameHighScore', newScore.toString());
          }
          return newScore;
        });
        
        setFlippedCards([]);
        setDisabled(false);
      } else {
        // No match - wait and flip back
        setTimeout(() => {
          setFlippedCards([]);
          setDisabled(false);
          
          // Decrease chances
          setChances(prev => {
            const newChances = prev - 1;
            if (newChances === 0) {
              setGameOver(true);
            }
            return newChances;
          });
        }, 1000);
      }
    }
  }, [flippedCards, cards, highScore, matchedCards]);

  // When matchedCards covers all cards, declare win
  useEffect(() => {
    if (cards.length > 0 && matchedCards.length === cards.length) {
      setTimeout(() => setGameWon(true), 300);
    }
  }, [matchedCards, cards]);

  // Handle card click
  const handleCardClick = (id) => {
    if (disabled || gameOver || gameWon) return;
    if (flippedCards.includes(id) || matchedCards.includes(id)) return;
    if (flippedCards.length >= 2) return;

    setFlippedCards(prev => [...prev, id]);
  };

  // Render cards
  const renderCards = () => {
    return cards.map(card => (
      <Card
        key={card.id}
        id={card.id}
        symbol={card.symbol}
        isFlipped={flippedCards.includes(card.id) || matchedCards.includes(card.id)}
        isMatched={matchedCards.includes(card.id)}
        onClick={handleCardClick}
        disabled={disabled || gameOver || gameWon}
      />
    ));
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Memory Card Game</h1>
        <p>Match pairs of cards to win! You have {chances} chances left.</p>
      </header>

      <ScoreBoard 
        score={score}
        highScore={highScore}
        chances={chances}
        gameOver={gameOver}
        gameWon={gameWon}
      />

      <div className="cards-grid">
        {renderCards()}
      </div>

      <GameResult 
        gameWon={gameWon}
        score={score}
        highScore={highScore}
        onRestart={initializeGame}
      />

      {gameOver && !gameWon && (
        <div className="game-result">
          <div className="result-content">
            <h2 className="lose-message">Game Over!</h2>
            <p>You ran out of chances.</p>
            <div className="result-score">
              Final Score: {score}
            </div>
            <p>High Score: {highScore}</p>
            <p>Try again to beat your high score!</p>
          </div>
          <button onClick={initializeGame} className="reset-btn">
            Try Again
          </button>
        </div>
      )}

      <div className="controls">
        <button onClick={initializeGame} className="reset-btn">
          Restart Game
        </button>
      </div>

      

      <footer className="footer">
        <p>Memory Card Game - Built with React</p>
      </footer>
    </div>
  );
}

export default App;