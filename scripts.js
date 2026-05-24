// ============================================
// PRICING PLAN FUNCTIONALITY
// ============================================

const pricingPlans = {
    basic: {
        name: 'Basic',
        price: 29,
        description: 'Perfect for getting started'
    },
    premium: {
        name: 'Premium',
        price: 59,
        description: 'Most popular choice'
    },
    elite: {
        name: 'Elite',
        price: 99,
        description: 'Ultimate experience'
    }
};

function setupPricingButtons() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    const planSelect = document.getElementById('plan');
    
    pricingCards.forEach(card => {
        const button = card.querySelector('.btn');
        if (!button) return;
        
        // Determine which plan this card represents
        let planKey = null;
        if (card.querySelector('h3').textContent.includes('Basic')) {
            planKey = 'basic';
        } else if (card.textContent.includes('Premium') || card.classList.contains('featured')) {
            planKey = 'premium';
        } else if (card.querySelector('h3').textContent.includes('Elite')) {
            planKey = 'elite';
        }
        
        if (!planKey) return;
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            selectPlan(planKey);
        });
    });
}

function selectPlan(planKey) {
    const plan = pricingPlans[planKey];
    const planSelect = document.getElementById('plan');
    
    // Set form value
    const optionValue = planKey.charAt(0).toUpperCase() + planKey.slice(1) + ' - $' + plan.price + '/month';
    planSelect.value = planKey;
    
    // Update visual feedback
    updatePricingCardsSelection(planKey);
    
    // Show notification
    showNotification(`You selected ${plan.name} Plan ($${plan.price}/month)! Please complete the form below.`, 'success');
    
    // Scroll to form
    setTimeout(() => {
        document.getElementById('contactForm').scrollIntoView({ behavior: 'smooth' });
        // Focus on first empty field
        const firstInput = document.getElementById('fullName');
        if (firstInput) firstInput.focus();
    }, 500);
}

function updatePricingCardsSelection(selectedPlan) {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        // Remove previous selection styling
        card.style.borderColor = '';
        card.style.transform = '';
        
        // Check if this is the selected plan
        const cardTitle = card.querySelector('h3').textContent.toLowerCase();
        const isSelected = cardTitle.includes(selectedPlan);
        
        if (isSelected) {
            card.style.borderColor = 'var(--primary-color)';
            card.style.transform = 'scale(1.02)';
            card.style.boxShadow = '0 8px 30px rgba(255, 107, 53, 0.3)';
        }
    });
}

// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ============================================
// HERO BUTTON SCROLL TO CONTACT
// ============================================

const heroBtn = document.getElementById('heroBtn');
heroBtn.addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ============================================
// FORM SUBMISSION HANDLING
// ============================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const plan = document.getElementById('plan').value;
    const updates = document.getElementById('updates').checked;
    
    // Validate form
    if (!fullName || !email || !phone || !plan) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Validate phone format
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone) || phone.length < 10) {
        showNotification('Please enter a valid phone number', 'error');
        return;
    }
    
    // Get plan details
    const selectedPlan = plan.toLowerCase();
    const planDetails = pricingPlans[selectedPlan] || { name: plan, price: 0 };
    
    // Store data (for email marketing)
    const userData = {
        id: generateMemberId(),
        fullName: fullName,
        email: email,
        phone: phone,
        plan: selectedPlan,
        planName: planDetails.name,
        planPrice: planDetails.price,
        subscribeToUpdates: updates,
        timestamp: new Date().toISOString(),
        registrationDate: new Date().toLocaleDateString(),
        source: 'website_signup',
        status: 'pending_verification'
    };
    
    // Store in localStorage for demonstration
    storeUserData(userData);
    
    // Show success message with membership details
    const successMessage = `Welcome to GymHall! 🎉\n\nMembership Details:\n• Plan: ${planDetails.name}\n• Price: $${planDetails.price}/month\n• Status: Pending\n\nCheck your email for confirmation and welcome offer!`;
    showNotification(successMessage, 'success');
    
    // Update UI to show membership details
    displayMembershipConfirmation(userData);
    
    // Reset form
    contactForm.reset();
    
    // Reset plan selection visual
    updatePricingCardsSelection('');
    
    // Log data (in production, send to backend)
    console.log('User Data Collected:', userData);
    console.log('Total Members:', JSON.parse(localStorage.getItem('GymHallUsers') || '[]').length);
});

