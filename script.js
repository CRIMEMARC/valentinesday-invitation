// Get all elements
const envelopeScreen = document.getElementById('envelopeScreen');
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const continueBtn = document.getElementById('continueBtn');
const welcomeScreen = document.getElementById('welcomeScreen');
const transitionScreen = document.getElementById('transitionScreen');
const memoryScreen1 = document.getElementById('memoryScreen1');
const memoryScreen2 = document.getElementById('memoryScreen2');
const memoryScreen3 = document.getElementById('memoryScreen3');
const choiceScreen = document.getElementById('choiceScreen');
const resultScreen = document.getElementById('resultScreen');
const startBtn = document.getElementById('startBtn');
const noBtn = document.getElementById('noBtn');
const nextMemory1Btn = document.getElementById('nextMemory1');
const nextMemory2Btn = document.getElementById('nextMemory2');
const nextMemory3Btn = document.getElementById('nextMemory3');
const backBtn = document.getElementById('backBtn');
const choiceCards = document.querySelectorAll('.choice-card');
const resultMessage = document.getElementById('resultMessage');
const prevChoiceBtn = document.getElementById('prevChoice');
const nextChoiceBtn = document.getElementById('nextChoice');
const chooseBtn = document.getElementById('chooseBtn');
const currentChoiceSpan = document.querySelector('.current-choice');

let currentIndex = 0;
const totalChoices = choiceCards.length;

// ==================== ENVELOPE INTERACTION ====================
// Open envelope when clicked
// Get the audio element
const envelopeSound = document.getElementById('envelopeSound');

// Open envelope when clicked
envelope.addEventListener('click', () => {
    // Play the sound
    envelopeSound.play().catch(error => {
        console.log('Audio play failed:', error);
    });
    
    envelope.classList.add('opening');
    
    // After envelope opens, show the letter
    setTimeout(() => {
        letter.classList.remove('hidden');
        setTimeout(() => {
            letter.classList.add('show');
        }, 100);
    }, 800);
});

// Continue button - hide envelope screen and show welcome screen
continueBtn.addEventListener('click', () => {
    letter.classList.remove('show');
    
    setTimeout(() => {
        envelopeScreen.classList.add('hidden');
        welcomeScreen.classList.remove('hidden');
    }, 500);
});
// ==================== END ENVELOPE INTERACTION ====================

// Make the "No" button run away and avoid cursor!
function moveNoButtonAway(mouseX, mouseY) {
    const buttonContainer = noBtn.parentElement;
    const containerRect = buttonContainer.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate safe boundaries within the button container
    const padding = 10;
    const maxX = containerRect.width - btnRect.width - padding;
    const maxY = containerRect.height - btnRect.height - padding;
    
    // Get current button center position relative to container
    const btnCenterX = btnRect.left - containerRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top - containerRect.top + btnRect.height / 2;
    
    // Calculate distance from mouse to button center
    const dx = mouseX - (containerRect.left + btnCenterX);
    const dy = mouseY - (containerRect.top + btnCenterY);
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // If mouse is getting close (within 150px), move button away
    if (distance < 150) {
        // Calculate direction away from mouse
        const angle = Math.atan2(dy, dx);
        
        // Move button in opposite direction
        let newX = btnCenterX - Math.cos(angle) * 200;
        let newY = btnCenterY - Math.sin(angle) * 200;
        
        // Add some randomness so it's not too predictable
        newX += (Math.random() - 0.5) * 100;
        newY += (Math.random() - 0.5) * 100;
        
        // Ensure the button stays within bounds
        newX = Math.max(padding, Math.min(newX - btnRect.width / 2, maxX));
        newY = Math.max(padding, Math.min(newY - btnRect.height / 2, maxY));
        
        // Move the button
        noBtn.style.position = 'absolute';
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
        noBtn.style.transform = 'scale(0.9)';
        
        // Add a little shake effect
        setTimeout(() => {
            noBtn.style.transform = 'scale(1)';
        }, 100);
    }
}

// Track mouse movement over the button container
let isTrackingMouse = false;

noBtn.addEventListener('mouseenter', () => {
    isTrackingMouse = true;
});

// Track mouse movement on the entire welcome screen
welcomeScreen.addEventListener('mousemove', (e) => {
    if (!welcomeScreen.classList.contains('hidden')) {
        moveNoButtonAway(e.clientX, e.clientY);
    }
});

// Optional: Make "No" button text change randomly
const noTexts = [
    "No 😢",
    "Wait, maybe... 🤔",
    "Think again! 💭",
    "Are you sure? 🥺",
    "Really? 😟",
    "Nooo! 😭"
];

let noTextIndex = 0;
noBtn.addEventListener('mouseenter', () => {
    noTextIndex = (noTextIndex + 1) % noTexts.length;
    noBtn.textContent = noTexts[noTextIndex];
});

