function checkAvailability() {
    const addressInput = document.getElementById('addressInput');
    const address = addressInput.value.trim();
    
    if (!address) {
        alert('Please enter your address');
        return;
    }
    
    const cities = ['san francisco', 'new york', 'austin'];
    const isAvailable = cities.some(city => address.toLowerCase().includes(city));
    
    if (isAvailable) {
        alert('🎉 Great news! QuickDrop is available in your area. Download the app to get started!');
        document.getElementById('download').scrollIntoView({ behavior: 'smooth' });
    } else {
        alert('😔 Sorry, we\'re not in your area yet. We\'re expanding quickly - sign up for updates!');
    }
}

document.getElementById('addressInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkAvailability();
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop;
});
