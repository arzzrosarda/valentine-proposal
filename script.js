document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('card');
    const scene = document.querySelector('.scene');
    const bgContainer = document.getElementById('floatingBg');
    const btnYes = document.getElementById('btnYes');
    const successOverlay = document.getElementById('successOverlay');

    // Toggle Card Open/Close
    card.addEventListener('click', (e) => {
        // Prevent closing if clicking the button
        if (e.target === btnYes) return;

        card.classList.toggle('open');
    });

    // Handle "Yes" Interaction
    btnYes.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent card from toggling

        // 1. Fade out original card
        scene.classList.add('fade-out');

        // 2. Show Success Overlay & Trigger Book Animation
        setTimeout(() => {
            successOverlay.classList.add('visible');
        }, 800);
    });

    // Handle "No" Interaction - Show romantic twist
    const btnNo = document.getElementById('btnNo');
    const tooLateOverlay = document.getElementById('tooLateOverlay');

    btnNo.addEventListener('click', (e) => {
        e.stopPropagation();

        // Fade out original card
        scene.classList.add('fade-out');

        // Show "Too Late" card
        setTimeout(() => {
            tooLateOverlay.classList.add('visible');
        }, 800);
    });

    // Handle "Accept" button on Too Late card
    const btnAccept = document.getElementById('btnAccept');

    btnAccept.addEventListener('click', () => {
        // Fade out Too Late card
        tooLateOverlay.classList.remove('visible');

        // Show Success card after a brief moment
        setTimeout(() => {
            successOverlay.classList.add('visible');
        }, 600);
    });

    // Generate Floating Elements
    const symbols = ['❤️', '🌸', '💖', '🌹', '💌'];
    const itemCount = 30;

    for (let i = 0; i < itemCount; i++) {
        const span = document.createElement('span');
        span.classList.add('float-item');
        span.textContent = symbols[Math.floor(Math.random() * symbols.length)];

        // Random positioning properties
        const left = Math.random() * 100;
        const animationDuration = 10 + Math.random() * 20; // 10-30s
        const delay = Math.random() * -20; // Start immediately but staggered

        span.style.left = `${left}%`;
        span.style.animationDuration = `${animationDuration}s`;
        span.style.animationDelay = `${delay}s`;

        bgContainer.appendChild(span);
    }

    // Simple Confetti function
    function confettiEffect() {
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.innerText = Math.random() > 0.5 ? '🎉' : '❤️';
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10vh';
            confetti.style.fontSize = Math.random() * 20 + 20 + 'px';
            confetti.style.zIndex = 1000;
            confetti.style.animation = `fall ${Math.random() * 2 + 1}s linear`;

            document.body.appendChild(confetti);

            // Remove after animation
            setTimeout(() => confetti.remove(), 4000);
        }
    }

    // Dynamic CSS for confetti fall
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes fall {
            to { transform: translateY(110vh) rotate(720deg); }
        }
    `;
    document.head.appendChild(styleSheet);
});
