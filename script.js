function nextStep(stepNumber) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.add('hidden');
    });

    const nextScreen = document.getElementById('step' + stepNumber);
    if (nextScreen) {
        nextScreen.classList.remove('hidden');
    }
}

// ----------------------------------------
// LE BOUTON NON QUI S'ENFUIT (Étape 2) - MODIFIÉ POUR RESTER À L'ÉCRAN
// ----------------------------------------
const btnNon = document.getElementById('btn-non');
const positions = [
    { x: 80, y: -50 },
    { x: -80, y: 60 },
    { x: 0, y: -90 },
    { x: 90, y: 70 },
    { x: -90, y: -60 },
    { x: 100, y: 0 },
    { x: -70, y: 80 }
];
let posIndex = 0;

btnNon.addEventListener('mouseover', () => {
    btnNon.style.position = "absolute"; 
    btnNon.style.transform = `translate(${positions[posIndex].x}px, ${positions[posIndex].y}px)`;
    posIndex = (posIndex + 1) % positions.length;
});

// ----------------------------------------
// LOGIQUE DES BLAGUES (Étape 3)
// ----------------------------------------
function yassirJoke() {
    alert("Eeeeehhhh, tu joues à quoi là ? 😡");
}

function wrongJoke() {
    alert("Ah non non, tu t'es trompée nullos 👎");
}

function correctJoke() {
    alert("Miam, c'est pour ça que je t'ai pas bloquée 😘");
    nextStep(4);
}

// ----------------------------------------
// LOGIQUE DU CODE SECRET (Étape 4)
// ----------------------------------------
function checkCode() {
    const input = document.getElementById('secret-code').value;
    const errorMsg = document.getElementById('error-msg');
    
    if (input === "26042026") {
        errorMsg.style.display = "none";
        nextStep(5);
    } else {
        errorMsg.style.display = "block";
        const inputField = document.getElementById('secret-code');
        inputField.style.borderColor = "red";
        setTimeout(() => { inputField.style.borderColor = "#ff758c"; }, 1000);
    }
}