document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const roleSelect = document.getElementById('role');

    // Add floating label effect for better UX
    const inputs = document.querySelectorAll('.input-group input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });

        // Also check on input
        input.addEventListener('input', function() {
            if (this.value !== '') {
                this.parentElement.classList.add('focused');
            } else {
                this.parentElement.classList.remove('focused');
            }
        });
    });

    // Form submission
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        const role = roleSelect.value;
        
        if (username === '' || password === '') {
            showError('Please fill in all fields');
            return;
        }
        
        // Simulate login process
        showLoading();
        
        setTimeout(() => {
            // In a real app, this would be an API call
            console.log('Login attempt:', { username, password, role });
            showSuccess('Login successful! Redirecting...');
            
            // Simulate redirect
            setTimeout(() => {
                // window.location.href = getRedirectUrl(role);
                alert('Redirecting to ' + role + ' portal');
            }, 1000);
        }, 2000);
    });

    function showError(message) {
        showMessage(message, 'error');
    }
    
    function showSuccess(message) {
        showMessage(message, 'success');
    }
    
    function showLoading() {
        showMessage('Logging in...', 'loading');
    }
    
    function showMessage(message, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        
        const form = document.querySelector('.login-form');
        form.insertBefore(messageDiv, form.firstChild);
        
        if (type !== 'loading') {
            setTimeout(() => {
                messageDiv.remove();
            }, 3000);
        }
    }
    
    function getRedirectUrl(role) {
        const urls = {
            student: 'https://app.ktu.edu.in/eu/student/home.htm',
            institution: 'https://app.ktu.edu.in/eu/institution/home.htm',
            university: 'https://app.ktu.edu.in/eu/university/home.htm'
        };
        return urls[role] || 'https://app.ktu.edu.in/';
    }
    
    // Make features clickable
    window.redirectToPortal = function(portal) {
        const urls = {
            student: 'student.html',
            institution: 'institution.html',
            university: 'university.html'
        };
        window.location.href = urls[portal] || 'index.html';
    };
    
    // Add some particle effect for advanced UX
    createParticles();
    createParticlesRight();
});

function createParticles() {
    const container = document.querySelector('.left-panel');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        container.appendChild(particle);
    }
}

function createParticlesRight() {
    const container = document.querySelector('.right-panel');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-right';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        container.appendChild(particle);
    }
}

// Add CSS for particles and messages
const style = document.createElement('style');
style.textContent = `
    .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        animation: float 10s infinite linear;
        pointer-events: none;
    }
    
    .particle-right {
        position: absolute;
        width: 3px;
        height: 3px;
        background: rgba(255, 255, 255, 0.7);
        border-radius: 50%;
        animation: floatRight 8s infinite linear;
        pointer-events: none;
    }
    
    @keyframes float {
        0% { transform: translateY(0px) rotate(0deg); }
        100% { transform: translateY(-100vh) rotate(360deg); }
    }
    
    @keyframes floatRight {
        0% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
        50% { opacity: 1; }
        100% { transform: translateY(-100vh) rotate(-360deg); opacity: 0.7; }
    }
    
    .message {
        padding: 10px 15px;
        border-radius: 5px;
        margin-bottom: 20px;
        font-weight: 500;
        text-align: center;
    }
    
    .message.error {
        background: #fee;
        color: #c33;
        border: 1px solid #fcc;
    }
    
    .message.success {
        background: #efe;
        color: #363;
        border: 1px solid #cfc;
    }
    
    .message.loading {
        background: #eef;
        color: #336;
        border: 1px solid #ccf;
    }
`;
document.head.appendChild(style);