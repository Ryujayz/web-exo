// Main JavaScript file for EXO Fandom Website

// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});

// Update Member Count (Simulation)
function updateMemberCount() {
    const memberCountElement = document.getElementById('memberCount');
    if (memberCountElement) {
        // Generate random number between 500-1500 for simulation
        const randomCount = Math.floor(Math.random() * 1000) + 500;
        memberCountElement.textContent = randomCount.toLocaleString();
    }
}

// Initialize member count when page loads
document.addEventListener('DOMContentLoaded', updateMemberCount);

// Member Spotlight Functionality
let currentSpotlightIndex = 0;

function changeSpotlight() {
    // Array of spotlight member data
    const spotlightMembers = [
        {
            name: "Kim Junmyeon (SUHO)",
            bio: "Leader dan vokal utama EXO. Lahir 22 Mei 1991. Memulai debut sebagai aktor musikal dalam 'The Man Who Laughs' dan telah membintangi berbagai drama. Merilis album solo 'Self-Portrait' pada 2020.",
            position: "Leader, Main Vocalist",
            birthday: "May 22, 1991",
            unit: "EXO-K",
            image: "images/members/suho.jpg"
        },
        {
            name: "Byun Baekhyun",
            bio: "Vokal utama EXO dan anggota subunit EXO-CBX. Lahir 6 Mei 1992. Merilis album solo 'City Lights' dan 'Delight'. Dikenal sebagai 'Genius Idol' karena bakat menyanyi dan performanya.",
            position: "Main Vocalist",
            birthday: "May 6, 1992",
            unit: "EXO-K",
            image: "images/members/baekhyun.jpg"
        },
        {
            name: "Park Chanyeol",
            bio: "Rapper utama, vokalis, dan produser EXO. Lahir 27 November 1992. Berpartisipasi dalam produksi beberapa lagu EXO. Juga aktif sebagai aktor dalam berbagai drama dan film.",
            position: "Main Rapper, Vocalist",
            birthday: "November 27, 1992",
            unit: "EXO-K",
            image: "images/members/chanyeol.jpg"
        }
    ];
    
    // Update to next member
    currentSpotlightIndex = (currentSpotlightIndex + 1) % spotlightMembers.length;
    const member = spotlightMembers[currentSpotlightIndex];
    
    // Update DOM elements
    document.getElementById('spotlightName').textContent = member.name;
    document.getElementById('spotlightBio').textContent = member.bio;
    document.getElementById('spotlightPosition').textContent = member.position;
    document.getElementById('spotlightBirthday').textContent = member.birthday;
    document.getElementById('spotlightUnit').textContent = member.unit;
    document.getElementById('spotlightImg').src = member.image;
    document.getElementById('spotlightImg').alt = member.name;
}

// Form Validation Function
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    // Perulangan untuk validasi semua input
    for (let i = 0; i < inputs.length; i++) {
        const input = inputs[i];
        
        if (!input.value.trim()) {
            input.style.borderColor = '#e74c3c';
            isValid = false;
            
            // Tambahkan pesan error jika belum ada
            let errorMsg = input.nextElementSibling;
            if (!errorMsg || !errorMsg.classList.contains('error-message')) {
                errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.style.color = '#e74c3c';
                errorMsg.style.fontSize = '0.8rem';
                errorMsg.style.marginTop = '0.25rem';
                errorMsg.textContent = 'This field is required';
                input.parentNode.appendChild(errorMsg);
            }
        } else {
            input.style.borderColor = '#ddd';
            
            // Hapus pesan error jika ada
            const errorMsg = input.nextElementSibling;
            if (errorMsg && errorMsg.classList.contains('error-message')) {
                errorMsg.remove();
            }
        }
    }
    
    return isValid;
}

// Smooth Scroll Function
function smoothScroll(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Dark Mode Toggle (Bonus Feature)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    // Simpan preferensi di localStorage
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
}

// Check for saved dark mode preference
document.addEventListener('DOMContentLoaded', function() {
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
    }
});

// Image Lazy Loading
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Back to Top Button
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑';
    button.className = 'back-to-top';
    button.style.position = 'fixed';
    button.style.bottom = '30px';
    button.style.right = '30px';
    button.style.width = '50px';
    button.style.height = '50px';
    button.style.borderRadius = '50%';
    button.style.background = 'linear-gradient(to right, #3498db, #9b59b6)';
    button.style.color = 'white';
    button.style.border = 'none';
    button.style.fontSize = '20px';
    button.style.cursor = 'pointer';
    button.style.display = 'none';
    button.style.zIndex = '100';
    button.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    
    document.body.appendChild(button);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });
    
    // Scroll to top when clicked
    button.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Create back to top button
