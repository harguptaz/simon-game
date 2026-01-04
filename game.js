let gamePattern = [];
let level = 0;
let userClickedPattern = [];
const buttonColours = ["red", "blue", "green", "yellow"];

let started = false;

$(document).keydown(function () {
    if (!started) {
        nextSequence();
        started = true;
        $("#level-title").text("Level " + level);
    }
})

function nextSequence() {
    level += 1;
    $("#level-title").text("Level " + level);
    userClickedPattern = [];
    var randomNumber = Math.floor(Math.random() * 4);

    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    console.log(gamePattern);

    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour);
}

function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

$(".btn").click(function () {
    var userChosenColour = $(this).attr("id");
    playSound(userChosenColour);
    animatePress(userChosenColour);
    userClickedPattern.push(userChosenColour);
    console.log(userClickedPattern);
    checkAnswer(userClickedPattern.length-1);
    
})

function animatePress(name) {
    $("#" + name).addClass("pressed");
    setTimeout(function () {
        $("#" + name).removeClass("pressed");
    }, 100);
}

function startOver(){
    level = 0;
    gamePattern = [];
    started = false;
}

function gameOver(){
    $("body").addClass("game-over");
    playSound("wrong");
    setTimeout(()=>{
        $("body").removeClass("game-over");
    }, 200);
    $("#level-title").text("Game Over! Press any key to restart.");
}

function checkAnswer(currentLevel){

    if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){
        if(userClickedPattern.length === gamePattern.length){
            setTimeout(() => {
                nextSequence();
            }, 1000);
        }
    }

    else{
        gameOver();
        startOver();
    }
}
