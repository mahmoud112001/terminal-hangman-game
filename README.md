<div align="center">

# 🟢 Node.js — Lecture 02

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDd5eTFiZnVtcTVkeTdvNXV4eTN6Y3BnZjkwbmdzejZkcXpwNHp1ZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26tn33aiTi1jkl6H6/giphy.gif" width="480"/>

### Scripting Languages · APIs · Async · Event Loop · and the 🎮 Hangman Assignment

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![V8 Engine](https://img.shields.io/badge/Engine-V8-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://v8.dev)

</div>

---

## 📋 Table of Contents

| # | Topic |
|---|-------|
| 1 | [What is a Scripting Language?](#1--what-is-a-scripting-language) |
| 2 | [Language Types](#2--language-types) |
| 3 | [Is JS Independent?](#3--is-js-independent) |
| 4 | [Scripting Language Examples](#4--scripting-language-examples--js-focus) |
| 5 | [Browser vs Node.js Environment](#5--browser-vs-nodejs-environment) |
| 6 | [What is an API?](#6--what-is-an-api) |
| 7 | [Node.js API Types — Global vs Core](#7--nodejs-api-types--global-vs-core) |
| 8 | [console.log is NOT JavaScript](#8--consolelog-is-not-javascript) |
| 9 | [More Global API Examples](#9--more-global-api-examples) |
| 10 | [Core API / Built-in Modules](#10--core-api--built-in-modules) |
| 11 | [Popular Core Modules](#11--popular-core-modules) |
| 12 | [Is JS Sync or Async?](#12--is-js-sync-or-async) |
| 13 | [What is Blocking Code?](#13--what-is-blocking-code) |
| 14 | [How the Engine Works](#14--how-the-engine-works) |
| 15 | [How Async Works in a Sync Language](#15--how-async-works-in-a-sync-language) |
| 16 | [The Event Loop](#16--the-event-loop) |
| 17–18 | [Task Queues & Priorities](#1718--task-queues--their-priorities) |
| 19 | [Callbacks · Promises · Async/Await](#19--callbacks--promises--asyncawait) |
| 20 | [Event-Driven in Node.js](#20--event-driven-in-nodejs) |
| 21 | [What is a Callback Function?](#21--what-is-a-callback-function) |
| 22 | [process & stdin](#22--process--stdin) |
| 23 | [UTF-8 Encoding & Buffer](#23--utf-8-encoding--buffer) |
| 🎮 | [Hangman — APIs Used](#-hangman--apis--techniques-used) |

## 📖 Hangman Code Logic

For a step-by-step explanation of how the code works, see [LOGIC.md](./LOGIC.md).

---

## 1 — What is a Scripting Language?

> A **scripting language** is a programming language designed to **automate tasks** inside a host environment. It is interpreted at runtime — not compiled ahead of time into machine code.

```
You write code → Host reads & runs it line by line → Result
       ↑                    ↑
  your script          interpreter
```

**Key traits:**
- ✅ No manual compilation step — just run it
- ✅ Lives inside a **host** (browser, Node.js, shell)
- ✅ Usually dynamic and flexible
- ❌ Slower than fully compiled languages (but fast enough for most tasks)

---

## 2 — Language Types

| Type | How it runs | Examples |
|------|-------------|---------|
| **Scripting** | Interpreted line-by-line at runtime | JavaScript, Python, Bash, Ruby |
| **Compiled** | Fully converted to machine code before running | C, C++, Rust, Go |
| **Hybrid** | Compiled to bytecode, then interpreted | Java, C#, Kotlin |
| **Markup** | Not executable — describes structure | HTML, CSS, XML |

> JavaScript started as scripting but today runs everywhere — servers, mobile, desktop, IoT.

---

## 3 — Is JS Independent?

**No. JavaScript is NOT independent.**

JS needs a **host environment** to run. The language itself has no ability to:
- Touch the file system
- Make network requests
- Read keyboard input
- Draw anything on screen

```
JavaScript alone = brain with no body 🧠
JavaScript + Host Environment = full working system 🧠💪
```

**"Independent" would mean:**
> The language can run and do useful things by itself, with no external runtime needed.

JS is **dependent** — it always needs V8 (or another engine) + a set of APIs provided by the host.

| Without host | With Browser | With Node.js |
|-------------|-------------|-------------|
| Can't do anything | DOM, fetch, alert, storage | fs, http, process, crypto |

---

## 4 — Scripting Language Examples (+ JS Focus)

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNW45b3E3aTZqNTZ1YnQxNzM3aHVsN3B6dHphaTI5OGRxeTFwYXpodyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xT9IgzoKnwFNmISR8I/giphy.gif" width="420"/>

### 🟡 JavaScript — The Star of This Course

| Environment | What JS does there |
|------------|-------------------|
| **Browser** | DOM manipulation, UI events, animations, form validation |
| **Node.js** | Web servers, REST APIs, CLI tools, file processing |
| **React Native** | Cross-platform mobile apps (iOS + Android) |
| **Electron** | Desktop apps (VS Code, Slack, Discord are built with it) |
| **Deno** | Secure modern alternative to Node.js |
| **Edge / Cloudflare Workers** | Serverless functions at the network edge |
| **Embedded / IoT** | Running on microcontrollers via Espruino |

### 🐍 Python

| Usage | Example |
|-------|---------|
| Data Science | pandas, numpy, matplotlib |
| Machine Learning | TensorFlow, PyTorch, scikit-learn |
| Web Backend | Django, Flask, FastAPI |
| Scripting & Automation | system scripts, file batch jobs |

### 🐚 Bash

| Usage | Example |
|-------|---------|
| System automation | cron jobs, startup scripts |
| DevOps | CI/CD pipelines, deployment scripts |
| File manipulation | batch rename, archive, copy |

### 🐘 PHP

| Usage | Example |
|-------|---------|
| Server-side web | WordPress, Laravel |
| HTML generation | dynamic page rendering |
| Form handling | login, registration systems |

---

## 5 — Browser vs Node.js Environment

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWl2N21icHVueW5ieGc5azNkbzEwZmh3N2U2YzJrOHd6Y2ZoN3MxdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/RbDKaczqWovIugyJmW/giphy.gif" width="420"/>

| Feature | 🌐 Browser | 🟢 Node.js |
|---------|-----------|----------|
| **Purpose** | Run UI in web pages | Run code on a server/machine |
| **JS Engine** | V8 (Chrome), SpiderMonkey (Firefox) | V8 |
| **Global object** | `window` | `global` |
| **DOM** | ✅ Yes | ❌ No |
| **`document`, `alert()`** | ✅ Yes | ❌ No |
| **`fs` (file system)** | ❌ No | ✅ Yes |
| **`process`** | ❌ No | ✅ Yes |
| **`http` module** | ❌ No | ✅ Yes |
| **`fetch()`** | ✅ Yes | ✅ Yes (v18+) |
| **`console`** | ✅ Yes | ✅ Yes |
| **`setTimeout`** | ✅ Yes | ✅ Yes |
| **Event Loop** | ✅ Yes | ✅ Yes |
| **Module system** | ES Modules | CommonJS + ES Modules |
| **Security sandbox** | Strict (can't touch OS) | Open (can touch OS) |

---

## 6 — What is an API?

> **API = Application Programming Interface**
> A ready-made set of functions/tools you can call to do something — without knowing how it works inside.

Think of it like a **TV remote** — you press a button and the TV responds. You don't need to know the electronics inside.

```
Your code  →  calls API  →  API does the work  →  returns result
```

### API Types:

| Type | What it is | Examples |
|------|-----------|---------|
| **Web API** | HTTP-based interface over the internet | REST APIs, GraphQL APIs |
| **Network API** | Low-level TCP/UDP sockets | `net` module in Node.js |
| **Browser API** | APIs built into the browser | DOM, `fetch`, `localStorage`, `Canvas` |
| **Node.js API** | APIs built into the Node.js runtime | `fs`, `http`, `process`, `crypto` |

---

## 7 — Node.js API Types — Global vs Core

```
Node.js APIs
│
├── 🌍  GLOBAL API
│       Available everywhere — no require() needed
│       Lives on the global object
│       Examples: console, process, setTimeout, Buffer, __dirname
│
└── 📦  CORE (BUILT-IN) MODULES
        Must require() before use
        Separate namespaced functionality
        Examples: fs, http, path, events, readline, crypto
```

**The key difference:**

```js
// ✅ Global — just use it, no import needed
console.log("hello");
setTimeout(() => {}, 1000);
process.exit();

// ✅ Core module — MUST require first
const fs = require('fs');
const path = require('path');
const readline = require('readline');
```

---

## 8 — `console.log` is NOT JavaScript

> `console` is a **Global API** injected by the host environment (Node.js or browser) — it is NOT part of the JavaScript language specification.

The JS language (ECMAScript spec) defines:
- `let`, `const`, `var`
- `if`, `for`, `while`
- Functions, classes, closures
- `Array`, `Object`, `Math`, `JSON`

Everything else comes from the host.

```js
// These are all the same thing:
console.log("hi");
global.console.log("hi");   // Node.js global object
window.console.log("hi");   // Browser global object
```

### Other things that are NOT JavaScript:

| Statement | Provided by | Why it's not JS |
|-----------|------------|----------------|
| `console.log()` | Node.js / Browser | Not in ECMAScript spec |
| `setTimeout()` | Node.js / Browser | Not in ECMAScript spec |
| `setInterval()` | Node.js / Browser | Not in ECMAScript spec |
| `setImmediate()` | Node.js only | Node.js-specific |
| `process.exit()` | Node.js only | Node.js-specific |
| `fetch()` | Browser / Node 18+ | Web API, not JS |
| `alert()` | Browser only | Browser API |
| `document.querySelector()` | Browser only | DOM API |
| `__dirname` | Node.js only | CommonJS wrapper |
| `Buffer` | Node.js only | Node.js Global |
| `require()` | Node.js only | CommonJS system |

---

## 9 — More Global API Examples

```js
// 1. console — logging & debugging
console.log("normal log");
console.error("something broke");
console.warn("heads up!");
console.table([{ name: "Ahmed", age: 22 }]);
console.clear();

// 2. setTimeout — run once after delay
setTimeout(() => {
  console.log("runs after 2 seconds");
}, 2000);

// 3. setInterval — repeat on schedule
const id = setInterval(() => {
  console.log("tick every second");
}, 1000);
clearInterval(id); // stop it

// 4. Buffer — raw binary data
const buf = Buffer.from("hello", "utf8");
console.log(buf);            // <Buffer 68 65 6c 6c 6f>
console.log(buf.toString()); // "hello"

// 5. process — the running Node.js process
console.log(process.version);    // v22.0.0
console.log(process.platform);   // 'linux' / 'win32' / 'darwin'
console.log(process.argv);       // ['node', 'index.js', ...args]
console.log(process.env.HOME);   // environment variables
process.exit(0);                  // quit with success code

// 6. __dirname and __filename
console.log(__dirname);   // /home/user/hangman
console.log(__filename);  // /home/user/hangman/index.js

// 7. queueMicrotask — schedule a microtask manually
queueMicrotask(() => {
  console.log("runs before setTimeout, after current code");
});
```

---

## 10 — Core API / Built-in Modules

> Modules that come **pre-installed with Node.js** — no `npm install` needed. But they must be explicitly imported with `require()`.

```js
const fs       = require('fs');       // file system
const path     = require('path');     // file path utilities
const http     = require('http');     // create HTTP servers
const https    = require('https');    // HTTPS
const events   = require('events');   // EventEmitter
const readline = require('readline'); // line-by-line input
const crypto   = require('crypto');   // hashing, encryption
const os       = require('os');       // OS info
const url      = require('url');      // URL parsing
const stream   = require('stream');   // streaming data
```

They are part of Node.js itself — zero install, always available.

---

## 11 — Popular Core Modules

---

### 📁 `fs` — File System

Read, write, delete, and watch files and directories.

```js
const fs = require('fs');

// Sync — blocks until done
const content = fs.readFileSync('words.txt', 'utf8');

// Async — non-blocking, uses callback
fs.readFile('words.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Write a file
fs.writeFileSync('output.txt', 'Hello World');

// Check if file exists
fs.existsSync('words.txt'); // true / false
```

> 🎮 **Used in Hangman:** `wordLoader.js` uses `fs.readFileSync` to load all words from `words.txt`

---

### 📡 `events` — Event Emitter

The backbone of Node.js. Create objects that emit named events and attach listeners to them.

```js
const EventEmitter = require('events');
const emitter = new EventEmitter();

// Listen for an event
emitter.on('score', (letter) => {
  console.log(`Player guessed: ${letter}`);
});

// Emit (trigger) the event
emitter.emit('score', 'a');  // → Player guessed: a
emitter.emit('score', 'z');  // → Player guessed: z

// Listen only once
emitter.once('win', () => console.log('You won!'));
```

> Almost everything in Node.js extends `EventEmitter` — HTTP servers, streams, file watchers, `process.stdin`.

---

### ⚙️ `process` — Current Node.js Process

Access and control the currently running Node.js program.

```js
// Runtime info
process.version       // 'v22.0.0'
process.platform      // 'linux'
process.pid           // 1234 (process ID)
process.uptime()      // seconds since process started

// Command-line arguments
// run: node index.js hello world
process.argv          // ['node', 'index.js', 'hello', 'world']

// Environment variables
process.env.NODE_ENV  // 'development' or 'production'
process.env.PORT      // '3000'

// Exit
process.exit(0)       // 0 = success
process.exit(1)       // 1 = error

// Events
process.on('exit', () => console.log('Goodbye!'));
process.on('uncaughtException', (err) => console.error(err));
```

> 🎮 **Used in Hangman:** `process.exit()` is called when the player wins, loses, or presses ESC.

---

### ⌨️ `process.stdin` — Standard Input

A stream that reads input from the terminal. It is a **Global API** (lives on `process`, which is global).

```js
// Default mode: waits for Enter key
process.stdin.setEncoding('utf8');
process.stdin.on('data', (line) => {
  console.log('You typed:', line.trim());
});

// Raw mode: reacts to EVERY keypress immediately
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume(); // start listening

process.stdin.on('data', (key) => {
  if (key === '\u001b') process.exit(); // ESC
  console.log('Key pressed:', key);
});
```

> 🎮 **Used in Hangman:** `index.js` uses raw mode to capture each keypress instantly — no Enter needed.

---

### 📜 `readline` — Line-by-Line Input

A higher-level wrapper around `stdin` for reading one line at a time.

```js
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('What is your name? ', (answer) => {
  console.log(`Hello, ${answer}!`);
  rl.close();
});
```

**`readline` vs raw `stdin`:**

| | `process.stdin` raw | `readline` |
|--|--------------------|------------|
| Use case | Single keypress games | Line-by-line prompts |
| Enter needed? | ❌ No (raw mode) | ✅ Yes |
| Complexity | More control | Simpler API |

---

## 12 — Is JS Sync or Async?

> **JavaScript is synchronous and single-threaded by nature.**

This means:
- One thing runs at a time
- Code executes top-to-bottom, line by line
- There is only **one call stack** — no parallel execution

```js
console.log("1");
console.log("2");
console.log("3");
// Output: 1, 2, 3  — always in order
```

**BUT** — the host environment (Node.js / browser) can run things **asynchronously** using APIs and the Event Loop.

---

## 13 — What is Blocking Code?

> **Blocking code** stops all execution and waits until the current operation finishes before moving on.

```js
const fs = require('fs');

console.log("Before read");

// BLOCKING — nothing runs until file is fully read
const data = fs.readFileSync('words.txt', 'utf8');

console.log("After read"); // only runs once readFileSync is done
```

```
→ Before read
⏳ [entire program frozen while reading file]
→ After read
```

**vs Non-blocking:**

```js
console.log("Before read");

// NON-BLOCKING — callback runs later, code continues now
fs.readFile('words.txt', 'utf8', (err, data) => {
  console.log("File loaded!");  // runs later
});

console.log("After read");  // runs immediately, before file is done
```

```
→ Before read
→ After read        ← runs immediately
→ File loaded!      ← runs later when file is ready
```

---

## 14 — How the Engine Works

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMno2dGk0bzViODR0Z2FmanVzMG5rMWhoanN3OGd2MW42bjR6bXZuZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/KAq5w47R3oyd4eQjIe/giphy.gif" width="420"/>

| Part | What it is | Role |
|------|-----------|------|
| **Heap** | Memory space | Stores objects, variables, functions |
| **Call Stack** | LIFO stack of function calls | Tracks what's currently executing |
| **Thread** | Execution unit | JS has only ONE thread — one thing at a time |
| **Web / Node API** | C++ layer outside JS | Handles timers, I/O, network — off the main thread |
| **Microtask Queue** | High-priority async queue | `Promise.then()`, `queueMicrotask()` |
| **Macrotask Queue** | Lower-priority async queue | `setTimeout`, `setInterval`, I/O callbacks |
| **Event Loop** | The orchestrator | Watches the stack; when empty → pushes next task |

### How they interact:

```
Your code runs on the Call Stack
    ↓
Hits setTimeout() → handed off to Node/Web API → stack continues
    ↓
Timer fires → callback placed in Macrotask Queue
    ↓
Call Stack becomes empty
    ↓
Event Loop checks: Microtask Queue first → then Macrotask Queue
    ↓
Callback pushed onto Call Stack → executes
```

---

## 15 — How Async Works in a Sync Language

> JS is synchronous — but Node.js / the browser runs async operations **outside** the JS thread using C++ and the OS. When they finish, results are delivered back via the Event Loop.

```
┌─────────────────────────────────────────────┐
│              Your JS Code                    │
│  fs.readFile('x.txt', callback)  ───────────┼──→ Node.js C++ layer
│  console.log("continuing...")                │         ↓
│                                             │   OS reads the file
└─────────────────────────────────────────────┘         ↓
                                                  File ready → callback
                                                  added to Task Queue
                                                         ↓
                                                   Event Loop delivers
                                                   it to Call Stack
```

**The secret:** Node.js uses **libuv** — a C++ library that manages a thread pool for I/O operations. JS never blocks; libuv does the heavy lifting.

---

## 16 — The Event Loop

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbGM0bG52YnU1ejMybHJwdHRmZ3J5amdiNXQ5MTBhOWpkZmgxbmd6OSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/13GIgrGdslD9oQ/giphy.gif" width="420"/>

> The Event Loop is a loop that **continuously checks** if the Call Stack is empty, and if so, picks the next task from the queues and runs it.

```
START
  │
  ▼
Is Call Stack empty?
  │
  ├── NO  → wait
  │
  └── YES → Is Microtask Queue empty?
                │
                ├── NO  → run ALL microtasks (until queue empty)
                │         then go back to top
                │
                └── YES → Take ONE task from Macrotask Queue
                           push to Call Stack → run it
                           then go back to top
```

**Example:**

```js
console.log("A");                                   // sync → runs now
setTimeout(() => console.log("B"), 0);              // macrotask → queued
Promise.resolve().then(() => console.log("C"));     // microtask → queued
console.log("D");                                   // sync → runs now

// Output: A, D, C, B
```

Why? `A` and `D` are sync. `C` (Promise) is a microtask → runs before macrotasks. `B` (setTimeout) is a macrotask → runs last.

---

## 17–18 — Task Queues & Their Priorities

### 🟢 Node.js — 6 Queues (highest → lowest priority)

| Priority | Queue | Triggered by |
|----------|-------|-------------|
| **1** 🔴 | `nextTick Queue` | `process.nextTick()` |
| **2** 🟠 | `Microtask Queue` | `Promise.then()`, `queueMicrotask()` |
| **3** 🟡 | `Timers Phase` | `setTimeout()`, `setInterval()` |
| **4** 🟢 | `I/O Callbacks` | file reads, network callbacks |
| **5** 🔵 | `Check Phase` | `setImmediate()` |
| **6** 🟣 | `Close Callbacks` | `socket.on('close')`, stream closes |

```js
process.nextTick(() => console.log("1 - nextTick"));
Promise.resolve().then(() => console.log("2 - Promise"));
setTimeout(() => console.log("3 - setTimeout"), 0);
setImmediate(() => console.log("4 - setImmediate"));

// Output: 1, 2, 3, 4
```

### 🌐 Browser — 2 Queues

| Priority | Queue | Triggered by |
|----------|-------|-------------|
| **1** 🟠 | `Microtask Queue` | `Promise.then()`, `MutationObserver`, `queueMicrotask()` |
| **2** 🟡 | `Macrotask Queue` | `setTimeout()`, `setInterval()`, `fetch` callbacks, events |

> The browser doesn't have `nextTick` or `setImmediate` — those are Node.js-only.

---

## 19 — Callbacks · Promises · Async/Await

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExanFha3ZreHBoZDM3bmV6bW53dGoxYnplNzR5dHEzaHhmN3BwNHY5dyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/du3J3cXyzhj75IOgvA/giphy.gif" width="420"/>

---

### 🔴 Callbacks

A function passed into another function, to be called when work is done.

```js
fs.readFile('words.txt', 'utf8', function(err, data) {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log(data);
});
```

**Callback Hell** — when you nest too many:

```js
fs.readFile('a.txt', 'utf8', (err, a) => {
  fs.readFile('b.txt', 'utf8', (err, b) => {
    fs.readFile('c.txt', 'utf8', (err, c) => {
      fs.readFile('d.txt', 'utf8', (err, d) => {
        // Pyramid of doom
        console.log(a, b, c, d);
      });
    });
  });
});
```

---

### 🟡 Promises

An object representing a value that will be available in the future. Has 3 states: `pending`, `fulfilled`, `rejected`.

```js
const { readFile } = require('fs/promises');

readFile('words.txt', 'utf8')
  .then(data => {
    console.log(data);
    return readFile('other.txt', 'utf8');
  })
  .then(other => console.log(other))
  .catch(err => console.error('Error:', err))
  .finally(() => console.log('Done either way'));
```

No more pyramid — flat chain instead.

---

### 🟢 Async / Await

Syntactic sugar over Promises. Makes async code look synchronous.

```js
const { readFile } = require('fs/promises');

async function loadWords() {
  try {
    const data = await readFile('words.txt', 'utf8');
    console.log(data);

    const other = await readFile('other.txt', 'utf8');
    console.log(other);
  } catch (err) {
    console.error('Error:', err);
  }
}

loadWords();
```

---

### ⚖️ Full Comparison

| Aspect | Callbacks | Promises | Async/Await |
|--------|-----------|---------|-------------|
| **Readability** | ❌ Poor | ✅ Good | ✅✅ Best |
| **Error handling** | Manual `if(err)` | `.catch()` | `try/catch` |
| **Chaining** | ❌ Nested hell | ✅ `.then()` chain | ✅ Sequential `await` |
| **Debugging** | ❌ Stack traces messy | 🟡 Better | ✅ Best |
| **Parallel tasks** | ❌ Hard | ✅ `Promise.all()` | ✅ `await Promise.all()` |
| **When to use** | Simple one-time events | Chain of async steps | Most modern code |
| **Pros** | Simple concept, fast | Composable, chainable | Most readable |
| **Cons** | Callback hell, messy | `.then()` can get long | Must be in `async` function |

```js
// Running multiple things in parallel:
const [a, b, c] = await Promise.all([
  readFile('a.txt', 'utf8'),
  readFile('b.txt', 'utf8'),
  readFile('c.txt', 'utf8'),
]);
```

---

## 20 — Event-Driven in Node.js

> **Event-driven programming** = your code reacts to things that happen, rather than running top-to-bottom and waiting.

Instead of: *"do this, wait, do that, wait..."*
You say: *"when X happens, do Y"*

```js
const EventEmitter = require('events');
const game = new EventEmitter();

// Register reactions
game.on('guess',   (letter) => console.log(`Guessed: ${letter}`));
game.on('win',     ()       => console.log('You won!'));
game.on('lose',    ()       => console.log('You lost!'));

// Trigger events
game.emit('guess', 'a');
game.emit('win');
```

**Node.js itself is event-driven at its core:**
- HTTP server → fires `'request'` events
- File stream → fires `'data'` and `'end'` events
- `process.stdin` → fires `'data'` events on keypresses

---

## 21 — What is a Callback Function?

> A **callback** is a function passed as an argument to another function, to be executed later — either after an async operation finishes, or when an event occurs.

```js
//  ↓ this function takes a callback
function doSomething(callback) {
  console.log("Doing work...");
  callback("done!"); // ← calls it when ready
}

doSomething((result) => {
  console.log("Result:", result); // → Result: done!
});
```

**Two kinds of callbacks:**

```js
// 1. Error-first callback (Node.js convention)
fs.readFile('file.txt', 'utf8', (err, data) => {
  if (err) { /* handle error */ return; }
  // use data
});

// 2. Event callback
process.stdin.on('data', (key) => {
  // reacts to event
});
```

> 🎮 **In Hangman:** the entire input system is a callback:
```js
process.stdin.on('data', (key) => {
  // this arrow function IS the callback
  // it runs every time the user presses a key
  guess(key.toLowerCase());
});
```

---

## 22 — `process` & `stdin`

### `process` — Control the Running Program

```js
// Who am I?
process.version      // Node.js version
process.platform     // OS: 'linux', 'win32', 'darwin'
process.pid          // process ID
process.cwd()        // current working directory

// What was I given?
process.argv         // command-line args: node script.js arg1 arg2
process.env          // all environment variables

// Output
process.stdout.write("hello without newline");
process.stderr.write("error output");

// Control
process.exit(0)      // quit — 0 = OK, 1 = error

// Lifecycle events
process.on('exit', (code) => console.log('Exiting with code:', code));
process.on('uncaughtException', (err) => console.error(err));
```

> 🎮 **Used in Hangman:** `process.exit()` ends the game; `process.stdin` receives keypresses.

---

### `process.stdin` — Read from the Terminal

`stdin` = **Standard Input** — the stream of data coming from the user's keyboard.

```js
// Default mode (line mode) — user must press Enter
process.stdin.setEncoding('utf8');
process.stdin.on('data', (line) => {
  console.log('Line:', line.trim());
});

// Raw mode — react to EVERY single keypress, no Enter needed
process.stdin.setRawMode(true);
process.stdin.setEncoding('utf8');
process.stdin.resume(); // activate the stream

process.stdin.on('data', (key) => {
  if (key === '\r' || key === '\n') console.log('Enter pressed');
  if (key === '\u001b') process.exit();  // ESC
  if (key === '\u0003') process.exit();  // Ctrl+C
  console.log('You pressed:', JSON.stringify(key));
});
```

> 🎮 **Used in Hangman:** raw mode lets players press a letter and instantly see the result — no Enter required.

---

## 23 — UTF-8 Encoding & Buffer

### 📦 What is a Buffer?

> A **Buffer** is a fixed-size chunk of raw binary memory — a sequence of bytes.

When Node.js reads a file or receives data from a network, it arrives as **bytes**, not as a string.

```js
const fs = require('fs');

const raw = fs.readFileSync('words.txt'); // no encoding specified
console.log(raw);         // <Buffer 6a 61 76 61 73 63 72 69 70 74 0a ...>
console.log(typeof raw);  // 'object'  (it's a Buffer, not a string)
```

Each `6a`, `61`, etc. is a hexadecimal byte. Not human-readable on its own.

---

### 🔤 What is UTF-8?

> **UTF-8** is a character encoding standard — a mapping between bytes (numbers) and human-readable characters.

| Character | UTF-8 bytes (hex) |
|-----------|------------------|
| `j` | `6a` |
| `a` | `61` |
| `v` | `76` |
| `s` | `73` |
| `\n` (newline) | `0a` |

So `6a 61 76 61 73` = `"javas"` in UTF-8.

---

### Why do we pass `'utf8'`?

```js
// Without encoding → get raw Buffer (bytes)
const buf = fs.readFileSync('words.txt');
console.log(buf);           // <Buffer 6a 61 76 61 ...>
console.log(typeof buf);    // 'object'

// With 'utf8' → decode bytes → get readable String
const text = fs.readFileSync('words.txt', 'utf8');
console.log(text);          // "javascript\nnodejs\nruntime\n..."
console.log(typeof text);   // 'string'
```

> Telling Node.js `'utf8'` means: *"take these raw bytes and decode them as UTF-8 characters, giving me a JavaScript string."*

**Manual conversion — same result:**
```js
const buf  = fs.readFileSync('words.txt');   // Buffer
const text = buf.toString('utf8');            // → String
```

> 🎮 **Used in Hangman:** `fs.readFileSync(filePath, 'utf8')` in `wordLoader.js` — without `'utf8'`, the word list would be raw bytes and `.split('\n')` would fail.

---

## 🎮 Hangman — APIs & Techniques Used

<div align="center">
<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbHpqZ2xjanM4ZW56enNxMnhwa21vMHF4MGYweHduaGYyZHhidDI5NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l3q2K5jinAlChoCLS/giphy.gif" width="480"/>
</div>

---

### 📁 File Map

```
hangman/
├── index.js       ← entry point: stdin, events, process
├── game.js        ← pure logic: state, guess, display
├── wordLoader.js  ← fs + path + __dirname + utf8
├── words.txt      ← word bank
└── package.json   ← project config
```

---

### 🔬 `wordLoader.js` — Annotated

```js
const fs   = require('fs');    // 📦 Core module
const path = require('path');  // 📦 Core module

function getRandomWord() {
  const filePath = path.join(__dirname, 'words.txt');
  //                          ↑ 🌍 Global API (__dirname)
  //               ↑ path.join builds cross-platform paths safely

  const content = fs.readFileSync(filePath, 'utf8');
  //                               ↑ Core    ↑ decode Buffer → String

  const words = content.split('\n').map(w => w.trim()).filter(Boolean);
  return words[Math.floor(Math.random() * words.length)];
}

module.exports = { getRandomWord }; // CommonJS export
```

| Used | Type | Lecture item |
|------|------|-------------|
| `fs` | Core module | 10, 11 |
| `path` | Core module | 10 |
| `__dirname` | Global API | 7, 9 |
| `'utf8'` encoding | Buffer concept | 23 |
| `module.exports` | CommonJS | Lec 01 |

---

### 🔬 `index.js` — Annotated

```js
const { getRandomWord } = require('./wordLoader'); // CommonJS import
const { createGame }    = require('./game');

const word = getRandomWord();
const { state, getDisplay, guess } = createGame(word);

function printStatus() {
  console.clear();                        // 🌍 Global (console)
  console.log(`Word: ${getDisplay()}`);   // 🌍 Global (console)
  console.log(`Attempts left: ${state.attempts}`);
}

process.stdin.setRawMode(true);     // 🌍 Global API (process.stdin)
process.stdin.setEncoding('utf8');  // 🌍 utf8 decodes each keypress byte
process.stdin.resume();             // 🌍 activate the stream

printStatus();

process.stdin.on('data', (key) => {      // Event-driven + Callback
  if (key === '\u001b') {                // ESC unicode
    console.log('\nYou quit. Goodbye!');
    process.exit();                      // 🌍 Global API (process)
  }
  if (key === '\u0003') process.exit();  // Ctrl+C

  const letter = key.toLowerCase();
  if (/^[a-z]$/.test(letter)) guess(letter);

  printStatus();

  if (state.won)  { console.log('You won!');  process.exit(); }
  if (state.lost) { console.log('You lost!'); process.exit(); }
});
```

| Used | Type | Lecture item |
|------|------|-------------|
| `process.stdin` | Global API | 7, 9, 22 |
| `setRawMode(true)` | stdin method | 11, 22 |
| `setEncoding('utf8')` | Buffer/encoding | 23 |
| `.on('data', callback)` | Event-driven + callback | 20, 21 |
| `process.exit()` | Global API | 8, 9, 22 |
| `console.log / clear` | Global API | 8, 9 |
| `'\u001b'` | Unicode / UTF-8 | 23 |

---

### 📊 Full Concept → Code Mapping

| Lec 02 Item | Concept | In the code |
|-------------|---------|-------------|
| 1 | Scripting lang runs in a host | Whole project needs Node.js |
| 3 | JS is NOT independent | `process`, `fs`, `console` — all Node.js, not JS |
| 6 | API types | Node.js API used throughout |
| 7 | Global vs Core | Global: `process`, `console` / Core: `fs`, `path` |
| 8 | `console` not JS | `console.clear()`, `console.log()` in `index.js` |
| 9 | Global API examples | `process.exit()`, `__dirname`, `console` |
| 10 | Core modules | `fs` and `path` in `wordLoader.js` |
| 11 | `fs`, `process`, `stdin` | `wordLoader.js` + `index.js` |
| 12 | JS is sync | `readFileSync` — intentionally blocks at startup |
| 13 | Blocking code | `readFileSync` blocks until words are loaded |
| 20 | Event-driven | `.on('data', ...)` reacts to keypress events |
| 21 | Callback function | `(key) => { ... }` passed into `.on()` |
| 22 | `process` & `stdin` | `process.stdin.setRawMode`, `process.exit()` |
| 23 | UTF-8 / Buffer | `readFileSync(..., 'utf8')` + `setEncoding('utf8')` |

---

<div align="center">

**Lec 02 — Node.js Course**

<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExOWc5NnZtanRncTRsZnM5Z2oxZXhtZjF3aTlzb2Z5ZzA5NGduN2Q3NiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l3q2K5jinAlChoCLS/giphy.gif" width="160"/>

</div>
