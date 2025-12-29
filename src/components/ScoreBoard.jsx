import React from 'react';

function ScoreBoard({ matches, chances }) {
  return (
    <div className="scoreboard">
      <div>Matches: <span className="score-val">{matches}</span></div>
      <div className={chances <= 3 ? 'chances danger' : 'chances'}>
        Chances: <span className="score-val">{chances}</span>
      </div>
    </div>
  );
}

export default ScoreBoard;
