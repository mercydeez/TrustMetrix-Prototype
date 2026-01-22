/* 
TrustMetrix Pro - Design A: Maximally Engaging
Enhanced JavaScript with Toast, Notifications, and Interactions
*/

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    // Add SVG gradient definition
    const svg = document.querySelector('.score-ring');
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `
        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#4CAF50"/>
            <stop offset="50%" style="stop-color:#8BC34A"/>
            <stop offset="100%" style="stop-color:#4CAF50"/>
        </linearGradient>
    `;
    svg.insertBefore(defs, svg.firstChild);

    // Animate score on load
    setTimeout(() => {
        animateScore(724);
        animateProgressBars();
    }, 500);

    // Setup navigation
    setupNavigation();
    
    // Welcome toast
    setTimeout(() => {
        showToast('success', '👋 Welcome back, Sarah!', 'Your score has improved since yesterday!');
    }, 1500);
});

// ===== TOAST SYSTEM =====
function showToast(type, title, message, duration = 4000) {
    const container = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        warning: '⚠️',
        info: 'ℹ️',
        error: '❌'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="dismissToast(this.parentElement)">✕</button>
    `;
    
    container.appendChild(toast);
    
    // Auto dismiss
    setTimeout(() => {
        dismissToast(toast);
    }, duration);
    
    return toast;
}

function dismissToast(toast) {
    if (!toast || toast.classList.contains('toast-out')) return;
    
    toast.classList.add('toast-out');
    setTimeout(() => {
        if (toast.parentElement) {
            toast.parentElement.removeChild(toast);
        }
    }, 300);
}

// ===== SCORE ANIMATION =====
function animateScore(targetScore) {
    const scoreElement = document.getElementById('scoreValue');
    const scoreRing = document.getElementById('scoreRing');
    const maxScore = 900;
    
    // Animate the number
    let currentScore = 0;
    const duration = 1500;
    const startTime = Date.now();
    
    function updateScore() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        currentScore = Math.round(targetScore * easeOut);
        
        scoreElement.textContent = currentScore;
        
        if (progress < 1) {
            requestAnimationFrame(updateScore);
        }
    }
    
    updateScore();
    
    // Animate the ring
    const circumference = 2 * Math.PI * 90;
    const percentage = targetScore / maxScore;
    const offset = circumference * (1 - percentage);
    
    scoreRing.style.strokeDashoffset = offset;
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.width = bar.dataset.width;
        }, index * 100);
    });
}

// ===== NOTIFICATION PANEL =====
function toggleNotifications() {
    const panel = document.getElementById('notificationPanel');
    const overlay = document.getElementById('notificationOverlay');
    
    panel.classList.toggle('active');
    overlay.classList.toggle('active');
}

function closeNotifications() {
    const panel = document.getElementById('notificationPanel');
    const overlay = document.getElementById('notificationOverlay');
    
    panel.classList.remove('active');
    overlay.classList.remove('active');
}

function readNotification(element) {
    element.classList.remove('unread');
    updateNotificationBadge();
    
    const title = element.querySelector('.notification-title').textContent;
    showToast('info', 'Notification Read', title);
}

function updateNotificationBadge() {
    const badge = document.getElementById('notificationBadge');
    const unreadCount = document.querySelectorAll('.notification-item.unread').length;
    
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'flex' : 'none';
}

// ===== SCORE & CATEGORY DETAILS =====
function showScoreDetails() {
    showToast('info', '📊 Score Analysis', 'Your score is 724/900 - Top 35% of users!');
}

function showTierInfo() {
    showToast('success', '⭐ Good Standing', 'Maintain your score above 700 to keep this tier!');
}

function showStreakInfo() {
    showToast('success', '🔥 12 Day Streak!', 'Keep logging in daily to maintain your streak bonus!');
}

function showCategoryDetails(category) {
    const details = {
        payment: {
            title: '💳 Payment History',
            message: 'On-time payments: 98% | Late payments: 2 in 2 years'
        },
        social: {
            title: '🦋 Social Behavior',
            message: 'Positive posts: 45 | Community score: High'
        },
        employment: {
            title: '📈 Employment',
            message: 'Current tenure: 2.5 years | Stability: Excellent'
        },
        network: {
            title: '🔗 Network Quality',
            message: 'High-score connections: 8 | At-risk connections: 3'
        },
        location: {
            title: '📍 Location',
            message: 'Neighborhood rating: Good | Check-in frequency: Regular'
        }
    };
    
    const info = details[category];
    if (info) {
        showToast('info', info.title, info.message, 5000);
    }
}

// ===== BADGES =====
function showBadgeInfo(name, unlocked, description) {
    if (unlocked) {
        showToast('success', `🏆 ${name}`, description);
    } else {
        showToast('warning', `🔒 ${name}`, description);
    }
}

// ===== CHALLENGE =====
function completeChallenge() {
    const btn = document.getElementById('challengeBtn');
    const card = document.getElementById('challengeCard');
    const text = document.getElementById('challengeText');
    
    btn.disabled = true;
    btn.textContent = 'Completing...';
    
    setTimeout(() => {
        card.classList.add('completed');
        btn.textContent = '✓ Completed!';
        text.textContent = 'Great job! You earned +5 points!';
        
        showToast('success', '🎉 Challenge Complete!', 'You earned +5 points! Keep up the great work!');
        createConfetti();
        
        // Update score display
        const scoreElement = document.getElementById('scoreValue');
        animateScore(729);
    }, 1000);
}

function createConfetti() {
    const colors = ['#FFD700', '#FF6B35', '#4CAF50', '#2196F3', '#9C27B0', '#FF4081'];
    const container = document.createElement('div');
    container.className = 'confetti';
    document.body.appendChild(container);
    
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 0.5 + 's';
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        container.appendChild(piece);
    }
    
    setTimeout(() => {
        container.remove();
    }, 3500);
}

// ===== TIPS =====
function reviewNetwork() {
    showToast('warning', '👥 Network Review', '3 connections with scores below 400 are affecting your score. Consider limiting interactions.');
}

function showPremiumStores() {
    showToast('info', '🛍️ Premium Partners', 'Shop at Plaza Premium, Elite Mart, or Luxe Boutique for bonus points!');
}

// ===== LEADERBOARD =====
function showFriendProfile(name, score) {
    if (name === 'You') {
        showToast('info', '👤 Your Profile', `Current score: ${score} | Rank: #2 among friends`);
    } else {
        showToast('info', `👤 ${name}`, `Score: ${score} | Tap to view profile or compare stats`);
    }
}

// ===== PROFILE =====
function showProfile() {
    showToast('info', '👤 Sarah Chen', 'Member since 2022 | Good Standing | 12 day streak');
}

// ===== NAVIGATION =====
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const tab = this.dataset.tab;
            
            const messages = {
                home: 'Home - Your score dashboard',
                challenges: 'Daily & weekly challenges await!',
                friends: 'See how you rank among friends',
                profile: 'Your profile and settings'
            };
            
            if (tab !== 'home') {
                showToast('info', `📱 ${tab.charAt(0).toUpperCase() + tab.slice(1)}`, messages[tab]);
            }
        });
    });
}
