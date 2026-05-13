# Hangman — Code Logic Documentation

---

## Overview

The program is split across three files. Each file has a single responsibility. They communicate through Node.js's CommonJS module system using `require()` and `module.exports`.

```
words.txt
    ↓
wordLoader.js   →   picks a random word
                         ↓
                     game.js   →   holds state and logic
                                        ↓
                                    index.js   →   handles input and output
```

---

## File 1 — `words.txt`

A plain text file. Each line contains one word.

```
javascript
nodejs
runtime
callback
...
```

This file is the data source. It has no logic. It is read once at startup by `wordLoader.js`.

---

## File 2 — `wordLoader.js`

**Responsibility:** read the word bank from disk and return one random word.

### Step-by-step logic

**Step 1 — Import the required core modules.**

```js
const fs   = require('fs');
const path = require('path');
```

`fs` provides access to the file system. `path` provides utilities for building file paths that work correctly on any operating system.

**Step 2 — Build the absolute path to `words.txt`.**

```js
const filePath = path.join(__dirname, 'words.txt');
```

`__dirname` is a Node.js global that holds the absolute path to the directory of the current file. `path.join` combines it with the filename. This ensures the file is found regardless of where the user runs the program from.

**Step 3 — Read the file and decode it.**

```js
const content = fs.readFileSync(filePath, 'utf8');
```

`fs.readFileSync` reads the file synchronously — the program waits until the entire file is loaded before continuing. The second argument, `'utf8'`, tells Node.js to decode the raw bytes into a readable JavaScript string.

**Step 4 — Parse the content into an array of words.**

```js
const words = content.split('\n').map(w => w.trim()).filter(Boolean);
```

The string is split on newline characters, producing an array. Each word is trimmed to remove whitespace or carriage returns. Empty strings are removed with `filter(Boolean)`.

**Step 5 — Pick and return a random word.**

```js
const index = Math.floor(Math.random() * words.length);
return words[index];
```

`Math.random()` produces a decimal between 0 and 1. Multiplying by the array length and flooring the result gives a valid random index.

**Step 6 — Export the function.**

```js
module.exports = { getRandomWord };
```

This makes `getRandomWord` available to any file that imports this module.

---

## File 3 — `game.js`

**Responsibility:** hold the game state and provide functions to read and update it.

This module contains no input, no output, and no side effects. It is pure logic.

### Step-by-step logic

**Step 1 — Define and initialise the state object.**

```js
const state = {
  word:     word,
  guessed:  [],
  attempts: 3,
  won:      false,
  lost:     false,
};
```

| Property | Type | Purpose |
|----------|------|---------|
| `word` | string | The secret word to be guessed |
| `guessed` | array | Letters the player has guessed correctly |
| `attempts` | number | Remaining wrong guesses allowed (starts at 3) |
| `won` | boolean | Set to `true` when the word is fully revealed |
| `lost` | boolean | Set to `true` when attempts reach zero |

**Step 2 — Define `getDisplay()`.**

```js
function getDisplay() {
  return state.word
    .split('')
    .map(letter => (state.guessed.includes(letter) ? letter : '_'))
    .join(' ');
}
```

This function reads the current state and produces the display string shown to the player. It splits the secret word into individual characters, maps each one to either the letter itself (if it has been guessed) or an underscore (if it has not), and joins them with spaces.

Example: word is `"node"`, guessed letters are `['n', 'e']`

```
n → guessed → show 'n'
o → not guessed → show '_'
d → not guessed → show '_'
e → guessed → show 'e'

Result: "n _ _ e"
```

**Step 3 — Define `guess(letter)`.**

This function handles the logic for each letter the player submits.

```js
function guess(letter) {
  if (state.word.includes(letter)) {
    if (!state.guessed.includes(letter)) {
      state.guessed.push(letter);
    }
    const allRevealed = state.word.split('').every(l => state.guessed.includes(l));
    if (allRevealed) state.won = true;
  } else {
    state.attempts--;
    if (state.attempts === 0) state.lost = true;
  }
}
```

The logic follows this decision tree:

```
Player submits a letter
        │
        ├── Letter IS in the word
        │       │
        │       ├── Already guessed → do nothing (prevent duplicates)
        │       │
        │       └── Not yet guessed → add to guessed array
        │                   │
        │                   └── Are ALL letters now guessed?
        │                           ├── YES → set won = true
        │                           └── NO  → continue
        │
        └── Letter is NOT in the word
                │
                └── Decrement attempts by 1
                        │
                        └── Did attempts reach zero?
                                ├── YES → set lost = true
                                └── NO  → continue
```

**Step 4 — Return the public interface.**

```js
return { state, getDisplay, guess };
```

The function returns only what `index.js` needs. The state object is returned by reference, so `index.js` can read the latest `won`, `lost`, and `attempts` values at any time without any additional function calls.

**Step 5 — Export the factory function.**

```js
module.exports = { createGame };
```

