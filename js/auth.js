// Authentication JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const showSignupBtn = document.getElementById('showSignup');
    const showLoginBtn = document.getElementById('showLogin');

    // Toggle between login and signup forms
    if (showSignupBtn) {
        showSignupBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.classList.add('d-none');
            signupForm.classList.remove('d-none');
        });
    }

    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            signupForm.classList.add('d-none');
            loginForm.classList.remove('d-none');
        });
    }

    // Login form validation and submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!loginForm.checkValidity()) {
                e.stopPropagation();
                loginForm.classList.add('was-validated');
                return;
            }

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const remember = document.getElementById('remember').checked;

            // Store user data (in real app, this would be API call)
            localStorage.setItem('userEmail', email);
            localStorage.setItem('isLoggedIn', 'true');
            if (remember) {
                localStorage.setItem('rememberMe', 'true');
            }

            // Show loading state
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Signing in...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }

    // Signup form validation and submission
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!signupForm.checkValidity()) {
                e.stopPropagation();
                signupForm.classList.add('was-validated');
                return;
            }

            const password = document.getElementById('signupPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }

            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('signupEmail').value;

            // Store user data
            localStorage.setItem('userName', fullName);
            localStorage.setItem('userEmail', email);
            localStorage.setItem('isLoggedIn', 'true');

            // Show loading state
            const submitBtn = signupForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Creating account...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        });
    }

    // Check if user is already logged in (only redirect if not on login page)
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPath = window.location.pathname;
    if (isLoggedIn === 'true' && (currentPath.includes('index.html') || currentPath.endsWith('/'))) {
        // Don't auto-redirect, let user manually logout first
        // Uncomment below to enable auto-redirect:
        // window.location.href = 'dashboard.html';
    }
});
