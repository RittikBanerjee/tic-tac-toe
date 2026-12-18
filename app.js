let smbl = document.querySelector("#smbl");
let choices = document.querySelectorAll(".choose");
let start = document.querySelector("#startGame");
let setUp = document.querySelector(".set-upSec");
let game = document.querySelector(".gameSec");
let result = document.querySelector("#result");
let buttons = document.querySelectorAll(".button");
let reset = document.querySelector("#reset-btn");

let turn; //playerX, playerO 
choices.forEach((choice)=>{
    choice.addEventListener("click", () => {
        choices.forEach((btn) => {
            btn.style.backgroundColor = "#b0413e";
        });

        let symbol=choice.textContent.trim();
        choice.style.backgroundColor = "#fff";
        smbl.textContent = `Player 1: ${symbol} ::: Player 2: ${symbol==='X'?'O':'X'}`;
        turn = symbol;
    })
});

start.addEventListener("click", () => {
    if (!turn) {
        smbl.textContent = "Please choose a symbol first!";
        return;
    }
    setUp.style.display="none";
    game.style.display="block";
    result.textContent=`Player ${turn}'s Turn`;
});

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        button.textContent = turn;
        button.style.backgroundColor = "#fff";
        button.disabled=true;

        if(checkWinner()){
            return;
        }
        turn = turn === 'O'?'X':'O';
        result.textContent=`Player ${turn}'s Turn`;

        
    })
});

const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos1 = buttons[pattern[0]].textContent;
        let pos2 = buttons[pattern[1]].textContent;
        let pos3 = buttons[pattern[2]].textContent;

        if(pos1 != '' && pos2 != '' && pos3 != ''){
            if(pos1 === pos2 && pos2 === pos3){
                result.textContent=`Player ${turn} Won!`;
                result.style.color="yellow";
                disableBtn();
                return true;
            }
        }
    }
    if([...buttons].every(button => button.disabled)){
        result.textContent="It's a Draw!";
        result.style.color = "yellow";
        return true;
    }
    return false;
}

const disableBtn = () => {
    buttons.forEach((button)=>{
        button.disabled = true;
    })
}

const enableBtn = () => {
    buttons.forEach((button)=>{
        button.disabled = false;
    })
}

reset.addEventListener("click", () =>{
    turn = undefined;
    enableBtn();
    buttons.forEach((button)=>{
        button.textContent="";
        button.style.backgroundColor = "#b0413e";
    })
    result.textContent="";
    result.style.color = "#191913";
    choices.forEach((btn) => {
        btn.style.backgroundColor = "#b0413e";
    });
    smbl.textContent = "Choose Your Symbol!";
    setUp.style.display="block";
    game.style.display="none";
})