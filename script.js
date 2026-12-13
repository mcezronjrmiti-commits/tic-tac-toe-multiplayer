
// 1. SELECT HTML ELEMENTS
const board = document.getElementById("board");
const cells = document.querySelectorAll("[data-cell]");

// 2. CREATE GAME VARIABLES
let currentPlayer = "X";
let gameActive = true;

// 3. CREATE THE GAME BOARD
let gameBoard = ["", "", "", "", "", "", "", "", ""];

// 4. WINNING COMBINATIONS
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// 5. CREATE GAME STATUS
const status = document.createElement("p");
status.textContent = "Player X's turn";
document.querySelector("main").appendChild(status);

// 6. CREATE RESTART BUTTON
const restartButton = document.createElement("button");
restartButton.textContent = "Restart Game";
document.querySelector("main").appendChild(restartButton);

// 7. HANDLE PLAYER MOVES
cells.forEach((cell) => {
    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.cell);

        if (gameBoard[index] !== "" || !gameActive) {
            return;
        }

        gameBoard[index] = currentPlayer;
        cell.textContent = currentPlayer;

        checkWinner();

        if (gameActive) {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            status.textContent = `Player ${currentPlayer}'s turn`;
        }
    });
});

// 8. CHECK FOR A WINNER
function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            gameBoard[a] !== "" &&
            gameBoard[a] === gameBoard[b] &&
            gameBoard[a] === gameBoard[c]
        ) {
            status.textContent = `Player ${currentPlayer} wins!`;
            gameActive = false;
            return;
        }
    }

    // CHECK FOR A DRAW
    if (!gameBoard.includes("")) {
        status.textContent = "It's a draw!";
        gameActive = false;
    }
}

// 9. RESTART THE GAME
restartButton.addEventListener("click", () => {

    gameBoard = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach((cell) => {
        cell.textContent = "";
    });

    status.textContent = "Player X's turn";
});
