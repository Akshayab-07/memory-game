import React from 'react';

const GameResult = ({ gameWon, score, highScore, onRestart }) => {
  if (!gameWon) return null;

  return (
    <div className="game-result">
      <div className="result-content">
        <h2 className="win-message">🎉 Congratulations!</h2>
        <p>You matched all the pairs.</p>
        <div className="result-score">{score}</div>
        <p>High Score: {highScore}</p>
      </div>
      <button onClick={onRestart} className="play-again-btn">
        Play Again
      </button>
    </div>
  );
};

export default GameResult;
