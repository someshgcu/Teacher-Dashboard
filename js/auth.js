// Authentication JavaScript - Disabled for demo purposes
document.addEventListener('DOMContentLoaded', function() {
    // Authentication is bypassed - direct access to dashboard
    console.log('EduLux: Authentication disabled for direct demo access');
    
    // Set demo user data for display purposes
    localStorage.setItem('userName', 'Dr. Smith');
    localStorage.setItem('userEmail', 'dr.smith@edulux.edu');
    localStorage.setItem('isLoggedIn', 'true');
    
    // If on index page, redirect to dashboard
    const currentPath = window.location.pathname;
    if (currentPath.includes('index.html') || currentPath === '/' || currentPath.endsWith('/')) {
        window.location.replace('dashboard.html');
    }
});