document.addEventListener('DOMContentLoaded', createBackToTopButton);

// Cookie Consent Banner
function createCookieConsent() {
    if (!localStorage.getItem('cookieConsent')) {
        const banner = document.createElement('div');
        banner.className = 'cookie-consent';
        banner.style.position = 'fixed';
        banner.style.bottom = '0';
        banner.style.left = '0';
        banner.style.right = '0';
        banner.style.background = '#2c3e50';
        banner.style.color = 'white';
        banner.style.padding = '1rem';
        banner.style.zIndex = '1000';
        banner.style.display = 'flex';
        banner.style.justifyContent = 'space-between';
        banner.style.alignItems = 'center';
        banner.style.flexWrap = 'wrap';
        
        banner.innerHTML = `
            <div style="flex: 1; min-width: 300px; margin-right: 1rem;">
                <p>This website uses cookies to enhance your experience. By continuing to browse, you agree to our use of cookies.</p>
            </div>
            <div>
                <button id="acceptCookies" style="background: #3498db; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Accept</button>
                <button id="declineCookies" style="background: transparent; color: white; border: 1px solid white; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Decline</button>
            </div>
        `;
        
        document.body.appendChild(banner);
        
        // Add event listeners
        document.getElementById('acceptCookies').addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'accepted');
            banner.style.display = 'none';
        });
        
        document.getElementById('declineCookies').addEventListener('click', function() {
            localStorage.setItem('cookieConsent', 'declined');
            banner.style.display = 'none';
        });
    }
}

// Create cookie consent banner
document.addEventListener('DOMContentLoaded', createCookieConsent);

// Search Functionality
function performSearch(query) {
    if (!query.trim()) return;
    
    // Simulasi pencarian
    console.log(`Searching for: ${query}`);
    
    // Dalam implementasi nyata, ini akan mengarahkan ke halaman hasil pencarian
    // atau menampilkan hasil secara dinamis
    alert(`Search results for "${query}" would be displayed here. This is a demo.`);
}

// Initialize search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('globalSearch');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }
});

// Theme Color Picker (Advanced Feature)
function createThemePicker() {
    const themes = [
        { name: 'Default', primary: '#3498db', secondary: '#9b59b6' },
        { name: 'Red', primary: '#e74c3c', secondary: '#c0392b' },
        { name: 'Green', primary: '#2ecc71', secondary: '#27ae60' },
        { name: 'Purple', primary: '#9b59b6', secondary: '#8e44ad' }
    ];
    
    // Load saved theme
    const savedTheme = localStorage.getItem('siteTheme');
    if (savedTheme) {
        applyTheme(JSON.parse(savedTheme));
    }
    
    // Create theme picker UI (bisa diaktifkan jika diperlukan)
    // console.log('Theme picker ready. Themes available:', themes);
}

function applyTheme(theme) {
    document.documentElement.style.setProperty('--primary-color', theme.primary);
    document.documentElement.style.setProperty('--secondary-color', theme.secondary);
}

// Initialize theme picker
document.addEventListener('DOMContentLoaded', createThemePicker);

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Styling
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.color = 'white';
    notification.style.zIndex = '2000';
    notification.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    notification.style.transition = 'transform 0.3s, opacity 0.3s';
    notification.style.transform = 'translateX(100%)';
    notification.style.opacity = '0';
    
    // Set color based on type
    switch(type) {
        case 'success':
            notification.style.background = '#2ecc71';
            break;
        case 'error':
            notification.style.background = '#e74c3c';
            break;
        case 'warning':
            notification.style.background = '#f39c12';
            break;
        default:
            notification.style.background = '#3498db';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 10);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Example usage: showNotification('Welcome to EXO-L Fandom!', 'success');

// Data Export Function (Demo)
function exportData(dataType) {
    let data = '';
    
    switch(dataType) {
        case 'members':
            data = JSON.stringify(exoMembers, null, 2);
            break;
        case 'albums':
            data = JSON.stringify(exoAlbums, null, 2);
            break;
        default:
            showNotification('Invalid data type for export', 'error');
            return;
    }
    
    // Create download link
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `exo-${dataType}-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification(`${dataType} data exported successfully!`, 'success');
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('EXO-L Fandom Website initialized successfully!');
    
    // Update member count every 30 seconds
    setInterval(updateMemberCount, 30000);
    
    // Show welcome notification
    setTimeout(() => {
        showNotification('Welcome to EXO-L Fandom Website! We are one! ❤️', 'success');
    }, 1000);
});