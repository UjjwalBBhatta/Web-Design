import React from 'react';
import Row from './Row.jsx';
import { evaluateGuess } from '../evaluate.js';

// The whole 6 x 5 board
function GameBoard(props) {
  const rows = [];

  for (let i = 0; i < 6; i++) {
    if (i < props.pastGuesses.length) {
      // This row already has a guess that was submitted
      const guess = props.pastGuesses[i];
      const statuses = evaluateGuess(guess, props.solutionWord);
      rows.push(<Row key={i} guess={guess} statuses={statuses} />);
    } else if (i === props.pastGuesses.length) {
      // This is the row the player is typing in right now
      rows.push(<Row key={i} guess={props.currentGuess} statuses={[]} />);
    } else {
      // These rows are still empty
      rows.push(<Row key={i} guess="" statuses={[]} />);
    }
  }

  return <div className="board">{rows}</div>;
}

export default GameBoard;
