const game = document.getElementById("game");
const message = document.getElementById("message");

let startTime;
let timeoutID;

let gameState = "waiting";

game.addEventListener("click", handleInput);

document.addEventListener("keydown", handleInput);

function startGame(){

    gameState = "countdown";

    game.style.background = "red";

    message.textContent = "Wait for Green...";

    const delay = Math.random() * 10000 + 5000;

    timeoutID = setTimeout(makeGreen, delay);

}

function makeGreen(){

    gameState = "ready";

    game.style.background = "green";

    message.textContent = "CLICK!";

    startTime = performance.now();

}

function finishGame(){

    const endTime = performance.now();

    const reaction = endTime - startTime;

    gameState = "finished";

    message.textContent =
        `Reaction Time: ${reaction.toFixed(0)} ms

Click to play again.`;

}

function handleInput(){

    if(gameState === "waiting"){

        startGame();
        return;
    }

    if(gameState === "countdown"){

        clearTimeout(timeoutID);

        message.textContent =
            "Too Soon! Click to try again.";

        gameState = "waiting";

        return;
    }

    if(gameState === "ready"){

        finishGame();
        return;
    }

    if(gameState === "finished"){

        gameState = "waiting";

        game.style.background = "red";

        message.textContent = "Click anywhere to begin";
    }

}

