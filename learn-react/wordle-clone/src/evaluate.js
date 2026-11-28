// This function checks a guess against the solution word.
// It gives back an array of 5 strings, one for each letter.
// Each string is either 'correct', 'present' or 'absent'.
function evaluateGuess(guess, solution) {
  const result = ['absent', 'absent', 'absent', 'absent', 'absent'];

  // I turn the solution into an array so I can "use up" letters as I match them.
  // This matters when a letter shows up twice.
  const solutionLetters = [];
  for (let i = 0; i < solution.length; i++) {
    solutionLetters.push(solution[i]);
  }

  // First pass: find all the green ones
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
      solutionLetters[i] = null;
    }
  }

  // Second pass: find the yellow ones
  for (let i = 0; i < 5; i++) {
    if (result[i] === 'correct') {
      continue;
    }

    for (let j = 0; j < 5; j++) {
      if (guess[i] === solutionLetters[j]) {
        result[i] = 'present';
        solutionLetters[j] = null;
        break;
      }
    }
  }

  return result;
}

// This function looks at every past guess and figures out what color
// each letter key on the keyboard should be.
// It gives back an object like { A: 'correct', B: 'absent' }
function getKeyStatuses(pastGuesses, solution) {
  const keyStatuses = {};

  for (let g = 0; g < pastGuesses.length; g++) {
    const guess = pastGuesses[g];
    const statuses = evaluateGuess(guess, solution);

    for (let i = 0; i < 5; i++) {
      const letter = guess[i];
      const newStatus = statuses[i];
      const oldStatus = keyStatuses[letter];

      // A green key should always stay green
      if (oldStatus === 'correct') {
        continue;
      }

      // A yellow key can only be upgraded to green
      if (oldStatus === 'present' && newStatus !== 'correct') {
        continue;
      }

      keyStatuses[letter] = newStatus;
    }
  }

  return keyStatuses;
}

export { evaluateGuess, getKeyStatuses };
