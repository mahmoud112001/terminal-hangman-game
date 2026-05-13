function createGame(word) {
  const state = {
    word: word,
    guessed: [],   // correctly guessed letters
    attempts: 3,
    won: false,
    lost: false,
  };

  function getDisplay() {
    return state.word
      .split('')
      .map(letter => (state.guessed.includes(letter) ? letter : '_'))
      .join(' ');
  }

  function guess(letter) {
    if (state.word.includes(letter)) {
      if (!state.guessed.includes(letter)) {
        state.guessed.push(letter);
      }
      // check win
      const allRevealed = state.word.split('').every(l => state.guessed.includes(l));
      if (allRevealed) state.won = true;
    } else {
      state.attempts--;
      if (state.attempts === 0) state.lost = true;
    }
  }

  return { state, getDisplay, guess };
}

module.exports = { createGame };
