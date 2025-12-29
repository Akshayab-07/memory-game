import React from 'react';

const Card = ({ id, symbol, isFlipped, isMatched, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !isFlipped && !isMatched) {
      onClick(id);
    }
  };

  return (
    <div 
      className={`card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
      onClick={handleClick}
    >
      <div className="card-inner">
        {/* face-down side (shows ? when not flipped) */}
        <div className="card-front">
          <span>?</span>
        </div>

        {/* face-up side (shows the symbol when flipped) */}
        <div className="card-back">
          {symbol}
        </div>
      </div>
    </div>
  );
};

export default Card;