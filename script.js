let moves=0;
let cm=0;
let wm=0;
let pendingRow=null;
let pendingCol=null;
let currentQuestion=null;
const directions = [

    [-1,0], // Up

    [1,0], // Down

    [0,-1], // Left

    [0,1] // Right

];
let maze=[];

function generateMaze(){

    do{

        maze=[];

        for(let i=0;i<5;i++){

            maze[i]=[];

            for(let j=0;j<5;j++){

                maze[i][j]=0;

            }

        }

        maze[0][0]=0;

        maze[4][4]=2;

        for(let i=0;i<7;i++){

            let row=Math.floor(Math.random()*5);

            let col=Math.floor(Math.random()*5);

            if(
                (row===0 && col===0)
                ||
                (row===4 && col===4)
            ){

                i--;

                continue;

            }

            maze[row][col]=1;

        }

    }
    while(!hasPath());

}

const player = {
    row: 0,
    col: 0,
};

const grid = document.getElementById("grid");

function renderMaze() {

    grid.innerHTML = "";

    for (let row = 0; row < 5; row++) {

        for (let col = 0; col < 5; col++) {

            const cell = document.createElement("div");

            cell.classList.add("cell");

            if (maze[row][col] === 1) {
                cell.textContent = "🧱";
            }

            if (maze[row][col] === 2) {
                cell.textContent = "🏁";
            }
            if(row==player.row && col==player.col){
                cell.textContent='😊';
            }

            grid.appendChild(cell);
        }

    }

}
function movePlayer(direction) {

    let newRow = player.row;
    let newCol = player.col;

    if (direction === "ArrowRight") {
        newCol++;
    }

    if (direction === "ArrowLeft") {
        newCol--;
    }

    if (direction === "ArrowUp") {
        newRow--;
    }

    if (direction === "ArrowDown") {
        newRow++;
    }

    // Boundary Check
    if (newRow < 0 || newRow > 4 || newCol < 0 || newCol > 4) {
        return;
    }

    // Wall Check
    if (maze[newRow][newCol] === 1) {
        return;
    }

    // Update Player Position
    // player.row = newRow;
    // player.col = newCol;
    // moves++;
    // document.getElementById("moveCount").textContent="Moves: "+moves;
    pendingRow = newRow;
   pendingCol = newCol;

     showQuestion();
//     const result = askQuestion();

//       if (!result) {
//     alert("Wrong Answer!");

//     return;
// }

   
}

// function askQuestion() {

//     const randomIndex = Math.floor(Math.random() * questions.length);

//     const q = questions[randomIndex];

//     // const userAnswer = prompt(
//     //     q.question +
//     //     "\n\n" +
//     //     "1. " + q.options[0] +
//     //     "\n2. " + q.options[1] +
//     //     "\n3. " + q.options[2] +
//     //     "\n4. " + q.options[3]
//     // );

//     if (userAnswer === q.answer) {
//         cm++;
//         document.getElementById("cm").textContent="Correct Moves: "+cm;
//         return true;
//     }
//     wm++;
//     document.getElementById("wm").textContent="Wrong Moves: "+wm;

//     return false;

// }
function showQuestion() {

    const randomIndex = Math.floor(Math.random() * questions.length);

    currentQuestion = questions[randomIndex];

    document.getElementById("questionText").textContent =
        currentQuestion.question;

    const optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    currentQuestion.options.forEach(option => {

        optionsDiv.innerHTML += `
            <label>
                <input type="radio"
                       name="answer"
                       value="${option}">
                ${option}
            </label>
            <br>
        `;

    });

    document
        .getElementById("quizModal")
        .classList.add("show");


}
function checkAnswer() {

    const selected =
        document.querySelector(
            'input[name="answer"]:checked'
        );

    if (!selected) {

        alert("Please select an option.");

        return;

    }

    if (selected.value === currentQuestion.answer) {

        cm++;

        document.getElementById("cm").textContent =
            "Correct : " + cm;

        player.row = pendingRow;
        player.col = pendingCol;

        moves++;

        document.getElementById("moveCount").textContent =
            "Moves : " + moves;
   

    
        renderMaze();


        checkWin();

    }
    else {

        wm++;

        document.getElementById("wm").textContent =
            "Wrong : " + wm;

        alert("Wrong Answer!");

    }

    document.getElementById("quizModal").classList.remove("show");

}
function checkWin() {

    if (maze[player.row][player.col] === 2) {

        alert(
            "🎉 Puzzle Solved!\n\n" +
            "Moves : " + moves +
            "\nCorrect : " + cm+
            "\nWrong : " + wm
        );
resetGame();
    }
 
}
function resetGame() {

    // Reset player position
    player.row = 0;
    player.col = 0;

    // Reset counters
    moves = 0;
    cm = 0;
    wm = 0;

    // Update UI
    document.getElementById("moveCount").textContent = "Moves : 0";
    document.getElementById("cm").textContent = "Correct : 0";
    document.getElementById("wm").textContent = "Wrong : 0";

    // Draw the maze again
    generateMaze();
    renderMaze();

}
function isValid(row,col){

    if(row<0 || row>=5){

        return false;

    }

    if(col<0 || col>=5){

        return false;

    }

    if(maze[row][col]===1){

        return false;

    }

    return true;

}
function hasPath(){

    let queue=[];

    queue.push([0,0]);

    let visited=[];

    for(let i=0;i<5;i++){

        visited[i]=[];

        for(let j=0;j<5;j++){

            visited[i][j]=false;

        }

    }

    visited[0][0]=true;

    while(queue.length>0){

        let current=queue.shift();

        let row=current[0];
        let col=current[1];

        if(maze[row][col]==2){

            return true;

        }

        for(let direction of directions){

            let newRow=row+direction[0];
            let newCol=col+direction[1];

            if(
                isValid(newRow,newCol)
                &&
                !visited[newRow][newCol]
            ){

                visited[newRow][newCol]=true;

                queue.push([newRow,newCol]);

            }

        }

    }

    return false;

}
generateMaze();
renderMaze();
document.addEventListener("keydown", function(event) {

    const allowedKeys = [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight"
    ];

    if (allowedKeys.includes(event.key)) {
        event.preventDefault();
        movePlayer(event.key);
    }

});

document
  .getElementById("submitBtn")
    .addEventListener("click", checkAnswer);
    document.getElementById("upBtn").addEventListener("click", function() {
    movePlayer("ArrowUp");
});

document.getElementById("downBtn").addEventListener("click", function() {
    movePlayer("ArrowDown");
});

document.getElementById("leftBtn").addEventListener("click", function() {
    movePlayer("ArrowLeft");
});

document.getElementById("rightBtn").addEventListener("click", function() {
    movePlayer("ArrowRight");
});