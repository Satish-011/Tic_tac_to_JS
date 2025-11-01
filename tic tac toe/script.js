const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let board = ["", "", "", "", "", "", "", "", ""]; // 🔹 stores X/O
let count = 0;
const cells = document.querySelectorAll(".column");
const move = document.querySelector(".moves");
const button = document.querySelector(".button");

move.innerText = "Player X's Turn";

// 🔹 Assign index to each cell dynamically
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (cell.innerText !== "") return; // ignore already filled cells

    const currentPlayer = count % 2 === 0 ? "X" : "O";
    cell.innerText = currentPlayer;
    board[index] = currentPlayer; // update board array

    // Check for winner after each move
    if (checkWinner(currentPlayer)) {
      move.innerText = `🎉 Player ${currentPlayer} Wins!`;
      disableBoard();
      return;
    }

    count++;

    // Check for draw
    if (count === 9) {
      move.innerText = "🤝 It's a Draw!";
      return;
    }

    // Switch turn
    move.innerText = `Player ${currentPlayer === "X" ? "Y" : "X"}'s Turn`;
  });
});

// 🔹 Function to check if someone wins
function checkWinner(player) {
  return winPatterns.some((pattern) => {
    return pattern.every((index) => board[index] === player);
  });
}

// 🔹 Function to disable board after win
function disableBoard() {
  cells.forEach((cell) => (cell.style.pointerEvents = "none"));
}

// 🔹 Restart button logic
const buttton = document.getElementById("button"); // make sure spelling is correct
buttton.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""]; // reset board array
  count = 0; // reset move count
  cells.forEach((cell) => {
    cell.innerText = ""; // clear display
    cell.style.pointerEvents = "auto"; // enable clicking again
  });
  move.innerText = "Player X's Turn"; // reset turn display
});
