document.addEventListener('DOMContentLoaded', () => {
    // Homepage Logic
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const question = document.getElementById('question');
    const successMessage = document.getElementById('success-message');
    const buttonsContainer = document.querySelector('.buttons');

    if (yesBtn && noBtn) {
        const noTexts = [
            "No",
            "Are you sure?",
            "Really sure?",
            "Think again!",
            "Last chance!",
            "Surely not?",
            "You might regret this!",
            "Give it another thought!",
            "Are you absolutely certain?",
            "This could be a mistake!",
            "Have a heart!",
            "Don't be so cold!",
            "Change of heart?",
            "Wouldn't you reconsider?",
            "Is that your final answer?",
            "You're breaking my heart ;("
        ];
        let noCount = 0;

        noBtn.addEventListener('click', () => {
            noCount++;
            // Change text
            noBtn.textContent = noTexts[Math.min(noCount, noTexts.length - 1)];

            // Grow Yes button
            const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
            yesBtn.style.fontSize = `${currentSize * 1.2}px`;

            // Move No button randomly to make it harder to click (optional fun)
            // noBtn.style.position = 'absolute';
            // noBtn.style.left = Math.random() * 80 + '%';
            // noBtn.style.top = Math.random() * 80 + '%';
        });

        yesBtn.addEventListener('click', () => {
            question.style.display = 'none';
            buttonsContainer.style.display = 'none';
            successMessage.classList.remove('hidden');

            // Add Confetti (Simple implementation fallback or instruction)
            createConfetti();
        });
    }

    // Gifts Page Logic (Accordion/Reveal)
    const cards = document.querySelectorAll('.day-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('active');
        });
    });
    // Mobile Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});

function createConfetti() {
    const colors = ['#ff4d6d', '#ff8fa3', '#fff0f3'];
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(confetti);
    }

    // Add style for confetti if not in CSS
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fall {
            to { transform: translateY(100vh) rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
}