---

## File 4 — `index.js`

**Responsibility:** import the other modules, set up terminal input, and run the game loop.

This is the entry point. It connects user input to game logic and prints results to the screen.

### Step-by-step logic

**Step 1 — Import the two local modules.**

```js
const { getRandomWord } = require('./wordLoader');
const { createGame }    = require('./game');
```

**Step 2 — Initialise the game.**

```js
const word = getRandomWord();
const { state, getDisplay, guess } = createGame(word);
```

A random word is loaded from disk. The game is created with that word. The returned `state`, `getDisplay`, and `guess` are destructured for direct use.

**Step 3 — Define the display function.**

```js
function printStatus() {
  console.clear();
  console.log('=== Hangman ===');
  console.log(`Word: ${getDisplay()}`);
  console.log(`Attempts left: ${state.attempts}`);
  console.log(`Guessed: ${state.guessed.join(', ') || '-'}`);
  console.log('\nPress a letter to guess. ESC to quit.');
}
```

This clears the terminal and prints the current state of the game. It calls `getDisplay()` to get the current underscore/letter string and reads `state.attempts` and `state.guessed` directly.

**Step 4 — Configure `process.stdin` for raw keypress input.**

```js
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume();
```

By default, the terminal buffers input and only sends it to the program when the user presses Enter. `setRawMode(true)` disables this — every keypress is sent immediately as it happens. `setEncoding('utf8')` ensures each keypress is delivered as a decoded string character rather than a raw Buffer. `resume()` activates the stream so it begins listening.

**Step 5 — Print the initial board.**

```js
printStatus();
```

Called once before any input is received, so the player sees the board immediately when the program starts.

**Step 6 — Attach the keypress event listener.**

```js
process.stdin.on('data', (key) => {
  ...
});
```

This registers a callback function. The callback is not called immediately — it is called by the Event Loop every time the user presses a key. This is the event-driven pattern: the program does not poll or wait in a loop; it simply reacts to input as it arrives.

**Step 7 — Handle the ESC and Ctrl+C keys.**

```js
if (key === '\u001b') {
  console.log('\nYou quit the game. Goodbye!');
  process.exit();
}
if (key === '\u0003') {
  process.exit();
}
```

`'\u001b'` is the Unicode code point for the Escape key. `'\u0003'` is the code for Ctrl+C. Both terminate the process immediately.

**Step 8 — Validate and process the keypress.**

```js
const letter = key.toLowerCase();
if (/^[a-z]$/.test(letter)) {
  guess(letter);
}
```

The key is converted to lowercase. The regular expression `/^[a-z]$/` ensures only a single alphabetic character is accepted. Any other key (numbers, symbols, arrow keys) is silently ignored. If the key is valid, it is passed to the `guess` function from `game.js`.

**Step 9 — Refresh the display.**

```js
printStatus();
```

Called after every valid keypress so the player immediately sees the updated board.

**Step 10 — Check end conditions.**

```js
if (state.won) {
  console.log(`\n You won! The word was "${state.word}"`);
  process.exit();
}

if (state.lost) {
  console.log(`\n You lost! The word was "${state.word}"`);
  process.exit();
}
```

After each guess, the state is checked. If `won` or `lost` has been set to `true` by `game.js`, the appropriate message is printed and the program exits.

---

## Full Execution Flow

The complete sequence from start to finish:

```
1.  node index.js is run

2.  wordLoader.js reads words.txt from disk
3.  A random word is selected
4.  createGame(word) initialises the state

5.  stdin is set to raw mode
6.  printStatus() prints the initial board

7.  Program enters the event-driven phase
    — it does nothing until a key is pressed

8.  Player presses a key
        │
        ├── ESC or Ctrl+C → exit immediately
        │
        ├── Not a-z → ignore, wait for next key
        │
        └── a-z letter
                │
                ├── guess(letter) updates state in game.js
                ├── printStatus() redraws the board
                │
                ├── state.won === true → print win message → exit
                ├── state.lost === true → print lose message → exit
                └── Neither → wait for next key (go back to step 8)
```

---

## Module Dependency Map

```
index.js
    │
    ├── requires  wordLoader.js
    │                 │
    │                 ├── requires  fs      (core module)
    │                 └── requires  path    (core module)
    │                                   ↓
    │                               reads words.txt
    │
    └── requires  game.js
                      │
                      └── (no dependencies — pure logic only)
```

---

## Data Flow Summary

| Stage | Data | Transformation |
|-------|------|---------------|
| `words.txt` | raw bytes | read by `fs.readFileSync` |
| After `'utf8'` | plain string | split into array of words |
| After random pick | one word string | passed into `createGame` |
| In `state` | word + guessed + attempts | updated on each guess |
| `getDisplay()` | word + guessed | mapped to letters and underscores |
| `printStatus()` | display string + state values | printed to terminal |
| On win or lose | final state | message printed, process exits |
