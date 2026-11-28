import React from 'react';

// One single square on the board
function Tile(props) {
  let className = 'tile';

  if (props.status === 'correct') {
    className = 'tile tile-correct';
  } else if (props.status === 'present') {
    className = 'tile tile-present';
  } else if (props.status === 'absent') {
    className = 'tile tile-absent';
  } else if (props.letter !== '') {
    className = 'tile tile-filled';
  }

  return <div className={className}>{props.letter}</div>;
}

export default Tile;
