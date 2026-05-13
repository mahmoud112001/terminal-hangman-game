const { getRandomWord } = require('./wordLoader');
const { createGame } = require('./game');

const word = getRandomWord();
const { state, getDisplay, guess } = createGame(word);

function printStatus() {
  console.clear();
  console.log('=== Hangman ===');
  console.log(`Word: ${getDisplay()}`);
  console.log(`Attempts left: ${state.attempts}`);
  console.log(`Guessed: ${state.guessed.join(', ') || '-'}`);
  console.log('\nPress a letter to guess. ESC to quit.');
}

// Use raw mode so we get each keypress immediately (no need to press Enter)
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();

printStatus();

process.stdin.on('data', (key) => {
  // ESC key = '\u001b'
  if (key === '\u001b') {
    console.log('\nYou quit the game. Goodbye!');
    process.exit();
  }

  // Ctrl+C safety exit
  if (key === '\u0003') {
    process.exit();
  }

  const letter = key.toLowerCase();

  // Only accept a single a-z letter
  if (/^[a-z]$/.test(letter)) {
    guess(letter);
  }

  printStatus();

  if (state.won) {
    console.log(`\n You won! The word was "${state.word}"`);
    process.exit();
  }

  if (state.lost) {
    console.log(`\n You lost! The word was "${state.word}"`);
    process.exit();
  }
});
