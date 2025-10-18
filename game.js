const garden = document.getElementById('garden');
const buttons = document.querySelectorAll('#sequence-buttons button');
const scoreDisplay = document.getElementById('score');
let sequence = [];
let playerSequence = [];
let score = 0;
let premiumUnlocked = false;

// Play sound
function playSound(name) {
    const audio = new Audio(name + '.mp3');
    audio.play();
}

// Generate random color
function randomColor() {
    const colors = ["green", "red", "yellow", "blue"];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Show sequence
function showSequence() {
    sequence.push(randomColor());
    let delay = 0;
    sequence.forEach(color => {
        setTimeout(() => {
            const plant = document.createElement('img');
            plant.src = premiumUnlocked ? color + '_premium.png' : color + '1.png';
            garden.appendChild(plant);
            playSound('grow');
            setTimeout(() => garden.removeChild(plant), 500);
        }, delay);
        delay += 700;
    });
}

// Check player's input
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const color = btn.dataset.color;
        playerSequence.push(color);
        playSound('correct');
        checkSequence();
    });
});

function checkSequence() {
    const currentIndex = playerSequence.length - 1;
    if (playerSequence[currentIndex] !== sequence[currentIndex]) {
        playSound('wrong');
        alert('Wrong! Try again.');
        sequence = [];
        playerSequence = [];
        score = 0;
        scoreDisplay.textContent = "Score: 0";
        setTimeout(showSequence, 500);
        return;
    }

    if (playerSequence.length === sequence.length) {
        score++;
        scoreDisplay.textContent = "Score: " + score;
        playerSequence = [];
        setTimeout(showSequence, 800);
    }
}

// Initial sequence
showSequence();

// Premium unlock click
document.getElementById('unlock').addEventListener('click', () => {
    document.getElementById('paypal-button-container').style.display = 'block';
});

// Remove ads after payment
function removeAds() {
    const adElements = document.querySelectorAll('.ad, #ad-container');
    adElements.forEach(ad => ad.remove());
}
