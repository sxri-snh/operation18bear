// OPERATION: 18 (BUT ACTUALLY 19)
// All timestamps are India Standard Time (Asia/Kolkata).
// Edit the titles, messages, gifts and puzzles below before publishing.

const IST = "Asia/Kolkata";
const missions = [
  { date:"2026-12-04T12:00:00+05:30", title:"THE FIRST CONTACT", intro:"Every investigation begins with a first lead. This one begins with you.", gift:"[Add your opening letter or first surprise here.]" },
  { date:"2026-12-08T12:00:00+05:30", title:"EVIDENCE OF AFFECTION", intro:"The evidence is stacking up. Your next assignment is to inspect the clues.", gift:"[Add a favourite photo, memory or note here.]", puzzle:{q:"I have pages but I am not a book. I hold moments but cannot make them. What am I?", a:["photo album","album"], reveal:"Correct. Your next clue: some of my favourite moments are the ordinary ones with you."} },
  { date:"2026-12-12T12:00:00+05:30", title:"A SOUND LEAD", intro:"Intercepted audio has been recovered for Agent Bear.", gift:"[Add a voice note or playlist link here.]" },
  { date:"2026-12-16T12:00:00+05:30", title:"THE MEMORY TEST", intro:"A good investigator notices the details. Let's see what you remember.", gift:"[Add a relationship quiz or a shared memory here.]", puzzle:{q:"What gets bigger the more you take away from it?", a:["a hole","hole"], reveal:"Correct. You have a suspiciously good instinct. Your bonus: [add a personal memory]."} },
  { date:"2026-12-20T12:00:00+05:30", title:"THE WRITTEN STATEMENT", intro:"A statement has been prepared by someone who knows the subject rather well.", gift:"[Add a handwritten-style digital letter here.]" },
  { date:"2026-12-24T12:00:00+05:30", title:"OPERATION: DISTRACTION", intro:"Your mission is to take a break from investigating and enjoy this little surprise.", gift:"[Add a game, meme collection, mini challenge or funny gift here.]" },
  { date:"2026-12-28T12:00:00+05:30", title:"THE SOUNDTRACK", intro:"Every agent needs a soundtrack. This one has been compiled with a particular person in mind.", gift:"[Paste your playlist link here.]" },
  { date:"2027-01-01T12:00:00+05:30", title:"NEW YEAR, NEW EVIDENCE", intro:"A new year brings a new file, and more reasons to celebrate you.", gift:"[Add a New Year message or a list of hopes for the year together.]" },
  { date:"2027-01-05T12:00:00+05:30", title:"THE PHOTO EVIDENCE", intro:"Visual evidence has been submitted. Handle with care; it may cause smiling.", gift:"[Add a photo collage or video link here.]", puzzle:{q:"I can be kept, shared, and broken, but I am not an object. What am I?", a:["promise","a promise"], reveal:"Correct. Here's one promise from me: [add your promise]."} },
  { date:"2027-01-09T12:00:00+05:30", title:"THE DATE NIGHT FILE", intro:"An undercover assignment requires two agents. Your partner has already been selected.", gift:"[Add your virtual date invitation and details here.]" },
  { date:"2027-01-13T12:00:00+05:30", title:"TEN COUNTS OF EVIDENCE", intro:"The case contains several reasons why Agent Bear is exceptional.", gift:"[Write 10 things you appreciate about him.]" },
  { date:"2027-01-17T12:00:00+05:30", title:"THE FUTURE LEAD", intro:"Investigators have uncovered plans for future adventures.", gift:"[Add a list of things you want to do together someday.]" },
  { date:"2027-01-21T12:00:00+05:30", title:"A MESSAGE FROM HQ", intro:"Headquarters has authorised a more personal transmission.", gift:"[Add a heartfelt video or voice recording.]" },
  { date:"2027-01-25T12:00:00+05:30", title:"THE HIDDEN CLUE", intro:"A final clue has been hidden in this file. Read carefully.", gift:"[Add a riddle that points to a gift, memory or inside joke.]", puzzle:{q:"What belongs to you, but other people use it more than you do?", a:["your name","name"], reveal:"Correct. Your name is one of my favourite things to say. [Add another personal reveal here]."} },
  { date:"2027-01-29T12:00:00+05:30", title:"48-HOUR NOTICE", intro:"The final stage is approaching. This file contains a clue about what is coming.", gift:"[Add a clue or teaser for the birthday surprise.]" },
  { date:"2027-01-30T12:00:00+05:30", title:"THE PENULTIMATE FILE", intro:"One more step before the final birthday operation.", gift:"[Add a special gift, coupon or message.]" },
  { date:"2027-01-31T12:00:00+05:30", title:"MIDNIGHT EVE", intro:"Agent Bear, the investigation is nearly complete. Save this message for tonight.", gift:"[Add a letter for him to read before midnight.]" },
  { date:"2027-02-01T00:00:00+05:30", title:"THE FINAL REVEAL", intro:"MISSION COMPLETE. Happy birthday, Agent Bear. The entire operation was designed to remind you how loved you are.", gift:"[PUT THE BIG BIRTHDAY GIFT HERE: a personal letter, surprise reveal, gift link, video or details of a future visit.]" }
];

