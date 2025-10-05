// Booking Form JavaScript
let currentStep = 1;
let selectedRoom = null;
const bookingData = {};

document.addEventListener('DOMContentLoaded', function() {
    initBookingForm();
    initRoomSelection();
    setupFormValidation();
});

// Initialize booking form
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleBookingSubmit();
        });
    }
    
    // Set minimum date to today
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
}

// Initialize room selection
function initRoomSelection() {
    const roomCards = document.querySelectorAll('.room-card');
    
    roomCards.forEach(card => {
        card.addEventListener('click', function() {
            // Check if room is available
            const badge = this.querySelector('.badge');
            if (badge && badge.textContent === 'Booked') {
                showNotification('This room is not available', 'warning');
                return;
            }
            
            // Remove selection from all cards
            roomCards.forEach(c => c.classList.remove('selected'));
            
            // Add selection to clicked card
            this.classList.add('selected');
            selectedRoom = this.getAttribute('data-room');
            
            // Store room data
            const roomName = this.querySelector('h5').textContent;
            bookingData.room = roomName;
            bookingData.roomId = selectedRoom;
        });
    });
}

// Setup form validation
function setupFormValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
}

// Navigate to next step
function nextStep(step) {
    // Validate current step
    if (!validateStep(currentStep)) {
        return;
    }
    
    // Store form data
    storeStepData(currentStep);
    
    // Hide current step
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Show next step
    document.getElementById(`step${step}`).classList.add('active');
    
    // Update step indicator
    updateStepIndicator(step);
    
    // Update current step
    currentStep = step;
    
    // If moving to confirmation step, populate summary
    if (step === 3) {
        populateConfirmation();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navigate to previous step
function prevStep(step) {
    // Hide current step
    document.getElementById(`step${currentStep}`).classList.remove('active');
    
    // Show previous step
    document.getElementById(`step${step}`).classList.add('active');
    
    // Update step indicator
    updateStepIndicator(step);
    
    // Update current step
    currentStep = step;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Validate current step
function validateStep(step) {
    if (step === 1) {
        const subject = document.getElementById('subject').value;
        const classType = document.getElementById('classType').value;
        const date = document.getElementById('bookingDate').value;
        const duration = document.getElementById('duration').value;
        const startTime = document.getElementById('startTime').value;
        const students = document.getElementById('students').value;
        
        if (!subject || !classType || !date || !duration || !startTime || !students) {
            showNotification('Please fill in all required fields', 'warning');
            return false;
        }
        
        return true;
    }
    
    if (step === 2) {
        if (!selectedRoom) {
            showNotification('Please select a classroom', 'warning');
            return false;
        }
        return true;
    }
    
    return true;
}

// Store step data
function storeStepData(step) {
    if (step === 1) {
        bookingData.subject = document.getElementById('subject').value;
        bookingData.classType = document.getElementById('classType').value;
        bookingData.date = document.getElementById('bookingDate').value;
        bookingData.duration = document.getElementById('duration').value;
        bookingData.startTime = document.getElementById('startTime').value;
        bookingData.students = document.getElementById('students').value;
        bookingData.requirements = document.getElementById('requirements').value;
    }
}

// Update step indicator
function updateStepIndicator(step) {
    const steps = document.querySelectorAll('.step-indicator .nav-link');
    steps.forEach((s, index) => {
        if (index + 1 === step) {
            s.classList.add('active');
        } else {
            s.classList.remove('active');
        }
    });
}

// Populate confirmation summary
function populateConfirmation() {
    document.getElementById('summarySubject').textContent = bookingData.subject || '-';
    document.getElementById('summaryType').textContent = bookingData.classType || '-';
    
    const formattedDate = formatDate(bookingData.date);
    const formattedTime = formatTime(bookingData.startTime);
    document.getElementById('summaryDateTime').textContent = `${formattedDate} at ${formattedTime}`;
    
    document.getElementById('summaryDuration').textContent = `${bookingData.duration} hour(s)`;
    document.getElementById('summaryRoom').textContent = bookingData.room || '-';
    document.getElementById('summaryStudents').textContent = bookingData.students || '-';
}

// Handle booking submission
function handleBookingSubmit() {
    // Show loading state
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Store booking in localStorage
        const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        bookingData.id = 'BK-2024-' + Date.now();
        bookingData.status = 'confirmed';
        bookingData.createdAt = new Date().toISOString();
        bookings.push(bookingData);
        localStorage.setItem('bookings', JSON.stringify(bookings));
        
        // Redirect to confirmation page
        window.location.href = 'confirmation.html';
    }, 2000);
}

// Format date helper
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Format time helper
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Show notification helper
function showNotification(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}
