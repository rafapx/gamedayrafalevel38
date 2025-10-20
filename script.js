const sound = document.getElementById('sound');
const alertSound = document.getElementById('alertSound');
const victorySound = document.getElementById('victorySound');
const bossMusic = document.getElementById('bossMusic');
let playerName = '';

function playSound() {
    sound.currentTime = 0;
    sound.play().catch(e => {});
}

function playAlertSound() {
    alertSound.currentTime = 0;
    alertSound.play().catch(e => {});
}

function playVictorySound() {
    victorySound.currentTime = 0;
    victorySound.play().catch(e => {});
}

function next(screen) {
    // Toca som de alerta na primeira transição (tela 1 para 2)
    if (screen === 2) {
        playAlertSound();
    } else {
        playSound();
    }
    
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    
    if (screen === 4) {
        document.getElementById('screen4').classList.add('active');
        startLoading();
    } else {
        document.getElementById('screen' + screen).classList.add('active');
        // Toca som de vitória e música na tela final
        if (screen === 9) {
            setTimeout(() => {
                playVictorySound();
                // Começa a música do boss após o som de vitória
                setTimeout(() => {
                    bossMusic.play().catch(e => console.log('Música bloqueada'));
                }, 1500);
            }, 800);
        }
    }
}

function startLoading() {
    const bar = document.getElementById('bar');
    const percent = document.getElementById('percent');
    const msg = document.getElementById('msg');
    
    const messages = [
        "Verificando credenciais...",
        "Analisando nível de coragem...",
        "Decifrando coordenadas...",
        "Estabelecendo conexão...",
        "Carregando Level 38...",
        "Ativando protocolo GAMEDAY...",
        "Autorizando acesso...",
        "Confirmando participação...",
        "Bem-vindo ao GAMEDAY..."
    ];
    
    let progress = 0;
    let msgIndex = 0;
    
    const interval = setInterval(() => {
        progress += 2;
        
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            setTimeout(() => next(5), 500);
        }
        
        bar.style.width = progress + '%';
        percent.textContent = Math.floor(progress) + '%';
        
        const newIndex = Math.floor((progress / 100) * messages.length);
        if (newIndex !== msgIndex && newIndex < messages.length) {
            msgIndex = newIndex;
            msg.textContent = messages[msgIndex];
        }
    }, 100);
}

function confirmPlayer() {
    const input = document.getElementById('playerName');
    playerName = input.value.trim();
    
    if (!playerName) {
        alert('⚠️ Digite seu nome para continuar!');
        return;
    }
    
    document.getElementById('confirmedName').textContent = playerName;
    next(9);
}

// Volume dos sons
alertSound.volume = 0.5;
victorySound.volume = 0.6;
sound.volume = 0.4;
bossMusic.volume = 0.4;
