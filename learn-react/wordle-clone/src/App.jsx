import React, { useState, useEffect } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import words from './words.js';
import { getKeyStatuses } from './evaluate.js';

// picks a random word from the list
function pickRandomWord() {
  const randomNumber = Math.floor(Math.random() * words.length);
  return words[randomNumber];
}

function App() {
  // the 4 main pieces of state for the game
  const [solutionWord, setSolutionWord] = useState(pickRandomWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');

  // small message shown under the title (like "Not enough letters")
  const [message, setMessage] = useState('');

  // keeps track of how many games the player has won and lost
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);

  // This runs when the user types a letter
  function handleLetter(letter) {
    if (gameStatus !== 'IN_PROGRESS') {
      return;
    }

    if (currentGuess.length >= 5) {
      return;
    }

    setCurrentGuess(currentGuess + letter);
    setMessage('');
  }

  // This runs when the user hits backspace
  function handleBackspace() {
    if (gameStatus !== 'IN_PROGRESS') {
      return;
    }

    // slice(0, -1) removes the last character
    setCurrentGuess(currentGuess.slice(0, -1));
    setMessage('');
  }

  // This runs when the user hits enter
  function handleEnter() {
    if (gameStatus !== 'IN_PROGRESS') {
      return;
    }

    if (currentGuess.length < 5) {
      setMessage('Not enough letters');
      return;
    }

    // add the guess to the list of past guesses
    const newPastGuesses = pastGuesses.concat([currentGuess]);
    setPastGuesses(newPastGuesses);
    setCurrentGuess('');
    setMessage('');

    // check if the player won
    if (currentGuess === solutionWord) {
      setGameStatus('WON');
      setWins(wins + 1);
      return;
    }

    // check if the player ran out of tries
    if (newPastGuesses.length === 6) {
      setGameStatus('LOST');
      setLosses(losses + 1);
    }
  }

  // This one gets used by the on-screen keyboard
  function handleKeyClick(key) {
    if (key === 'ENTER') {
      handleEnter();
    } else if (key === 'BACKSPACE') {
      handleBackspace();
    } else {
      handleLetter(key);
    }
  }

  // This sets up the listener for the real keyboard.
  // The dependency array has the values that the handler uses,
  // so it gets updated whenever they change.
  useEffect(
    function () {
      function handleKeyDown(event) {
        const key = event.key;

        if (key === 'Enter') {
          handleEnter();
        } else if (key === 'Backspace') {
          handleBackspace();
        } else if (key.length === 1) {
          const upperKey = key.toUpperCase();
          const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
          if (alphabet.includes(upperKey)) {
            handleLetter(upperKey);
          }
        }
      }

      window.addEventListener('keydown', handleKeyDown);

      // cleanup so we don't end up with a bunch of listeners
      return function () {
        window.removeEventListener('keydown', handleKeyDown);
      };
    },
    [currentGuess, pastGuesses, gameStatus]
  );

  // start a new game with a new word
  // (used by the Next Word, Try Again and New Word buttons)
  function handleNewWord() {
    setSolutionWord(pickRandomWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  }

  const keyStatuses = getKeyStatuses(pastGuesses, solutionWord);

  // work out what the "guesses used" text should say
  let guessesText = 'Guess ' + (pastGuesses.length + 1) + ' of 6';
  if (gameStatus !== 'IN_PROGRESS') {
    guessesText = 'Guesses used: ' + pastGuesses.length + ' of 6';
  }

  return (
    <div className="app">
      <h1>Wordle Clone</h1>
      <p className="score">
        Wins: {wins} | Losses: {losses}
      </p>
      <p className="guess-counter">{guessesText}</p>
      <p className="message">{message}</p>

      <GameBoard
        solutionWord={solutionWord}
        currentGuess={currentGuess}
        pastGuesses={pastGuesses}
      />

      <Keyboard keyStatuses={keyStatuses} onKeyClick={handleKeyClick} />

      <button className="new-word-button" onClick={handleNewWord}>
        New Word
      </button>

      {gameStatus === 'WON' && (
        <div className="modal-background">
          <div className="modal">
            <h2 className="win-title">You Win!</h2>
            <p>You found the word in {pastGuesses.length} of 6 guesses.</p>
            <p className="solution">{solutionWord}</p>
            <button onClick={handleNewWord}>Next Word</button>
          </div>
        </div>
      )}

      {gameStatus === 'LOST' && (
        <div className="modal-background">
          <div className="modal">
            <h2 className="lose-title">Game Over</h2>
            <p>You ran out of guesses. The word was:</p>
            <p className="solution">{solutionWord}</p>
            <button onClick={handleNewWord}>Try Again</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
