import React from 'react';

// The on-screen keyboard
// props.keyStatuses has the colors for the letters
// props.onKeyClick is a function from App that runs when a key is clicked
function Keyboard(props) {
  const row1 = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];
  const row2 = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];
  const row3 = ['Z', 'X', 'C', 'V', 'B', 'N', 'M'];

  function makeKey(letter) {
    let className = 'key';
    const status = props.keyStatuses[letter];

    if (status === 'correct') {
      className = 'key key-correct';
    } else if (status === 'present') {
      className = 'key key-present';
    } else if (status === 'absent') {
      className = 'key key-absent';
    }

    return (
      <button
        key={letter}
        className={className}
        onClick={function (event) {
          // blur so the button doesn't stay focused, otherwise pressing
          // Enter on the real keyboard would click this button again
          event.currentTarget.blur();
          props.onKeyClick(letter);
        }}
      >
        {letter}
      </button>
    );
  }

  const row1Keys = [];
  for (let i = 0; i < row1.length; i++) {
    row1Keys.push(makeKey(row1[i]));
  }

  const row2Keys = [];
  for (let i = 0; i < row2.length; i++) {
    row2Keys.push(makeKey(row2[i]));
  }

  const row3Keys = [];
  for (let i = 0; i < row3.length; i++) {
    row3Keys.push(makeKey(row3[i]));
  }

  return (
    <div className="keyboard">
      <div className="keyboard-row">{row1Keys}</div>
      <div className="keyboard-row">{row2Keys}</div>
      <div className="keyboard-row">
        <button
          className="key key-wide"
          onClick={function (event) {
            event.currentTarget.blur();
            props.onKeyClick('ENTER');
          }}
        >
          ENTER
        </button>
        {row3Keys}
        <button
          className="key key-wide"
          onClick={function (event) {
            event.currentTarget.blur();
            props.onKeyClick('BACKSPACE');
          }}
        >
          DEL
        </button>
      </div>
    </div>
  );
}

export default Keyboard;
