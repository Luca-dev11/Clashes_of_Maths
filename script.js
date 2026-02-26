let currentPlayer = 1;
let players = {
    1: { towers: [60, 60, 100] },
    2: { towers: [60, 60, 100] }
};

let currentCorrectValue; // valoarea corecta a cartonasului

startTurn();

function startTurn() {
    document.getElementById("currentPlayer").innerText = `Player ${currentPlayer} joacă`;
    generateCardOptions();
    updateHPDisplay();
}

// Generare cartonas
function generateCardOptions() {
    let a = Math.floor(Math.random() * 20) + 10;
    let b = Math.floor(Math.random() * 10) + 1;
    let c = Math.floor(Math.random() * 5) + 1;

    currentCorrectValue = a * 2 + b - c;
    document.getElementById("question").innerText = `Cartonaș: ${a} × 2 + ${b} - ${c}`;

    let options = [currentCorrectValue];
    while (options.length < 4) {
        let fake = currentCorrectValue + Math.floor(Math.random() * 15 - 7);
        if (!options.includes(fake)) options.push(fake);
    }
    options.sort(() => Math.random() - 0.5);

    let html = "";
    options.forEach(opt => {
        html += `<button onclick="playCard(${opt}, this)">${opt}</button>`;
    });
    document.getElementById("cards").innerHTML = html;
}

// Cand jucatorul alege un cartonas
function playCard(selected, btn) {
    btn.classList.add('played');

    if (selected === currentCorrectValue) {
        let multiplier = 1 + Math.random() * 0.5;
        let damage = Math.round(currentCorrectValue * multiplier);
        applyDamage(damage);
    } else {
        alert("Greșit! Nicio daună aplicată.");
    }

    setTimeout(() => { switchPlayer(); }, 1000);
}

// Aplicare damage cu overflow
function applyDamage(damage) {
    let opponent = currentPlayer === 1 ? 2 : 1;
    let towers = players[opponent].towers;

    for (let i = 0; i < towers.length; i++) {
        if (damage <= 0) break;
        if (towers[i] > 0) {
            let remaining = towers[i] - damage;
            if (remaining < 0) {
                damage = Math.abs(remaining);
                towers[i] = 0;
            } else {
                towers[i] = remaining;
                damage = 0;
            }
        }
    }

    updateHPDisplay();
    checkWin();
}

// Update HP vizual
function updateHPDisplay() {
    document.getElementById("p1t1").innerText = `Turn1: ${players[1].towers[0]}`;
    document.getElementById("p1t2").innerText = `Turn2: ${players[1].towers[1]}`;
    document.getElementById("p1base").innerText = `Bază: ${players[1].towers[2]}`;

    document.getElementById("p2t1").innerText = `Turn1: ${players[2].towers[0]}`;
    document.getElementById("p2t2").innerText = `Turn2: ${players[2].towers[1]}`;
    document.getElementById("p2base").innerText = `Bază: ${players[2].towers[2]}`;

    document.getElementById("p1t1").style.width = Math.max(players[1].towers[0],0)*100/60 + "%";
    document.getElementById("p1t2").style.width = Math.max(players[1].towers[1],0)*100/60 + "%";
    document.getElementById("p1base").style.width = Math.max(players[1].towers[2],0)*100/100 + "%";

    document.getElementById("p2t1").style.width = Math.max(players[2].towers[0],0)*100/60 + "%";
    document.getElementById("p2t2").style.width = Math.max(players[2].towers[1],0)*100/60 + "%";
    document.getElementById("p2base").style.width = Math.max(players[2].towers[2],0)*100/100 + "%";
}

// Verifica castigator
function checkWin() {
    if (players[1].towers[2] <= 0) {
        showWinScreen(2);
    } else if (players[2].towers[2] <= 0) {
        showWinScreen(1);
    }
}

// Afisare ecran castig
function showWinScreen(winner) {
    document.getElementById("winText").innerText = `Player ${winner} câștigă! 🎉`;
    document.getElementById("winScreen").style.display = "flex";
}

// Restart joc
function restartGame() {
    location.reload();
}

// Schimba jucatorul curent
function switchPlayer() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    startTurn();
}