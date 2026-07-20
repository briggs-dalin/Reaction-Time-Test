/*
Game States

waiting    - Waiting for the player to start
countdown  - Random delay before the screen changes
ready      - Screen is green; measure reaction time
finished   - Show results and wait to restart
*/


// Get references to the main game area and message text
const game = document.getElementById("game");
const message = document.getElementById("message");
const bestScore = document.getElementById("best-score");
const rating = document.getElementById("rating");

// Variables used to track the game's timing
let startTime;
let timeoutID;
let waitingAnimation;

// Stores the fastest reaction time of the current session
let bestTime = null;


// Tracks the stages of the game
// waiting -> countdown -> ready -> finished
let gameState = "waiting";

// Listen for mouse clicks or keyboard presses
game.addEventListener("click", handleInput);
document.addEventListener("keydown", handleInput);


// Starts a new round by showing the red screen and
// waiting a random amount of time before turning green.
function startGame(){

    gameState = "countdown";

    game.style.background = "red";

    animateWaiting();

    const delay = Math.random() * 5000 + 3000;

    timeoutID = setTimeout(makeGreen, delay);

    rating.textContent = "";

}

// Turns the screen green and starts the reaction timer.
function makeGreen() {

    clearInterval(waitingAnimation);

    gameState = "ready";

    game.style.background = "green";

    message.textContent = "CLICK!";

    startTime = performance.now();

}

// Calculates and displays the player's reaction time.
function finishGame() {

    const endTime = performance.now();
    const reaction = endTime - startTime;

    rating.textContent = getRating(reaction);

    gameState = "finished";

    // Update the best time if this is the first game
    // or if the player achieved a faster reaction.
    if (bestTime === null || reaction < bestTime) {
        bestTime = reaction;
    }

message.textContent =
`Reaction Time: ${reaction.toFixed(0)} ms

Click to play again.`;

bestScore.textContent =
`Best Time: ${bestTime.toFixed(0)} ms`;
}


// Handles every mouse click or key press depending
// on the current state of the game.
function handleInput(){

    // Start a new game
    if(gameState === "waiting"){

        startGame();
        return;
    }

    // Player clicks too early
    if (gameState === "countdown") {

         clearTimeout(timeoutID);
         clearInterval(waitingAnimation);

        message.textContent = "Too Soon! Click to try again.";

        gameState = "waiting";

        return;

    }

    // Player reacted after the screen turned green
    if(gameState === "ready"){

        finishGame();
        return;
    }

    // Reset the game for another round
    if (gameState === "finished") {

    clearInterval(waitingAnimation);

    gameState = "waiting";

    game.style.background = "red";

    message.textContent = "Click anywhere to begin";

    return;
    }
}


function animateWaiting() {

    clearInterval(waitingAnimation);

    let dots = 0;

    waitingAnimation = setInterval(() => {

        dots = (dots + 1) % 4;

        message.textContent = "Click on Green" + ".".repeat(dots);

    }, 500);

}

// Returns a rating based on the player's reaction time.
function getRating(reaction){

    if(reaction < 150){
        return "You're not real";
    }

    if(reaction < 200){
        return "Like A Mongoose";
    }

    if(reaction < 250){
        return "Your dad is proud of you";
    }

    if(reaction < 300){
        return "Getting there";
    }

    if(reaction < 350){
        return "Pretty basic";
    }

    if(reaction < 400){
        return "Yikes. Rather Slow";
    }

    return " WAKE UP! Are you alive?";
}

