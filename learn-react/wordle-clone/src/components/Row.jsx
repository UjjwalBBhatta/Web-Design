import React from 'react';
import Tile from './Tile.jsx';

// One row of 5 tiles
// props.guess is the word in this row (can be shorter than 5 letters)
// props.statuses is the array of colors (empty if the row isn't submitted yet)
function Row(props) {
  const tiles = [];

  for (let i = 0; i < 5; i++) {
    let letter = '';
    if (i < props.guess.length) {
      letter = props.guess[i];
    }

    let status = '';
    if (props.statuses.length > 0) {
      status = props.statuses[i];
    }

    tiles.push(<Tile key={i} letter={letter} status={status} />);
  }

  return <div className="row">{tiles}</div>;
}

export default Row;