const $ = (id) => document.getElementById(id);
const grid = $("missions");
const dialog = $("file-dialog");
let activePuzzle = null;

function nowIST() {
  // Date.now() is an absolute timestamp; comparing it with ISO timestamps containing +05:30 is timezone-safe.
  return Date.now();
}
function formatRelease(iso) {
  return new Intl.DateTimeFormat("en-IN", { timeZone: IST, day:"2-digit", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit", hour12:true }).format(new Date(iso)) + " IST";
}
function timeLeft(ms) {
  if (ms <= 0) return "AVAILABLE NOW";
  const total = Math.floor(ms / 1000);
  const d = Math.floor(total / 86400), h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60), s = total % 60;
  return `${d}D ${String(h).padStart(2,"0")}H ${String(m).padStart(2,"0")}M ${String(s).padStart(2,"0")}S`;
}
function render() {
  const now = nowIST();
  let opened = 0;
  grid.innerHTML = "";
  missions.forEach((m, i) => {
    const unlocked = now >= new Date(m.date).getTime();
    if (unlocked) opened++;
    const card = document.createElement("button");
    card.className = `mission ${unlocked ? "unlocked" : ""} ${i === 17 ? "final" : ""}`;
    card.disabled = !unlocked;
    card.innerHTML = `
      <div class="mission-top"><span class="mission-number">FILE // ${(i+1).toString().padStart(2,"0")}</span><span class="file-icon">${unlocked ? "▣" : "▤"}</span></div>
      <h3>${m.title}</h3>
      <div class="mission-status">${unlocked ? "● DECRYPTED · OPEN FILE" : "◉ SEALED · ACCESS DENIED"}</div>
      <div class="release">${unlocked ? "RELEASED" : formatRelease(m.date)}</div>`;
    if (unlocked) card.addEventListener("click", () => openMission(i));
    grid.appendChild(card);
  });
  $("progress").textContent = `${opened} / 18 FILES ACCESSED`;
  $("progress-fill").style.width = `${opened / 18 * 100}%`;
}
function openMission(index) {
  const m = missions[index];

  $("dialog-number").textContent =
    `FILE ${(index + 1).toString().padStart(2, "0")} // DECRYPTED`;

  $("dialog-title").textContent = m.title;
  $("dialog-body").textContent = m.intro;
  $("dialog-gift").textContent = m.gift;

  // Show the correct game for each file.
  const firstGiftGame = $("firstGiftGame");
  const secondGiftGame = $("secondGiftGame");
  const dialogGift = $("dialog-gift");

  if (firstGiftGame) {
    firstGiftGame.classList.toggle("hidden", index !== 0);
  }

  if (secondGiftGame) {
    secondGiftGame.classList.toggle("hidden", index !== 1);
  }

  // Hide the ordinary gift description for Files 01 and 02.
  if (dialogGift) {
    dialogGift.classList.toggle("hidden", index === 0 || index === 1);
  }

  // Reset the relevant game whenever its file is opened.
  if (index === 0 && window.resetAgentGame) {
    window.resetAgentGame();
  }

  if (index === 1 && window.resetWordleGame) {
    window.resetWordleGame();
  }

  $("puzzle-area").classList.toggle("hidden", !m.puzzle);
  $("puzzle-reveal").classList.add("hidden");
  $("puzzle-feedback").textContent = "";
  $("puzzle-answer").value = "";

  activePuzzle = m.puzzle || null;

  if (activePuzzle) {
    $("puzzle-question").textContent = activePuzzle.q;
  }

  dialog.showModal();
}
$("submit-answer").addEventListener("click", () => {
  if (!activePuzzle) return;
  const answer = $("puzzle-answer").value.trim().toLowerCase().replace(/[.!?]/g,"");
  const accepted = activePuzzle.a.map(a => a.toLowerCase());
  if (accepted.includes(answer)) {
    $("puzzle-feedback").textContent = "ACCESS GRANTED.";
    $("puzzle-reveal").textContent = activePuzzle.reveal;
    $("puzzle-reveal").classList.remove("hidden");
  } else {
    $("puzzle-feedback").textContent = "ACCESS DENIED. Review the clue and try again.";
  }
});
$("puzzle-answer").addEventListener("keydown", e => { if (e.key === "Enter") $("submit-answer").click(); });
$("close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

function tick() {
  const now = new Date();
  $("ist-clock").textContent = new Intl.DateTimeFormat("en-IN", { timeZone:IST, hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:true }).format(now);
  const finalTime = new Date(missions[17].date).getTime();
  $("final-countdown").textContent = timeLeft(finalTime - Date.now());
  render();
}
tick();
setInterval(tick, 1000);

// Background music controls
const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

if (backgroundMusic && musicToggle) {
    backgroundMusic.volume = 0.35;

    musicToggle.addEventListener("click", async () => {
        if (backgroundMusic.paused) {
            try {
                await backgroundMusic.play();
                musicToggle.textContent = "Ⅱ Pause Music";
            } catch (error) {
                musicToggle.textContent = "▶ Try Again";
            }
        } else {
            backgroundMusic.pause();
            musicToggle.textContent = "▶ Play Music";
        }
    });
}

/* AGENT BEAR - TIC TAC TOE MISSION */

/* AGENT BEAR - TIC TAC TOE MISSION */

(() => {
    const game = document.getElementById("ticTacToe");
    const status = document.getElementById("gameStatus");
    const reveal = document.getElementById("codeReveal");
    const restart = document.getElementById("restartGame");

    if (!game || !status || !reveal || !restart) return;

    const cells = game.querySelectorAll(".game-cell");

    let board = Array(9).fill("");
    let gameOver = false;
    let playerTurn = true;
    let computerTimer = null;

    const winningLines = [
        [0, 1, 2], [3, 4, 5],
        [6, 7, 8], [0, 3, 6],
        [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    function getWinner() {
        for (const [a, b, c] of winningLines) {
            if (
                board[a] &&
                board[a] === board[b] &&
                board[a] === board[c]
            ) {
                return board[a];
            }
        }
        return null;
    }

    function render() {
        cells.forEach((cell, i) => {
            cell.textContent = board[i];
            cell.disabled = !!board[i] || gameOver;
            cell.setAttribute(
                "aria-label",
                board[i] ? `Square ${i + 1}: ${board[i]}` : `Empty square ${i + 1}`
            );
        });
    }

    function checkGame() {
        const winner = getWinner();

        if (winner === "X") {
            gameOver = true;
            status.textContent = "MISSION ACCOMPLISHED. YOU WON!";
            reveal.classList.remove("hidden");
            render();
            return true;
        }

        if (winner === "O") {
            gameOver = true;
            status.textContent = "SYSTEM WINS. TRY AGAIN, AGENT.";
            render();
            return true;
        }

        if (board.every(cell => cell !== "")) {
            gameOver = true;
            status.textContent = "DRAW. THE SYSTEM SURVIVED.";
            render();
            return true;
        }

        return false;
    }

    function computerMove() {
        if (gameOver) return;

        const available = board
            .map((value, index) => value === "" ? index : null)
            .filter(index => index !== null);

        function findWinningMove(symbol) {
            for (const index of available) {
                board[index] = symbol;
                const wins = getWinner() === symbol;
                board[index] = "";

                if (wins) return index;
            }
            return null;
        }

        // The system tries to win, then block Agent Bear.
        let move = findWinningMove("O");

        if (move === null) {
            move = findWinningMove("X");
        }

        if (move === null) {
            move = available[
                Math.floor(Math.random() * available.length)
            ];
        }

        if (move !== undefined && move !== null) {
            board[move] = "O";
        }

        render();

        if (!checkGame()) {
            playerTurn = true;
            status.textContent = "Your turn, Agent Bear. You are X.";
        }
    }

    cells.forEach((cell, index) => {
        cell.addEventListener("click", () => {
            if (gameOver || !playerTurn || board[index]) return;

            board[index] = "X";
            playerTurn = false;
            render();

            if (checkGame()) return;

            status.textContent = "The system is thinking...";

            computerTimer = setTimeout(computerMove, 450);
        });
    });

    function resetGame() {
        clearTimeout(computerTimer);

        board = Array(9).fill("");
        gameOver = false;
        playerTurn = true;

        reveal.classList.add("hidden");
        status.textContent = "Your turn, Agent Bear. You are X.";

        render();
    }

    restart.addEventListener("click", resetGame);

    // Allow the mission popup to restart the game when File 01 opens.
    window.resetAgentGame = resetGame;

    resetGame();
})();
/* AGENT BEAR - WORDLE MISSION */
(() => {
    const grid = document.getElementById("wordleGrid");
    const keyboard = document.getElementById("wordleKeyboard");
    const status = document.getElementById("wordleStatus");
    const reveal = document.getElementById("wordleReveal");
    const restart = document.getElementById("wordleRestart");

    if (!grid || !keyboard || !status || !reveal || !restart) return;

    const answer = "LEWIS";
    const rows = 6;
    const columns = 5;

    let guesses = [];
    let currentGuess = "";
    let gameOver = false;

    const keys = "QWERTYUIOPASDFGHJKLZXCVBNM";

    function buildBoard() {
        grid.innerHTML = "";

        for (let i = 0; i < rows * columns; i++) {
            const cell = document.createElement("div");
            cell.className = "wordle-cell";
            grid.appendChild(cell);
        }
    }

    function buildKeyboard() {
        keyboard.innerHTML = "";

        [...keys, "ENTER", "BACK"].forEach(key => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "wordle-key";
            button.textContent = key;
            button.addEventListener("click", () => handleKey(key));
            keyboard.appendChild(button);
        });
    }

    function renderCurrentGuess() {
        const cells = grid.querySelectorAll(".wordle-cell");
        const rowStart = guesses.length * columns;

        for (let i = 0; i < columns; i++) {
            cells[rowStart + i].textContent = currentGuess[i] || "";
        }
    }

    function handleKey(key) {
        if (gameOver) return;

        if (key === "ENTER") {
            submitGuess();
        } else if (key === "BACK") {
            currentGuess = currentGuess.slice(0, -1);
            renderCurrentGuess();
        } else if (/^[A-Z]$/.test(key) && currentGuess.length < columns) {
            currentGuess += key;
            renderCurrentGuess();
        }
    }

    function submitGuess() {
        if (currentGuess.length !== columns) {
            status.textContent = "Your guess must contain five letters.";
            return;
        }

        const guess = currentGuess;
        guesses.push(guess);

        const cells = grid.querySelectorAll(".wordle-cell");
        const rowStart = (guesses.length - 1) * columns;

        const remaining = answer.split("");
        const results = Array(columns).fill("absent");

        // First identify letters in the correct positions.
        for (let i = 0; i < columns; i++) {
            if (guess[i] === answer[i]) {
                results[i] = "correct";
                remaining[i] = null;
            }
        }

        // Then identify letters in the word but in the wrong position.
        for (let i = 0; i < columns; i++) {
            if (results[i] === "correct") continue;

            const found = remaining.indexOf(guess[i]);

            if (found !== -1) {
                results[i] = "present";
                remaining[found] = null;
            }
        }

        for (let i = 0; i < columns; i++) {
            const cell = cells[rowStart + i];
            cell.textContent = guess[i];
            cell.classList.add(results[i]);
        }

        updateKeyboard(guess, results);
        currentGuess = "";

        if (guess === answer) {
            gameOver = true;
            status.textContent = "MISSION ACCOMPLISHED. YOU CRACKED THE CODE.";
            reveal.classList.remove("hidden");
        } else if (guesses.length >= rows) {
            gameOver = true;
            status.textContent = "MISSION FAILED. THE WORD WAS LEWIS.";
        } else {
            status.textContent =
                `${rows - guesses.length} attempts remaining, Agent Bear.`;
        }
    }

    function updateKeyboard(guess, results) {
        const priority = {
            absent: 1,
            present: 2,
            correct: 3
        };

        const buttons = keyboard.querySelectorAll(".wordle-key");

        guess.split("").forEach((letter, i) => {
            const button = [...buttons].find(
                item => item.textContent === letter
            );

            if (!button) return;

            const oldClass = ["correct", "present", "absent"]
                .find(className => button.classList.contains(className));

            if (!oldClass || priority[results[i]] > priority[oldClass]) {
                button.classList.remove("correct", "present", "absent");
                button.classList.add(results[i]);
            }
        });
    }

    document.addEventListener("keydown", event => {
        if (document.getElementById("secondGiftGame").classList.contains("hidden")) {
            return;
        }

        if (event.key === "Enter") {
            handleKey("ENTER");
        } else if (event.key === "Backspace") {
            handleKey("BACK");
        } else if (/^[a-zA-Z]$/.test(event.key)) {
            handleKey(event.key.toUpperCase());
        }
    });

    function resetWordle() {
        guesses = [];
        currentGuess = "";
        gameOver = false;
        reveal.classList.add("hidden");
        status.textContent = "Enter your five-letter guess, Agent Bear.";
        buildBoard();
        buildKeyboard();
    }

    restart.addEventListener("click", resetWordle);
    window.resetWordleGame = resetWordle;

    resetWordle();
})();

