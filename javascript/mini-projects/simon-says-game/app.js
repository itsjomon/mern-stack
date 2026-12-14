let gameSeq = [];
let userSeq = [];

let btns = ["one", "two", "three", "four"];

let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector("h2");
let h3 = document.createElement("h3");
document.querySelector("body").appendChild(h3);
h3.innerText = "🏆 High Score: 0";

document.addEventListener("keypress", function() {
    if (started == false) {
        console.log("Game started");
        started = true;

        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");

    setTimeout(function() {
        btn.classList.remove("flash");
    }, 100);
}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * 4);
    gameSeq.push(btns[randomIdx]);
    
    for (let i = 0; i < gameSeq.length; i++) {
        setTimeout(() => {
            btnFlash(document.querySelector(`#${gameSeq[i]}`));
        }, i * 400);
    }
}

function checkBtn(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        updateHighScore();

        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";
        }, 100);
        let score = Math.max(0, level - 1);
        h2.innerHTML = `Game Over! Your score was <u>${score}</u> <br> Press any key to continue.`;
        reset();
    }
}

function updateHighScore() {
    let score = Math.max(0, level - 1);
    if (score > highScore) {
        highScore = score;
        h3.innerText = `🏆 High Score: ${highScore}`;
        console.log(`🎉 New High Score: ${highScore}`);
    }
}

function btnPress() {
    let btn = this;
    btnFlash(btn);

    userSeq.push(btn.id);
    checkBtn(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
