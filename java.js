let userScore = 0;
let compScore = 0;

const Choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscore=document.querySelector("#user-score");
const compscore=document.querySelector("#comp-score");


const genComputerChoice = () => {
    let options = ["rock", "paper", "scissors"];
    let ranIdx = Math.floor(Math.random() * 3);
    return options[ranIdx];
};

const drawGame = () => {
    console.log("The Game Was Draw.");
    msg.innerText = "Game was Draw. Play again.";
    msg.style.backgroundColor="#000000ff";
    msg.style.color="white";
};
const showWinner = (userWin,userChoice,compChoice) => {
    if (userWin) {
         
        msg.innerText = `You Win.Your ${userChoice} beats ${compChoice}.`;
        msg.style.backgroundColor="green";
        userScore++;
        userscore.innerText=userScore;
    }
    else {
        console.log("You Lose.");
        msg.innerText = `You lose. ${compChoice} beats Your ${userChoice}.`;
        msg.style.backgroundColor="red";
        compScore++;
        compscore.innerText=compScore;
    }
}

const playGame = (userChoice) => {
    // console.log("User Choice is=",userChoice);
    const compChoice = genComputerChoice();
    // console.log("Computer Choice is=",compChoice);
    if (userChoice === compChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "rock" ? true : false;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

Choices.forEach((choice) => {
    // console.log(choice);
    choice.addEventListener("click", () => {
        // console.log("choice are clicked.", choice)
        const userChoice = choice.getAttribute("id");
        // console.log("ID of Clicked Item is:", userChoice);
        playGame(userChoice);
    });
});