// ============================================
// NEWSLETTER SUBSCRIPTION
// ============================================

const newsletterBtn = document.getElementById('newsletterBtn');
const newsletterEmail = document.getElementById('newsletterEmail');

newsletterBtn.addEventListener('click', () => {
    const email = newsletterEmail.value.trim();
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    const newsletterData = {
        email: email,
        subscriptionType: 'newsletter',
        timestamp: new Date().toISOString(),
        source: 'footer_newsletter'
    };
    
    storeUserData(newsletterData);
    showNotification('Thank you for subscribing! Check your email.', 'success');
    newsletterEmail.value = '';
    
    console.log('Newsletter Subscription:', newsletterData);
});

// ============================================
// USER DATA STORAGE
// ============================================

function storeUserData(data) {
    // Get existing data or create new array
    let allUsers = JSON.parse(localStorage.getItem('GymHallUsers')) || [];
    
    // Add new user data
    allUsers.push(data);
    
    // Store back to localStorage
    localStorage.setItem('GymHallUsers', JSON.stringify(allUsers));
    
    // Log for debugging
    console.log('Total users stored:', allUsers.length);
}

// Function to generate unique member ID
function generateMemberId() {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `GH-${timestamp}-${random}`;
}

// Function to display membership confirmation
function displayMembershipConfirmation(userData) {
    // Create a confirmation card that shows briefly
    const confirmationCard = document.createElement('div');
    confirmationCard.className = 'membership-confirmation';
    confirmationCard.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, var(--secondary-color), var(--accent-color));
        color: white;
        padding: 2rem;
        border-radius: 15px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        max-width: 400px;
        text-align: center;
        animation: popIn 0.4s ease;
    `;
    
    confirmationCard.innerHTML = `
        <h2 style="margin-bottom: 1rem; font-family: 'Poppins', sans-serif;">Welcome to GymHall!</h2>
        <p style="font-size: 0.9rem; margin-bottom: 1rem; opacity: 0.9;">Your membership has been registered</p>
        <div style="background: rgba(255, 255, 255, 0.1); padding: 1.5rem; border-radius: 10px; margin: 1rem 0;">
            <p style="margin-bottom: 0.5rem;"><strong>Member ID:</strong></p>
            <p style="font-size: 1.1rem; font-weight: bold; font-family: 'Courier New', monospace; margin-bottom: 1rem;">${userData.id}</p>
            <p style="margin-bottom: 0.5rem;"><strong>Plan:</strong> ${userData.planName}</p>
            <p style="margin-bottom: 0.5rem;"><strong>Price:</strong> $${userData.planPrice}/month</p>
        </div>
        <p style="font-size: 0.85rem; opacity: 0.8;">A confirmation email has been sent to <strong>${userData.email}</strong></p>
    `;
    
    document.body.appendChild(confirmationCard);
    
    // Remove after 6 seconds
    setTimeout(() => {
        confirmationCard.style.animation = 'popOut 0.4s ease';
        setTimeout(() => confirmationCard.remove(), 400);
    }, 6000);
}

// Function to export user data (for admin/email marketing)
function exportUserData() {
    const users = JSON.parse(localStorage.getItem('GymHallUsers')) || [];
    console.log('All Collected User Data:', users);
    return users;
}

// ============================================
// NOTIFICATION SYSTEM
// ============================================

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '8px',
        zIndex: '9999',
        maxWidth: '400px',
        fontSize: '1rem',
        fontWeight: '500',
        animation: 'slideIn 0.3s ease',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
    });
    
    // Set colors based on type
    const colors = {
        success: { bg: '#27AE60', text: '#fff' },
        error: { bg: '#E74C3C', text: '#fff' },
        info: { bg: '#3498DB', text: '#fff' }
    };
    
    const color = colors[type] || colors.info;
    notification.style.backgroundColor = color.bg;
    notification.style.color = color.text;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes popIn {
        from {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
        }
        to {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }

    @keyframes popOut {
        from {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -50%) scale(0.5);
            opacity: 0;
        }
    }

    @keyframes pulse {
        0%, 100% {
            opacity: 1;
        }
        50% {
            opacity: 0.7;
        }
    }

    .plan-selected {
        animation: pulse 0.6s ease;
    }
`;
document.head.appendChild(style);

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// NAVBAR SHADOW ON SCROLL
// ============================================

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('GymHall Website Loaded Successfully');
    console.log('Ready to collect member data for email marketing');
    
    // Initialize pricing buttons
    setupPricingButtons();
    
    // Add real-time form validation
    setupFormValidation();
    
    // Check if there are existing users
    const existingUsers = JSON.parse(localStorage.getItem('GymHallUsers')) || [];
    console.log(`Current stored users: ${existingUsers.length}`);
});