// Messages for each choice
const messages = {
    beach: `
        <h3>TYMO</h3>
        <p>Goods Ra Diri pud kay lami ila sisig hehe<br>
        tas wapajud ta naka tilaw sa ila porkmaw<br>
         ! 💕</p>
    `,
    restaurant: `
        <h3>BABOO</h3>
        <p>choose lang ta either sa pina or toledo hehe nindut ila design didto sa toledo hehe<br>
        💕</p>
        </p>
    `,
    picnic: `
        <h3>BBQ PARTY</h3>
        <p>Nice pick pud ni heheh kay lami kaayo ilahang unod jud hehe ila unli dahis pud<br>
        <br>
         💕</p>

    `,
    movie: `
        <h3>LAGKAW</h3>
        <p>Nindut ilaha place for dating hehe i think, kay naas babaw lami pud ila food hehe.
        </p>
    `,
    stargazing: `
        <h3>ACAPULCO</h3>
        <p>mangaligo taa hehe during valentine's day hehe nindut ilaha settings sa place hehe.
        </p>
    `,
    coffee: `
        <h3>☕ Cozy Coffee Date! ☕</h3>
        <p>simple coffee date with you as long as kuyog tikaa hehe sarap balik balikan mag coffee basta kuyog tika hehe.
        </p>
    `
};

// Start button - show transition animation first
startBtn.addEventListener('click', () => {
    // Hide welcome screen
    welcomeScreen.classList.add('hidden');
    
    // Show transition screen
    transitionScreen.classList.remove('hidden');
    
    // Create animated heart particles
    createHeartParticles();
    
    // After 3 seconds, show first memory screen
    setTimeout(() => {
        transitionScreen.classList.add('hidden');
        memoryScreen1.classList.remove('hidden');
    }, 3000);
});

// Memory screen navigation buttons
nextMemory1Btn.addEventListener('click', () => {
    memoryScreen1.classList.add('fade-out');
    setTimeout(() => {
        memoryScreen1.classList.add('hidden');
        memoryScreen1.classList.remove('fade-out');
        memoryScreen2.classList.remove('hidden');
    }, 500);
});

nextMemory2Btn.addEventListener('click', () => {
    memoryScreen2.classList.add('fade-out');
    setTimeout(() => {
        memoryScreen2.classList.add('hidden');
        memoryScreen2.classList.remove('fade-out');
        memoryScreen3.classList.remove('hidden');
    }, 500);
});

nextMemory3Btn.addEventListener('click', () => {
    memoryScreen3.classList.add('fade-out');
    setTimeout(() => {
        memoryScreen3.classList.add('hidden');
        memoryScreen3.classList.remove('fade-out');
        choiceScreen.classList.remove('hidden');
        
        // Show first choice with animation
        showChoice(0);
    }, 500);
});

// Function to show a specific choice
function showChoice(index) {
    choiceCards.forEach((card, i) => {
        card.classList.remove('active', 'slide-left', 'slide-right');
        
        if (i === index) {
            card.classList.add('active');
        } else if (i < index) {
            card.classList.add('slide-left');
        } else {
            card.classList.add('slide-right');
        }
    });
    
    currentIndex = index;
    currentChoiceSpan.textContent = index + 1;
}

// Previous choice button
prevChoiceBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        showChoice(currentIndex - 1);
    } else {
        // Loop to last choice
        showChoice(totalChoices - 1);
    }
});

// Next choice button
nextChoiceBtn.addEventListener('click', () => {
    if (currentIndex < totalChoices - 1) {
        showChoice(currentIndex + 1);
    } else {
        // Loop to first choice
        showChoice(0);
    }
});

// Choose button - show result for current choice
chooseBtn.addEventListener('click', () => {
    const currentCard = choiceCards[currentIndex];
    const choice = currentCard.getAttribute('data-choice');
    resultMessage.innerHTML = messages[choice];
    
    choiceScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    // Add celebration effect
    createConfetti();
});

// Back button - return to choices
backBtn.addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    choiceScreen.classList.remove('hidden');
});

// Confetti effect function
function createConfetti() {
    const colors = ['#ff6b9d', '#c2185b', '#f093fb', '#667eea', '#764ba2'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        const fallDuration = Math.random() * 3 + 2;
        const fallDelay = Math.random() * 0.5;
        
        confetti.animate([
            { 
                transform: 'translateY(0) rotate(0deg)',
                opacity: 1
            },
            { 
                transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`,
                opacity: 0
            }
        ], {
            duration: fallDuration * 1000,
            delay: fallDelay * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => {
            confetti.remove();
        }, (fallDuration + fallDelay) * 1000);
    }
}

// Heart particles animation for transition
function createHeartParticles() {
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '❤️', '💘'];
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        particle.style.position = 'fixed';
        particle.style.fontSize = (Math.random() * 30 + 20) + 'px';
        particle.style.left = '50%';
        particle.style.top = '50%';
        particle.style.zIndex = '101';
        particle.style.pointerEvents = 'none';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 150 + Math.random() * 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.animate([
            { 
                transform: 'translate(-50%, -50%) scale(0)',
                opacity: 0
            },
            { 
                transform: 'translate(-50%, -50%) scale(1)',
                opacity: 1,
                offset: 0.2
            },
            { 
                transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0.5) rotate(${Math.random() * 360}deg)`,
                opacity: 0
            }
        ], {
            duration: 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// Add sparkle effect on mouse move (optional fun effect)
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.width = '5px';
        sparkle.style.height = '5px';
        sparkle.style.backgroundColor = '#fff';
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '999';
        sparkle.style.boxShadow = '0 0 10px #fff';
        
        document.body.appendChild(sparkle);
        
        sparkle.animate([
            { opacity: 1, transform: 'scale(1)' },
            { opacity: 0, transform: 'scale(0)' }
        ], {
            duration: 600,
            easing: 'ease-out'
        });
        
        setTimeout(() => sparkle.remove(), 600);
    }
});