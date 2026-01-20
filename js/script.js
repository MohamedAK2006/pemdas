// Header Scroll Logic
let lastScroll = 0;
const header = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    // Toggle background/shadow
    header.classList.toggle('scrolled', currentScroll > 50);

    // Hide/Show logic
    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling Down -> Hide
        header.classList.add('hidden');
    } else {
        // Scrolling Up -> Show
        header.classList.remove('hidden');
    }

    lastScroll = currentScroll;
});

// Reveal Animation on Scroll
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");

            // Add staggered delay to children if exists
            const children = reveals[i].children;
            if (children.length > 0) {
                Array.from(children).forEach((child, index) => {
                    child.style.transitionDelay = `${index * 0.1}s`;
                });
            }
        }
    }
}
window.addEventListener("scroll", reveal);
reveal(); // Trigger once on load

// Mobile Menu
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
}

function closeMobileMenu() {
    document.getElementById('mobileMenu').classList.remove('open');
}

// Timeline Progress Calculation
function updateTimelineProgress() {
    const startDate = new Date('2025-10-01').getTime();
    const endDate = new Date('2026-06-15').getTime();
    const now = new Date().getTime();
    
    const totalDuration = endDate - startDate;
    const elapsed = Math.max(0, Math.min(now - startDate, totalDuration));
    const percentage = (elapsed / totalDuration) * 100;
    
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill) {
        progressFill.style.width = Math.min(percentage, 100) + '%';
    }
    
    if (progressText) {
        const remainingMs = endDate - now;
        let remainingText = '';
        
        if (remainingMs > 0) {
            const days = Math.floor(remainingMs / (1000 * 60 * 60 * 24));
            const hours = Math.floor((remainingMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            
            if (days > 0) {
                remainingText = `${days} يوم و ${hours} ساعة متبقية`;
            } else {
                remainingText = `${hours} ساعة متبقية`;
            }
        } else {
            remainingText = '✨ تم الانتهاء من المشروع بنجاح!';
        }
        
        progressText.textContent = remainingText;
    }
}

// Update timeline on load
document.addEventListener('DOMContentLoaded', updateTimelineProgress);
// Update every minute
setInterval(updateTimelineProgress, 60000);


document.addEventListener('click', (e) => {
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        closeMobileMenu();
    }
});

// Screenshot Active State
function setActiveScreenshot(index) {
    document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === index));
    document.querySelectorAll('.screenshot-card').forEach((c, i) => c.classList.toggle('active', i === index));
}

// Form Handling
function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    btn.innerHTML = 'جاري الإرسال...';
    btn.disabled = true;

    setTimeout(() => {
        showToast();
        e.target.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
        document.querySelectorAll('.type-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
    }, 1500);
}

function showToast() {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// Type Buttons
function setMessageType(btn, type) {
    document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}

// Smooth Scroll with Offset for Fixed Header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 100;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            closeMobileMenu();
        }
    });
});

// Dynamic Intro Text Rotator
const introPhrases = [
    'بيمداس تطبيق صحي ذكي',
    'للإجابة على أسئلتكم الطبية',
    'في أي وقت وبأي مكان'
];
let introIndex = 0;

function getDynamicEl() { return document.getElementById('dynamic-text'); }

function rotateIntroText() {
    const el = getDynamicEl();
    if (!el) return;
    el.classList.remove('fade-in');
    el.classList.add('fade-out');
    setTimeout(() => {
        introIndex = (introIndex + 1) % introPhrases.length;
        el.textContent = introPhrases[introIndex];
        el.classList.remove('fade-out');
        el.classList.add('fade-in');
        setTimeout(() => el.classList.remove('fade-in'), 450);
    }, 360);
}

document.addEventListener('DOMContentLoaded', () => {
    const el = getDynamicEl();
    if (el) el.textContent = introPhrases[0];
    setInterval(rotateIntroText, 3000);
});
