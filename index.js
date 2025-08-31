const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetButton = document.getElementById("resetbtn");

let board = ["", "","","", "", "", "","",""]
let currentPlayer = "x";
let gameIsActive = true;

const winPatterns = [
    [0,1,2], // rows
    [3,4,5],
    [6,7,8],
    [0,3,6], // columns
    [1,4,7],
    [2,5,8],
    [0,4,8], // diagonals
    [2,4,6]
];

function checkWin(){
    return winPatterns.some(([a,b,c]) => {
        return board[a] && board[a] === board[b] && board[b] === board[c];
    });
}

function checkDraw(){
    return board.every((cell) => cell !=="");
}

function updatePlayerPosition(index){
    board[index] = currentPlayer;
}

function showMove(cell,index){
    cell.textContent = board[index];
}

function playTurn(cell, index){
    updatePlayerPosition(index);
    showMove(cell, index);
}

function showStatusMessage(message){
    statusText.textContent = message;
}

function switchPlayer(){
    if(currentPlayer === "x"){
        currentPlayer = "O";
    }
    else{
        currentPlayer = "x";
    }
    showStatusMessage(`It is ${currentPlayer}'s turn`);
}

function endGame(message){
    gameIsActive = false;
    showStatusMessage(message);
}

function checkGameResult(){
    if(checkWin()){
        endGame(`Player ${currentPlayer} win!`);
    }
    else if(checkDraw()){
        endGame("It is a draw!");
    }
    else{
        switchPlayer();
    }
}

function isMoveAllowed(index){
    return board[index] === "" && gameIsActive;
}

function onCellClick(event){
    const index = parseInt(event.target.getAttribute("data-index"));
    if(!isMoveAllowed(index)) return;
    playTurn(event.target, index);
    checkGameResult();
}

function resetGame(){
    board = ["", "","","", "", "", "","",""]
    currentPlayer = "x";
    gameIsActive = true;

    cells.forEach((cell) =>{
        cell.textContent = "";
    });
    showStatusMessage(`Its ${currentPlayer}'s turn`);
}

function setUpEventListeners(){
    cells.forEach((cell) =>{
        cell.addEventListener("click",onCellClick);
    });
    resetButton.addEventListener("click", resetGame);
}

function startGame(){
    setUpEventListeners();
    showStatusMessage(`It's ${currentPlayer}'s turn`);
}
startGame();