// ============================================
// UTILITY FUNCTION - Get Marketing Data Summary
// ============================================

function getMarketingSummary() {
    const users = JSON.parse(localStorage.getItem('GymHallUsers')) || [];
    
    const summary = {
        totalSignups: users.length,
        emailSubscribers: users.filter(u => u.subscribeToUpdates).length,
        membersByPlan: {
            basic: users.filter(u => u.plan === 'basic').length,
            premium: users.filter(u => u.plan === 'premium').length,
            elite: users.filter(u => u.plan === 'elite').length
        },
        newsletterSubscribers: users.filter(u => u.subscriptionType === 'newsletter').length,
        totalMonthlyRevenue: users.reduce((total, u) => {
            const planPrice = pricingPlans[u.plan]?.price || 0;
            return total + planPrice;
        }, 0)
    };
    
    return summary;
}

// ============================================
// REAL-TIME FORM VALIDATION
// ============================================

function setupFormValidation() {
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const planSelect = document.getElementById('plan');
    
    // Real-time validation with feedback
    fullNameInput.addEventListener('input', (e) => {
        validateField(e.target, 'fullName');
    });
    
    emailInput.addEventListener('input', (e) => {
        validateField(e.target, 'email');
    });
    
    phoneInput.addEventListener('input', (e) => {
        validateField(e.target, 'phone');
    });
    
    planSelect.addEventListener('change', (e) => {
        validateField(e.target, 'plan');
    });
}

function validateField(field, fieldType) {
    let isValid = true;
    
    switch(fieldType) {
        case 'fullName':
            isValid = field.value.trim().length >= 2;
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(field.value.trim());
            break;
        case 'phone':
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            isValid = phoneRegex.test(field.value.trim()) && field.value.replace(/\D/g, '').length >= 10;
            break;
        case 'plan':
            isValid = field.value.trim() !== '';
            break;
    }
    
    // Add/remove visual feedback
    if (field.value.trim() === '') {
        field.style.borderColor = '';
    } else if (isValid) {
        field.style.borderColor = 'var(--success-color)';
        field.style.boxShadow = '0 0 0 3px rgba(39, 174, 96, 0.1)';
    } else {
        field.style.borderColor = '#E74C3C';
        field.style.boxShadow = '0 0 0 3px rgba(231, 76, 60, 0.1)';
    }
    
    return isValid;
}

// ============================================
// UTILITY FUNCTION - Clear All Data (Admin)
// ============================================

function clearAllData() {
    if (confirm('Are you sure you want to clear all stored user data? This action cannot be undone.')) {
        localStorage.removeItem('GymHallUsers');
        console.log('All user data cleared');
        showNotification('All data has been cleared', 'info');
    }
}

// ============================================
// UTILITY FUNCTION - Get Member Details
// ============================================

function getMemberDetails(email) {
    const users = JSON.parse(localStorage.getItem('GymHallUsers')) || [];
    const member = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (member) {
        console.log('Member Details:', member);
        return member;
    } else {
        console.log('Member not found');
        return null;
    }
}

// ============================================
// CONSOLE COMMANDS FOR ADMIN
// ============================================

console.log('%c GymHall Admin Console ', 'background: #FF6B35; color: white; font-size: 14px; font-weight: bold; padding: 5px 10px; border-radius: 3px;');
console.log('Available Commands:');
console.log('1. exportUserData() - Export all collected user data');
console.log('2. getMarketingSummary() - Get summary of signups and subscriptions');
console.log('3. getMemberDetails(email) - Get specific member details');
console.log('4. clearAllData() - Clear all stored user data');
console.log('5. selectPlan("basic"|"premium"|"elite") - Select a plan programmatically');
console.log('6. localStorage.getItem("GymHallUsers") - View raw data');
