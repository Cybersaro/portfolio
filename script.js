// ===============================
// Terminal functionality
// ===============================
const terminalInput = document.querySelector('.terminal-input');
const terminalOutput = document.querySelector('.terminal-output');

const commands = {
    'help': 'Available commands: help, about, skills, projects, contact, clear',
    'about': 'Hi! I\'m Saravana Kumar, a Cyber Security enthusiast with a passion for protecting digital assets.',
    'skills': 'My key skills include: Penetration Testing, Network Security, Web Security, and Ethical Hacking.',
    'projects': 'Check out my GitHub profile for my latest projects!',
    'contact': 'You can reach me through the contact form below or via email.',
    'clear': 'clear'
};

if (terminalInput && terminalOutput) {
    terminalInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.toLowerCase().trim();
            terminalInput.value = '';

            const output = document.createElement('div');
            output.innerHTML = `<span class="terminal-prompt">$ </span>${command}`;

            if (command in commands) {
                if (command === 'clear') {
                    terminalOutput.innerHTML = '';
                    return;
                }
                output.innerHTML += `<br>${commands[command]}`;
            } else {
                output.innerHTML += '<br>Command not found. Type "help" for available commands.';
            }

            terminalOutput.appendChild(output);
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }
    });
}

// ===============================
// Particle animation
// ===============================
if (typeof particlesJS !== "undefined") {
    particlesJS('particles-js', {
        particles: {
            number: { value: 50 },
            color: { value: '#00ff66' },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true },
            size: { value: 2, random: true },
            move: {
                enable: true,
                speed: 2,
                random: true,
                out_mode: 'out'
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: { enable: true, mode: 'repulse' }
            }
        }
    });
}

// ===============================
// Section fade-in animation
// ===============================
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// ===============================
// TYPING TEXT CAROUSEL (LETTER BY LETTER)
// ===============================
document.addEventListener("DOMContentLoaded", () => {

    const roleElement = document.querySelector(".text-carousel .role");

    const roles = [
        "I am a Security Researcher",
        "I am a Gamer",
        "I am a Blogger"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
        const currentRole = roles[roleIndex];

        if (!isDeleting) {
            roleElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                setTimeout(() => isDeleting = true, 1200);
            }
        } else {
            roleElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }

        setTimeout(typeLoop, isDeleting ? 60 : 100);
    }

    typeLoop();
});
