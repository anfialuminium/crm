// ============================================
// CRM System - Main Application Logic
// ============================================

const APP_ICONS = {
    EYE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    EDIT: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>',
    TRASH: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>',
    WHATSAPP: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>',
    CALENDAR: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
    MAIL: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
    CHECK_CIRCLE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    CHECK: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    NOTE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',
    PDF: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="12" y1="9" x2="8" y2="9"></line></svg>',
    UNDO: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>',
    BRIEFCASE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
    SUN: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
    INFO: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>',
    X_CIRCLE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
    CONTACT: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    LOCATION: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    SEARCH: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    CHEVRON_UP: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>',
    CHEVRON_DOWN: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    STAR: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    STAR_FILL: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    PACKAGE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    PLUS: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    X: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    EXPORT: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>',
    CLOCK: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>',
    USER: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    SETTINGS: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1-2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
    SAVE: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>',
    REFRESH: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>',
    CHEVRON_LEFT: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>',
    CHEVRON_RIGHT: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>',
    COPY: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>'
};

// Supabase Configuration
const SUPABASE_URL = 'https://abqracafkjerlcemqnva.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFicXJhY2Fma2plcmxjZW1xbnZhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3NDk1NTYsImV4cCI6MjA4MDMyNTU1Nn0.WejWdsYxqC7ESs3C8UkGhWUpnDJ7xD5j4-n9BKRE7rE';

// Initialize Supabase client
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Login Logic
async function handleLogin(event) {
    event.preventDefault();
    const passwordInput = document.getElementById('password');
    const password = passwordInput.value;
    const rememberMe = document.getElementById('remember-me')?.checked;
    const loginButton = event.target.querySelector('button[type="submit"]');
    const originalText = loginButton ? loginButton.innerHTML : '';
    
    if (loginButton) {
        loginButton.disabled = true;
        loginButton.innerHTML = 'מתחבר...';
    }

    try {
        // Try calling the Vercel Serverless Function
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password })
        });

        const data = await response.json();

        if (data.success) {
            sessionStorage.setItem('isLoggedIn', 'true');
            if (rememberMe) {
                localStorage.setItem('isLoggedIn', 'true');
            }
            document.getElementById('login-modal').classList.remove('active');
            initializeApp();
        } else {
            alert('סיסמה שגויה');
            passwordInput.value = '';
            passwordInput.focus();
        }
    } catch (error) {
        console.error('Auth API error:', error);
        // Fallback for local development if serverless functions aren't running (e.g. localhost or file protocol)
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:') {
             console.warn('Authentication API not detected. Proceeding with local access.');
             sessionStorage.setItem('isLoggedIn', 'true');
             if (rememberMe) {
                 localStorage.setItem('isLoggedIn', 'true');
             }
             document.getElementById('login-modal').classList.remove('active');
             initializeApp();
             return;
        }
        alert('שגיאה בחיבור למערכת האימות. וודא שהפרויקט רץ ב-Vercel.');
    } finally {
        if (loginButton) {
            loginButton.disabled = false;
            loginButton.innerHTML = originalText;
        }
    }
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eye-icon');
    const eyeOffIcon = document.getElementById('eye-off-icon');
    
    if (passwordInput) {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        if (eyeIcon && eyeOffIcon) {
            eyeIcon.style.display = isPassword ? 'none' : 'block';
            eyeOffIcon.style.display = isPassword ? 'block' : 'none';
        }
    }
}

function handleLogout() {
    sessionStorage.removeItem('isLoggedIn');
    localStorage.removeItem('isLoggedIn');
    location.reload(); // Refresh to show login screen
}

function toggleFilters(button) {
    const container = button.closest('.form-section').querySelector('.filters-content');
    if (container) {
        container.classList.toggle('collapsed');
        button.innerHTML = container.classList.contains('collapsed') ? `${APP_ICONS.SEARCH} הצג סינונים` : `${APP_ICONS.CHEVRON_UP} הסתר סינונים`;
    }
}

// Utility to check if a phone number is a mobile number (Israel)
function isMobileNumber(phone) {
    if (!phone) return false;
    const cleanPhone = phone.toString().replace(/\D/g, '');
    // In Israel mobile starts with 05 or 9725
    return cleanPhone.startsWith('05') || cleanPhone.startsWith('5') || cleanPhone.startsWith('9725');
}

// Automatically detect activity type based on description keywords
function autoDetectActivityType(description, selectElementId) {
    if (!description) return;
    const keywords = ['להתקשר', 'לדבר עם'];
    const hasKeyword = keywords.some(keyword => description.includes(keyword));
    
    if (hasKeyword) {
        const selectElement = document.getElementById(selectElementId);
        if (selectElement) {
            selectElement.value = 'שיחה';
        }
    }
}

function getCityFromAddress(address) {
    if (!address) return '';
    let city = address.trim();
    // Extract city from address (text after the last comma)
    if (city.includes(',')) {
        const parts = city.split(',');
        city = parts[parts.length - 1].trim();
    }
    
    // Normalize Tel Aviv variants
    if (city.includes('תל אביב')) {
        return 'תל אביב';
    }
    
    return city;
}

function renderNavigationIcon(address) {
    if (!address) return '';
    const icon = APP_ICONS.LOCATION.replace('width="16"', 'width="20"').replace('height="16"', 'height="20"');
    return `
        <span style="display: inline-flex; align-items: center; justify-content: center; cursor: pointer; vertical-align: middle; margin-right: 5px; color: var(--primary-color);" 
              data-address="${address.replace(/"/g, '&quot;')}"
              onclick="openNavigationMenu(this.dataset.address, event)"
              title="נווט לכתובת">
            ${icon.replace('<svg ', '<svg style="transform: translateY(1px);" ')}
        </span>
    `;
}

function openNavigationMenu(address, event) {
    event.stopPropagation();
    
    // Remove existing menus
    const existing = document.querySelector('.nav-menu-dropdown');
    if (existing) existing.remove();
    
    const menu = document.createElement('div');
    menu.className = 'nav-menu-dropdown';
    
    const wazeUrl = `https://waze.com/ul?q=${encodeURIComponent(address)}`;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    
    menu.innerHTML = `
        <div class="nav-menu-item" data-url="${wazeUrl.replace(/"/g, '&quot;')}" onclick="window.open(this.dataset.url, '_blank')">
             <span>Waze</span>
        </div>
        <div class="nav-menu-item" data-url="${mapsUrl.replace(/"/g, '&quot;')}" onclick="window.open(this.dataset.url, '_blank')">
             <span>Google Maps</span>
        </div>
    `;
    
    document.body.appendChild(menu);
    
    // Position menu
    const rect = event.target.getBoundingClientRect();
    menu.style.top = `${rect.bottom + window.scrollY + 5}px`;
    menu.style.left = `${rect.left + window.scrollX}px`;
    
    // Close menu when clicking outside
    const closeMenu = (e) => {
        if (!menu.contains(e.target)) {
            menu.remove();
            document.removeEventListener('click', closeMenu);
        }
    };
    
    setTimeout(() => {
        document.addEventListener('click', closeMenu);
    }, 10);
}

function formatDateWithDay(date, options = {}) {
    if (!date) return '-';
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';
    
    const dayName = d.toLocaleDateString('he-IL', { weekday: 'short' });
    const dateStr = d.toLocaleDateString('he-IL', options);
    
    return `
        <span class="date-with-day">
            <small>${dayName}</small>
            <span>${dateStr}</span>
        </span>
    `;
}

// Global state
let products = [];
let hasShowInInventoryColumn = false;
let customers = [];
let contacts = [];
let suppliers = [];
let supplierOrders = [];
let dealItems = [];
let itemCounter = 0;
let orderColors = []; // Global state for colors
let globalCategories = [];
let notes = [];

// Reminder system state
let notifiedActivityIds = new Set();
let activityReminderInterval = null;

function startActivityReminderCheck() {
    if (activityReminderInterval) clearInterval(activityReminderInterval);
    // Check every 30 seconds
    activityReminderInterval = setInterval(checkActivityReminders, 30000);
    // Also check immediately
    checkActivityReminders();
}

async function checkActivityReminders() {
    try {
        const now = new Date();
        const tenMinutesAgo = new Date(now.getTime() - 10 * 60 * 1000);
        const tenMinutesAhead = new Date(now.getTime() + 10 * 60 * 1000);

        // Fetch pending activities with date between 10 mins ago and 10 mins ahead
        const { data: activities, error } = await supabaseClient
            .from('activities')
            .select('*, customers(business_name)')
            .eq('completed', false)
            .gte('activity_date', tenMinutesAgo.toISOString())
            .lte('activity_date', tenMinutesAhead.toISOString());

        if (error) throw error;

        for (const activity of (activities || [])) {
            if (!notifiedActivityIds.has(activity.activity_id)) {
                const activityDate = new Date(activity.activity_date);
                // We show it if it's <= now (already reached or slightly passed)
                if (activityDate <= now) {
                    showActivityReminder(activity);
                    notifiedActivityIds.add(activity.activity_id);
                }
            }
        }
    } catch (e) {
        console.warn('Reminder check failed', e);
    }
}

function showActivityReminder(activity) {
    const panel = document.getElementById('activity-reminder-panel');
    const desc = document.getElementById('reminder-desc');
    const actionBtn = document.getElementById('reminder-action-btn');
    
    if (!panel || !desc || !actionBtn) return;

    const customerName = activity.customers ? activity.customers.business_name : 'לקוח כללי';
    desc.innerHTML = `${activity.activity_type} עבור ${customerName !== 'לקוח כללי' ? `<span class="sensitive-data">${customerName}</span>` : 'לקוח כללי'}: ${activity.description ? `<span class="sensitive-data">${activity.description}</span>` : ''}`;
    
    actionBtn.onclick = () => {
        closeActivityReminder();
        viewActivityDetails(activity.activity_id);
    };

    panel.style.display = 'flex';
}

function closeActivityReminder() {
    const panel = document.getElementById('activity-reminder-panel');
    if (panel) panel.style.display = 'none';
}

// Pagination Global State
// Pagination Global State
const ROW_OPTIONS = [10, 25, 50, 100];
const paginationState = {
    audit: { page: 1, limit: 50 },
    activities: { page: 1, limit: 50 },
    contacts: { page: 1, limit: 50 },
    deals: { page: 1, limit: 50 },
    customers: { page: 1, limit: 50 },
    products: { page: 1, limit: 50 },
    suppliers: { page: 1, limit: 50 },
    'supplier-orders': { page: 1, limit: 50 }
};

// View State (cards vs table)
const viewState = {
    activities: 'table', // 'cards' or 'table'
    customers: 'table',
    products: 'table',
    deals: 'table',
    contacts: 'table'
};

// Helper to render pagination controls
// Helper to render pagination controls
function renderPagination(totalItems, currentPage, viewName) {
    const limit = paginationState[viewName]?.limit || 10;
    const totalPages = Math.ceil(totalItems / limit);
    
    if (totalItems === 0) return '';
    
    return `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid var(--border-color); flex-wrap: wrap; gap: 1rem;">
            <div style="color: var(--text-tertiary); font-size: 0.85rem;">
                סה"כ ${totalItems} רשומות
            </div>
            
            <div style="display: flex; align-items: center; gap: 1rem;">
                <button class="btn btn-secondary btn-sm" style="display: inline-flex; align-items: center; gap: 0.35rem;" onclick="changePage('${viewName}', ${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
                    ${APP_ICONS.CHEVRON_RIGHT} הקודם
                </button>
                <span style="font-size: 0.9rem; color: var(--text-secondary);">עמוד ${currentPage} מתוך ${totalPages}</span>
                <button class="btn btn-secondary btn-sm" style="display: inline-flex; align-items: center; gap: 0.35rem;" onclick="changePage('${viewName}', ${currentPage + 1})" ${currentPage >= totalPages ? 'disabled' : ''}>
                    הבא ${APP_ICONS.CHEVRON_LEFT}
                </button>
            </div>
        </div>
    `;
}

function changeRowsPerPage(viewName, newLimit) {
    paginationState[viewName].limit = parseInt(newLimit);
    paginationState[viewName].page = 1; // Reset to first page
    refreshView(viewName);
}

function toggleView(viewName, mode) {
    viewState[viewName] = mode;
    
    // Update active button state
    const cardBtn = document.getElementById(`${viewName}-view-cards`);
    const tableBtn = document.getElementById(`${viewName}-view-table`);
    
    if (cardBtn && tableBtn) {
        if (mode === 'cards') {
            cardBtn.style.background = 'var(--text-primary)';
            cardBtn.style.color = 'var(--bg-primary)';
            tableBtn.style.background = 'transparent';
            tableBtn.style.color = 'var(--text-primary)';
        } else {
            tableBtn.style.background = 'var(--text-primary)';
            tableBtn.style.color = 'var(--bg-primary)';
            cardBtn.style.background = 'transparent';
            cardBtn.style.color = 'var(--text-primary)';
        }
    }
    
    refreshView(viewName);
}

function refreshView(viewName) {
    switch (viewName) {
        case 'customers':
            filterCustomers(true); // preserve page mostly, but limit changed
            break;
        case 'contacts':
            filterContacts(true);
            break;
        case 'activities':
            loadActivities(true);
            break;
        case 'deals':
            loadDealsHistory(true);
            break;
        case 'products':
            displayProducts(true); // Need to update displayProducts to accept arg
            break;
        case 'audit':
            loadAuditLog();
            break;
    }
}

async function changePage(viewName, newPage) {
    if (newPage < 1) return;
    paginationState[viewName].page = newPage;
    
    switch (viewName) {
        case 'customers':
            displayCustomers(); // No filters yet
            break;
        case 'contacts':
            filterContacts(true);
            break;
        case 'activities':
            loadActivities(true);
            break;
        case 'deals':
            loadDealsHistory(true);
            break;
        case 'audit':
            loadAuditLog(); // Server-side handles page from state
            break;
    }
    
    // Scroll to top of list
    const container = document.getElementById(`${viewName}-list`) || document.getElementById('auditlog-list');
    if (container) {
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============================================
// Initialization
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Check if already logged in (sessionStorage persists until tab close, localStorage persists between sessions)
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true' || localStorage.getItem('isLoggedIn') === 'true';
    
    if (isLoggedIn) {
        document.getElementById('login-modal').classList.remove('active');
        initializeApp();
    } else {
        // Ensure login modal is visible
        document.getElementById('login-modal').classList.add('active');
    }
});

async function initializeApp() {
    console.log('🚀 CRM System initializing...');
    
    // Setup tab navigation
    setupTabs();
    
    // Load initial data
    await loadSystemSettings();
    await loadProducts();
    await loadCustomers();
    await loadOrderColors(); // Load colors
    await checkSchemaCapabilities();
    setupReportFilters();
    setupOverflowTooltips();
    setupDealContactSearch();

    
    // Load dashboard data (default tab)
    // Default is now deals, no specific load needed as it's a form
    // await loadThisWeek();
    
    // Initialize with one empty deal item (status is already set to 'Closed' in HTML/resetForm)
    if (products.length > 0) {
        addDealItem();
    } else {
        updateEmptyState();
    }

    // Start activity reminders
    startActivityReminderCheck();
    
    // Initialize custom navigation
    initCustomNavigation();
    
    // Load custom logo
    loadCustomLogo();
    
    console.log(' CRM System ready!');
    
    // Check if cartons column exists in supplier_order_items
    try {
        const { error } = await supabaseClient.from('supplier_order_items').select('cartons').limit(1);
        if (error) {
            console.warn('⚠️ Column "cartons" not detected in supplier_order_items table. Please add it via SQL.');
            window.hasCartonsColumn = false;
        } else {
            console.log('✅ Column "cartons" detected in supplier_order_items table.');
            window.hasCartonsColumn = true;
        }
    } catch(e) { window.hasCartonsColumn = false; }
}

async function checkSchemaCapabilities() {
    window.crmCapabilities = { contactInActivity: false, editTracking: false };
    
    // Check contact_id in activities
    try {
        const { error } = await supabaseClient.from('activities').select('contact_id').limit(0);
        if (!error) {
            window.crmCapabilities.contactInActivity = true;
            console.log(' Capability detected: Activities support contact linking');
        } else {
            console.warn('⚠️ Capability missing: activity.contact_id (Run migration add_contact_id_to_activities.sql)');
        }
    } catch(e) {}

    // Check edited_at in activities
    try {
        const { error } = await supabaseClient.from('activities').select('edited_at').limit(0);
        if (!error) {
            window.crmCapabilities.editTracking = true;
            console.log(' Capability detected: Activities support edit tracking');
        }
    } catch(e) {}
}

// ============================================
// Tab Navigation
// ============================================

function setupTabs() {
    const navSelect = document.getElementById('main-navigation');
    if (!navSelect) return;
    
    // Initial display based on default selection (or current state if preserved)
    const handleNavigation = (tabName) => {
        // Hide all tab contents
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.add('hidden');
        });
        
        // Show selected tab content
        const target = document.getElementById(`${tabName}-tab`);
        if (target) {
            target.classList.remove('hidden');
        } else {
            console.warn(`Tab content not found for: ${tabName}`);
        }
        
        // Load data for specific tabs
        if (tabName === 'customers') {
            displayCustomers();
        } else if (tabName === 'products') {
            displayProducts();
        } else if (tabName === 'suppliers') {
            filterSuppliers();
        } else if (tabName === 'supplier-orders') {
            loadSupplierOrders();
        } else if (tabName === 'history') {
            loadDealsHistory();
        } else if (tabName === 'activities') {
            loadActivities();
        } else if (tabName === 'contacts') {
            displayContacts();
        } else if (tabName === 'thisweek') {
            loadThisWeek();
        } else if (tabName === 'auditlog') {
            loadAuditLog();
        } else if (tabName === 'inventory') {
            loadInventory();
        } else if (tabName === 'reports') {
            loadReports();
        } else if (tabName === 'search') {
            document.getElementById('global-search-input')?.focus();
        } else if (tabName === 'notes') {
            displayNotes();
        }
        
        // Scroll to top
        window.scrollTo(0, 0);
    };
    
    navSelect.addEventListener('change', (e) => {
        handleNavigation(e.target.value);
        if (typeof syncCustomNavigation === 'function') {
            syncCustomNavigation();
        }
    });
    
    // Trigger initially for the default value
    handleNavigation(navSelect.value);
}

function navigateSection(direction) {
    const navSelect = document.getElementById('main-navigation');
    if (!navSelect) return;
    
    const currentIndex = navSelect.selectedIndex;
    const totalOptions = navSelect.options.length;
    let newIndex = currentIndex + direction;
    
    // Bounds check
    if (newIndex < 0) newIndex = 0;
    if (newIndex >= totalOptions) newIndex = totalOptions - 1;
    if (newIndex !== currentIndex) {
        navSelect.selectedIndex = newIndex;
        // Trigger change event to update UI
        navSelect.dispatchEvent(new Event('change'));
    }
}

// ============================================
// Custom Navigation (SVG Support)
// ============================================

function initCustomNavigation() {
    const trigger = document.getElementById('nav-trigger');
    const menu = document.getElementById('nav-menu');
    const container = document.getElementById('main-navigation-custom');
    const hiddenSelect = document.getElementById('main-navigation');
    
    if (!trigger || !menu || !container || !hiddenSelect) return;

    // Populate menu
    menu.innerHTML = NAV_SECTIONS.map(section => `
        <div class="custom-dropdown-item" data-value="${section.id}">
            ${section.icon}
            <span>${section.name}</span>
        </div>
    `).join('');

    // Toggle menu
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        container.classList.toggle('active');
    });

    // Handle selection
    menu.querySelectorAll('.custom-dropdown-item').forEach(item => {
        item.addEventListener('click', () => {
            const value = item.dataset.value;
            selectNavigationItem(value);
            container.classList.remove('active');
        });
    });

    // Close on click outside
    document.addEventListener('click', () => {
        container.classList.remove('active');
    });

    // Initial sync
    syncCustomNavigation();
}

function selectNavigationItem(value) {
    const hiddenSelect = document.getElementById('main-navigation');
    if (hiddenSelect) {
        hiddenSelect.value = value;
        hiddenSelect.dispatchEvent(new Event('change'));
    }
}

function syncCustomNavigation() {
    const hiddenSelect = document.getElementById('main-navigation');
    const triggerIcon = document.getElementById('nav-trigger-icon');
    const triggerText = document.getElementById('nav-trigger-text');
    const menu = document.getElementById('nav-menu');
    
    if (!hiddenSelect || !triggerIcon || !triggerText || !menu) return;

    const section = NAV_SECTIONS.find(s => s.id === hiddenSelect.value);
    if (section) {
        triggerIcon.innerHTML = section.icon;
        triggerText.textContent = section.name;
        
        // Highlight selected in menu
        menu.querySelectorAll('.custom-dropdown-item').forEach(item => {
            item.classList.toggle('selected', item.dataset.value === section.id);
        });
    }
}

// ============================================
// Data Loading Functions
// ============================================

async function loadProducts() {
    try {
        const { data, error } = await supabaseClient
            .from('products')
            .select('*')
            .eq('active', true)
            .order('category', { ascending: true })
            .order('sku', { ascending: true });
        
        if (error) throw error;
        
        if (data && data.length > 0) {
            hasShowInInventoryColumn = 'show_in_inventory' in data[0];
        }

        products = (data || []).map(p => {
            let category = p.category ? p.category.trim() : '';
            const productName = p.product_name ? p.product_name.trim() : '';
            
            if (!category && (productName.includes('מברשת') || (p.description && p.description.includes('מברשת')))) {
                category = 'מברשות';
            }
            if (category === 'אביזרים') {
                category = 'מוצרים נוספים';
            }
            
            let imageUrl = p.image_url;
            if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('data:')) {
                const cleanPath = imageUrl.startsWith('/') ? imageUrl.substring(1) : imageUrl;
                imageUrl = `https://anfialuminium.github.io/catalog/${cleanPath}`;
            }
            
            let showInInventory = true;
            if (p.show_in_inventory !== undefined && p.show_in_inventory !== null) {
                showInInventory = p.show_in_inventory;
            } else if (p.description && p.description.includes('[HIDE_IN_INVENTORY]')) {
                showInInventory = false;
            }
            
            return {
                ...p,
                category: category || 'אחר',
                image_url: imageUrl,
                show_in_inventory: showInInventory
            };
        });
        
        // --- Logical Sorting ---
        const categoryOrder = {
            'גלגלים': 10,
            'ידיות': 20,
            'מברשות': 30,
            'רשתות': 40,
            'מוצרים נוספים': 50
        };

        const getCategoryScore = (cat) => categoryOrder[cat] || 999;

        // Sort products globally by category score and then Name (Logical Order)
        products.sort((a, b) => {
            const catScoreA = getCategoryScore(a.category);
            const catScoreB = getCategoryScore(b.category);
            if (catScoreA !== catScoreB) return catScoreA - catScoreB;
            
            // Primary sort by Name (more logical for humans: 7000 < 7300 < 9000)
            const nameA = a.product_name || '';
            const nameB = b.product_name || '';
            
            const nameComp = nameA.localeCompare(nameB, 'he', { numeric: true, sensitivity: 'base' });
            if (nameComp !== 0) return nameComp;

            // Fallback to SKU
            const skuA = a.sku || '';
            const skuB = b.sku || '';
            return skuA.localeCompare(skuB, undefined, { numeric: true, sensitivity: 'base' });
        });

        globalCategories = [...new Set(products.map(p => p.category))];
        
        console.log(` Loaded ${products.length} products, ${globalCategories.length} categories in logical order`);
        
    } catch (error) {
        console.error('❌ Error loading products:', error);
        showAlert('שגיאה בטעינת מוצרים', 'error');
    }
}

async function loadCustomers() {
    try {
        // Try to load with primary contact (requires contacts table)
        let data, error;
        
        try {
            const result = await supabaseClient
                .from('customers')
                .select(`
                    *,
                    primary_contact:contacts!customers_primary_contact_id_fkey (
                        contact_id,
                        contact_name,
                        phone,
                        email,
                        role
                    )
                `)
                .order('business_name');
            
            data = result.data;
            error = result.error;
            
            // If there's an error (table doesn't exist), fallback to simple query
            if (error) {
                throw error;
            }
        } catch (joinError) {
            // Fallback: load without primary contact join
            console.log('ℹ️ Loading customers without contacts join (contacts table may not exist yet)');
            const result = await supabaseClient
                .from('customers')
                .select('*')
                .order('business_name');
            
            data = result.data;
            error = result.error;
        }
        
        if (error) throw error;
        
        customers = data || [];
        console.log(` Loaded ${customers.length} customers`);
        
        // Populate customer dropdown
        setupCustomerSearch();
        populateCityFilter();
        
    } catch (error) {
        console.error('❌ Error loading customers:', error);
        showAlert('שגיאה בטעינת לקוחות', 'error');
    }
}


function setupCustomerSearch() {
    const searchInput = document.getElementById('customer-search-input');
    const resultsContainer = document.getElementById('customer-search-results');
    const hiddenInput = document.getElementById('customer-select');
    
    if (!searchInput || !resultsContainer || !hiddenInput) return;
    
    // Handle input
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        if (query.length < 1) {
            resultsContainer.innerHTML = '';
            resultsContainer.classList.add('hidden');
            return;
        }
        
        const filtered = customers.filter(c => 
            c.active !== false && (
            c.business_name.toLowerCase().includes(query) || 
            (c.contact_name && c.contact_name.toLowerCase().includes(query)) ||
            (c.phone && c.phone.includes(query))
            )
        );
        
        resultsContainer.innerHTML = '';
        
        if (filtered.length === 0) {
            resultsContainer.innerHTML = '<div class="search-result-empty">לא נמצאו לקוחות</div>';
        } else {
            filtered.forEach(c => {
                const div = document.createElement('div');
                div.className = 'search-result-item';
                div.innerHTML = `
                    <div style="font-weight: 500;"><span class="sensitive-data">${fixBiDi(c.business_name)}</span></div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); display: flex; align-items: center; gap: 4px; flex-wrap: wrap;">
                        <span style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.CONTACT} ${c.contact_name ? `<span class="sensitive-data">${c.contact_name}</span>` : 'ללא איש קשר'}</span> 
                        ${c.phone ? `| <span class="sensitive-data">${c.phone}</span>` : ''}
                        ${c.city ? `| <span style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.LOCATION} <span class="sensitive-data">${c.city}</span></span>` : ''}
                    </div>
                `;
                div.onclick = () => {
                    selectCustomer(c);
                };
                resultsContainer.appendChild(div);
            });
        }
        
        resultsContainer.classList.remove('hidden');
    });
    
    // Handle blur (hide results)
    searchInput.addEventListener('blur', () => {
        setTimeout(() => {
            resultsContainer.classList.add('hidden');
        }, 200);
    });
    
    // Handle focus (show results if value exists or show recent)
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.length >= 1) {
             searchInput.dispatchEvent(new Event('input'));
        } else {
            // Show recent/all customers (limit to 10) - ONLY active
            const recent = customers.filter(c => c.active !== false).slice(0, 10);
            resultsContainer.innerHTML = '';
            recent.forEach(c => {
                const div = document.createElement('div');
                div.className = 'search-result-item';
                div.innerHTML = `
                    <div style="font-weight: 500;"><span class="sensitive-data">${fixBiDi(c.business_name)}</span></div>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); display: flex; align-items: center; gap: 4px; flex-wrap: wrap;">
                        <span style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.CONTACT} ${c.contact_name ? `<span class="sensitive-data">${c.contact_name}</span>` : 'ללא איש קשר'}</span> 
                        ${c.phone ? `| <span class="sensitive-data">${c.phone}</span>` : ''}
                        ${c.city ? `| <span style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.LOCATION} <span class="sensitive-data">${c.city}</span></span>` : ''}
                    </div>
                `;
                div.onclick = () => {
                    selectCustomer(c);
                };
                resultsContainer.appendChild(div);
            });
            resultsContainer.classList.remove('hidden');
        }
    });

    // Clear selection if input is cleared manually
    searchInput.addEventListener('change', () => {
         if (!searchInput.value) {
             hiddenInput.value = '';
         }
    });
}

function selectCustomer(customer) {
    const searchInput = document.getElementById('customer-search-input');
    const resultsContainer = document.getElementById('customer-search-results');
    const hiddenInput = document.getElementById('customer-select');
    
    if (!customer) return;
    
    hiddenInput.value = customer.customer_id;
    searchInput.value = customer.business_name;
    resultsContainer.classList.add('hidden');

    // Automatically select the customer's primary contact as default for the deal
    if (customer.primary_contact) {
        selectDealContact(customer.primary_contact);
    } else {
        // Clear previous selection if new customer has no primary contact
        const dealContactSelect = document.getElementById('deal-contact-select');
        const dealContactInput = document.getElementById('deal-contact-search-input');
        if (dealContactSelect) dealContactSelect.value = '';
        if (dealContactInput) dealContactInput.value = '';
    }

    // Optionally suggest other contacts for this customer
    if (customer.customer_id) {
        suggestCustomerContacts(customer.customer_id);
    }
}

function suggestCustomerContacts(customerId) {
    const contactSearchInput = document.getElementById('deal-contact-search-input');
    const contactResults = document.getElementById('deal-contact-search-results');
    
    if (!contactSearchInput || !contactResults) return;

    // Show top 5 contacts for this customer on focus if empty
    contactSearchInput.addEventListener('focus', async function onFocusOnce() {
        if (contactSearchInput.value === '') {
             try {
                 const { data: results } = await supabaseClient
                    .from('contacts')
                    .select('*')
                    .eq('customer_id', customerId)
                    .limit(5);
                
                if (results && results.length > 0) {
                    contactResults.innerHTML = '<div style="padding: 5px 10px; font-size: 0.8rem; color: var(--text-tertiary); border-bottom: 1px solid var(--border-color);">אנשי קשר של הלקוח:</div>';
                    results.forEach(c => {
                        const div = document.createElement('div');
                        div.className = 'search-result-item';
                        div.innerHTML = `
                            <div style="font-weight: 500;"><span class="sensitive-data">${fixBiDi(c.contact_name)}</span></div>
                            <div style="font-size: 0.85rem; color: var(--text-secondary);">
                                ${c.phone ? `<span class="sensitive-data">${c.phone}</span>` : ''} ${c.role ? `| ${c.role}` : ''}
                            </div>
                        `;
                        div.onclick = () => {
                            selectDealContact(c);
                        };
                        contactResults.appendChild(div);
                    });
                    contactResults.classList.remove('hidden');
                }
             } catch(e) {}
        }
    }, { once: true });
}

function setupDealContactSearch() {
    const searchInput = document.getElementById('deal-contact-search-input');
    const resultsContainer = document.getElementById('deal-contact-search-results');
    const hiddenInput = document.getElementById('deal-contact-select');
    
    if (!searchInput || !resultsContainer || !hiddenInput) return;
    
    // Handle input
    searchInput.addEventListener('input', async (e) => {
        const query = e.target.value.toLowerCase();
        
        if (query.length < 1) {
            resultsContainer.innerHTML = '';
            resultsContainer.classList.add('hidden');
            return;
        }
        
        // Show loading indicator
        resultsContainer.innerHTML = '<div class="spinner-small" style="padding: 10px; text-align: center;">🔍 מחפש...</div>';
        resultsContainer.classList.remove('hidden');

        try {
            // Search in DB - across all contacts
            // Try with join first
            let { data: results, error } = await supabaseClient
                .from('contacts')
                .select('*, customers(business_name)')
                .or(`contact_name.ilike.%${query}%,phone.ilike.%${query}%,email.ilike.%${query}%`)
                .limit(10);
            
            // If join fails (e.g. no FK), try simple search
            if (error) {
                console.warn('Contact search with join failed, trying simple search:', error);
                const { data: simpleResults, error: simpleError } = await supabaseClient
                    .from('contacts')
                    .select('*')
                    .or(`contact_name.ilike.%${query}%,phone.ilike.%${query}%,email.ilike.%${query}%`)
                    .limit(10);
                
                if (simpleError) throw simpleError;
                results = simpleResults;
            }

            resultsContainer.innerHTML = '';
            
            if (!results || results.length === 0) {
                resultsContainer.innerHTML = '<div class="search-result-empty">לא נמצאו אנשי קשר</div>';
            } else {
                results.forEach(c => {
                    const div = document.createElement('div');
                    div.className = 'search-result-item';
                    const businessName = c.customers?.business_name || 'ללא לקוח';
                    div.innerHTML = `
                        <div style="font-weight: 500;"><span class="sensitive-data">${fixBiDi(c.contact_name)}</span></div>
                        <div style="font-size: 0.85rem; color: var(--text-secondary); display: flex; align-items: center; gap: 4px; flex-wrap: wrap;">
                            <span style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.CONTACT} ${businessName !== 'ללא לקוח' ? `<span class="sensitive-data">${businessName}</span>` : 'ללא לקוח'}</span> 
                            ${c.phone ? `| <span class="sensitive-data">${c.phone}</span>` : ''}
                            ${c.role ? `| ${c.role}` : ''}
                        </div>
                    `;
                    div.onclick = () => {
                        selectDealContact(c);
                    };
                    resultsContainer.appendChild(div);
                });
            }
        } catch (error) {
            console.error('Error searching contacts:', error);
            const errorMsg = error.message || (typeof error === 'object' ? JSON.stringify(error) : String(error));
            resultsContainer.innerHTML = `<div class="search-result-empty">שגיאה בחיפוש: ${errorMsg.slice(0, 50)}...</div>`;
        }
    });
    
    // Handle blur
    searchInput.addEventListener('blur', () => {
        setTimeout(() => {
            resultsContainer.classList.add('hidden');
        }, 200);
    });
    
    // Handle focus
    searchInput.addEventListener('focus', () => {
        if (searchInput.value.length >= 1) {
             searchInput.dispatchEvent(new Event('input'));
        }
    });
}

function selectDealContact(contact) {
    const searchInput = document.getElementById('deal-contact-search-input');
    const resultsContainer = document.getElementById('deal-contact-search-results');
    const hiddenInput = document.getElementById('deal-contact-select');
    
    if (!contact) return;
    
    hiddenInput.value = contact.contact_id;
    searchInput.value = contact.contact_name;
    resultsContainer.classList.add('hidden');
}

// ============================================
// Deal Items Management
// ============================================

function addDealItem() {
    if (products.length === 0) {
        showAlert('אנא טען מוצרים תחילה', 'warning');
        return;
    }
    
    const itemId = `item-${itemCounter++}`;
    const item = {
        id: itemId,
        product_id: '',
        quantity: '',
        unit_price: '',
        color: '',
        size: '',
        requires_color: false,
        requires_size: false,
        is_fin_brush: false,
        is_roll: false,
        is_carton: false,
        notes: ''
    };
    
    dealItems.push(item);
    renderDealItems();
    updateEmptyState();
}

function renderDealItems() {
    const tbody = document.getElementById('items-tbody');
    tbody.innerHTML = '';
    
    // Check if any product in the deal is NOT a wheel (thus might need color)
    const hasAnyColor = dealItems.some(item => {
        const prod = products.find(p => p.product_id === item.product_id);
        if (!prod) return true;
        const isWheel = (prod.category === 'גלגלים' || prod.product_name.includes('גלגל'));
        const isElectricLock = (prod.product_name && prod.product_name.includes('מנעול חשמלי'));
        return !isWheel && !isElectricLock;
    });

    const colorCol = document.getElementById('deal-color-col');
    const colorHead = document.getElementById('deal-color-head');
    if (colorCol) colorCol.style.display = hasAnyColor ? '' : 'none';
    if (colorHead) colorHead.style.display = hasAnyColor ? '' : 'none';
    
    dealItems.forEach((item, index) => {
        const row = createItemRow(item, index, hasAnyColor);
        tbody.appendChild(row);
    });
    
    calculateTotal();
}

function autoResizeDealNotes(textarea) {
    if (!textarea) return;
    textarea.style.height = '42px';
    if (textarea.scrollHeight > 44) {
        textarea.style.height = `${textarea.scrollHeight}px`;
    }
}

function createItemRow(item, index, hasAnyColor = true) {
    const fragment = document.createDocumentFragment();
    const colCount = hasAnyColor ? 8 : 7;

    // Find the full product object once for checks
    const product = products.find(p => p.product_id === item.product_id);
    const isWheel = product && (product.category === 'גלגלים' || product.product_name.includes('גלגל'));
    const isBrushRow = product && (
        (product.category && product.category.includes('מברשות')) ||
        (product.product_name && product.product_name.includes('מברשת'))
    );
    const canHaveFin = isBrushRow && !product.product_name.includes('אינסרט') && !product.product_name.includes('הדבקה');
    const isMeshRow = isMeshProduct(product);
    const isRollableMesh = isMeshRow && !product.product_name.includes('גלילה');

    // ============================================
    // Top Strip Row: Category Pills + Row Options
    // ============================================
    const stripTr = document.createElement('tr');
    stripTr.className = 'item-strip-row';

    const stripTd = document.createElement('td');
    stripTd.colSpan = colCount;

    const stripBar = document.createElement('div');
    stripBar.className = 'item-strip-bar';

    const stripCategories = document.createElement('div');
    stripCategories.className = 'item-strip-categories';

    const itemIndexBadge = document.createElement('span');
    itemIndexBadge.className = 'item-index-badge';
    itemIndexBadge.textContent = `פריט ${index + 1}:`;
    stripCategories.appendChild(itemIndexBadge);

    const pillsContainer = document.createElement('div');
    pillsContainer.className = 'category-pills';

    const currentProduct = products.find(p => p.product_id === item.product_id);
    let activeCategory = currentProduct ? (currentProduct.category || 'אחר') : '';

    // Product Dropdown (declared early so category pills can update it)
    const productSelect = document.createElement('select');
    productSelect.className = 'form-select';

    function updateProductList() {
        productSelect.innerHTML = '<option value="">-- בחר מוצר --</option>';

        const filteredProducts = products.filter(p => {
            const cat = p.category || 'אחר';
            return !activeCategory || cat === activeCategory;
        });

        filteredProducts.forEach(p => {
            const option = document.createElement('option');
            option.value = p.product_id;
            option.textContent = p.product_name;
            option.dataset.price = p.price || 0;
            option.dataset.requiresColor = p.requires_color;
            option.dataset.requiresSize = p.requires_size;

            if (p.product_id === item.product_id) {
                option.selected = true;
            }
            productSelect.appendChild(option);
        });
    }

    globalCategories.forEach(cat => {
        const pill = document.createElement('div');
        pill.className = `category-pill ${activeCategory === cat ? 'active' : ''}`;
        pill.textContent = cat;
        pill.onclick = (e) => {
            e.stopPropagation();
            // Toggle active pill
            pillsContainer.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeCategory = cat;
            updateProductList();
        };
        pillsContainer.appendChild(pill);
    });

    stripCategories.appendChild(pillsContainer);
    stripBar.appendChild(stripCategories);

    // Optional row-level controls placed cleanly in top strip so inputs stay aligned
    const stripMeta = document.createElement('div');
    stripMeta.className = 'item-strip-meta';

    if (canHaveFin) {
        const finLabel = document.createElement('label');
        finLabel.className = 'item-strip-option';
        finLabel.htmlFor = `fin-brush-${item.id}`;

        const finCheckbox = document.createElement('input');
        finCheckbox.type = 'checkbox';
        finCheckbox.id = `fin-brush-${item.id}`;
        finCheckbox.checked = !!item.is_fin_brush;
        finCheckbox.addEventListener('change', (e) => {
            item.is_fin_brush = e.target.checked;
        });

        const finText = document.createElement('span');
        finText.textContent = 'מברשת סנפיר';

        finLabel.appendChild(finCheckbox);
        finLabel.appendChild(finText);
        stripMeta.appendChild(finLabel);
    }

    if (isRollableMesh) {
        const rollLabel = document.createElement('label');
        rollLabel.className = 'item-strip-option item-strip-option-primary';
        rollLabel.htmlFor = `roll-mesh-${item.id}`;

        const rollCheckbox = document.createElement('input');
        rollCheckbox.type = 'checkbox';
        rollCheckbox.id = `roll-mesh-${item.id}`;
        rollCheckbox.checked = !!item.is_roll;
        rollCheckbox.addEventListener('change', (e) => {
            item.is_roll = e.target.checked;
            if (item.is_roll) {
                item.length = 30;
            } else {
                item.length = 1;
            }
            renderDealItems();
        });

        const rollText = document.createElement('span');
        rollText.textContent = 'גליל (30 מטר)';

        rollLabel.appendChild(rollCheckbox);
        rollLabel.appendChild(rollText);
        stripMeta.appendChild(rollLabel);
    }

    if (isBrushRow) {
        const perMeterNote = document.createElement('span');
        perMeterNote.className = 'item-strip-badge';
        perMeterNote.textContent = 'מחיר לקרטון';
        stripMeta.appendChild(perMeterNote);
    }

    if (stripMeta.childNodes.length > 0) {
        stripBar.appendChild(stripMeta);
    }

    stripTd.appendChild(stripBar);
    stripTr.appendChild(stripTd);

    // ============================================
    // Main Input Row: Uniform Height & Alignment
    // ============================================
    const tr = document.createElement('tr');
    tr.className = 'item-row';
    tr.id = item.id;

    // Product Cell
    const productCell = document.createElement('td');
    updateProductList();

    productSelect.addEventListener('change', (e) => {
        const selectedOption = e.target.options[e.target.selectedIndex];
        item.product_id = e.target.value;
        if (selectedOption && e.target.value) {
            const prod = products.find(p => p.product_id === e.target.value);
            const isWheelProd = prod && (prod.category === 'גלגלים' || prod.product_name.includes('גלגל'));
            item.unit_price = parseFloat(selectedOption.dataset.price) || 0;
            item.requires_color = (selectedOption.dataset.requiresColor === 'true') && !isWheelProd;
            item.requires_size = selectedOption.dataset.requiresSize === 'true';
        } else {
            item.unit_price = 0;
            item.requires_color = false;
            item.requires_size = false;
        }
        item.is_fin_brush = false;
        renderDealItems();
    });

    productCell.appendChild(productSelect);

    // Quantity Stepper
    const quantityCell = document.createElement('td');
    const qtyStepper = document.createElement('div');
    qtyStepper.className = 'stepper-container';

    const qtyMinus = document.createElement('button');
    qtyMinus.className = 'stepper-btn';
    qtyMinus.textContent = '-';
    qtyMinus.type = 'button';

    const quantityInput = document.createElement('input');
    quantityInput.type = 'text';
    quantityInput.inputMode = 'decimal';
    quantityInput.className = 'stepper-input qty-stepper-input';
    quantityInput.value = item.quantity;
    quantityInput.min = '0';
    quantityInput.step = '1';
    quantityInput.dir = 'ltr';

    const qtyPlus = document.createElement('button');
    qtyPlus.className = 'stepper-btn';
    qtyPlus.textContent = '+';
    qtyPlus.type = 'button';

    qtyMinus.addEventListener('click', () => {
        const val = Math.max(0, (parseFloat(quantityInput.value) || 0) - 1);
        quantityInput.value = val;
        quantityInput.dispatchEvent(new Event('input'));
    });

    qtyPlus.addEventListener('click', () => {
        const val = (parseFloat(quantityInput.value) || 0) + 1;
        quantityInput.value = val;
        quantityInput.dispatchEvent(new Event('input'));
    });

    quantityInput.addEventListener('input', (e) => {
        item.quantity = parseFloat(e.target.value) || 0;

        // Update size display if it's a mesh roll
        if (isMeshRow && item.is_roll) {
            const rollSpan = tr.querySelector('.mesh-roll-length-text');
            if (rollSpan) {
                rollSpan.textContent = `אורך: ${(30 * item.quantity).toFixed(1)}מ' (גליל)`;
            } else {
                const sizeDisplay = quantityInput.closest('tr').cells[4];
                if (sizeDisplay) {
                    sizeDisplay.textContent = `${(30 * item.quantity).toFixed(2)} מ' (גליל)`;
                    sizeDisplay.style.fontWeight = '600';
                    sizeDisplay.style.color = 'var(--primary-color)';
                }
            }
        }

        updateRowTotal();
        calculateTotal();
    });

    qtyStepper.appendChild(qtyMinus);
    qtyStepper.appendChild(quantityInput);
    qtyStepper.appendChild(qtyPlus);
    quantityCell.appendChild(qtyStepper);

    // Brushes are always sold/tracked strictly by the carton, no checkbox needed

    // Unit Price Stepper
    const isBrushProduct = isBrushRow;
    const priceStep = isBrushProduct ? 0.01 : 1;

    const priceCell = document.createElement('td');
    const priceStepper = document.createElement('div');
    priceStepper.className = 'stepper-container';

    const priceMinus = document.createElement('button');
    priceMinus.className = 'stepper-btn';
    priceMinus.textContent = '-';
    priceMinus.type = 'button';

    const priceInput = document.createElement('input');
    priceInput.type = 'text';
    priceInput.inputMode = 'decimal';
    priceInput.className = 'stepper-input price-stepper-input';
    priceInput.value = item.unit_price;

    // Auto-Verify Price for Pull Handles (Fail-Safe)
    if (product && (product.product_name || '').includes('ידית משיכה')) {
        const autoPrice = getPullHandlePrice(product, item.size, item.color);
        if (autoPrice !== null) {
            item.unit_price = autoPrice;
            priceInput.value = autoPrice;
        }
    }

    priceInput.min = '0';
    priceInput.step = '0.01';
    priceInput.dir = 'ltr';

    const pricePlus = document.createElement('button');
    pricePlus.className = 'stepper-btn';
    pricePlus.textContent = '+';
    pricePlus.type = 'button';

    priceMinus.addEventListener('click', () => {
        const val = Math.max(0, (parseFloat(priceInput.value) || 0) - priceStep);
        priceInput.value = isBrushProduct ? val.toFixed(2) : Math.round(val);
        priceInput.dispatchEvent(new Event('input'));
    });

    pricePlus.addEventListener('click', () => {
        const val = (parseFloat(priceInput.value) || 0) + priceStep;
        priceInput.value = isBrushProduct ? val.toFixed(2) : Math.round(val);
        priceInput.dispatchEvent(new Event('input'));
    });

    priceInput.addEventListener('input', (e) => {
        item.unit_price = parseFloat(e.target.value) || 0;
        updateRowTotal();
        calculateTotal();
    });

    const shekelIcon = document.createElement('span');
    shekelIcon.className = 'stepper-currency';
    shekelIcon.textContent = '₪';

    priceStepper.appendChild(priceMinus);
    priceStepper.appendChild(shekelIcon);
    priceStepper.appendChild(priceInput);
    priceStepper.appendChild(pricePlus);
    priceCell.appendChild(priceStepper);

    // Color
    const isElectricLock = product && product.product_name && product.product_name.includes('מנעול חשמלי');
    const colorCell = document.createElement('td');
    if (item.requires_color && !isWheel && !isElectricLock) {
        const isBrush = isBrushRow;
        const isPullHandle = product && product.product_name.includes('ידית משיכה');
        const isMesh = isMeshRow;

        if (isBrush || isPullHandle || isMesh) {
            const colorSelect = document.createElement('select');
            colorSelect.className = 'form-select';

            let colors = [];
            if (isBrush) colors = ['שחור', 'לבן'];
            else if (isPullHandle) colors = ['נירוסטה', 'שחור'];
            else if (isMesh) colors = ['שחור', 'אפור'];

            colorSelect.innerHTML = '<option value="">צבע</option>';
            colors.forEach(color => {
                const option = document.createElement('option');
                option.value = color;
                option.textContent = color;
                if (item.color === color) option.selected = true;
                colorSelect.appendChild(option);
            });

            colorSelect.addEventListener('change', (e) => {
                item.color = e.target.value;
            });
            colorCell.appendChild(colorSelect);
        } else {
            const colorInput = document.createElement('input');
            colorInput.type = 'text';
            colorInput.className = 'form-input';
            colorInput.value = item.color || '';
            colorInput.placeholder = 'צבע';
            colorInput.addEventListener('input', (e) => {
                item.color = e.target.value;
            });
            colorCell.appendChild(colorInput);
        }
    } else {
        const dash = document.createElement('div');
        dash.className = 'item-empty-dash';
        dash.textContent = '-';
        colorCell.appendChild(dash);
    }

    // Size
    const sizeCell = document.createElement('td');
    if (item.requires_size) {
        const isBrush = isBrushRow;
        const isMesh = isMeshRow;
        const isPullHandle = product && product.product_name.includes('ידית משיכה');

        if (isBrush) {
            const sizeSelect = document.createElement('select');
            sizeSelect.className = 'form-select';

            let sizes = ['רגיל', '12', '15', '20'];
            if (product && product.product_name && product.product_name.includes('הדבקה')) {
                sizes = ['5 מטר', '200 מטר'];
            }

            if (!item.size) {
                const defaultOption = document.createElement('option');
                defaultOption.value = '';
                defaultOption.textContent = 'בחר';
                sizeSelect.appendChild(defaultOption);
            }

            sizes.forEach(size => {
                const option = document.createElement('option');
                option.value = size;
                option.textContent = size;
                if (item.size === size) option.selected = true;
                sizeSelect.appendChild(option);
            });

            sizeSelect.addEventListener('change', (e) => {
                item.size = e.target.value;
                renderDealItems();
            });
            sizeCell.appendChild(sizeSelect);
        } else if (isPullHandle) {
            const sizeSelect = document.createElement('select');
            sizeSelect.className = 'form-select';
            const sizes = ['35/50', '50/70', '70/100', '90/120'];
            sizeSelect.innerHTML = '<option value="">בחר</option>';
            sizes.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s;
                opt.textContent = s;
                if (item.size === s) opt.selected = true;
                sizeSelect.appendChild(opt);
            });
            sizeSelect.addEventListener('change', (e) => {
                item.size = e.target.value;
                renderDealItems();
            });
            sizeCell.appendChild(sizeSelect);
        } else if (isMesh) {
            // Mesh width AND length
            const meshContainer = document.createElement('div');
            meshContainer.className = 'mesh-size-stack';

            // Width Select
            const widthSelect = document.createElement('select');
            widthSelect.className = 'form-select';
            const screenWidths = ['0.50', '0.60', '0.70', '0.80', '0.90', '1.00', '1.10', '1.20', '1.50', '1.80', '2.00', '2.50'];

            widthSelect.innerHTML = '<option value="">רוחב</option>';
            widthSelect.dir = 'rtl';
            screenWidths.forEach(w => {
                const opt = document.createElement('option');
                opt.value = w;
                opt.textContent = w;
                if (item.size === w) opt.selected = true;
                widthSelect.appendChild(opt);
            });
            widthSelect.addEventListener('change', (e) => {
                item.size = e.target.value;
                renderDealItems();
            });

            // Length Display/Input
            const lengthDiv = document.createElement('div');
            if (item.is_roll) {
                lengthDiv.innerHTML = `<span class="mesh-roll-length-text" style="font-size: 0.78rem; font-weight: 700; color: var(--primary-color);">אורך: ${(30 * item.quantity).toFixed(1)}מ' (גליל)</span>`;
            } else {
                const lengthInput = document.createElement('input');
                lengthInput.type = 'text';
                lengthInput.inputMode = 'decimal';
                lengthInput.className = 'form-input';
                lengthInput.value = item.length || 1;
                lengthInput.placeholder = "אורך (מ')";
                lengthInput.step = '0.1';
                lengthInput.dir = 'rtl';
                lengthInput.addEventListener('input', (e) => {
                    item.length = parseFloat(e.target.value) || 0;
                    calculateTotal();
                });
                lengthInput.addEventListener('change', () => renderDealItems());
                lengthDiv.appendChild(lengthInput);
            }

            meshContainer.appendChild(widthSelect);
            meshContainer.appendChild(lengthDiv);
            sizeCell.appendChild(meshContainer);
        } else {
            const sizeInput = document.createElement('input');
            sizeInput.type = 'text';
            sizeInput.className = 'form-input';
            sizeInput.dir = 'rtl';
            sizeInput.value = item.size || '';
            sizeInput.placeholder = 'מידה';
            sizeInput.addEventListener('input', (e) => {
                item.size = e.target.value;
                updateRowTotal();
                calculateTotal();
            });
            sizeInput.addEventListener('change', () => {
                renderDealItems();
            });
            sizeCell.appendChild(sizeInput);
        }
    } else {
        const dash = document.createElement('div');
        dash.className = 'item-empty-dash';
        dash.textContent = '-';
        sizeCell.appendChild(dash);
    }

    // Notes
    const notesCell = document.createElement('td');
    const notesInput = document.createElement('textarea');
    notesInput.className = 'form-input item-notes-input';
    notesInput.rows = 1;
    notesInput.dataset.itemId = item.id;
    notesInput.placeholder = 'הערה לפריט...';
    notesInput.value = item.notes || '';
    notesInput.addEventListener('input', (e) => {
        item.notes = e.target.value;
        autoResizeDealNotes(e.target);
    });
    notesCell.appendChild(notesInput);
    if (item.notes) {
        requestAnimationFrame(() => autoResizeDealNotes(notesInput));
    }

    // Total
    const totalCell = document.createElement('td');
    const totalValueEl = document.createElement('div');
    totalValueEl.className = 'item-total-value';
    totalCell.appendChild(totalValueEl);

    const updateRowTotal = () => {
        let quantityMultiplier = 1;

        if (product && isMeshProduct(product)) {
            if (item.is_roll) {
                quantityMultiplier = 30;
            } else {
                const lengthVal = parseFloat(item.length);
                if (!isNaN(lengthVal) && lengthVal > 0) {
                    quantityMultiplier = lengthVal;
                }
            }
        }

        const total = (parseFloat(item.quantity) || 0) * quantityMultiplier * (parseFloat(item.unit_price) || 0);
        totalValueEl.textContent = `₪${total.toFixed(2)}`;
    };

    updateRowTotal();

    // Actions
    const actionsCell = document.createElement('td');
    const actionsWrapper = document.createElement('div');
    actionsWrapper.className = 'item-actions-wrapper';

    const duplicateBtn = document.createElement('button');
    duplicateBtn.type = 'button';
    duplicateBtn.className = 'btn btn-secondary btn-icon';
    duplicateBtn.innerHTML = APP_ICONS.COPY;
    duplicateBtn.title = 'שכפל פריט';
    duplicateBtn.setAttribute('aria-label', 'שכפל פריט');
    duplicateBtn.addEventListener('click', () => {
        duplicateDealItem(index);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-danger btn-icon';
    deleteBtn.innerHTML = APP_ICONS.TRASH;
    deleteBtn.title = 'מחק פריט';
    deleteBtn.setAttribute('aria-label', 'מחק פריט');
    deleteBtn.addEventListener('click', () => {
        removeDealItem(index);
    });

    actionsWrapper.appendChild(duplicateBtn);
    actionsWrapper.appendChild(deleteBtn);
    actionsCell.appendChild(actionsWrapper);

    tr.appendChild(productCell);
    tr.appendChild(quantityCell);
    tr.appendChild(priceCell);
    if (hasAnyColor) {
        tr.appendChild(colorCell);
    }
    tr.appendChild(sizeCell);
    tr.appendChild(notesCell);
    tr.appendChild(totalCell);
    tr.appendChild(actionsCell);

    fragment.appendChild(stripTr);
    fragment.appendChild(tr);

    return fragment;
}

function duplicateDealItem(index) {
    const sourceItem = dealItems[index];
    if (!sourceItem) return;

    const notesEl = document.querySelector(`.item-notes-input[data-item-id="${sourceItem.id}"]`);
    if (notesEl) {
        sourceItem.notes = notesEl.value;
    }

    const duplicatedItem = {
        ...sourceItem,
        id: `item-${itemCounter++}`
    };

    dealItems.splice(index + 1, 0, duplicatedItem);
    renderDealItems();
    updateEmptyState();
}

function removeDealItem(index) {
    dealItems.splice(index, 1);
    renderDealItems();
    updateEmptyState();
}

function updateEmptyState() {
    const emptyState = document.getElementById('empty-state');
    const table = document.getElementById('items-table');
    
    if (dealItems.length === 0) {
        emptyState.classList.remove('hidden');
        table.classList.add('hidden');
    } else {
        emptyState.classList.add('hidden');
        table.classList.remove('hidden');
    }
}

function isMeshProduct(product) {
    if (!product) return false;
    const name = (product.product_name || '').toLowerCase();
    const category = (product.category || '').toLowerCase();
    
    // Exclude brushes (since 'מברשת' contains 'רשת')
    if (name.includes('מברשת') || category.includes('מברשות')) return false;
    
    return name.includes('רשת') || category.includes('רשת');
}

function getBrushCartonMultiplier(product, size, isFin) {
    if (!product) return 1;
    const name = product.product_name || '';
    
    if (isFin) {
        if (name.includes('צר נמוך')) return 2000;
        if (name.includes('רחב נמוך')) return 1800;
        if (name.includes('צר גבוה')) return 1600;
        if (name.includes('רחב גבוה')) return 1400;
        return 1500;
    }
    
    if (name.includes('צר נמוך')) return 1500;
    if (name.includes('רחב נמוך')) return 1500;
    if (name.includes('צר גבוה')) {
        if (size === '12') return 1000;
        if (size === '15') return 800;
        if (size === '20') return 600;
        return 1000;
    }
    if (name.includes('רחב גבוה')) {
        if (size === '12') return 800;
        if (size === '15') return 600;
        if (size === '20') return 400;
        return 800;
    }
    if (name.includes('אינסרט')) return 300;
    if (name.includes('הדבקה')) {
        if (size === '200 מטר') return 800;
        return 100;
    }
    return 1;
}

// ============================================
// Calculations
// ============================================

function calculateTotal() {
    const subtotal = dealItems.reduce((sum, item) => {
        const product = products.find(p => p.product_id == item.product_id);
        
        // Auto-Verify Price for Pull Handles (Fail-Safe)
        if (product && (product.product_name || '').includes('ידית משיכה')) {
            const autoPrice = getPullHandlePrice(product, item.size, item.color);
            if (autoPrice !== null) {
                item.unit_price = autoPrice;
            }
        }

        let quantityMultiplier = 1;
        
        if (product && isMeshProduct(product)) {
            if (item.is_roll) {
                quantityMultiplier = 30;
            } else {
                const lengthVal = parseFloat(item.length);
                if (!isNaN(lengthVal) && lengthVal > 0) {
                    quantityMultiplier = lengthVal;
                }
            }
        }
        
        return sum + (item.quantity * quantityMultiplier * item.unit_price);
    }, 0);
    
    const discountPercentage = parseFloat(document.getElementById('discount-percentage').value) || 0;
    const discountAmount = subtotal * (discountPercentage / 100);
    const finalTotal = subtotal - discountAmount;
    
    document.getElementById('subtotal').textContent = `₪${subtotal.toFixed(2)}`;
    document.getElementById('discount-amount').textContent = `₪${discountAmount.toFixed(2)}`;
    document.getElementById('final-total').textContent = `₪${finalTotal.toFixed(2)}`;
}


// ============================================
// Save Deal
// ============================================

async function saveDeal(status = null) {
    try {
        // Check if we're editing an existing deal
        const editDealId = document.getElementById('deals-tab').dataset.editDealId;
        
        // Validation
        const customerId = document.getElementById('customer-select').value;
        if (!customerId) {
            showAlert('אנא בחר לקוח', 'warning');
            return null;
        }
        
        if (dealItems.length === 0) {
            showAlert('אנא הוסף לפחות מוצר אחד', 'warning');
            return null;
        }
        
        // Validate required fields for each item
        for (const item of dealItems) {
            if (!item.product_id) {
                showAlert('אנא בחר מוצר לכל השורות', 'warning');
                return null;
            }
            
            if (item.requires_color && !item.color) {
                showAlert('אנא הזן צבע למוצרים הדורשים זאת', 'warning');
                return null;
            }
            
            if (item.requires_size && !item.size) {
                showAlert('אנא הזן מידה למוצרים הדורשים זאת', 'warning');
                return null;
            }
        }
        
        const dealStatus = status || document.getElementById('deal-status').value;
        const dealNotes = document.getElementById('deal-notes').value;
        const paymentTerms = document.getElementById('deal-payment-terms-new').value;
        
        // Final sync of item notes from DOM just in case
        document.querySelectorAll('.item-notes-input').forEach(textarea => {
            const itemId = textarea.dataset.itemId;
            const item = dealItems.find(i => i.id === itemId);
            if (item) item.notes = textarea.value;
        });
        const discountPercentage = parseFloat(document.getElementById('discount-percentage').value) || 0;
        
        console.log('💾 Saving deal:', { editDealId, dealStatus, customerId });
        
        const subtotal = dealItems.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);
        const discountAmount = subtotal * (discountPercentage / 100);
        const finalAmount = subtotal - discountAmount;
        
        if (editDealId) {
            // Get old items BEFORE deleting them for audit log
            const { data: oldItems } = await supabaseClient
                .from('deal_items')
                .select(`
                    *,
                    products (product_name)
                `)
                .eq('deal_id', editDealId);
            
            // Get old deal data for comparison
            const { data: oldDealData } = await supabaseClient
                .from('deals')
                .select('*')
                .eq('deal_id', editDealId)
                .single();
            
            // Update existing deal
            const { data: updatedDeal, error: dealError } = await supabaseClient
                .from('deals')
                .update({
                    customer_id: customerId,
                    contact_id: document.getElementById('deal-contact-select').value || null,
                    deal_status: dealStatus,
                    total_amount: subtotal,
                    discount_percentage: discountPercentage,
                    discount_amount: discountAmount,
                    final_amount: finalAmount,
                    notes: dealNotes,
                    payment_terms: paymentTerms,
                    closed_at: dealStatus === 'זכייה' || dealStatus === 'הפסד' ? new Date().toISOString() : null
                })
                .eq('deal_id', editDealId)
                .select();
            
            console.log('🔄 Update result:', { updatedDeal, dealError });

            if (dealError) throw dealError;
            
            if (!updatedDeal || updatedDeal.length === 0) {
                throw new Error('העסקה לא נמצאה או שלא ניתן לעדכן אותה (אולי נמחקה?)');
            }
            
            // Delete existing items
            const { error: deleteError } = await supabaseClient
                .from('deal_items')
                .delete()
                .eq('deal_id', editDealId);
            
            if (deleteError) throw deleteError;
            
            // Insert updated items
            const itemsToInsert = dealItems.map(item => ({
                deal_id: editDealId,
                product_id: item.product_id,
                quantity: item.quantity,
                unit_price: item.unit_price,
                color: item.color || null,
                size: item.size || null,
                is_fin_brush: !!item.is_fin_brush,
                is_roll: !!item.is_roll,
                is_carton: !!item.is_carton,
                notes: item.notes || null
            }));
            
            const { error: itemsError } = await supabaseClient
                .from('deal_items')
                .insert(itemsToInsert);
            
            if (itemsError) throw itemsError;
            
            // Automated Stock Update: If status JUST changed to "זכייה", decrement stock
            if (dealStatus === 'זכייה' && oldDealData.deal_status !== 'זכייה') {
                for (const item of dealItems) {
                    const variation = (item.color || item.size) ? `${item.color || ''} ${item.size || ''}`.trim() : 'כללי';
                    await updateInventoryStock(item.product_id, variation, -item.quantity, 'sale', editDealId, `זכייה בעסקה #${editDealId.slice(0,6)}`);
                }
            }
            
            // Build detailed change description for audit log
            const customerName = customers.find(c => c.customer_id === customerId)?.business_name || 'לקוח';
            const changes = [];
            
            // Compare deal-level changes
            if (oldDealData) {
                if (oldDealData.deal_status !== dealStatus) {
                    changes.push(`סטטוס: ${oldDealData.deal_status} ← ${dealStatus}`);
                }
                if (Math.abs((oldDealData.final_amount || 0) - finalAmount) > 0.01) {
                    changes.push(`סכום: ₪${(oldDealData.final_amount || 0).toFixed(0)} ← ₪${finalAmount.toFixed(0)}`);
                }
                if (Math.abs((oldDealData.discount_percentage || 0) - discountPercentage) > 0.01) {
                    changes.push(`הנחה: ${oldDealData.discount_percentage || 0}% ← ${discountPercentage}%`);
                }
            }
            
            // Compare items changes
            const oldItemsMap = {};
            (oldItems || []).forEach(item => {
                const key = item.product_id;
                oldItemsMap[key] = item;
            });
            
            const newItemsMap = {};
            dealItems.forEach(item => {
                const key = item.product_id;
                newItemsMap[key] = item;
            });
            
            // Find added, removed, and modified items
            const itemChanges = [];
            
            // Check for removed items
            Object.keys(oldItemsMap).forEach(productId => {
                if (!newItemsMap[productId]) {
                    const oldItem = oldItemsMap[productId];
                    const productName = oldItem.products?.product_name || 'מוצר';
                    itemChanges.push(`[הסרה]: ${productName} (${oldItem.quantity} יח' ב-₪${oldItem.unit_price})`);
                }
            });
            
            // Check for added items
            Object.keys(newItemsMap).forEach(productId => {
                if (!oldItemsMap[productId]) {
                    const newItem = newItemsMap[productId];
                    const product = products.find(p => p.product_id === productId);
                    const productName = product?.product_name || 'מוצר';
                    itemChanges.push(`[הוספה]: ${productName} (${newItem.quantity} יח' ב-₪${newItem.unit_price})`);
                }
            });
            
            // Check for modified items
            Object.keys(newItemsMap).forEach(productId => {
                if (oldItemsMap[productId]) {
                    const oldItem = oldItemsMap[productId];
                    const newItem = newItemsMap[productId];
                    const product = products.find(p => p.product_id === productId);
                    const productName = product?.product_name || oldItem.products?.product_name || 'מוצר';
                    
                    const itemModifications = [];
                    if (oldItem.quantity !== newItem.quantity) {
                        itemModifications.push(`כמות: ${oldItem.quantity} ← ${newItem.quantity}`);
                    }
                    if (Math.abs(oldItem.unit_price - newItem.unit_price) > 0.01) {
                        itemModifications.push(`מחיר: ₪${oldItem.unit_price} ← ₪${newItem.unit_price}`);
                    }
                    if ((oldItem.color || '') !== (newItem.color || '')) {
                        itemModifications.push(`צבע: ${oldItem.color || '-'} ← ${newItem.color || '-'}`);
                    }
                    if ((oldItem.size || '') !== (newItem.size || '')) {
                        itemModifications.push(`מידה: ${oldItem.size || '-'} ← ${newItem.size || '-'}`);
                    }
                    if ((oldItem.notes || '') !== (newItem.notes || '')) {
                        itemModifications.push(`הערה: ${oldItem.notes || '-'} ← ${newItem.notes || '-'}`);
                    }
                    
                    if (itemModifications.length > 0) {
                        itemChanges.push(`[עדכון] ${productName}: ${itemModifications.join(', ')}`);
                    }
                }
            });
            
            // Build description
            let description = `עדכון עסקה בסכום ₪${finalAmount.toFixed(0)}`;
            if (changes.length > 0 || itemChanges.length > 0) {
                description = changes.length > 0 
                    ? changes.join(' | ') 
                    : `עדכון עסקה`;
            }
            
            // Build old and new values for detailed log
            const oldValue = {
                status: oldDealData?.deal_status,
                total: oldDealData?.final_amount,
                discount: oldDealData?.discount_percentage,
                items: (oldItems || []).map(i => ({
                    product: i.products?.product_name || i.product_id,
                    quantity: i.quantity,
                    price: i.unit_price,
                    color: i.color,
                    size: i.size
                }))
            };
            
            const newValue = {
                status: dealStatus,
                total: finalAmount,
                discount: discountPercentage,
                items: dealItems.map(i => {
                    const product = products.find(p => p.product_id === i.product_id);
                    return {
                        product: product?.product_name || i.product_id,
                        quantity: i.quantity,
                        price: i.unit_price,
                        color: i.color,
                        size: i.size,
                        notes: i.notes
                    };
                }),
                itemChanges: itemChanges
            };
            
            // Log the action with detailed changes
            logAction('update', 'deal', editDealId, `עסקה - ${customerName}`, description, oldValue, newValue);
            
            showAlert(' העסקה עודכנה בהצלחה!', 'success');
            
        } else {
            // Insert new deal
            const { data: dealData, error: dealError } = await supabaseClient
                .from('deals')
                .insert({
                    customer_id: customerId,
                    contact_id: document.getElementById('deal-contact-select').value || null,
                    deal_status: dealStatus,
                    total_amount: subtotal,
                    discount_percentage: discountPercentage,
                    discount_amount: discountAmount,
                    final_amount: finalAmount,
                    notes: dealNotes,
                    payment_terms: paymentTerms,
                    closed_at: dealStatus === 'זכייה' || dealStatus === 'הפסד' ? new Date().toISOString() : null
                })
                .select()
                .single();
            
            if (dealError) throw dealError;
            
            // Insert deal items
            const itemsToInsert = dealItems.map(item => ({
                deal_id: dealData.deal_id,
                product_id: item.product_id,
                quantity: item.quantity,
                unit_price: item.unit_price,
                color: item.color || null,
                size: item.size || null,
                is_fin_brush: !!item.is_fin_brush,
                is_roll: !!item.is_roll,
                is_carton: !!item.is_carton,
                notes: item.notes || null
            }));
            
            const { error: itemsError } = await supabaseClient
                .from('deal_items')
                .insert(itemsToInsert);
            
            if (itemsError) throw itemsError;
            
            // Automated Stock Update: If new deal is created with status "זכייה", decrement stock
            if (dealStatus === 'זכייה') {
                for (const item of dealItems) {
                    const variation = (item.color || item.size) ? `${item.color || ''} ${item.size || ''}`.trim() : 'כללי';
                    await updateInventoryStock(item.product_id, variation, -item.quantity, 'sale', dealData.deal_id, `זכייה בעסקה חדשה #${dealData.deal_id.slice(0,6)}`);
                }
            }
            
            // Log the action
            const customerNameNew = customers.find(c => c.customer_id === customerId)?.business_name || 'לקוח';
            logAction('create', 'deal', dealData.deal_id, `עסקה - ${customerNameNew}`, `יצירת עסקה חדשה בסכום ₪${finalAmount.toFixed(0)}`);
            
            showAlert(' העסקה נשמרה בהצלחה!', 'success');

            // Open the deal details
            await viewDealDetails(dealData.deal_id);
            resetForm();
            return dealData.deal_id;
        }
        
        await refreshAllUI();

        // For existing deals, also open details
        if (editDealId) {
            await viewDealDetails(editDealId);
            resetForm(); 
            return editDealId;
        } else {
             setTimeout(() => {
                resetForm();
            }, 1500);
        }
        
    } catch (error) {
        console.error('❌ Error saving deal:', error);
        showAlert('שגיאה בשמירת העסקה: ' + error.message, 'error');
        return null; // Ensure we return null on error
    }
}

async function saveAndExportDeal() {
    try {
        const dealId = await saveDeal();
        
        if (dealId) {
            // Open quote template with deal ID
            const url = `quote-template.html?dealId=${dealId}`;
            window.open(url, '_blank');
        }
    } catch (error) {
        console.error('❌ Error in saveAndExportDeal:', error);
        showAlert('שגיאה בייצוא להצעת מחיר', 'error');
    }
}

// ============================================
// Customer Management
// ============================================
function prepareNewCustomer() {
    // Clear form fields
    const form = document.getElementById('customer-form');
    form.reset();
    delete form.dataset.customerId;
    delete form.dataset.customerId;
    delete form.dataset.contactId;
    
    // Clear additional addresses
    const addrContainer = document.getElementById('customer-additional-addresses-container');
    if (addrContainer) addrContainer.innerHTML = '';
    
    // Reset title
    document.querySelector('#customer-modal .modal-header h2').textContent = 'לקוח חדש';
    
    // Hide sections
    const dealsSection = document.getElementById('customer-deals-section');
    if (dealsSection) dealsSection.style.display = 'none';
    
    const historySection = document.getElementById('customer-history-section');
    if (historySection) historySection.style.display = 'none';
    
    openNewCustomerModal();
}

function openNewCustomerModal() {
    setupMentionAutocomplete('new-notes');
    document.getElementById('customer-modal').classList.add('active');
}

function closeCustomerModal() {
    const modal = document.getElementById('customer-modal');
    const form = document.getElementById('customer-form');
    
    modal.classList.remove('active');
    form.reset();
    delete form.dataset.customerId;
    delete form.dataset.contactId;
    
    // Clear additional addresses
    const addrContainer = document.getElementById('customer-additional-addresses-container');
    if (addrContainer) addrContainer.innerHTML = '';
    
    // Reset modal title
    document.querySelector('#customer-modal .modal-header h2').textContent = 'לקוח חדש';
    
    // Hide history section
    const historySection = document.getElementById('customer-history-section');
    if (historySection) {
        historySection.style.display = 'none';
        document.getElementById('customer-notes-history').innerHTML = '';
    }
}

// Add Customer Address Row Helper
function addCustomerAddressRow(address = '', description = '') {
    const container = document.getElementById('customer-additional-addresses-container');
    if (!container) return;
    
    const row = document.createElement('div');
    row.className = 'address-row';
    row.style.display = 'flex';
    row.style.gap = '0.5rem';
    row.style.alignItems = 'center';
    
    row.innerHTML = `
        <input type="text" class="form-input additional-address-input" placeholder="כתובת נוספת" value="${address.replace(/"/g, '&quot;')}" style="flex: 1;">
        <input type="text" class="form-input additional-address-desc" placeholder="תיאור (למשל: סניף צפון)" value="${description.replace(/"/g, '&quot;')}" style="flex: 1;">
        <button type="button" class="btn btn-danger btn-icon" onclick="this.parentElement.remove()" style="width: 32px; height: 32px; padding: 0; display: flex; align-items: center; justify-content: center;">${APP_ICONS.TRASH}</button>
    `;
    
    container.appendChild(row);
}

// Extract Extended Data Helper
function extractExtendedData(notes) {
    if (!notes) return { text: '', data: {} };
    const marker = '[EXTENDED_DATA]';
    const index = notes.lastIndexOf(marker);
    if (index === -1) return { text: notes, data: {} };
    
    try {
        const jsonStr = notes.substring(index + marker.length);
        const data = JSON.parse(jsonStr);
        const cleanText = notes.substring(0, index).trimEnd();
        return { text: cleanText, data };
    } catch (e) {
        return { text: notes, data: {} };
    }
}

async function saveCustomer(event) {
    event.preventDefault();
    
    try {
        const customerId = document.getElementById('customer-form').dataset.customerId;
        
        // Get contact details
        const contactName = document.getElementById('new-contact-name').value.trim();
        const contactRole = document.getElementById('new-contact-role')?.value.trim() || '';
        const contactPhone = document.getElementById('new-phone').value.trim();
        const contactEmail = document.getElementById('new-email').value.trim();
        
        const customerData = {
            business_name: document.getElementById('new-business-name').value,
            city: document.getElementById('new-city').value || null,
            customer_type: document.getElementById('new-customer-type').value || null,
            source: document.getElementById('new-source').value || null,
            notes: document.getElementById('new-notes').value || null,
            active: document.getElementById('new-active').value === 'true',
            // Keep legacy fields for backwards compatibility
            contact_name: contactName || null,
            phone: contactPhone || null,
            email: contactEmail || null
        };
        
        // Handle Additional Addresses (Extended Data in Notes)
        const additionalAddresses = [];
        document.querySelectorAll('#customer-additional-addresses-container .address-row').forEach(row => {
            const addr = row.querySelector('.additional-address-input').value.trim();
            const desc = row.querySelector('.additional-address-desc').value.trim();
            if (addr) additionalAddresses.push({ address: addr, description: desc });
        });
        
        if (additionalAddresses.length > 0) {
            const currentNotes = customerData.notes || '';
            const extraData = { additional_addresses: additionalAddresses };
            customerData.notes = currentNotes.trim() + '\n\n[EXTENDED_DATA]' + JSON.stringify(extraData);
        }
        
        // Fetch old state for logging if update
        let oldCustomer = null;
        if (customerId) {
            const { data } = await supabaseClient.from('customers').select('*').eq('customer_id', customerId).single();
            oldCustomer = data;
        }

        let result;
        if (customerId) {
            // Update existing customer
            result = await supabaseClient
                .from('customers')
                .update(customerData)
                .eq('customer_id', customerId)
                .select()
                .single();
        } else {
            // Create new customer
            result = await supabaseClient
                .from('customers')
                .insert(customerData)
                .select()
                .single();
        }
        
        if (result.error) throw result.error;
        
        const savedCustomer = result.data;
        
        // Handle Contact (Create or Update)
        if (contactName) {
            const existingContactId = document.getElementById('customer-form').dataset.contactId;
            const contactData = {
                contact_name: contactName,
                role: contactRole || null,
                phone: contactPhone || null,
                email: contactEmail || null,
                customer_id: savedCustomer.customer_id
            };
            
            if (customerId && existingContactId) {
                // Update existing primary contact
                const { error: updateContactError } = await supabaseClient
                    .from('contacts')
                    .update(contactData)
                    .eq('contact_id', existingContactId);
                    
                if (updateContactError) {
                    console.warn('Error updating contact:', updateContactError);
                } else {
                     loadContacts(); // Refresh contacts list
                }
            } else {
                // Create new contact
                contactData.created_by = localStorage.getItem('crm_username') || 'משתמש מערכת';
                
                const { data: newContact, error: contactError } = await supabaseClient
                    .from('contacts')
                    .insert(contactData)
                    .select()
                    .single();
                
                if (contactError) {
                    console.error('Error creating contact:', contactError);
                } else if (newContact) {
                    // Set as primary contact
                    await supabaseClient
                        .from('customers')
                        .update({ 
                            primary_contact_id: newContact.contact_id,
                            contact_name: newContact.contact_name 
                        })
                        .eq('customer_id', savedCustomer.customer_id);
                    
                    loadContacts(); // Refresh contacts list
                }
            }
        }
        
        // Log the action with detailed changes
        logAction(
            customerId ? 'update' : 'create',
            'customer',
            savedCustomer.customer_id,
            savedCustomer.business_name,
            customerId ? 'עדכון פרטי לקוח' : 'יצירת לקוח חדש',
            oldCustomer,
            customerData
        );
        
        showAlert(customerId ? ' הלקוח עודכן בהצלחה!' : ' הלקוח נשמר בהצלחה!', 'success');
        await refreshAllUI();
        closeCustomerModal();
    } catch (e) {
        console.error(e);
        showAlert('שגיאה בשמירת לקוח: ' + e.message, 'error');
    }
}

// ============================================
// Display Functions
// ============================================

async function displayCustomers() {
    const container = document.getElementById('customers-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    await loadCustomers();
    
    // Check if there are no customers at all (before filtering)
    if (customers.length === 0) {
        container.innerHTML = '<p class="text-center" style="padding: 2rem; color: var(--text-tertiary);">אין לקוחות במערכת</p>';
        return;
    }

    // Apply filters and display (preserve page state on reload/tab switch)
    filterCustomers(true);
}

function filterCustomers(preservePage = false) {
    const container = document.getElementById('customers-list');
    
    // Get filter values
    const searchQuery = document.getElementById('filter-customer-list-search')?.value.toLowerCase() || '';
    const typeFilter = document.getElementById('filter-customer-type')?.value || '';
    const sourceFilter = document.getElementById('filter-customer-source')?.value.toLowerCase() || '';
    const cityFilter = document.getElementById('filter-customer-city')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('filter-customer-status')?.value || 'all';
    const sortBy = document.getElementById('filter-customer-sort')?.value || 'city';
    
    // Filter customers
    let filteredCustomers = customers.filter(customer => {
        // Search filter (Business Name, Contact Name, City, Phone)
        const businessName = customer.business_name?.toLowerCase() || '';
        const contactName = customer.primary_contact?.contact_name?.toLowerCase() || customer.contact_name?.toLowerCase() || '';
        const city = customer.city?.toLowerCase() || '';
        const phone = customer.primary_contact?.phone || customer.phone || '';
        const source = customer.source?.toLowerCase() || '';
        
        const matchesSearch = !searchQuery || 
            businessName.includes(searchQuery) || 
            contactName.includes(searchQuery) || 
            city.includes(searchQuery) ||
            phone.includes(searchQuery);
            
        // Type filter
        const matchesType = !typeFilter || customer.customer_type === typeFilter;
        
        // Source filter
        const matchesSource = !sourceFilter || source.includes(sourceFilter);

        // City filter
        const customerCity = getCityFromAddress(customer.city).toLowerCase();
        const filterCity = cityFilter.toLowerCase();
        const matchesCity = !cityFilter || customerCity === filterCity;

        // Status filter
        let matchesStatus = true;
        if (statusFilter === 'active') {
            matchesStatus = customer.active === true;
        } else if (statusFilter === 'inactive') {
            matchesStatus = customer.active === false;
        }
        
        return matchesSearch && matchesType && matchesSource && matchesCity && matchesStatus;
    });
    
    // Sort customers
    filteredCustomers.sort((a, b) => {
        switch (sortBy) {
            case 'name-asc':
                return a.business_name.localeCompare(b.business_name, 'he');
            case 'name-desc':
                return b.business_name.localeCompare(a.business_name, 'he');
            case 'city':
                return (a.city || '').localeCompare(b.city || '', 'he');
            case 'newest':
                return new Date(b.created_at) - new Date(a.created_at);
            case 'oldest':
                return new Date(a.created_at) - new Date(b.created_at);
            default:
                return 0;
        }
    });
    
    // Reset page if filtering
    if (!preservePage) {
        paginationState.customers.page = 1;
    }
    
    // Pagination logic
    const page = paginationState.customers.page;
    const limit = paginationState.customers.limit || 10;
    const start = (page - 1) * limit;
    const pagedCustomers = filteredCustomers.slice(start, start + limit);
    
    // Render
    if (filteredCustomers.length === 0) {
        container.innerHTML = `
            <div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">
                <p style="font-size: 1.2rem; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">${APP_ICONS.SEARCH} לא נמצאו לקוחות</p>
                <p>נסה לשנות את הפילטרים</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';

    if (viewState.customers === 'table') {
        const tableContainer = document.createElement('div');
        tableContainer.className = 'table-responsive';
        tableContainer.innerHTML = `
            <table class="items-table" style="width: 100%;">
                <thead>
                    <tr>
                        <th>שם העסק</th>
                        <th>איש קשר</th>
                        <th>טלפון</th>
                        <th>כתובת</th>
                        <th>סוג</th>
                        <th>מקור</th>
                        <th>פעולות</th>
                    </tr>
                </thead>
                <tbody>
                    ${pagedCustomers.map(customer => {
                        const typeBadgeClass = {
                            'חנות': 'badge-new',
                            'קבלן': 'badge-won',
                            'מחסן': 'badge-pending',
                            'מפעל': 'badge-lost',
                            'אחר': 'badge-pending'
                        }[customer.customer_type] || 'badge-new';

                        const primaryContact = customer.primary_contact;
                        const contactName = primaryContact?.contact_name || customer.contact_name || '-';
                        const contactId = primaryContact?.contact_id || customer.primary_contact_id;
                        const contactPhone = primaryContact?.phone || customer.phone || '-';

                        return `
                        <tr>
                            <td><strong><span class="sensitive-data">${customer.business_name}</span> ${customer.active === false ? '<span style="color: var(--error-color); font-size: 0.8rem;">(לא פעיל)</span>' : ''}</strong></td>
                            <td>
                                ${contactId && contactName !== '-' 
                                    ? `<a href="javascript:void(0)" onclick="viewContactDetails('${contactId}')" style="font-weight: 500;"><span class="sensitive-data">${contactName}</span></a>`
                                    : (contactName !== '-' ? `<span class="sensitive-data">${contactName}</span>` : '-')}
                            </td>
                            <td>${contactPhone !== '-' ? contactPhone.split(',').map(p => {
                                const clean = p.replace(/[^\d+]/g, '');
                                return clean.length > 6 ? `<a href="tel:${clean}"><span class="sensitive-data">${p.trim()}</span></a>` : `<span class="sensitive-data">${p.trim()}</span>`;
                            }).join(', <br>') : '-'}</td>
                            <td>
                                ${customer.city ? `<span class="sensitive-data">${customer.city}</span>` : '-'}
                                ${customer.city ? renderNavigationIcon(customer.city) : ''}
                            </td>
                            <td>${customer.customer_type ? `<span class="badge ${typeBadgeClass}">${customer.customer_type}</span>` : '-'}</td>
                            <td>${customer.source || '-'}</td>
                            <td>
                                <div style="display: flex; gap: 0.5rem; justify-content: flex-end;">
                                    <button type="button" class="btn btn-sm btn-primary btn-icon" onclick="viewCustomerDetails('${customer.customer_id}')" title="פרטים">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                                    </button>
                                    <button type="button" class="btn btn-sm ${customer.active !== false ? 'btn-success' : 'btn-danger'} btn-icon" 
                                            onclick="toggleCustomerActiveStatus(event, '${customer.customer_id}', ${customer.active !== false})" 
                                            title="${customer.active !== false ? 'לקוח פעיל - לחץ לנטרול' : 'לקוח לא פעיל - לחץ להפעלה'}">
                                        ${customer.active !== false 
                                            ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>' 
                                            : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="18" y1="8" x2="23" y2="13"></line><line x1="23" y1="8" x2="18" y2="13"></line></svg>'}
                                    </button>
                                    <button type="button" class="btn btn-sm btn-secondary btn-icon" onclick="editCustomerById('${customer.customer_id}')" title="ערוך">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                    </button>
                                    <button type="button" class="btn btn-sm btn-danger btn-icon" onclick="deleteCustomer('${customer.customer_id}')" title="מחק">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
        container.appendChild(tableContainer);
    } else {
        const grid = document.createElement('div');
        grid.className = 'deals-grid';
        
        pagedCustomers.forEach(customer => {
            const card = document.createElement('div');
            card.className = 'deal-card';
            
            const typeBadgeClass = {
                'חנות': 'badge-new',
                'קבלן': 'badge-won',
                'מחסן': 'badge-pending',
                'מפעל': 'badge-lost',
                'אחר': 'badge-pending'
            }[customer.customer_type] || 'badge-new';
            
            // Get primary contact info
            const primaryContact = customer.primary_contact;
            const contactName = primaryContact?.contact_name || customer.contact_name || 'ללא איש קשר';
            const contactPhone = primaryContact?.phone || customer.phone || '-';
            const contactEmail = primaryContact?.email || customer.email || '-';
            const contactRole = primaryContact?.role || '';
            
            card.innerHTML = `
                <div class="deal-card-header">
                    <div>
                        <div class="deal-card-title"><span class="sensitive-data">${fixBiDi(customer.business_name)}</span> ${customer.active === false ? '<span style="color: var(--error-color); font-size: 0.8rem; font-weight: normal;">(לא פעיל)</span>' : ''}</div>
                        <div class="deal-card-date">
                            👤 ${
                                (customer.primary_contact_id || customer.contact_id) && contactName !== 'ללא איש קשר' && contactName !== '-'
                                    ? `<a href="javascript:void(0)" onclick="viewContactDetails('${customer.primary_contact_id || customer.contact_id}')" style="color: inherit; text-decoration: underline;"><span class="sensitive-data">${contactName}</span></a>`
                                    : (contactName !== '-' && contactName !== 'ללא איש קשר' ? `<span class="sensitive-data">${contactName}</span>` : contactName)
                            }${contactRole ? ` (${contactRole})` : ''}
                        </div>
                    </div>
                    ${customer.customer_type ? `<span class="badge ${typeBadgeClass}">${customer.customer_type}</span>` : ''}
                </div>
                <div class="deal-card-body">
                    <div class="deal-card-info">
                        <span class="deal-card-label">טלפון:</span>
                        <span class="deal-card-value">
                            ${contactPhone !== '-' ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <span style="color: var(--text-primary);"><span class="sensitive-data">${contactPhone}</span></span>
                                    <a href="tel:${contactPhone}" title="התקשר" data-customer-name="${(customer.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(contactName !== 'ללא איש קשר' ? contactName : '').replace(/"/g, '&quot;')}">
                                        <img src="images/call.png" alt="Call" style="width: 16px; height: 16px; vertical-align: middle;">
                                    </a>
                                    ${isMobileNumber(contactPhone) ? `
                                    <a href="https://wa.me/${contactPhone.replace(/\D/g, '').replace(/^0/, '972')}" target="_blank" title="שלח הודעה בווטסאפ">
                                        <img src="images/whatsapp.png" alt="WhatsApp" style="width: 20px; height: 20px; vertical-align: middle;">
                                    </a>` : ''}
                                </div>
                            ` : '<span class="deal-card-value">-</span>'}
                        </span>
                    </div>
                    <div class="deal-card-info">
                        <span class="deal-card-label">אימייל:</span>
                        <span class="deal-card-value">
                            ${contactEmail !== '-' ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <a href="mailto:${contactEmail}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${contactEmail}</span></a>
                                    <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${contactEmail}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                                </div>
                            ` : '-'}
                        </span>
                    </div>
                    <div class="deal-card-info">
                        <span class="deal-card-label">כתובת:</span>
                        <span class="deal-card-value">${customer.city ? `<span class="sensitive-data">${customer.city}</span>` : '-'} ${customer.city ? renderNavigationIcon(customer.city) : ''}</span>
                    </div>
                    ${customer.source ? `
                        <div class="deal-card-info">
                            <span class="deal-card-label">מקור:</span>
                            <span class="deal-card-value">${customer.source}</span>
                        </div>
                    ` : ''}
                </div>
                <div class="deal-card-footer">
                    <div class="deal-card-actions" style="margin-right: auto;">
                        <button type="button" class="btn btn-success btn-icon" onclick="createNewDealForCustomer('${customer.customer_id}')" title="עסקה חדשה">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                        </button>
                        <button type="button" class="btn btn-primary btn-icon" onclick="viewCustomerDetails('${customer.customer_id}')" title="צפה בפרטים והערות">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                        </button>
                        <button type="button" class="btn ${customer.active !== false ? 'btn-success' : 'btn-danger'} btn-icon" 
                                onclick="toggleCustomerActiveStatus(event, '${customer.customer_id}', ${customer.active !== false})" 
                                title="${customer.active !== false ? 'לקוח פעיל - לחץ לנטרול' : 'לקוח לא פעיל - לחץ להפעלה'}">
                            ${customer.active !== false 
                                ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg>' 
                                : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="18" y1="8" x2="23" y2="13"></line><line x1="23" y1="8" x2="18" y2="13"></line></svg>'}
                        </button>
                        <button type="button" class="btn btn-secondary btn-icon" onclick="editCustomerById('${customer.customer_id}')" title="ערוך">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                        </button>
                        <button type="button" class="btn btn-danger btn-icon" onclick="deleteCustomer('${customer.customer_id}')" title="מחק">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </button>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
        container.appendChild(grid);
    }
    
    container.innerHTML += renderPagination(filteredCustomers.length, page, 'customers');
}

// ============================================
// Customer Management
// ============================================

function editCustomerById(customerId) {
    const customer = customers.find(c => c.customer_id === customerId);
    if (customer) {
        editCustomer(customer);
    } else {
        // Try fetching if not in current list (though usually it should be)
        supabaseClient.from('customers').select('*').eq('customer_id', customerId).single()
            .then(({data}) => {
                if (data) editCustomer(data);
            });
    }
}

function editCustomer(customer) {
    // Populate the modal with customer data
    document.getElementById('new-business-name').value = customer.business_name || '';
    document.getElementById('new-contact-name').value = customer.contact_name || '';
    const roleField = document.getElementById('new-contact-role');
    if (roleField) {
        // Try to get role from primary contact object if it exists
        if (customer.primary_contact && customer.primary_contact.role) {
            roleField.value = customer.primary_contact.role;
        } else {
            roleField.value = '';
        }
    }
    document.getElementById('new-phone').value = customer.phone || '';
    document.getElementById('new-email').value = customer.email || '';
    document.getElementById('new-city').value = customer.city || '';
    document.getElementById('new-customer-type').value = customer.customer_type || '';
    document.getElementById('new-source').value = customer.source || '';
    document.getElementById('new-customer-type').value = customer.customer_type || '';
    document.getElementById('new-source').value = customer.source || '';
    
    const activeField = document.getElementById('new-active');
    if (activeField) {
        activeField.value = (customer.active !== false).toString();
    }
    
    // Parse Extended Data from Notes
    const { text: cleanNotes, data: extendedData } = extractExtendedData(customer.notes || '');
    document.getElementById('new-notes').value = cleanNotes;
    
    // Populate Additional Addresses
    const addrContainer = document.getElementById('customer-additional-addresses-container');
    if (addrContainer) {
        addrContainer.innerHTML = '';
        if (extendedData.additional_addresses && Array.isArray(extendedData.additional_addresses)) {
            extendedData.additional_addresses.forEach(addr => {
                addCustomerAddressRow(addr.address, addr.description);
            });
        }
    }
    
    // Store customer ID and Contact ID for update
    const form = document.getElementById('customer-form');
    form.dataset.customerId = customer.customer_id;
    if (customer.primary_contact_id) {
        form.dataset.contactId = customer.primary_contact_id;
    } else {
        delete form.dataset.contactId;
    }
    
    // Change modal title
    document.querySelector('#customer-modal .modal-header h2').textContent = 'ערוך לקוח';
    
    // Show and load deals
    const dealsSection = document.getElementById('customer-deals-section');
    if (dealsSection) {
        dealsSection.style.display = 'block';
        loadCustomerDeals(customer.customer_id, 'customer-deals-list');
    }

    // Show and load history
    const historySection = document.getElementById('customer-history-section');
    if (historySection) {
        historySection.style.display = 'block';
        loadCustomerNotesHistory(customer.customer_id, 'customer-notes-history');
    }
    
    openNewCustomerModal();
}

const customerHistoryState = {};
let customerHistoryLoadSeq = 0;

function parseCustomerHistoryDate(value, fallbackIso = null) {
    const parseSingle = (raw) => {
        if (!raw) return null;
        if (raw instanceof Date) {
            return isNaN(raw.getTime()) ? null : raw;
        }
        const cleaned = String(raw)
            .replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '')
            .trim();
        if (!cleaned || cleaned === '-') return null;

        // Match DD.MM.YYYY or DD/MM/YYYY or DD-MM-YYYY with optional HH:MM(:SS)
        const ilMatch = cleaned.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})(?:[,\s]+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
        if (ilMatch) {
            const day = parseInt(ilMatch[1], 10);
            const month = parseInt(ilMatch[2], 10) - 1;
            let year = parseInt(ilMatch[3], 10);
            if (year < 100) year += 2000;
            const hours = ilMatch[4] ? parseInt(ilMatch[4], 10) : 0;
            const minutes = ilMatch[5] ? parseInt(ilMatch[5], 10) : 0;
            const seconds = ilMatch[6] ? parseInt(ilMatch[6], 10) : 0;
            const parsed = new Date(year, month, day, hours, minutes, seconds);
            if (!isNaN(parsed.getTime())) return parsed;
        }

        // Standard ISO / RFC date parsing
        const parsed = new Date(cleaned);
        return isNaN(parsed.getTime()) ? null : parsed;
    };

    const exact = parseSingle(value);
    if (exact) {
        return { date: exact, timestamp: exact.getTime(), hasExactDate: true };
    }

    const fallback = parseSingle(fallbackIso);
    if (fallback) {
        return { date: fallback, timestamp: fallback.getTime(), hasExactDate: false };
    }

    return { date: null, timestamp: 0, hasExactDate: false };
}

function formatCustomerHistoryDate(dateObj, hasExactDate = true) {
    if (!dateObj || isNaN(dateObj.getTime())) return 'ללא תאריך';
    const formatted = dateObj.toLocaleString('he-IL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    return hasExactDate ? formatted : `${formatted} (משוער)`;
}

function parseContactNotesForHistory(notesStr) {
    if (!notesStr || !String(notesStr).trim()) return [];
    const text = String(notesStr);
    const headerRegex = /\[([^\]]+?)\s-\s([^\]]+?)\]\r?\n/g;
    const matches = [];
    let m;

    while ((m = headerRegex.exec(text)) !== null) {
        matches.push({
            index: m.index,
            bodyStart: m.index + m[0].length,
            timestamp: m[1].trim(),
            author: m[2].trim()
        });
    }

    if (matches.length === 0) {
        return [{
            timestamp: '-',
            author: 'הערה ישנה',
            content: text.trim(),
            isLegacy: true
        }];
    }

    const entries = [];
    const leadingText = text.slice(0, matches[0].index).trim();
    if (leadingText) {
        entries.push({
            timestamp: '-',
            author: 'הערה ישנה',
            content: leadingText,
            isLegacy: true
        });
    }

    for (let i = 0; i < matches.length; i++) {
        const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
        const content = text.slice(matches[i].bodyStart, end).trim();
        if (content) {
            entries.push({
                timestamp: matches[i].timestamp,
                author: matches[i].author,
                content,
                isLegacy: false
            });
        }
    }

    return entries;
}

function findCustomerMentionsInText(text, dealIdSet, contactIdSet) {
    if (!text) return [];
    const str = String(text);
    const regex = /@\[(Deal|Contact):([^|\]]+)\|([^\]]+)\]|\[([^|\]]+)\|(Deal|Contact):([^@\]]+)@\]/gi;
    const found = [];
    const seen = new Set();
    let match;

    while ((match = regex.exec(str)) !== null) {
        const rawType = (match[1] || match[5] || '').toLowerCase();
        const rawId = (match[2] || match[6] || '').trim();
        const label = (match[3] || match[4] || '').trim();
        const normalizedId = rawId.toLowerCase();

        if (rawType === 'deal' && dealIdSet.has(normalizedId)) {
            const key = `deal:${normalizedId}`;
            if (!seen.has(key)) {
                seen.add(key);
                found.push({ type: 'Deal', id: rawId, label });
            }
        } else if (rawType === 'contact' && contactIdSet.has(normalizedId)) {
            const key = `contact:${normalizedId}`;
            if (!seen.has(key)) {
                seen.add(key);
                found.push({ type: 'Contact', id: rawId, label });
            }
        }
    }

    return found;
}

function formatCustomerHistoryBody(text) {
    if (!text) return '-';
    const safeHtml = String(text)
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    return formatActivityText(safeHtml);
}

function truncateHistorySnippet(text, maxLen = 55) {
    if (!text) return '';
    const cleaned = String(text)
        .replace(/@\[(?:Deal|Order|Contact|Supplier):[^|\]]+\|([^\]]+)\]/gi, '$1')
        .replace(/\[([^|\]]+)\|(?:Deal|Order|Contact|Supplier):[^@\]]+@\]/gi, '$1')
        .replace(/\[([^\]]+)\]\s*\((https?:\/\/[^)]+)\)/gi, '$1')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\s+/g, ' ')
        .trim();
    if (cleaned.length <= maxLen) return cleaned;
    return cleaned.slice(0, maxLen).trim() + '…';
}

function getCustomerHistoryDealLabel(deal) {
    if (!deal) return 'עסקה מקושרת';
    const datePart = deal.created_at
        ? new Date(deal.created_at).toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: '2-digit' })
        : '';
    const statusDisplay = deal.deal_status === 'זכייה' ? 'נסגר' : (deal.deal_status === 'הפסד' ? 'בוטל' : (deal.deal_status || ''));
    const amountVal = Number(deal.final_amount ?? deal.total_amount ?? 0);
    const amountPart = amountVal > 0 ? `₪${amountVal.toLocaleString('he-IL')}` : '';
    const parts = [
        datePart ? `עסקה ${datePart}` : 'עסקה',
        amountPart,
        statusDisplay
    ].filter(Boolean);
    return parts.join(' • ');
}

function getCustomerHistoryActivityIcon(type) {
    if (type === 'הערה') return APP_ICONS.NOTE;
    if (type === 'שיחה' || type === 'Phone') {
        return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>';
    }
    if (type === 'מייל' || type === 'Mail' || type === 'אימייל') return APP_ICONS.MAIL;
    if (type === 'פגישה' || type === 'Meeting') return APP_ICONS.CALENDAR;
    if (type === 'משימה' || type === 'Task') return APP_ICONS.CHECK_CIRCLE;
    return APP_ICONS.CALENDAR;
}

async function queryTableByMentionIds(table, column, selectCols, ids) {
    if (!ids || ids.length === 0) return [];
    const safeIds = [...new Set(ids.map(id => String(id || '').replace(/[^a-zA-Z0-9_-]/g, '')).filter(Boolean))];
    if (safeIds.length === 0) return [];

    const chunkSize = 15;
    const chunks = [];
    for (let i = 0; i < safeIds.length; i += chunkSize) {
        chunks.push(safeIds.slice(i, i + chunkSize));
    }

    const results = [];
    await Promise.all(chunks.map(async (chunk) => {
        try {
            const orClause = chunk.map(id => `${column}.ilike.%${id}%`).join(',');
            const { data, error } = await supabaseClient
                .from(table)
                .select(selectCols)
                .or(orClause);
            if (!error && Array.isArray(data)) {
                results.push(...data);
            }
        } catch (err) {
            console.warn(`Mention query skipped for ${table}.${column}:`, err);
        }
    }));

    return results;
}

function hideCustomerDetailsForDrilldown(originCustomerId) {
    const modal = document.getElementById('customer-details-modal');
    if (modal && modal.classList.contains('active')) {
        window.returnToCustomerId = originCustomerId;
        modal.classList.remove('active');
    }
}

function openActivityFromCustomerHistory(activityId, originCustomerId) {
    hideCustomerDetailsForDrilldown(originCustomerId);
    viewActivityDetails(activityId);
}

function openContactFromCustomerHistory(contactId, originCustomerId) {
    hideCustomerDetailsForDrilldown(originCustomerId);
    viewContactDetails(contactId);
}

function openDealFromCustomerHistory(dealId, originCustomerId) {
    hideCustomerDetailsForDrilldown(originCustomerId);
    viewDealDetails(dealId);
}

async function openNoteFromCustomerHistory(noteId, originCustomerId) {
    if (!Array.isArray(notes) || !notes.find(n => n.note_id === noteId)) {
        if (typeof loadNotes === 'function') {
            await loadNotes();
        }
    }
    if (!notes.find(n => n.note_id === noteId)) {
        try {
            const { data } = await supabaseClient
                .from('notes')
                .select('*')
                .eq('note_id', noteId)
                .maybeSingle();
            if (data) notes.push(data);
        } catch (err) {
            console.warn('Could not load note for modal:', err);
        }
    }
    hideCustomerDetailsForDrilldown(originCustomerId);
    openNoteModal(noteId);
}

function openCustomerFromCustomerHistory(targetCustomerId) {
    if (!targetCustomerId) return;
    viewCustomerDetails(targetCustomerId);
}

function refreshOpenCustomerHistory() {
    const viewCustomerModal = document.getElementById('customer-details-modal');
    if (viewCustomerModal && viewCustomerModal.classList.contains('active') && viewCustomerModal.dataset.currentCustomerId) {
        loadCustomerNotesHistory(viewCustomerModal.dataset.currentCustomerId, 'view-customer-notes-history');
    }
    const editCustomerModal = document.getElementById('customer-modal');
    if (editCustomerModal && editCustomerModal.classList.contains('active')) {
        const form = document.getElementById('customer-form');
        if (form && form.dataset.customerId) {
            loadCustomerNotesHistory(form.dataset.customerId, 'customer-notes-history');
        }
    }
}

function setCustomerHistoryFilter(containerId, filterKey) {
    const state = customerHistoryState[containerId];
    if (!state) return;
    state.activeFilter = filterKey;
    renderCustomerHistory(containerId);
}

function renderCustomerHistory(containerId) {
    const container = document.getElementById(containerId);
    const state = customerHistoryState[containerId];
    if (!container || !state) return;

    const { customerId, items, counts } = state;
    let activeFilter = state.activeFilter || 'all';
    if (activeFilter !== 'all' && (!counts[activeFilter] || counts[activeFilter] === 0)) {
        activeFilter = 'all';
        state.activeFilter = 'all';
    }

    if (!items || items.length === 0) {
        container.innerHTML = '<div class="customer-history-empty">אין היסטוריית הערות או פעילויות ללקוח זה</div>';
        return;
    }

    const filterDefinitions = [
        { key: 'all', label: 'הכל', count: items.length },
        { key: 'activity', label: 'פעילויות', count: counts.activity || 0 },
        { key: 'customer_note', label: 'הערות לקוח', count: counts.customer_note || 0 },
        { key: 'activity_note', label: 'הערות בפעילויות', count: counts.activity_note || 0 },
        { key: 'contact_note', label: 'אנשי קשר', count: counts.contact_note || 0 },
        { key: 'deal_note', label: 'עסקאות', count: counts.deal_note || 0 },
        { key: 'sticky_note', label: 'פתקים', count: counts.sticky_note || 0 },
        { key: 'mention', label: 'אזכורים (@)', count: counts.mention || 0 }
    ];

    const visibleFilters = filterDefinitions.filter(f => f.key === 'all' || f.count > 0);
    const filteredItems = activeFilter === 'all'
        ? items
        : items.filter(item => item.category === activeFilter);

    const filtersHtml = visibleFilters.length > 2 ? `
        <div class="customer-history-filters">
            ${visibleFilters.map(f => `
                <button type="button"
                    class="customer-history-filter-btn ${activeFilter === f.key ? 'active' : ''}"
                    onclick="setCustomerHistoryFilter('${containerId}', '${f.key}')">
                    <span>${f.label}</span>
                    <span class="customer-history-filter-count">${f.count}</span>
                </button>
            `).join('')}
        </div>
    ` : `
        <div class="customer-history-filters" style="justify-content: space-between;">
            <span style="font-size: 0.8rem; color: var(--text-secondary); font-weight: 500;">
                סה"כ <strong style="font-variant-numeric: tabular-nums;">${items.length}</strong> רשומות
            </span>
        </div>
    `;

    const itemsHtml = filteredItems.length === 0
        ? '<div class="customer-history-empty">אין פריטים בקטגוריה זו</div>'
        : filteredItems.map(item => {
            const safeCustomerId = escapeHtml(String(customerId));
            const dateDisplay = formatCustomerHistoryDate(item.date, item.hasExactDate);

            // Action buttons
            let actionsHtml = '';
            if (item.category === 'activity' || item.category === 'customer_note') {
                const actId = escapeHtml(String(item.activityId));
                if (item.category === 'activity') {
                    actionsHtml += `
                        <button type="button"
                            class="customer-history-action-btn ${item.completed ? 'done-active' : ''}"
                            onclick="toggleActivityCompletion('${actId}', ${!item.completed})"
                            title="${item.completed ? 'סמן כלא בוצע' : 'סמן כבוצע'}">
                            ${item.completed ? APP_ICONS.CHECK_CIRCLE : APP_ICONS.CHECK}
                        </button>
                    `;
                }
                actionsHtml += `
                    <button type="button" class="customer-history-action-btn" onclick="openActivityFromCustomerHistory('${actId}', '${safeCustomerId}')" title="צפה בפעילות">${APP_ICONS.EYE}</button>
                    <button type="button" class="customer-history-action-btn" onclick="editActivity('${actId}')" title="ערוך">${APP_ICONS.EDIT}</button>
                    <button type="button" class="customer-history-action-btn danger" onclick="deleteActivity('${actId}')" title="מחק">${APP_ICONS.TRASH}</button>
                `;
            } else if (item.category === 'activity_note') {
                const actId = escapeHtml(String(item.activityId));
                actionsHtml += `
                    <button type="button"
                        class="customer-history-action-btn ${item.completed ? 'done-active' : ''}"
                        onclick="toggleActivityNoteCompletion(${Number(item.activityNoteId)}, '${actId}', ${!!item.completed})"
                        title="${item.completed ? 'סמן כלא בוצע' : 'סמן כבוצע'}">
                        ${item.completed ? APP_ICONS.CHECK_CIRCLE : APP_ICONS.CHECK}
                    </button>
                    <button type="button" class="customer-history-action-btn" onclick="openActivityFromCustomerHistory('${actId}', '${safeCustomerId}')" title="צפה בפעילות">${APP_ICONS.EYE}</button>
                `;
            } else if (item.category === 'contact_note') {
                const cId = escapeHtml(String(item.contactId));
                actionsHtml += `
                    <button type="button" class="customer-history-action-btn" onclick="openContactFromCustomerHistory('${cId}', '${safeCustomerId}')" title="צפה באיש קשר">${APP_ICONS.EYE}</button>
                `;
            } else if (item.category === 'deal_note') {
                const dId = escapeHtml(String(item.dealId));
                actionsHtml += `
                    <button type="button" class="customer-history-action-btn" onclick="openDealFromCustomerHistory('${dId}', '${safeCustomerId}')" title="צפה בעסקה">${APP_ICONS.EYE}</button>
                `;
            } else if (item.category === 'sticky_note') {
                const nId = escapeHtml(String(item.noteId));
                actionsHtml += `
                    <button type="button" class="customer-history-action-btn" onclick="openNoteFromCustomerHistory('${nId}', '${safeCustomerId}')" title="פתח פתק">${APP_ICONS.EDIT}</button>
                `;
            } else if (item.category === 'mention' && item.openOnClick) {
                actionsHtml += `
                    <button type="button" class="customer-history-action-btn" onclick="${item.openOnClick}" title="פתח מקור">${APP_ICONS.EYE}</button>
                `;
            }

            // Status pill (for activities and activity notes)
            let statusPillHtml = '';
            if (item.showStatus) {
                statusPillHtml = item.completed
                    ? '<span class="customer-history-status-pill done">בוצע</span>'
                    : '<span class="customer-history-status-pill open">פתוח</span>';
            }

            // Body HTML
            let bodyHtml = '';
            if (item.title) {
                bodyHtml += `<div class="customer-history-title"><span class="sensitive-data">${escapeHtml(String(item.title))}</span></div>`;
            }
            if (item.checklistItems && Array.isArray(item.checklistItems)) {
                const doneCount = item.checklistItems.filter(ci => ci.completed).length;
                bodyHtml += `
                    <div style="font-size: 0.78rem; color: var(--text-tertiary); margin-bottom: 0.25rem; font-variant-numeric: tabular-nums;">
                        הושלמו ${doneCount} מתוך ${item.checklistItems.length}
                    </div>
                    <ul class="customer-history-checklist">
                        ${item.checklistItems.map(ci => `
                            <li class="${ci.completed ? 'completed' : ''}">
                                <span>${ci.completed ? '☑' : '☐'}</span>
                                <span class="sensitive-data">${formatCustomerHistoryBody(ci.text || '')}</span>
                            </li>
                        `).join('')}
                    </ul>
                `;
            } else {
                const bodyText = String(item.content || '-').trim() || '-';
                bodyHtml += `<div class="customer-history-body ${item.completed ? 'completed-text' : ''}"><span class="sensitive-data">${formatCustomerHistoryBody(bodyText)}</span></div>`;
            }

            // Context chips
            const chips = [];
            if (item.parentActivityChip) {
                const pa = item.parentActivityChip;
                chips.push(`
                    <span class="customer-history-chip clickable" onclick="openActivityFromCustomerHistory('${escapeHtml(String(pa.activityId))}', '${safeCustomerId}')" title="פתח את הפעילות">
                        ${pa.icon} <span>מתוך ${escapeHtml(pa.type)}${pa.snippet ? `: <span class="sensitive-data">${escapeHtml(pa.snippet)}</span>` : ''}</span>
                    </span>
                `);
            }
            if (item.contactChip) {
                const cc = item.contactChip;
                chips.push(`
                    <span class="customer-history-chip contact-chip clickable" onclick="openContactFromCustomerHistory('${escapeHtml(String(cc.contactId))}', '${safeCustomerId}')" title="צפה באיש הקשר">
                        ${APP_ICONS.CONTACT} <span class="sensitive-data">${escapeHtml(cc.name)}${cc.role ? ` (${escapeHtml(cc.role)})` : ''}</span>
                    </span>
                `);
            }
            if (item.dealChip) {
                const dc = item.dealChip;
                chips.push(`
                    <span class="customer-history-chip deal-chip clickable" onclick="openDealFromCustomerHistory('${escapeHtml(String(dc.dealId))}', '${safeCustomerId}')" title="צפה בעסקה">
                        ${APP_ICONS.BRIEFCASE} <span class="sensitive-data">${escapeHtml(dc.label)}</span>
                    </span>
                `);
            }
            if (item.mentionOriginChip) {
                const mo = item.mentionOriginChip;
                chips.push(`
                    <span class="customer-history-chip mention-chip ${mo.onClick ? 'clickable' : ''}" ${mo.onClick ? `onclick="${mo.onClick}"` : ''}>
                        <span>${escapeHtml(mo.label)}${mo.subject ? `: <span class="sensitive-data">${escapeHtml(mo.subject)}</span>` : ''}</span>
                    </span>
                `);
            }
            if (item.activityDateText) {
                chips.push(`<span class="customer-history-chip">${APP_ICONS.CLOCK} מועד: ${escapeHtml(item.activityDateText)}</span>`);
            }
            if (item.completedAtText) {
                chips.push(`<span class="customer-history-chip" style="color: #15803d; border-color: #bbf7d0; background: #f0fdf4;">בוצע ב-${escapeHtml(item.completedAtText)}</span>`);
            }
            if (item.editedInfoText) {
                chips.push(`<span class="customer-history-chip">${escapeHtml(item.editedInfoText)}</span>`);
            }
            if (item.isLocalNote) {
                chips.push('<span class="customer-history-chip">שמור מקומית</span>');
            }

            const authorParts = [];
            if (item.author && item.author !== '-') {
                authorParts.push(`נכתב ע"י: ${escapeHtml(String(item.author))}`);
            }
            if (item.assignedTo && item.assignedTo !== item.author) {
                authorParts.push(`משויך ל: ${escapeHtml(String(item.assignedTo))}`);
            }

            return `
                <div class="customer-history-item cat-${item.category} ${item.completed ? 'is-completed' : ''}">
                    <div class="customer-history-item-header">
                        <div class="customer-history-badges">
                            <span class="customer-history-source-badge cat-${item.category}">
                                ${item.icon}
                                <span>${escapeHtml(item.sourceLabel)}</span>
                            </span>
                            ${statusPillHtml}
                        </div>
                        <div class="customer-history-meta-right">
                            <span class="customer-history-date">${escapeHtml(dateDisplay)}</span>
                            ${actionsHtml}
                        </div>
                    </div>
                    ${bodyHtml}
                    ${(chips.length > 0 || authorParts.length > 0) ? `
                        <div class="customer-history-footer">
                            <div class="customer-history-context-chips">${chips.join('')}</div>
                            ${authorParts.length > 0 ? `<span>${authorParts.join(' • ')}</span>` : ''}
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');

    container.innerHTML = `
        ${filtersHtml}
        <div class="customer-history-list">${itemsHtml}</div>
    `;
}

async function loadCustomerNotesHistory(customerId, containerId = 'customer-notes-history') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const loadToken = String(++customerHistoryLoadSeq);
    container.dataset.loadToken = loadToken;
    container.innerHTML = '<div class="spinner"></div>';

    try {
        // 1. Fetch customer core record, linked contacts, and linked deals in parallel
        const [customerRes, contactsRes, dealsRes] = await Promise.all([
            supabaseClient
                .from('customers')
                .select('customer_id, business_name, primary_contact_id')
                .eq('customer_id', customerId)
                .maybeSingle(),
            supabaseClient
                .from('contacts')
                .select('*')
                .eq('customer_id', customerId),
            supabaseClient
                .from('deals')
                .select('*')
                .eq('customer_id', customerId)
        ]);

        if (container.dataset.loadToken !== loadToken) return;

        const customerRecord = customerRes.data || customers.find(c => c.customer_id === customerId) || null;
        const contactMap = new Map();
        (contactsRes.data || []).forEach(c => contactMap.set(c.contact_id, c));

        // Ensure primary_contact_id is also included even if contacts.customer_id wasn't set on it
        if (customerRecord?.primary_contact_id && !contactMap.has(customerRecord.primary_contact_id)) {
            const { data: primaryContact } = await supabaseClient
                .from('contacts')
                .select('*')
                .eq('contact_id', customerRecord.primary_contact_id)
                .maybeSingle();
            if (primaryContact) {
                contactMap.set(primaryContact.contact_id, primaryContact);
            }
        }

        const customerContacts = Array.from(contactMap.values());
        const contactIds = customerContacts.map(c => c.contact_id);
        const contactIdSet = new Set(contactIds.map(id => String(id).toLowerCase()));

        const customerDeals = dealsRes.data || [];
        const dealMap = new Map();
        customerDeals.forEach(d => dealMap.set(d.deal_id, d));
        const dealIds = customerDeals.map(d => d.deal_id);
        const dealIdSet = new Set(dealIds.map(id => String(id).toLowerCase()));

        const mentionSearchIds = [...dealIds, ...contactIds];

        // 2. Fetch linked activities (by customer_id, contact_id, deal_id), sticky notes, and cross-entity @mentions in parallel
        const [
            directActivitiesRes,
            contactActivitiesData,
            dealActivitiesData,
            customerNotesData,
            dealNotesData,
            mentionedActivitiesRaw,
            mentionedActivityNotesRaw,
            mentionedContactsRaw,
            mentionedDealsRaw,
            mentionedCustomersRaw
        ] = await Promise.all([
            supabaseClient
                .from('activities')
                .select('*')
                .eq('customer_id', customerId)
                .order('created_at', { ascending: false }),
            (contactIds.length > 0 && window.crmCapabilities?.contactInActivity !== false)
                ? supabaseClient
                    .from('activities')
                    .select('*')
                    .in('contact_id', contactIds)
                    .then(r => (r.error ? [] : (r.data || [])))
                    .catch(() => [])
                : Promise.resolve([]),
            dealIds.length > 0
                ? supabaseClient
                    .from('activities')
                    .select('*')
                    .in('deal_id', dealIds)
                    .then(r => (r.error ? [] : (r.data || [])))
                    .catch(() => [])
                : Promise.resolve([]),
            supabaseClient
                .from('notes')
                .select('*')
                .eq('customer_id', customerId)
                .then(r => (r.error ? [] : (r.data || [])))
                .catch(() => []),
            dealIds.length > 0
                ? supabaseClient
                    .from('notes')
                    .select('*')
                    .in('deal_id', dealIds)
                    .then(r => (r.error ? [] : (r.data || [])))
                    .catch(() => [])
                : Promise.resolve([]),
            queryTableByMentionIds('activities', 'description', '*', mentionSearchIds),
            queryTableByMentionIds('activity_notes', 'content', '*', mentionSearchIds),
            queryTableByMentionIds('contacts', 'notes', '*', mentionSearchIds),
            queryTableByMentionIds('deals', 'notes', '*', mentionSearchIds),
            queryTableByMentionIds('customers', 'notes', '*', mentionSearchIds)
        ]);

        if (container.dataset.loadToken !== loadToken) return;
        if (directActivitiesRes.error) throw directActivitiesRes.error;

        // Deduplicate directly & indirectly linked activities
        const linkedActivityMap = new Map();
        [
            ...(directActivitiesRes.data || []),
            ...(contactActivitiesData || []),
            ...(dealActivitiesData || [])
        ].forEach(act => {
            if (act && act.activity_id) linkedActivityMap.set(act.activity_id, act);
        });

        // Deduplicate cross-entity mentioned activities (only those NOT already linked to this customer)
        const mentionedActivityMap = new Map();
        (mentionedActivitiesRaw || []).forEach(act => {
            if (!act || !act.activity_id || linkedActivityMap.has(act.activity_id)) return;
            const matches = findCustomerMentionsInText(act.description, dealIdSet, contactIdSet);
            if (matches.length > 0) {
                mentionedActivityMap.set(act.activity_id, { activity: act, mentions: matches });
            }
        });

        // 3. Fetch activity_notes for all linked activities (chunked safely)
        const linkedActivityIds = Array.from(linkedActivityMap.keys());
        const linkedActivityNotesMap = new Map();
        if (linkedActivityIds.length > 0) {
            const chunkSize = 50;
            const chunks = [];
            for (let i = 0; i < linkedActivityIds.length; i += chunkSize) {
                chunks.push(linkedActivityIds.slice(i, i + chunkSize));
            }
            await Promise.all(chunks.map(async (chunk) => {
                try {
                    const { data, error } = await supabaseClient
                        .from('activity_notes')
                        .select('*')
                        .in('activity_id', chunk);
                    if (!error && Array.isArray(data)) {
                        data.forEach(an => {
                            if (an && an.id !== undefined) linkedActivityNotesMap.set(an.id, an);
                        });
                    }
                } catch (err) {
                    console.warn('Could not fetch activity_notes:', err);
                }
            }));
        }

        if (container.dataset.loadToken !== loadToken) return;

        // Deduplicate cross-entity mentioned activity_notes (not already in linkedActivityNotesMap)
        const mentionedActivityNotesMap = new Map();
        const missingParentActivityIds = new Set();
        (mentionedActivityNotesRaw || []).forEach(an => {
            if (!an || an.id === undefined || linkedActivityNotesMap.has(an.id)) return;
            const matches = findCustomerMentionsInText(an.content, dealIdSet, contactIdSet);
            if (matches.length > 0) {
                mentionedActivityNotesMap.set(an.id, { note: an, mentions: matches });
                if (an.activity_id && !linkedActivityMap.has(an.activity_id) && !mentionedActivityMap.has(an.activity_id)) {
                    missingParentActivityIds.add(an.activity_id);
                }
            }
        });

        // Fetch any missing parent activities for mentioned activity_notes
        const extraParentActivityMap = new Map();
        if (missingParentActivityIds.size > 0) {
            try {
                const { data: extraParents } = await supabaseClient
                    .from('activities')
                    .select('*')
                    .in('activity_id', Array.from(missingParentActivityIds));
                (extraParents || []).forEach(a => extraParentActivityMap.set(a.activity_id, a));
            } catch (err) {
                console.warn('Could not fetch parent activities for mentioned notes:', err);
            }
        }

        // Resolve customer names for cross-entity mentions (from cache + fallback query)
        const customerNameMap = new Map();
        (typeof customers !== 'undefined' && Array.isArray(customers) ? customers : []).forEach(c => {
            if (c && c.customer_id) customerNameMap.set(c.customer_id, c.business_name);
        });
        if (customerRecord) {
            customerNameMap.set(customerRecord.customer_id, customerRecord.business_name);
        }

        const otherCustomerIds = new Set();
        mentionedActivityMap.forEach(({ activity }) => {
            if (activity.customer_id && !customerNameMap.has(activity.customer_id)) otherCustomerIds.add(activity.customer_id);
        });
        extraParentActivityMap.forEach(act => {
            if (act.customer_id && !customerNameMap.has(act.customer_id)) otherCustomerIds.add(act.customer_id);
        });
        (mentionedContactsRaw || []).forEach(c => {
            if (c.customer_id && !customerNameMap.has(c.customer_id)) otherCustomerIds.add(c.customer_id);
        });
        (mentionedDealsRaw || []).forEach(d => {
            if (d.customer_id && !customerNameMap.has(d.customer_id)) otherCustomerIds.add(d.customer_id);
        });

        if (otherCustomerIds.size > 0) {
            try {
                const { data: extraCustomers } = await supabaseClient
                    .from('customers')
                    .select('customer_id, business_name')
                    .in('customer_id', Array.from(otherCustomerIds));
                (extraCustomers || []).forEach(c => customerNameMap.set(c.customer_id, c.business_name));
            } catch (err) {
                console.warn('Could not fetch referenced customer names:', err);
            }
        }

        if (container.dataset.loadToken !== loadToken) return;

        // 4. Build unified timeline items
        const timelineItems = [];
        const safeCustomerIdAttr = escapeHtml(String(customerId));

        const resolveContactById = (cid) => {
            if (!cid) return null;
            if (contactMap.has(cid)) return contactMap.get(cid);
            if (typeof contacts !== 'undefined' && Array.isArray(contacts)) {
                return contacts.find(c => c.contact_id === cid) || null;
            }
            return null;
        };

        // 4a. Linked activities & customer notes
        linkedActivityMap.forEach(activity => {
            const type = activity.activity_type || 'כללי';
            const isCustomerNote = type === 'הערה';
            const parsedCreated = parseCustomerHistoryDate(activity.created_at);
            const activityDateObj = activity.activity_date ? parseCustomerHistoryDate(activity.activity_date).date : null;
            const completedAtObj = activity.completed_at ? parseCustomerHistoryDate(activity.completed_at).date : null;
            const editedAtObj = activity.edited_at ? parseCustomerHistoryDate(activity.edited_at).date : null;

            const linkedContact = resolveContactById(activity.contact_id);
            const linkedDeal = activity.deal_id ? dealMap.get(activity.deal_id) : null;

            timelineItems.push({
                id: `act:${activity.activity_id}`,
                category: isCustomerNote ? 'customer_note' : 'activity',
                sourceLabel: isCustomerNote ? 'הערת לקוח' : `פעילות • ${type}`,
                icon: getCustomerHistoryActivityIcon(type),
                content: activity.description || '-',
                date: parsedCreated.date,
                sortTimestamp: parsedCreated.timestamp,
                hasExactDate: parsedCreated.hasExactDate,
                author: activity.created_by || 'מערכת',
                assignedTo: activity.assigned_to || null,
                completed: !isCustomerNote && !!activity.completed,
                showStatus: !isCustomerNote,
                activityId: activity.activity_id,
                contactChip: linkedContact ? {
                    contactId: linkedContact.contact_id,
                    name: linkedContact.contact_name,
                    role: linkedContact.role
                } : null,
                dealChip: activity.deal_id ? {
                    dealId: activity.deal_id,
                    label: getCustomerHistoryDealLabel(linkedDeal)
                } : null,
                activityDateText: (!isCustomerNote && activityDateObj) ? formatCustomerHistoryDate(activityDateObj, true) : null,
                completedAtText: (!isCustomerNote && activity.completed && completedAtObj) ? formatCustomerHistoryDate(completedAtObj, true) : null,
                editedInfoText: editedAtObj ? `נערך ב-${formatCustomerHistoryDate(editedAtObj, true)}${activity.edited_by ? ` ע"י ${activity.edited_by}` : ''}` : null
            });
        });

        // 4b. Activity notes (separate timeline items by their created_at timestamp)
        linkedActivityNotesMap.forEach(note => {
            const parentAct = linkedActivityMap.get(note.activity_id);
            const parsedCreated = parseCustomerHistoryDate(note.created_at);
            const completedAtObj = note.completed_at ? parseCustomerHistoryDate(note.completed_at).date : null;
            const parentType = parentAct?.activity_type || 'פעילות';
            const parentContact = resolveContactById(parentAct?.contact_id);
            const parentDeal = parentAct?.deal_id ? dealMap.get(parentAct.deal_id) : null;

            timelineItems.push({
                id: `actnote:${note.id}`,
                category: 'activity_note',
                sourceLabel: 'הערה בפעילות',
                icon: APP_ICONS.NOTE,
                content: note.content || '-',
                date: parsedCreated.date,
                sortTimestamp: parsedCreated.timestamp,
                hasExactDate: parsedCreated.hasExactDate,
                author: note.created_by || 'מערכת',
                completed: !!note.completed,
                showStatus: !!note.completed,
                activityId: note.activity_id,
                activityNoteId: note.id,
                parentActivityChip: {
                    activityId: note.activity_id,
                    type: parentType,
                    icon: getCustomerHistoryActivityIcon(parentType),
                    snippet: truncateHistorySnippet(parentAct?.description || '', 50)
                },
                contactChip: parentContact ? {
                    contactId: parentContact.contact_id,
                    name: parentContact.contact_name,
                    role: parentContact.role
                } : null,
                dealChip: parentAct?.deal_id ? {
                    dealId: parentAct.deal_id,
                    label: getCustomerHistoryDealLabel(parentDeal)
                } : null,
                completedAtText: (note.completed && completedAtObj) ? formatCustomerHistoryDate(completedAtObj, true) : null
            });
        });

        // 4c. Contact notes (from all contacts linked to this customer)
        customerContacts.forEach(contact => {
            const parsedNotes = parseContactNotesForHistory(contact.notes);
            parsedNotes.forEach((entry, idx) => {
                const parsedDate = parseCustomerHistoryDate(entry.timestamp, contact.updated_at || contact.created_at);
                timelineItems.push({
                    id: `cnote:${contact.contact_id}:${idx}`,
                    category: 'contact_note',
                    sourceLabel: 'הערת איש קשר',
                    icon: APP_ICONS.CONTACT,
                    content: entry.content,
                    date: parsedDate.date,
                    sortTimestamp: parsedDate.timestamp,
                    hasExactDate: parsedDate.hasExactDate,
                    author: entry.author || '-',
                    contactId: contact.contact_id,
                    contactChip: {
                        contactId: contact.contact_id,
                        name: contact.contact_name,
                        role: contact.role
                    }
                });
            });
        });

        // 4d. Deal general notes (deals.notes only — deal_items.notes intentionally excluded)
        customerDeals.forEach(deal => {
            if (!deal.notes || !String(deal.notes).trim()) return;
            const parsedDate = parseCustomerHistoryDate(deal.created_at || deal.updated_at);
            const dealContact = deal.contact_id ? contactMap.get(deal.contact_id) : null;
            timelineItems.push({
                id: `dnote:${deal.deal_id}`,
                category: 'deal_note',
                sourceLabel: 'הערת עסקה',
                icon: APP_ICONS.BRIEFCASE,
                content: deal.notes.trim(),
                date: parsedDate.date,
                sortTimestamp: parsedDate.timestamp,
                hasExactDate: parsedDate.hasExactDate,
                author: deal.created_by || 'מערכת',
                dealId: deal.deal_id,
                dealChip: {
                    dealId: deal.deal_id,
                    label: getCustomerHistoryDealLabel(deal)
                },
                contactChip: dealContact ? {
                    contactId: dealContact.contact_id,
                    name: dealContact.contact_name,
                    role: dealContact.role
                } : null
            });
        });

        // 4e. Sticky Notes & Checklists (from Supabase notes table + unsynced localStorage notes)
        const stickyNoteMap = new Map();
        [...(customerNotesData || []), ...(dealNotesData || [])].forEach(n => {
            if (n && n.note_id) stickyNoteMap.set(n.note_id, n);
        });
        try {
            const localNotesRaw = localStorage.getItem('crm_notes');
            const localNotes = localNotesRaw ? JSON.parse(localNotesRaw) : [];
            localNotes.forEach(n => {
                if (!n || !n.note_id || stickyNoteMap.has(n.note_id)) return;
                if (n.customer_id === customerId || (n.deal_id && dealMap.has(n.deal_id))) {
                    stickyNoteMap.set(n.note_id, n);
                }
            });
        } catch (err) {
            console.warn('Could not read local notes for customer history:', err);
        }

        stickyNoteMap.forEach(note => {
            const parsedDate = parseCustomerHistoryDate(note.created_at || note.updated_at);
            const linkedDeal = note.deal_id ? dealMap.get(note.deal_id) : null;
            const isList = note.is_list === true;
            timelineItems.push({
                id: `snote:${note.note_id}`,
                category: 'sticky_note',
                sourceLabel: `${note.is_pinned ? '📌 ' : ''}${isList ? 'רשימת משימות' : 'פתק'}`,
                icon: APP_ICONS.NOTE,
                title: note.title || '',
                content: isList ? '' : (note.content || ''),
                checklistItems: isList && Array.isArray(note.items) ? note.items : null,
                date: parsedDate.date,
                sortTimestamp: parsedDate.timestamp,
                hasExactDate: parsedDate.hasExactDate,
                noteId: note.note_id,
                isLocalNote: String(note.note_id).startsWith('local-'),
                dealChip: note.deal_id ? {
                    dealId: note.deal_id,
                    label: getCustomerHistoryDealLabel(linkedDeal)
                } : null
            });
        });

        // 4f. Cross-entity @Mentions (other activities, activity_notes, contacts, deals, customers)
        const mentionIcon = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"></path></svg>';

        mentionedActivityMap.forEach(({ activity }) => {
            const parsedDate = parseCustomerHistoryDate(activity.created_at);
            const otherCustName = activity.customer_id ? (customerNameMap.get(activity.customer_id) || 'לקוח אחר') : 'פעילות כללית';
            const actType = activity.activity_type || 'פעילות';
            const openCmd = `openActivityFromCustomerHistory('${escapeHtml(String(activity.activity_id))}', '${safeCustomerIdAttr}')`;
            timelineItems.push({
                id: `mact:${activity.activity_id}`,
                category: 'mention',
                sourceLabel: `אזכור • ${actType}`,
                icon: mentionIcon,
                content: activity.description || '-',
                date: parsedDate.date,
                sortTimestamp: parsedDate.timestamp,
                hasExactDate: parsedDate.hasExactDate,
                author: activity.created_by || 'מערכת',
                completed: !!activity.completed,
                showStatus: actType !== 'הערה',
                openOnClick: openCmd,
                mentionOriginChip: {
                    label: `מתוך ${actType}`,
                    subject: otherCustName,
                    onClick: openCmd
                }
            });
        });

        mentionedActivityNotesMap.forEach(({ note }) => {
            const parsedDate = parseCustomerHistoryDate(note.created_at);
            const parentAct = mentionedActivityMap.get(note.activity_id)?.activity || extraParentActivityMap.get(note.activity_id) || null;
            const otherCustName = parentAct?.customer_id ? (customerNameMap.get(parentAct.customer_id) || 'לקוח אחר') : 'פעילות אחרת';
            const parentType = parentAct?.activity_type || 'פעילות';
            const openCmd = note.activity_id
                ? `openActivityFromCustomerHistory('${escapeHtml(String(note.activity_id))}', '${safeCustomerIdAttr}')`
                : '';
            timelineItems.push({
                id: `mactnote:${note.id}`,
                category: 'mention',
                sourceLabel: 'אזכור • הערה בפעילות',
                icon: mentionIcon,
                content: note.content || '-',
                date: parsedDate.date,
                sortTimestamp: parsedDate.timestamp,
                hasExactDate: parsedDate.hasExactDate,
                author: note.created_by || 'מערכת',
                completed: !!note.completed,
                showStatus: !!note.completed,
                openOnClick: openCmd,
                mentionOriginChip: {
                    label: `מתוך הערה ב${parentType}`,
                    subject: otherCustName,
                    onClick: openCmd
                }
            });
        });

        (mentionedContactsRaw || []).forEach(otherContact => {
            if (!otherContact || contactMap.has(otherContact.contact_id)) return;
            const entries = parseContactNotesForHistory(otherContact.notes);
            const otherCustName = otherContact.customer_id ? customerNameMap.get(otherContact.customer_id) : null;
            entries.forEach((entry, idx) => {
                if (findCustomerMentionsInText(entry.content, dealIdSet, contactIdSet).length === 0) return;
                const parsedDate = parseCustomerHistoryDate(entry.timestamp, otherContact.updated_at || otherContact.created_at);
                const openCmd = `openContactFromCustomerHistory('${escapeHtml(String(otherContact.contact_id))}', '${safeCustomerIdAttr}')`;
                timelineItems.push({
                    id: `mcnote:${otherContact.contact_id}:${idx}`,
                    category: 'mention',
                    sourceLabel: 'אזכור • הערת איש קשר',
                    icon: mentionIcon,
                    content: entry.content,
                    date: parsedDate.date,
                    sortTimestamp: parsedDate.timestamp,
                    hasExactDate: parsedDate.hasExactDate,
                    author: entry.author || '-',
                    openOnClick: openCmd,
                    mentionOriginChip: {
                        label: 'איש קשר',
                        subject: otherCustName ? `${otherContact.contact_name} (${otherCustName})` : otherContact.contact_name,
                        onClick: openCmd
                    }
                });
            });
        });

        (mentionedDealsRaw || []).forEach(otherDeal => {
            if (!otherDeal || dealMap.has(otherDeal.deal_id)) return;
            if (findCustomerMentionsInText(otherDeal.notes, dealIdSet, contactIdSet).length === 0) return;
            const parsedDate = parseCustomerHistoryDate(otherDeal.created_at);
            const otherCustName = otherDeal.customer_id ? (customerNameMap.get(otherDeal.customer_id) || 'לקוח אחר') : 'עסקה';
            const openCmd = `openDealFromCustomerHistory('${escapeHtml(String(otherDeal.deal_id))}', '${safeCustomerIdAttr}')`;
            timelineItems.push({
                id: `mdnote:${otherDeal.deal_id}`,
                category: 'mention',
                sourceLabel: 'אזכור • הערת עסקה',
                icon: mentionIcon,
                content: otherDeal.notes,
                date: parsedDate.date,
                sortTimestamp: parsedDate.timestamp,
                hasExactDate: parsedDate.hasExactDate,
                author: otherDeal.created_by || 'מערכת',
                openOnClick: openCmd,
                mentionOriginChip: {
                    label: 'עסקה של',
                    subject: otherCustName,
                    onClick: openCmd
                }
            });
        });

        (mentionedCustomersRaw || []).forEach(otherCust => {
            if (!otherCust || otherCust.customer_id === customerId) return;
            const { text: cleanNotes } = extractExtendedData(otherCust.notes || '');
            if (!cleanNotes || findCustomerMentionsInText(cleanNotes, dealIdSet, contactIdSet).length === 0) return;
            const parsedDate = parseCustomerHistoryDate(otherCust.updated_at || otherCust.created_at);
            const openCmd = `openCustomerFromCustomerHistory('${escapeHtml(String(otherCust.customer_id))}')`;
            timelineItems.push({
                id: `mcustnote:${otherCust.customer_id}`,
                category: 'mention',
                sourceLabel: 'אזכור • הערת לקוח',
                icon: mentionIcon,
                content: cleanNotes,
                date: parsedDate.date,
                sortTimestamp: parsedDate.timestamp,
                hasExactDate: parsedDate.hasExactDate,
                openOnClick: openCmd,
                mentionOriginChip: {
                    label: 'לקוח',
                    subject: otherCust.business_name || 'לקוח אחר',
                    onClick: openCmd
                }
            });
        });

        // 5. Sort newest first (items with exact timestamps first when timestamps tie)
        timelineItems.sort((a, b) => {
            if (b.sortTimestamp !== a.sortTimestamp) {
                return b.sortTimestamp - a.sortTimestamp;
            }
            if (a.hasExactDate !== b.hasExactDate) {
                return a.hasExactDate ? -1 : 1;
            }
            return String(b.id).localeCompare(String(a.id));
        });

        // Compute per-category counts
        const counts = {};
        timelineItems.forEach(item => {
            counts[item.category] = (counts[item.category] || 0) + 1;
        });

        const prevState = customerHistoryState[containerId];
        const activeFilter = (prevState && prevState.customerId === customerId)
            ? (prevState.activeFilter || 'all')
            : 'all';

        customerHistoryState[containerId] = {
            customerId,
            items: timelineItems,
            counts,
            activeFilter
        };

        renderCustomerHistory(containerId);

    } catch (error) {
        console.error('Error loading customer notes history:', error);
        if (container.dataset.loadToken === loadToken) {
            container.innerHTML = '<div class="customer-history-empty" style="color: var(--error-color);">שגיאה בטעינת היסטוריה</div>';
        }
    }
}

function deleteCustomer(customerId) {
    showConfirmModal('מחיקת לקוח', 'האם אתה בטוח שברצונך למחוק לקוח זה? פעולה זו תמחק גם את כל העסקאות הקשורות אליו.', async () => {
        try {
            // Fetch info before delete
            const deletedCustomer = customers.find(c => c.customer_id === customerId) || {};
            const customerName = deletedCustomer.business_name || 'לא ידוע';
            const logDescription = `מחיקת לקוח: ${customerName}. טלפון: ${deletedCustomer.phone || '-'}. עיר: ${deletedCustomer.city || '-'}`;

            const { error } = await supabaseClient
                .from('customers')
                .delete()
                .eq('customer_id', customerId);
            
            if (error) throw error;
            
            // Log the action
            logAction('delete', 'customer', customerId, customerName, logDescription, deletedCustomer, null);
            
            showAlert(' הלקוח נמחק בהצלחה', 'success');
            await refreshAllUI();
            
        } catch (error) {
            console.error('❌ Error deleting customer:', error);
            showAlert('שגיאה במחיקת הלקוח: ' + error.message, 'error');
        }
    });
}

// ============================================
// Customer Details & Notes
// ============================================

async function toggleCustomerActiveStatus(event, customerId, currentlyActive) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    const result = await Swal.fire({
        title: currentlyActive ? 'הפוך ללא פעיל?' : 'הפוך לפעיל?',
        text: `האם אתה בטוח שברצונך לשנות את סטטוס הלקוח ל${currentlyActive ? 'לא פעיל' : 'פעיל'}?`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: currentlyActive ? '#ef4444' : '#10b981',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'כן, בצע',
        cancelButtonText: 'ביטול',
        reverseButtons: true
    });

    if (!result.isConfirmed) return;

    try {
        const { error } = await supabaseClient
            .from('customers')
            .update({ active: !currentlyActive })
            .eq('customer_id', customerId);

        if (error) throw error;

        // Log the action
        const customer = customers.find(c => c.customer_id === customerId);
        const customerName = customer ? customer.business_name : 'לקוח';
        logAction('update', 'customer', customerId, customerName, `שינוי סטטוס לקוח ל${currentlyActive ? 'לא פעיל' : 'פעיל'}`, { active: currentlyActive }, { active: !currentlyActive });

        showAlert(` הלקוח סומן כ${currentlyActive ? 'לא פעיל' : 'פעיל'} בהצלחה`, 'success');
        
        // Refresh customer details modal ONLY if it is currently open
        const modal = document.getElementById('customer-details-modal');
        if (modal && modal.classList.contains('active') && modal.dataset.currentCustomerId === customerId) {
            viewCustomerDetails(customerId);
        }
        
        // Reload all customers to update the list
        await loadCustomers();
        
        // Re-filter the current list
        filterCustomers(true);
        
    } catch (error) {
        console.error('❌ Error toggling customer status:', error);
        showAlert('שגיאה בעדכון סטטוס הלקוח: ' + error.message, 'error');
    }
}

async function switchToEditCustomer(customerId) {
    closeCustomerDetailsModal();
    // Try to find it in global customers first
    let customer = customers.find(c => c.customer_id === customerId);
    
    if (!customer) {
        try {
            const { data } = await supabaseClient.from('customers').select('*').eq('customer_id', customerId).single();
            customer = data;
        } catch (e) {
            console.error('Error fetching customer for edit:', e);
            showAlert('שגיאה בטעינת לקוח לעריכה', 'error');
            return;
        }
    }
    
    if (customer) {
        // Prepare for edit format if needed, but editCustomer usually takes the object directly
        editCustomer(customer);
    }
}

async function viewCustomerDetails(customerId) {
    // Create or get modal
    let modal = document.getElementById('customer-details-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'customer-details-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 700px;">
                <div class="modal-header">
                    <h2>פרטי לקוח</h2>
                    <button class="modal-close" onclick="closeCustomerDetailsModal()">${APP_ICONS.X}</button>
                </div>
                <div id="customer-details-content">
                    <div class="spinner"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    modal.classList.add('active');
    modal.dataset.currentCustomerId = customerId;
    
    // Load customer details
    try {
        const { data: customer, error } = await supabaseClient
            .from('customers')
            .select(`
                *,
                primary_contact:contacts!customers_primary_contact_id_fkey (
                    contact_id,
                    contact_name,
                    phone,
                    email,
                    role
                )
            `)
            .eq('customer_id', customerId)
            .single();
        
        if (error) throw error;
        
        const typeBadgeClass = {
            'חנות': 'badge-new',
            'קבלן': 'badge-won',
            'מחסן': 'badge-pending',
            'מפעל': 'badge-lost',
            'אחר': 'badge-pending'
        }[customer.customer_type] || 'badge-new';
        
        document.getElementById('customer-details-content').innerHTML = `
            <div style="margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <div style="display: flex; gap: 0.5rem; align-items: center;">
                            <h3 style="margin: 0; color: var(--primary-color);"><span class="sensitive-data">${customer.business_name}</span></h3>
                            ${customer.customer_type ? `<span class="badge ${typeBadgeClass}">${customer.customer_type}</span>` : ''}
                        </div>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button type="button" class="btn btn-sm ${customer.active !== false ? 'btn-success' : 'btn-danger'}" 
                                onclick="toggleCustomerActiveStatus(event, '${customer.customer_id}', ${customer.active !== false})">
                            ${customer.active !== false 
                                ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 5px;"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><polyline points="17 11 19 13 23 9"></polyline></svg> לקוח פעיל' 
                                : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 5px;"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="18" y1="8" x2="23" y2="13"></line><line x1="23" y1="8" x2="18" y2="13"></line></svg> לקוח לא פעיל'}
                        </button>
                        <button type="button" class="btn btn-sm btn-secondary" onclick="switchToEditCustomer('${customer.customer_id}')">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 5px;"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg> ערוך פרטים
                        </button>
                    </div>
                </div>

                ${customer.primary_contact ? `
                <div style="background: var(--bg-secondary); border: 1px solid var(--primary-color); border-radius: 8px; padding: 1rem; margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                         <h4 style="margin: 0; color: var(--primary-color); font-size: 1rem; display: flex; align-items: center; gap: 5px;">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color: #fbbf24;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            איש קשר מוביל
                         </h4>
                         <button class="btn btn-sm btn-secondary" style="font-size: 0.8rem; padding: 0.2rem 0.5rem; display: flex; align-items: center; gap: 5px;" onclick="window.returnToCustomerId = '${customer.customer_id}'; closeCustomerDetailsModal(); viewContactDetails('${customer.primary_contact.contact_id}');">
                            פרטים מלאים 
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"></path><polyline points="12 19 5 12 12 5"></polyline></svg>
                         </button>
                    </div>
                    <div class="form-grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                        <div class="deal-card-info">
                            <span class="deal-card-label">שם:</span>
                            <span class="deal-card-value font-medium"><span class="sensitive-data">${customer.primary_contact.contact_name}</span></span>
                        </div>
                        <div class="deal-card-info">
                            <span class="deal-card-label">תפקיד:</span>
                            <span class="deal-card-value">${customer.primary_contact.role || '-'}</span>
                        </div>
                        <div class="deal-card-info">
                            <span class="deal-card-label">טלפון:</span>
                            <span class="deal-card-value">
                                 ${(() => {
                                     const p = customer.primary_contact.phone;
                                     if (!p) return '-';
                                     return p.split(/[,;\n]/).map(part => part.trim()).filter(Boolean).map(num => {
                                         // Basic cleanup for link
                                         const cleanNum = num.replace(/[^\d+]/g, '');
                                         // Check if mobile (starts with 05 or 9725)
                                         const isMobile = isMobileNumber(num);
                                         const waNum = cleanNum.replace(/^0/, '972');
                                         
                                         return `
                                            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem; flex-wrap: wrap;">
                                                <a href="tel:${cleanNum}" style="word-break: break-all;" data-customer-name="${(customer.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(customer.primary_contact?.contact_name || '').replace(/"/g, '&quot;')}"><span class="sensitive-data">${num}</span></a>
                                                ${isMobile ? `
                                                <a href="https://wa.me/${waNum}" target="_blank" title="ווטסאפ" style="flex-shrink: 0;">
                                                    <img src="images/whatsapp.png" style="width: 16px; height: 16px; display: block;">
                                                </a>` : ''}
                                            </div>
                                         `;
                                     }).join('');
                                 })()}

                            </span>
                        </div>
                        <div class="deal-card-info">
                            <span class="deal-card-label">אימייל:</span>
                            <span class="deal-card-value">
                                 ${customer.primary_contact.email ? `<a href="mailto:${customer.primary_contact.email}"><span class="sensitive-data">${customer.primary_contact.email}</span></a>` : '-'}
                            </span>
                        </div>
                    </div>
                </div>
                ` : ''}

                <div class="form-grid">
                    ${(!customer.primary_contact && customer.contact_name) ? `
                    <div class="deal-card-info">
                        <span class="deal-card-label">איש קשר (עסק):</span>
                        <span class="deal-card-value">
                            ${customer.contact_name ? `<span class="sensitive-data">${customer.contact_name}</span>` : '-'}
                        </span>
                    </div>
                    ` : ''}

                    ${(!customer.primary_contact || (customer.phone && customer.phone !== customer.primary_contact.phone)) ? `
                    <div class="deal-card-info">
                        <span class="deal-card-label">טלפון (עסק):</span>
                        <span class="deal-card-value">
                            ${customer.phone ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <span style="color: var(--text-primary);"><span class="sensitive-data">${customer.phone}</span></span>
                                    <a href="tel:${customer.phone}" title="התקשר" data-customer-name="${(customer.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(customer.contact_name || '').replace(/"/g, '&quot;')}">
                                        <img src="images/call.png" alt="Call" style="width: 16px; height: 16px; vertical-align: middle;">
                                    </a>
                                </div>
                            ` : '-'}
                        </span>
                    </div>
                    ` : ''}

                    ${(!customer.primary_contact || (customer.email && customer.email !== customer.primary_contact.email)) ? `
                    <div class="deal-card-info">
                        <span class="deal-card-label">אימייל (עסק):</span>
                        <span class="deal-card-value">
                            ${customer.email ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <a href="mailto:${customer.email}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${customer.email}</span></a>
                                    <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${customer.email}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                                </div>
                            ` : '-'}
                        </span>
                    </div>
                    ` : ''}

                    <div class="deal-card-info">
                        <span class="deal-card-label">כתובת:</span>
                        <span class="deal-card-value"><span class="sensitive-data">${customer.city || '-'}</span> ${customer.city ? renderNavigationIcon(customer.city) : ''}</span>
                    </div>
                    ${customer.source ? `
                        <div class="deal-card-info">
                            <span class="deal-card-label">מקור:</span>
                            <span class="deal-card-value">${customer.source}</span>
                        </div>
                    ` : ''}
                    ${(() => {
                        if (!customer.notes) return '';
                        const { text, data } = extractExtendedData(customer.notes);
                        let output = '';
                        
                        if (text) {
                            output += `
                                <div class="deal-card-info" style="grid-column: 1 / -1;">
                                    <span class="deal-card-label">הערות כלליות:</span>
                                    <span class="deal-card-value sensitive-data" style="white-space: pre-wrap;">${formatActivityText(text)}</span>
                                </div>
                            `;
                        }
                        
                        // Display additional addresses if present
                        if (data && data.additional_addresses && Array.isArray(data.additional_addresses) && data.additional_addresses.length > 0) {
                             output += `
                                <div class="deal-card-info" style="grid-column: 1 / -1; margin-top: 0.5rem; background: #f8fafc; padding: 0.5rem; border-radius: 8px; display: block;">
                                    <span class="deal-card-label" style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.25rem;">${APP_ICONS.LOCATION} כתובות נוספות:</span>
                                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                                        ${data.additional_addresses.map(addr => `
                                            <div style="display: flex; align-items: center; justify-content: flex-start; gap: 0.5rem; font-size: 0.95rem;">
                                                <div>
                                                    <span style="font-weight: 500;"><span class="sensitive-data">${addr.address}</span></span>
                                                    ${addr.description ? `<span style="color: var(--text-tertiary); margin-right: 0.5rem;"><span class="sensitive-data">(${addr.description})</span></span>` : ''}
                                                </div>
                                                ${renderNavigationIcon(addr.address)}
                                            </div>
                                        `).join('')}
                                    </div>
                                </div>
                             `;
                        }
                        
                        return output;
                    })()}
                </div>
            </div>
            
            <hr style="border: none; border-top: 1px solid var(--border-color); margin: 1.5rem 0;">
            
            <!-- Primary Contact Section -->
            <div style="margin-bottom: 1.5rem;">
                <h4 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.STAR_FILL} בחירת איש קשר מוביל</h4>
                <div style="display: flex; gap: 1rem; align-items: center;">
                    <select id="customer-primary-contact" class="form-select" style="flex: 1;">
                        <option value="">-- ללא איש קשר מוביל --</option>
                    </select>
                    <button type="button" class="btn btn-primary" onclick="savePrimaryContact('${customerId}')">${APP_ICONS.SAVE} שמור</button>
                </div>
                <div id="customer-contacts-list" style="margin-top: 1rem;">
                    <div class="spinner"></div>
                </div>
            </div>
            
            <hr style="border: none; border-top: 1px solid var(--border-color); margin: 1.5rem 0;">
            
            <!-- Add Note Section -->
            <div style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <h4 style="margin: 0; display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.NOTE} הוסף הערה חדשה</h4>
                    <button type="button" class="btn btn-sm btn-secondary" onclick="insertNamedLink('customer-new-note')" style="padding: 2px 8px; font-size: 0.8rem;">🔗 הוסף קישור</button>
                </div>
                <form onsubmit="addCustomerNote(event, '${customerId}')">
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <textarea id="customer-new-note" class="form-textarea" rows="4" 
                                  placeholder="הקלד הערה חדשה..." required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">${APP_ICONS.SAVE} שמור הערה</button>
                </form>
            </div>
            
            <!-- Deals Section -->
            <div style="margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                    <h4 style="margin: 0; color: var(--text-secondary); display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.BRIEFCASE} עסקאות</h4>
                    <button type="button" class="btn btn-sm btn-primary" onclick="createNewDealForCustomer('${customerId}')" style="display: flex; align-items: center; gap: 4px; padding: 0.3rem 0.6rem;">
                        ${APP_ICONS.PLUS} עסקה חדשה
                    </button>
                </div>
                <div id="view-customer-deals-list" style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 6px; padding: 1rem; max-height: 200px; overflow-y: auto;">
                    <div class="spinner"></div>
                </div>
            </div>
            
            <!-- Notes History Section -->
            <div style="margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                <h4 style="margin-bottom: 0.5rem; color: var(--text-secondary);">📜 היסטוריית הערות ופעילויות</h4>
                <div id="view-customer-notes-history" class="customer-history-wrapper">
                    <div class="spinner"></div>
                </div>
            </div>

            <hr style="border: none; border-top: 1px solid var(--border-color); margin: 1.5rem 0;">

            <!-- Resource Links Section -->
            <div class="resource-links-section">
                <div class="resource-links-header">
                    <h4 style="margin: 0; color: var(--text-secondary);">🔗 קישורים ומשאבים</h4>
                    <button class="btn btn-primary btn-sm" onclick="openLinkModal('${customerId}', 'customer')">
                        הוסף קישור
                    </button>
                </div>
                <div id="resource-links-container-${customerId}" class="resource-links-container" style="margin-top: 1rem;">
                    <div class="spinner"></div>
                </div>
            </div>
        `;
        
        // Load links
        loadResourceLinks(customerId, 'customer');

        // Load contacts for this customer
        loadCustomerContacts(customerId, customer.primary_contact_id);
        
        // Load customer deals
        loadCustomerDeals(customerId, 'view-customer-deals-list');

        // Load notes
        // Load history instead of just notes
        loadCustomerNotesHistory(customerId, 'view-customer-notes-history');

        setupMentionAutocomplete('customer-new-note');
        
    } catch (error) {
        console.error('❌ Error loading customer details:', error);
        document.getElementById('customer-details-content').innerHTML = `
            <div class="alert alert-error">שגיאה בטעינת פרטי הלקוח: ${error.message}</div>
        `;
    }
}

function createNewDealForCustomer(customerId) {
    const customer = customers.find(c => c.customer_id === customerId);
    if (!customer) {
        // Try fetching if not in memory (unlikely but safe)
        supabaseClient.from('customers').select('*').eq('customer_id', customerId).single()
            .then(({data}) => {
                if (data) {
                    closeCustomerDetailsModal();
                    selectNavigationItem('deals');
                    setTimeout(() => {
                        resetForm();
                        selectCustomer(data);
                    }, 100);
                } else {
                    showAlert('שגיאה: הלקוח לא נמצא', 'error');
                }
            });
        return;
    }
    
    closeCustomerDetailsModal();
    selectNavigationItem('deals');
    
    // Small delay to ensure the deals tab is ready
    setTimeout(() => {
        resetForm(); // Ensure clean slate
        selectCustomer(customer);
    }, 100);
}


function closeCustomerDetailsModal() {
    const modal = document.getElementById('customer-details-modal');
    if (modal) {
        modal.classList.remove('active');
    }
    
    // Navigate back to contact if history exists
    if (window.returnToContactId) {
        const contactId = window.returnToContactId;
        window.returnToContactId = null;
        viewContactDetails(contactId);
        return;
    }

    // Navigate back to deal if history exists
    if (window.returnToDealId) {
        const dealId = window.returnToDealId;
        window.returnToDealId = null;
        viewDealDetails(dealId);
        return;
    }

    // Navigate back to activity if history exists
    if (window.returnToActivityId) {
        const activityId = window.returnToActivityId;
        window.returnToActivityId = null;
        viewActivityDetails(activityId);
    }
}

async function loadCustomerContacts(customerId, primaryContactId) {
    const select = document.getElementById('customer-primary-contact');
    const container = document.getElementById('customer-contacts-list');
    
    select.innerHTML = '<option value="">-- ללא איש קשר מוביל --</option>';
    container.innerHTML = '<div class="spinner"></div>';
    
    try {
        const { data: customerContacts, error } = await supabaseClient
            .from('contacts')
            .select('*')
            .eq('customer_id', customerId)
            .order('contact_name');
        
        if (error) throw error;
        
        if (!customerContacts || customerContacts.length === 0) {
            container.innerHTML = `
                <p style="color: var(--text-tertiary); text-align: center;">
                    אין אנשי קשר משויכים ללקוח זה. 
                    <button class="btn btn-sm btn-primary" onclick="openContactModalForCustomer('${customerId}')" style="margin-right: 0.5rem;">
                        הוסף איש קשר
                    </button>
                </p>
            `;
            return;
        }
        
        // Populate dropdown
        customerContacts.forEach(contact => {
            const option = document.createElement('option');
            option.value = contact.contact_id;
            option.textContent = `${contact.contact_name}${contact.role ? ` (${contact.role})` : ''}`;
            if (contact.contact_id === primaryContactId) {
                option.selected = true;
            }
            select.appendChild(option);
        });
        
        // Display contacts list
        container.innerHTML = `
            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                אנשי קשר משויכים (${customerContacts.length}):
            </p>
            ${customerContacts.map(c => `
                <div style="display: inline-block; background: var(--bg-secondary); padding: 0.3rem 0.6rem; border-radius: 15px; margin: 0.2rem; font-size: 0.85rem; cursor: pointer;" onclick="window.returnToCustomerId = '${customerId}'; closeCustomerDetailsModal(); viewContactDetails('${c.contact_id}')">
                    ${APP_ICONS.CONTACT} <span class="sensitive-data">${c.contact_name}${c.role ? ` - ${c.role}` : ''}</span>
                    ${c.contact_id === primaryContactId ? `<span style="color: #fbbf24; margin-left: 5px;">${APP_ICONS.STAR_FILL}</span>` : ''}
                </div>
            `).join('')}
            <button class="btn btn-sm btn-secondary" onclick="openContactModalForCustomer('${customerId}')" style="margin-top: 0.5rem;">
                הוסף איש קשר
            </button>
        `;
        
    } catch (error) {
        console.error('❌ Error loading customer contacts:', error);
        container.innerHTML = '<p style="color: var(--error-color);">שגיאה בטעינת אנשי קשר</p>';
    }
}

function openContactModalForCustomer(customerId) {
    openContactModal();
    // Set the customer dropdown to this customer
    setTimeout(() => {
        document.getElementById('contact-customer').value = customerId;
    }, 100);
}

async function savePrimaryContact(customerId) {
    const contactId = document.getElementById('customer-primary-contact').value || null;
    
    try {
        // Get contact name to sync it
        let contactName = null;
        if (contactId) {
            const { data: contact } = await supabaseClient
                .from('contacts')
                .select('contact_name')
                .eq('contact_id', contactId)
                .single();
            if (contact) contactName = contact.contact_name;
        }

        const { error } = await supabaseClient
            .from('customers')
            .update({ 
                primary_contact_id: contactId,
                contact_name: contactName
            })
            .eq('customer_id', customerId);
        
        if (error) throw error;
        
        showAlert(' איש הקשר המוביל עודכן בהצלחה', 'success');
        
        // Reload customers to update cards
        await loadCustomers();
        displayCustomers();
        
        // Refresh the current modal
        viewCustomerDetails(customerId);
        
    } catch (error) {
        console.error('❌ Error saving primary contact:', error);
        showAlert('שגיאה בשמירת איש הקשר המוביל: ' + error.message, 'error');
    }
}

async function loadCustomerNotes(customerId) {
    const container = document.getElementById('customer-notes-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    try {
        const { data: notes, error } = await supabaseClient
            .from('activities')
            .select('*')
            .eq('customer_id', customerId)
            .is('deal_id', null)
            .eq('activity_type', 'הערה')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        if (!notes || notes.length === 0) {
            container.innerHTML = '<p style="color: var(--text-tertiary); text-align: center;">אין הערות עבור לקוח זה</p>';
            return;
        }
        
        container.innerHTML = notes.map(note => {
            const isEditing = container.dataset.editingId == note.activity_id;
            
            if (isEditing) {
                return `
                <div class="note-item" style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; margin-bottom: 0.75rem;">
                    <textarea id="edit-customer-note-${note.activity_id}" class="form-textarea" rows="3" style="width: 100%; margin-bottom: 0.5rem;" required>${note.description}</textarea>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="saveCustomerNoteEdit('${note.activity_id}')" class="btn btn-sm btn-primary">${APP_ICONS.SAVE} שמור</button>
                        <button onclick="cancelCustomerNoteEdit()" class="btn btn-sm btn-secondary">ביטול</button>
                    </div>
                </div>`;
            }

            const createdDate = new Date(note.created_at).toLocaleString('he-IL', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            
            const editedInfo = note.edited_at ? `
                <small style="color: var(--text-tertiary); display: block; margin-top: 0.25rem;">
                    נערך ב-${new Date(note.edited_at).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })} על ידי ${note.edited_by || 'לא ידוע'}
                </small>
            ` : '';
            
            return `
                <div class="note-item" style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; margin-bottom: 0.75rem;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div style="flex: 1;">
                            <p style="margin: 0 0 0.5rem 0;">${note.description}</p>
                            <small style="color: var(--text-tertiary);">
                                ${createdDate} | ${note.created_by || 'משתמש מערכת'}
                            </small>
                            ${editedInfo}
                        </div>
                        <div style="display: flex; gap: 0.5rem; margin-right: 1rem;">
                            <button class="btn btn-sm btn-secondary" onclick="editCustomerNote('${note.activity_id}')" title="ערוך" style="padding: 2px 6px;">${APP_ICONS.EDIT}</button>
                            <button class="btn btn-sm btn-danger" onclick="deleteCustomerNote('${note.activity_id}')" title="מחק" style="padding: 2px 6px;">${APP_ICONS.TRASH}</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Handle scrolling to edit input if applicable
        if (container.dataset.editingId) {
            setTimeout(() => {
                const editInput = document.getElementById(`edit-customer-note-${container.dataset.editingId}`);
                if (editInput) {
                    editInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    editInput.focus();
                }
            }, 50);
        }
        
    } catch (error) {
        console.error('❌ Error loading customer notes:', error);
        container.innerHTML = `<div class="alert alert-error">שגיאה בטעינת הערות: ${error.message}</div>`;
    }
}

async function addCustomerNote(event, customerId) {
    event.preventDefault();
    
    const noteText = document.getElementById('customer-new-note').value.trim();
    if (!noteText) return;
    
    const author = localStorage.getItem('crm_username') || 'משתמש מערכת';
    
    try {
        const { error } = await supabaseClient
            .from('activities')
            .insert({
                customer_id: customerId,
                activity_type: 'הערה',
                description: noteText,
                created_by: author
            });
        
        if (error) throw error;
        
        // Log action
        const customerName = document.getElementById('customer-business-name')?.textContent || 'לקוח';
        logAction('create', 'note', customerId, customerName, `הערה חדשה: ${noteText}`);
        
        document.getElementById('customer-new-note').value = '';
        showAlert(' ההערה נוספה בהצלחה', 'success');
        
        // Refresh the correct history container
        if (document.getElementById('view-customer-notes-history')) {
            loadCustomerNotesHistory(customerId, 'view-customer-notes-history');
        }
        if (document.getElementById('customer-notes-history')) {
            loadCustomerNotesHistory(customerId, 'customer-notes-history');
        }
        
        // Fallback for any other note lists
        const noteList = document.getElementById('customer-notes-list');
        if (noteList) {
            loadCustomerNotes(customerId);
        }
        
    } catch (error) {
        console.error('❌ Error adding customer note:', error);
        showAlert('שגיאה בהוספת ההערה: ' + error.message, 'error');
    }
}

function editCustomerNote(activityId) {
    const container = document.getElementById('customer-notes-list') || document.getElementById('view-customer-notes-history') || document.getElementById('customer-notes-history');
    if (container) {
        const customerId = document.getElementById('customer-details-modal')?.dataset.currentCustomerId || document.getElementById('customer-form')?.dataset.customerId;
        if (!customerId) return;
        
        container.dataset.editingId = activityId;
        if (container.id === 'customer-notes-list') {
            loadCustomerNotes(customerId);
        } else {
            loadCustomerNotesHistory(customerId, container.id);
        }
    }
}

function cancelCustomerNoteEdit() {
    const container = document.getElementById('customer-notes-list') || document.getElementById('view-customer-notes-history') || document.getElementById('customer-notes-history');
    if (container) {
        delete container.dataset.editingId;
        const customerId = document.getElementById('customer-details-modal')?.dataset.currentCustomerId || document.getElementById('customer-form')?.dataset.customerId;
        if (customerId) {
            if (container.id === 'customer-notes-list') {
                loadCustomerNotes(customerId);
            } else {
                loadCustomerNotesHistory(customerId, container.id);
            }
        }
    }
}

async function saveCustomerNoteEdit(activityId) {
    const input = document.getElementById(`edit-customer-note-${activityId}`);
    const newText = input.value.trim();
    
    if (!newText) {
        showAlert('אנא הזן תוכן להערה', 'warning');
        return;
    }
    
    const editor = localStorage.getItem('crm_username') || 'משתמש מערכת';
    
    try {
        const { error } = await supabaseClient
            .from('activities')
            .update({
                description: newText,
                edited_at: new Date().toISOString(),
                edited_by: editor
            })
            .eq('activity_id', activityId);
        
        if (error) throw error;
        
        // Log action
        const customerId = document.getElementById('customer-details-modal').dataset.currentCustomerId;
        const customerName = document.getElementById('customer-business-name')?.textContent || 'לקוח';
        logAction('update', 'note', activityId, customerName, `עדכון הערה: ${newText}`);
        
        showAlert(' ההערה עודכנה בהצלחה', 'success');
        
        const container = document.getElementById('customer-notes-list') || document.getElementById('view-customer-notes-history') || document.getElementById('customer-notes-history');
        if (container) {
            delete container.dataset.editingId;
            if (container.id === 'customer-notes-list') {
                loadCustomerNotes(customerId);
            } else {
                loadCustomerNotesHistory(customerId, container.id);
            }
        }
        
    } catch (error) {
        console.error('❌ Error editing customer note:', error);
        showAlert('שגיאה בעריכת ההערה: ' + error.message, 'error');
    }
}

function deleteCustomerNote(activityId) {
    showConfirmModal('מחיקת הערה', 'האם אתה בטוח שברצונך למחוק הערה זו?', async () => {
        try {
            const { error } = await supabaseClient
                .from('activities')
                .delete()
                .eq('activity_id', activityId);
            
            if (error) throw error;
            
            // Log action
            const customerName = document.getElementById('customer-business-name')?.textContent || 'לקוח';
            // We used activityId as ID, but entity name context helps
            logAction('delete', 'note', activityId, customerName, 'מחיקת הערה');
            
            showAlert(' ההערה נמחקה בהצלחה', 'success');
            
            await refreshAllUI();
        } catch (error) {
            console.error('❌ Error deleting customer note:', error);
            showAlert('שגיאה במחיקת ההערה: ' + error.message, 'error');
        }
    });
}

// ============================================
// Contacts Management
// ============================================

async function loadContacts() {
    try {
        // First, try simple query to load contacts
        const { data, error } = await supabaseClient
            .from('contacts')
            .select('*')
            .order('contact_name', { ascending: true });
        
        if (error) throw error;
        
        // Enrich with customer names
        contacts = data || [];
        
        // Add customer info for each contact
        for (let contact of contacts) {
            if (contact.customer_id) {
                const customer = customers.find(c => c.customer_id === contact.customer_id);
                if (customer) {
                    contact.customers = {
                        customer_id: customer.customer_id,
                        business_name: customer.business_name
                    };
                }
            }
        }
        
        console.log(` Loaded ${contacts.length} contacts`);
    } catch (error) {
        console.error('❌ Error loading contacts:', error.message || error);
        // Check if table doesn't exist
        if (error.message?.includes('does not exist') || error.code === '42P01' || error.code === 'PGRST116') {
            console.log('ℹ️ Contacts table does not exist yet. Please run the migration: create_contacts_table.sql');
        }
        contacts = [];
    }
}

async function displayContacts() {
    const container = document.getElementById('contacts-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    await loadContacts();
    
    // Check if contacts table exists
    if (contacts.length === 0) {
        // Check if we got an error or just no data
        try {
            const { error } = await supabaseClient.from('contacts').select('contact_id').limit(1);
            if (error && (error.message?.includes('does not exist') || error.code === '42P01')) {
                container.innerHTML = `
                    <div class="text-center" style="padding: 2rem; color: var(--text-tertiary);">
                        <p style="font-size: 1.2rem;">⚠️ טבלת אנשי קשר לא קיימת</p>
                        <p>יש להריץ את קובץ המיגרציה <code>create_contacts_table.sql</code> ב-Supabase</p>
                    </div>
                `;
                return;
            }
        } catch (e) {
            // Ignore - will show empty state
        }
    }
    
    // Populate customer filter
    populateContactCustomerFilter();
    
    // Apply filters and display
    filterContacts();
}

function populateContactCustomerFilter() {
    const select = document.getElementById('filter-contact-customer');
    if (!select) return;
    
    select.innerHTML = '<option value="">כל הלקוחות</option>';
    customers.forEach(customer => {
        const option = document.createElement('option');
        option.value = customer.customer_id;
        option.textContent = customer.business_name;
        select.appendChild(option);
    });
}

function filterContacts(preservePage = false) {
    const container = document.getElementById('contacts-list');
    
    const searchQuery = document.getElementById('filter-contact-search')?.value.toLowerCase() || '';
    const customerFilter = document.getElementById('filter-contact-customer')?.value || '';
    const sortBy = document.getElementById('filter-contact-sort')?.value || 'customer';
    
    // Filter contacts
    let filteredContacts = contacts.filter(contact => {
        const matchesSearch = !searchQuery || 
            contact.contact_name?.toLowerCase().includes(searchQuery) ||
            contact.phone?.toLowerCase().includes(searchQuery) ||
            contact.email?.toLowerCase().includes(searchQuery) ||
            contact.role?.toLowerCase().includes(searchQuery);
        
        const matchesCustomer = !customerFilter || contact.customer_id === customerFilter;
        
        return matchesSearch && matchesCustomer;
    });

    if (!preservePage) {
        paginationState.contacts.page = 1;
    }
    
    // Sort contacts
    filteredContacts.sort((a, b) => {
        switch (sortBy) {
            case 'name-asc':
                return (a.contact_name || '').localeCompare(b.contact_name || '', 'he');
            case 'name-desc':
                return (b.contact_name || '').localeCompare(a.contact_name || '', 'he');
            case 'customer':
                return (a.customers?.business_name || 'ת').localeCompare(b.customers?.business_name || 'ת', 'he');
            default:
                return 0;
        }
    });
    
    // Display results
    if (filteredContacts.length === 0) {
        container.innerHTML = `
            <div class="text-center" style="padding: 2rem; color: var(--text-tertiary);">
                <p style="font-size: 1.2rem;">👥 לא נמצאו אנשי קשר</p>
                <p>${contacts.length > 0 ? 'נסה לשנות את הסינון' : 'הוסף אנשי קשר למערכת'}</p>
            </div>
        `;
        return;
    }
    
    // Pagination logic
    const page = paginationState.contacts.page;
    const limit = paginationState.contacts.limit || 10;
    const start = (page - 1) * limit;
    const pagedContacts = filteredContacts.slice(start, start + limit);
    
    container.innerHTML = '';
    
    // Rows per page selector - included in pagination controls at bottom
    
    const countInfo = document.createElement('p');
    countInfo.style.cssText = 'margin-bottom: 1rem; color: var(--text-secondary); font-size: 0.9rem;';
    countInfo.textContent = `מציג ${Math.min(start + 1, filteredContacts.length)}-${Math.min(start + limit, filteredContacts.length)} מתוך ${filteredContacts.length} אנשי קשר`;
    container.appendChild(countInfo);

    if (viewState.contacts === 'table') {
        const tableContainer = document.createElement('div');
        tableContainer.className = 'table-responsive';
        tableContainer.innerHTML = `
            <table class="items-table" style="width: 100%; table-layout: fixed;">
                <colgroup>
                    <col style="width: 15%;"> <!-- Name -->
                    <col style="width: 10%;"> <!-- Role -->
                    <col style="width: 20%;"> <!-- Customer -->
                    <col style="width: 25%;"> <!-- Phone -->
                    <col style="width: 20%;"> <!-- Email -->
                    <col style="width: 10%;"> <!-- Actions -->
                </colgroup>
                <thead>
                    <tr>
                        <th>שם</th>
                        <th>תפקיד</th>
                        <th>לקוח</th>
                        <th>טלפון</th>
                        <th>אימייל</th>
                        <th>פעולות</th>
                    </tr>
                </thead>
                <tbody>
                    ${pagedContacts.map(contact => `
                        <tr>
                            <td><strong><span class="sensitive-data">${contact.contact_name}</span></strong></td>
                            <td>
                                ${(() => {
                                    const r = contact.role || '-';
                                    if (r === '-') return r;
                                    const display = r.replace(/\([^)]+\)/g, '(...)');
                                    // Use simple title attribute for tooltip
                                    return `<span title="${r.replace(/"/g, '&quot;')}">${display}</span>`;
                                })()}
                            </td>
                            <td style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${contact.customers?.business_name || ''}">
                                ${contact.customers ? `<span class="badge badge-new" style="cursor: pointer; display: inline-block; max-width: 100%; overflow: hidden; text-overflow: ellipsis; vertical-align: bottom;" onclick="viewCustomerDetails('${contact.customers.customer_id}')"><span class="sensitive-data">${contact.customers.business_name}</span></span>` : '-'}
                            </td>
                            <td>
                                ${contact.phone ? contact.phone.split(',').map(p => {
                                    const fullPhone = p.trim();
                                    // Parse "number (type)" or just "number"
                                    const match = fullPhone.match(/^(.*)\s\((.*)\)$/);
                                    let phone = fullPhone;
                                    let type = '';
                                    if (match) {
                                        phone = match[1];
                                        type = match[2];
                                    }
                                    const cleanPhone = phone.replace(/\D/g, '').replace(/^0/, '972'); // For WhatsApp
                                    const cleanNumber = phone.replace(/[^0-9+]/g, ''); // For tel: link keeping + if exists

                                    const isMobile = isMobileNumber(phone);

                                    return `
                                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2px;">
                                        <div style="display: flex; flex-direction: column; line-height: 1.1;">
                                            <span style="color: var(--text-primary); font-weight: 500;"><span class="sensitive-data">${phone}</span></span>
                                            ${type ? `<span style="font-size: 0.75rem; color: var(--text-tertiary);">${type}</span>` : ''}
                                        </div>
                                        <div style="display: flex; gap: 0.5rem;">
                                            <a href="tel:${cleanNumber}" title="התקשר" data-customer-name="${(contact.customers?.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(contact.contact_name || '').replace(/"/g, '&quot;')}" style="text-decoration: none; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                                                <img src="images/call.png" alt="Call" style="width: 20px; height: 20px; vertical-align: middle;">
                                            </a>
                                            ${isMobile ? `
                                            <a href="https://wa.me/${cleanPhone}" target="_blank" title="שלח הודעה בווטסאפ" style="color: #25D366;">
                                                ${APP_ICONS.WHATSAPP}
                                            </a>
                                            ` : ''}
                                        </div>
                                        </div>
                                    </div>
                                    `;
                                }).join('') : '-'}
                            </td>
                            <td>
                                ${contact.email ? `
                                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                                        <a href="mailto:${contact.email}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${contact.email}</span></a>
                                        <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${contact.email}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                                    </div>
                                ` : '-'}
                            </td>
                            <td>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn btn-sm btn-primary btn-icon" onclick="viewContactDetails('${contact.contact_id}')" title="פרטים">${APP_ICONS.EYE}</button>
                                    <button class="btn btn-sm btn-secondary btn-icon" onclick="editContactById('${contact.contact_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                                    <button class="btn btn-sm btn-danger btn-icon" onclick="deleteContact('${contact.contact_id}')" title="מחק">${APP_ICONS.TRASH}</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        container.appendChild(tableContainer);
    } else {
        const grid = document.createElement('div');
        grid.className = 'deals-grid';
        
        pagedContacts.forEach(contact => {
            const card = document.createElement('div');
            card.className = 'deal-card';
            
            card.innerHTML = `
                <div class="deal-card-header">
                    <div>
                        <div class="deal-card-title">👤 <span class="sensitive-data">${contact.contact_name}</span></div>
                        <div class="deal-card-date">${contact.role || 'ללא תפקיד'}</div>
                    </div>
                    ${contact.customers ? `<span class="badge badge-new"><span class="sensitive-data">${contact.customers.business_name}</span></span>` : '<span class="badge badge-pending">ללא לקוח</span>'}
                </div>
                <div class="deal-card-body">
                    <div class="deal-card-info">
                        <span class="deal-card-label">טלפון:</span>
                        <span class="deal-card-value">
                            ${contact.phone ? contact.phone.split(',').map(p => {
                                const fullPhone = p.trim();
                                // Parse "number (type)" or just "number"
                                const match = fullPhone.match(/^(.*)\s\((.*)\)$/);
                                let phone = fullPhone;
                                let type = '';
                                if (match) {
                                    phone = match[1];
                                    type = match[2];
                                }
                                const cleanPhone = phone.replace(/\D/g, '').replace(/^0/, '972'); // For WhatsApp
                                const cleanNumber = phone.replace(/[^0-9+]/g, '');

                                return `
                                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px;">
                                    <div style="display: flex; flex-direction: column; line-height: 1.1;">
                                        <span style="color: var(--text-primary); font-weight: 500;"><span class="sensitive-data">${phone}</span></span>
                                        ${type ? `<span style="font-size: 0.75rem; color: var(--text-tertiary);">${type}</span>` : ''}
                                    </div>
                                    <div style="display: flex; gap: 0.5rem;">
                                        <a href="tel:${cleanNumber}" title="התקשר" data-customer-name="${(contact.customers?.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(contact.contact_name || '').replace(/"/g, '&quot;')}" style="text-decoration: none; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                                            <img src="images/call.png" alt="Call" style="width: 20px; height: 20px; vertical-align: middle;">
                                        </a>
                                        ${isMobileNumber(phone) ? `
                                        <a href="https://wa.me/${cleanPhone}" target="_blank" title="שלח הודעה בווטסאפ">
                                            ${APP_ICONS.WHATSAPP}
                                        </a>` : ''}
                                    </div>
                                </div>
                                `;
                            }).join('') : '-'}
                        </span>
                    </div>
                    <div class="deal-card-info">
                        <span class="deal-card-label">אימייל:</span>
                        <span class="deal-card-value">
                            ${contact.email ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <a href="mailto:${contact.email}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${contact.email}</span></a>
                                    <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${contact.email}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                                </div>
                            ` : '-'}
                        </span>
                    </div>
                    ${contact.notes ? `
                    <div class="deal-card-info" style="display: block; margin-top: 0.5rem; background: var(--bg-secondary); padding: 0.5rem; border-radius: 4px;">
                        <span class="deal-card-label" style="display: block; margin-bottom: 0.25rem;">הערות:</span>
                        <span class="deal-card-value" style="font-size: 0.9rem;"><span class="sensitive-data">${contact.notes}</span></span>
                    </div>
                    ` : ''}
                </div>
                <div class="deal-card-footer">
                    <button class="btn btn-sm btn-secondary" onclick="editContactById('${contact.contact_id}')" style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.EDIT} ערוך</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteContact('${contact.contact_id}')" style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.TRASH} מחק</button>
                </div>
            `;
            grid.appendChild(card);
        });
        container.appendChild(grid);
    }
    
    // Pagination Controls
    container.innerHTML += renderPagination(filteredContacts.length, page, 'contacts');
}

function addContactPhoneInput(fullValue = '') {
    const container = document.getElementById('contact-phones-container');
    if (!container) return;
    
    // Parse "number (type)"
    let number = fullValue;
    let type = 'נייד';
    
    const match = fullValue.match(/^(.*)\s\((.*)\)$/);
    if (match) {
        number = match[1];
        type = match[2];
    }
    
    const div = document.createElement('div');
    div.style.display = 'flex';
    div.style.gap = '0.5rem';
    div.style.marginBottom = '0.5rem';
    
    // Type Select
    const select = document.createElement('select');
    select.className = 'form-select contact-phone-type';
    select.style.width = '85px';
    select.style.padding = '0.4rem';
    select.style.fontSize = '0.9rem';
    
    ['נייד', 'משרד', 'בית', 'פקס', 'אחר'].forEach(opt => {
        const option = document.createElement('option');
        option.value = opt;
        option.textContent = opt;
        if (opt === type) option.selected = true;
        select.appendChild(option);
    });
    
    const input = document.createElement('input');
    input.type = 'tel';
    input.className = 'form-input contact-phone-number';
    input.value = number;
    input.placeholder = 'מספר טלפון';
    input.style.flex = '1';
    
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn btn-danger btn-icon';
    removeBtn.innerHTML = APP_ICONS.X;
    removeBtn.onclick = () => div.remove();
    
    div.appendChild(select);
    div.appendChild(input);
    div.appendChild(removeBtn);
    container.appendChild(div);
}

function openContactModal(contact = null) {
    let modal = document.getElementById('contact-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'contact-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>👤 איש קשר חדש</h2>
                    <button class="modal-close" onclick="closeContactModal()">${APP_ICONS.X}</button>
                </div>
                <form id="contact-form" onsubmit="saveContact(event)">
                    <div class="form-grid">
                        <div class="form-group">
                            <label class="form-label required">שם איש קשר</label>
                            <input type="text" id="contact-name" class="form-input" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">תפקיד</label>
                            <input type="text" id="contact-role" class="form-input" placeholder="מנהל, רכש, מזכירה...">
                        </div>
                        <div class="form-group">
                            <label class="form-label">טלפון</label>
                            <div id="contact-phones-container">
                                <!-- Phone inputs will be added here -->
                            </div>
                            <button type="button" class="btn btn-sm btn-secondary" style="margin-top: 0.5rem;" onclick="addContactPhoneInput()">הוסף מספר נוסף</button>
                        </div>
                        <div class="form-group">
                            <label class="form-label">אימייל</label>
                            <input type="email" id="contact-email" class="form-input">
                        </div>
                        <div class="form-group" style="grid-column: 1 / -1;">
                            <label class="form-label">שייך ללקוח</label>
                            <select id="contact-customer" class="form-select">
                                <option value="">-- ללא לקוח --</option>
                            </select>
                        </div>
                        <div class="form-group" style="grid-column: 1 / -1;">
                            <label class="form-label">הערות</label>
                            <textarea id="contact-notes" class="form-textarea" rows="2"></textarea>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="submit" class="btn btn-primary">${APP_ICONS.SAVE} שמור</button>
                        <button type="button" class="btn btn-secondary" onclick="closeContactModal()">ביטול</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    // Populate customer dropdown
    const customerSelect = document.getElementById('contact-customer');
    customerSelect.innerHTML = '<option value="">-- ללא לקוח --</option>';
    customers.forEach(c => {
        const option = document.createElement('option');
        option.value = c.customer_id;
        option.textContent = c.business_name;
        customerSelect.appendChild(option);
    });
    
    // Clear phones container
    const phonesContainer = document.getElementById('contact-phones-container');
    phonesContainer.innerHTML = '';
    
    // Reset or populate form
    if (contact) {
        document.getElementById('contact-name').value = contact.contact_name || '';
        document.getElementById('contact-role').value = contact.role || '';
        document.getElementById('contact-email').value = contact.email || '';
        document.getElementById('contact-customer').value = contact.customer_id || '';
        document.getElementById('contact-notes').value = contact.notes || '';
        document.getElementById('contact-form').dataset.contactId = contact.contact_id;
        document.querySelector('#contact-modal .modal-header h2').textContent = 'ערוך איש קשר';
        
        // Populate phones
        if (contact.phone) {
            const phones = contact.phone.split(',').map(p => p.trim());
            phones.forEach(p => addContactPhoneInput(p));
        } else {
            addContactPhoneInput();
        }
    } else {
        document.getElementById('contact-form').reset();
        phonesContainer.innerHTML = '';
        addContactPhoneInput(); // One empty input
        delete document.getElementById('contact-form').dataset.contactId;
        document.querySelector('#contact-modal .modal-header h2').textContent = '👤 איש קשר חדש';
    }
    
    modal.classList.add('active');
}

function closeContactModal() {
    const modal = document.getElementById('contact-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function editContactById(contactId) {
    const contact = contacts.find(c => c.contact_id === contactId);
    if (contact) {
        editContact(contact);
    } else {
        supabaseClient.from('contacts').select('*').eq('contact_id', contactId).single()
            .then(({data}) => {
                if (data) editContact(data);
            });
    }
}

function editContact(contact) {
    openContactModal(contact);
}

async function saveContact(event) {
    event.preventDefault();
    
    const contactId = document.getElementById('contact-form').dataset.contactId;
    const author = localStorage.getItem('crm_username') || 'משתמש מערכת';
    
    // Collect specific phone numbers
    const phoneRows = document.querySelectorAll('#contact-phones-container > div');
    const phones = Array.from(phoneRows).map(row => {
        const numInput = row.querySelector('.contact-phone-number');
        const typeSelect = row.querySelector('.contact-phone-type');
        
        // Safety check if elements exist (e.g. if structure changed)
        if (!numInput || !typeSelect) return null;
        
        const num = numInput.value.trim();
        const type = typeSelect.value;
        
        if (!num) return null;
        
        // If type is "Other" or default, maybe just save number? 
        // User asked for option to change purpose. Let's save standard format "Number (Type)"
        return `${num} (${type})`;
    }).filter(val => val !== null);

    const phoneString = phones.length > 0 ? phones.join(', ') : null;
    
    const contactData = {
        contact_name: document.getElementById('contact-name').value,
        role: document.getElementById('contact-role').value || null,
        phone: phoneString,
        email: document.getElementById('contact-email').value || null,
        customer_id: document.getElementById('contact-customer').value || null,
        notes: document.getElementById('contact-notes').value || null
    };
    
    try {
        if (contactId) {
            // Update
            const { error } = await supabaseClient
                .from('contacts')
                .update(contactData)
                .eq('contact_id', contactId);
            
            if (error) throw error;

            // Sync contact name to customers table if this is the primary contact
            await supabaseClient
                .from('customers')
                .update({ contact_name: contactData.contact_name })
                .eq('primary_contact_id', contactId);

            showAlert('סטטוס הלקוח עודכן בהצלחה!', 'success');
        } else {
            // Insert
            contactData.created_by = author;
            const { error } = await supabaseClient
                .from('contacts')
                .insert(contactData);
            
            if (error) throw error;
            showAlert('פרטי איש הקשר עודכנו בהצלחה!', 'success');
        }
        
        // Log action
        logAction(
            contactId ? 'update' : 'create',
            'contact',
            contactId || 'new',
            contactData.contact_name,
            contactId ? 'עדכון איש קשר' : 'הוספת איש קשר חדש'
        );
        
        closeContactModal();
        await refreshAllUI();
        
    } catch (error) {
        console.error('❌ Error saving contact:', error);
        showAlert('שגיאה בשמירת איש הקשר: ' + error.message, 'error');
    }
}



async function switchToEditContact(contactId) {
    closeContactDetailsModal();
    // Try to find it in global contacts first to save a fetch if possible
    let contact = contacts.find(c => c.contact_id === contactId);
    
    if (!contact) {
        // Fetch if not found in memory
        try {
            const { data } = await supabaseClient.from('contacts').select('*').eq('contact_id', contactId).single();
            contact = data;
        } catch (e) {
            console.error('Error fetching contact for edit:', e);
            showAlert('שגיאה בטעינת איש קשר לעריכה', 'error');
            return;
        }
    }
    
    if (contact) {
        // Ensure customer data is attached if missing (editContact might need it for display or logic)
        // Actually editContact uses what is passed to populate form.
        // And it calls loadCustomers() to populate the select.
        // It sets the select value to contact.customer_id.
        // So raw contact object is fine.
        editContact(contact);
    }
}

async function viewContactDetails(contactId) {
    // Create or get modal
    let modal = document.getElementById('contact-details-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'contact-details-modal';
        modal.className = 'modal';
        modal.style.zIndex = '2000'; // Ensure it is on top of other modals
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <h2>👤 פרטי איש קשר</h2>
                    <button class="modal-close" onclick="closeContactDetailsModal()">${APP_ICONS.X}</button>
                </div>
                <div id="contact-details-content">
                    <div class="spinner"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    modal.classList.add('active');
    
    try {
        const { data: contact, error } = await supabaseClient
            .from('contacts')
            .select('*')
            .eq('contact_id', contactId)
            .single();
        
        if (error) throw error;
        
        // Fetch customer details manually to avoid "multiple relationships" ambiguous error
        if (contact.customer_id) {
            const { data: customerData } = await supabaseClient
                .from('customers')
                .select('business_name, city, customer_id')
                .eq('customer_id', contact.customer_id)
                .single();
                
            if (customerData) {
                contact.customers = customerData;
            }
        }
        
        document.getElementById('contact-details-content').innerHTML = `
            <div style="margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <h3 style="margin: 0; margin-bottom: 0.5rem; color: var(--primary-color);"><span class="sensitive-data">${contact.contact_name}</span></h3>
                        <div style="color: var(--text-secondary); margin-bottom: 1.5rem;">${contact.role || 'ללא תפקיד'}</div>
                    </div>
                    <button class="btn btn-sm btn-secondary btn-icon" onclick="switchToEditContact('${contact.contact_id}')" title="ערוך פרטים">${APP_ICONS.EDIT}</button>
                </div>
                
                <div class="form-grid">
                    <div class="deal-card-info">
                        <span class="deal-card-label">טלפון:</span>
                        <span class="deal-card-value">
                            ${contact.phone ? contact.phone.split(',').map(p => {
                                const fullPhone = p.trim();
                                const match = fullPhone.match(/^(.*)\s\((.*)\)$/);
                                let phone = fullPhone;
                                let type = '';
                                if (match) {
                                    phone = match[1];
                                    type = match[2];
                                }
                                const cleanPhone = phone.replace(/\D/g, '').replace(/^0/, '972');
                                const cleanNumber = phone.replace(/[^0-9+]/g, '');

                                const isMobile = isMobileNumber(phone);

                                return `
                                <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2px;">
                                    <div style="display: flex; flex-direction: column; align-items: flex-end; line-height: 1.1;">
                                        <span style="color: var(--text-primary); text-align: right; direction: ltr; display: inline-block;"><span class="sensitive-data">${phone}</span></span>
                                        ${type ? `<span style="font-size: 0.75rem; color: var(--text-tertiary);">${type}</span>` : ''}
                                    </div>
                                    <div style="display: flex; gap: 0.5rem;">
                                        <a href="tel:${cleanNumber}" title="התקשר" data-customer-name="${(contact.customers?.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(contact.contact_name || '').replace(/"/g, '&quot;')}">
                                            <img src="images/call.png" alt="Call" style="width: 16px; height: 16px; vertical-align: middle;">
                                        </a>
                                        ${isMobile ? `
                                        <a href="https://wa.me/${cleanPhone}" target="_blank" title="שלח הודעה בווטסאפ" style="color: #25D366;">
                                            ${APP_ICONS.WHATSAPP}
                                        </a>
                                        ` : ''}
                                    </div>
                                </div>
                                `;
                            }).join('') : '-'}
                        </span>
                    </div>
                    
                    <div class="deal-card-info">
                        <span class="deal-card-label">אימייל:</span>
                        <span class="deal-card-value">
                            ${contact.email ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <a href="mailto:${contact.email}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${contact.email}</span></a>
                                    <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${contact.email}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                                </div>
                            ` : '-'}
                        </span>
                    </div>
                    
                    <div class="deal-card-info">
                        <span class="deal-card-label">לקוח:</span>
                        <span class="deal-card-value">
                            ${contact.customers ? `
                                <span class="badge badge-new" style="cursor: pointer;" onclick="window.returnToContactId = '${contact.contact_id}'; viewCustomerDetails('${contact.customers.customer_id}'); closeContactDetailsModal();"><span class="sensitive-data">${contact.customers.business_name}</span></span>
                            ` : '-'}
                        </span>
                    </div>
                </div>
            </div>
            
            <div style="border-top: 1px solid var(--border-color); padding-top: 1.5rem;">
                <h4 style="margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.NOTE} הערות</h4>
                
                <div class="notes-list" style="max-height: 300px; overflow-y: auto; margin-bottom: 1.5rem;">
                    ${(() => {
                        const parsedNotes = parseContactNotes(contact.notes);
                        if (parsedNotes.length === 0) return '<p style="color: var(--text-tertiary); text-align: center;">אין הערות</p>';
                        
                        return parsedNotes.map((note, index) => `
                            <div class="note-item" style="background: var(--bg-secondary); padding: 1rem; border-radius: 8px; margin-bottom: 0.75rem;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                                    <span style="font-size: 0.8rem; color: var(--text-tertiary); font-weight: 600;">
                                        ${note.timestamp !== '-' ? note.timestamp : ''} ${note.author !== '-' ? ' • ' + note.author : ''}
                                    </span>
                                    <div id="contact-note-actions-${index}" style="display: flex; gap: 0.5rem;">
                                        <button class="btn btn-sm btn-secondary" onclick="editContactNote('${contact.contact_id}', ${index})" title="ערוך" style="padding: 2px 6px; font-size: 0.8rem;">${APP_ICONS.EDIT}</button>
                                        <button class="btn btn-sm btn-danger" onclick="deleteContactNote('${contact.contact_id}', ${index})" title="מחק" style="padding: 2px 6px; font-size: 0.8rem;">${APP_ICONS.TRASH}</button>
                                    </div>
                                </div>
                                <div id="contact-note-content-${index}" style="white-space: pre-wrap; font-size: 0.95rem; color: var(--text-primary);"><span class="sensitive-data">${formatActivityText(note.content)}</span></div>
                            </div>
                        `).join('');
                    })()}
                </div>
                
                <div class="form-group">
                    <label for="view-contact-new-note" style="display: block; margin-bottom: 0.5rem; font-size: 0.9rem;">הוסף הערה חדשה:</label>
                    <textarea id="view-contact-new-note" class="form-textarea" rows="3" placeholder="הקלד הערה..."></textarea>
                </div>
                
                <button class="btn btn-primary" style="margin-top: 0.75rem;" onclick="addContactNote('${contact.contact_id}')">${APP_ICONS.SAVE} הוסף הערה</button>
            </div>
        `;
        
    } catch (error) {
        console.error('Error loading contact details:', error);
        document.getElementById('contact-details-content').innerHTML = `
            <p style="color: var(--error-color);">שגיאה בטעינת איש קשר</p>
        `;
    }
}

function closeContactDetailsModal() {
    const modal = document.getElementById('contact-details-modal');
    if (modal) modal.classList.remove('active');
    
    // Navigate back to customer if history exists
    if (window.returnToCustomerId) {
        const customerId = window.returnToCustomerId;
        window.returnToCustomerId = null;
        viewCustomerDetails(customerId);
        return;
    }

    // Navigate back to deal if history exists
    if (window.returnToDealId) {
        const dealId = window.returnToDealId;
        window.returnToDealId = null;
        viewDealDetails(dealId);
        return;
    }

    // Navigate back to activity if history exists
    if (window.returnToActivityId) {
        const activityId = window.returnToActivityId;
        window.returnToActivityId = null;
        viewActivityDetails(activityId);
    }
}

async function addContactNote(contactId) {
    const newNote = document.getElementById('view-contact-new-note').value;
    if (!newNote || !newNote.trim()) {
        showAlert('אנא הקלד הערה', 'warning');
        return;
    }
    
    try {
        // Fetch current notes first to append
        const { data: currentContact, error: fetchError } = await supabaseClient
            .from('contacts')
            .select('notes')
            .eq('contact_id', contactId)
            .single();
            
        if (fetchError) throw fetchError;
        
        const timestamp = new Date().toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        const author = localStorage.getItem('crm_username') || 'משתמש מערכת';
        
        const noteEntry = `[${timestamp} - ${author}]\n${newNote}\n`;
        const updatedNotes = (currentContact.notes || '') + (currentContact.notes ? '\n' : '') + noteEntry;
        
        const { error: updateError } = await supabaseClient
            .from('contacts')
            .update({ notes: updatedNotes })
            .eq('contact_id', contactId);
            
        if (updateError) throw updateError;
        
        showAlert('הערה נוספה בהצלחה', 'success');
        
        // Update local cache
        const contactIndex = contacts.findIndex(c => c.contact_id === contactId);
        if (contactIndex !== -1) {
            contacts[contactIndex].notes = updatedNotes;
        }
        
        // Refresh the view
        viewContactDetails(contactId);

    } catch (error) {
        console.error('Error adding contact note:', error);
        showAlert('שגיאה בהוספת הערה', 'error');
    }
}

// Helper to parse notes string into array
function parseContactNotes(notesStr) {
    if (!notesStr) return [];
    
    // Regex to find blocks starting with [Date - Author]
    const regex = /\[(.*?)\s-\s(.*?)\]\n([\s\S]*?)(?=\n\[.*?\s-\s.*?\]|$)/g;
    const notes = [];
    let match;
    
    // Find all structured matches
    while ((match = regex.exec(notesStr)) !== null) {
        notes.push({
            timestamp: match[1],
            author: match[2],
            content: match[3].trim()
        });
    }
    
    // If no structured matches but text exists, treat as one legacy note
    if (notes.length === 0 && notesStr.trim()) {
        // Double check if it maybe just doesn't follow strict format
        return [{
            timestamp: '-',
            author: 'הערה ישנה',
            content: notesStr.trim(),
            isLegacy: true
        }];
    }
    
    // If we have mixed content (text at start before first match), we could capture it too, but assuming strictly appended log for now.
    
    // Reverse to show newest first
    return notes.reverse();
}

// Helper to reconstruct string from notes array
function stringifyContactNotes(notesArray) {
    // Reverse back to chronological order (Oldest -> Newest) for storage
    const chronological = [...notesArray].reverse();
    
    return chronological.map(note => {
        if (note.isLegacy) return note.content;
        return `[${note.timestamp} - ${note.author}]\n${note.content}\n`;
    }).join('\n');
}

async function deleteContactNote(contactId, index) {
    if (!confirm('האם אתה בטוח שברצונך למחוק הערה זו?')) return;
    
    try {
        const { data: contact } = await supabaseClient.from('contacts').select('notes').eq('contact_id', contactId).single();
        let notes = parseContactNotes(contact.notes);
        
        // Remove at index
        if (index >= 0 && index < notes.length) {
            notes.splice(index, 1);
        }
        
        const newNotesStr = stringifyContactNotes(notes);
        
        await supabaseClient.from('contacts').update({ notes: newNotesStr }).eq('contact_id', contactId);
        
        // Update cache
        const contactIndex = contacts.findIndex(c => c.contact_id === contactId);
        if (contactIndex !== -1) contacts[contactIndex].notes = newNotesStr;
        
        // Refresh
        await refreshAllUI();
        
    } catch (e) {
        console.error('Error deleting note:', e);
        showAlert('שגיאה במחיקת הערה', 'error');
    }
}

function editContactNote(contactId, index) {
    const noteContentDiv = document.getElementById(`contact-note-content-${index}`);
    const noteActionsDiv = document.getElementById(`contact-note-actions-${index}`);
    if (!noteContentDiv) return;
    
    const originalContent = noteContentDiv.innerText;
    
    noteContentDiv.innerHTML = `
        <textarea id="edit-contact-note-input-${index}" class="form-textarea" rows="3" style="width: 100%; margin-bottom: 0.5rem;">${originalContent}</textarea>
        <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-sm btn-primary" onclick="saveContactNoteEdit('${contactId}', ${index})">${APP_ICONS.SAVE} שמור</button>
            <button class="btn btn-sm btn-secondary" onclick="viewContactDetails('${contactId}')">ביטול</button>
        </div>
    `;
    if (noteActionsDiv) noteActionsDiv.style.display = 'none';

    // Scroll to the edit input and focus
    setTimeout(() => {
        const editInput = document.getElementById(`edit-contact-note-input-${index}`);
        if (editInput) {
            editInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            editInput.focus();
        }
    }, 50);
}

async function saveContactNoteEdit(contactId, index) {
    try {
        const newContent = document.getElementById(`edit-contact-note-input-${index}`).value;
        
        const { data: contact } = await supabaseClient.from('contacts').select('notes').eq('contact_id', contactId).single();
        let notes = parseContactNotes(contact.notes);
        
        if (notes[index]) {
            notes[index].content = newContent;
        }
        
        const newNotesStr = stringifyContactNotes(notes);
        
        await supabaseClient.from('contacts').update({ notes: newNotesStr }).eq('contact_id', contactId);
        
        // Update cache
        const contactIndex = contacts.findIndex(c => c.contact_id === contactId);
        if (contactIndex !== -1) contacts[contactIndex].notes = newNotesStr;
        
        viewContactDetails(contactId);
        
    } catch (e) {
        console.error('Error saving edit:', e);
        showAlert('שגיאה בשמירה', 'error');
    }
}

function deleteContact(contactId) {
    showConfirmModal('מחיקת איש קשר', 'האם אתה בטוח שברצונך למחוק איש קשר זה?', async () => {
        try {
            // Fetch info before delete
            const { data: deletedContact } = await supabaseClient
                .from('contacts')
                .select('*, customers(business_name)')
                .eq('contact_id', contactId)
                .single();
            
            const contactName = deletedContact?.contact_name || 'לא ידוע';
            const customerName = deletedContact?.customers?.business_name || 'ללא שיוך';
            const logDescription = `מחיקת איש קשר: ${contactName}. תפקיד: ${deletedContact?.role || '-'}. שייך ללקוח: ${customerName}`;

            const { error } = await supabaseClient
                .from('contacts')
                .delete()
                .eq('contact_id', contactId);
            
            if (error) throw error;
            
            logAction('delete', 'contact', contactId, contactName, logDescription, deletedContact, null);
            showAlert('איש הקשר נמחק בהצלחה', 'success');
            await refreshAllUI();
        } catch (error) {
            console.error('❌ Error deleting contact:', error);
            showAlert('שגיאה במחיקת איש הקשר: ' + error.message, 'error');
        }
    });
}

async function displayProducts() {
    const container = document.getElementById('products-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    await loadProducts();
    
    // Populate category filter dropdown
    populateCategoryFilter();
    
    // Apply filters and display
    filterProducts();
}

function populateCategoryFilter() {
    const categorySelect = document.getElementById('filter-product-category');
    if (!categorySelect) return;
    
    // Get unique categories
    const categories = [...new Set(products.map(p => p.category).filter(c => c))].sort();
    
    // Keep only the "all" option and add categories
    categorySelect.innerHTML = '<option value="">כל הקטגוריות</option>';
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });
}

function filterProducts(preservePage = false) {
    const container = document.getElementById('products-list');
    
    // Get filter values
    const searchQuery = document.getElementById('filter-product-search')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('filter-product-category')?.value || '';
    const sortBy = document.getElementById('filter-product-sort')?.value || 'category';
    
    // Filter products
    let filteredProducts = products.filter(product => {
        // Search filter
        const matchesSearch = !searchQuery || 
            product.product_name?.toLowerCase().includes(searchQuery) ||
            product.sku?.toLowerCase().includes(searchQuery) ||
            product.description?.toLowerCase().includes(searchQuery);
        
        // Category filter
        const matchesCategory = !categoryFilter || product.category === categoryFilter;
        
        return matchesSearch && matchesCategory;
    });
    
    // Sort products
    filteredProducts.sort((a, b) => {
        switch (sortBy) {
            case 'name-asc':
                return (a.product_name || '').localeCompare(b.product_name || '', 'he');
            case 'name-desc':
                return (b.product_name || '').localeCompare(a.product_name || '', 'he');
            case 'price-asc':
                return (a.price || 0) - (b.price || 0);
            case 'price-desc':
                return (b.price || 0) - (a.price || 0);
            case 'category':
                const catCompare = (a.category || 'ת').localeCompare(b.category || 'ת', 'he');
                if (catCompare !== 0) return catCompare;
                return (a.product_name || '').localeCompare(b.product_name || '', 'he');
            default:
                return 0;
        }
    });
    
    // Reset page if filtering
    if (!preservePage) {
        paginationState.products.page = 1;
    }

    // Pagination logic
    const page = paginationState.products.page;
    const limit = paginationState.products.limit || 10;
    const start = (page - 1) * limit;
    const pagedProducts = filteredProducts.slice(start, start + limit);
    
    // Display results
    if (filteredProducts.length === 0) {
        container.innerHTML = `
            <div class="text-center" style="padding: 2rem; color: var(--text-tertiary);">
                <p style="font-size: 1.2rem; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">${APP_ICONS.PACKAGE} לא נמצאו מוצרים</p>
                <p>${products.length > 0 ? 'נסה לשנות את הסינון' : 'הוסף מוצרים למערכת'}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';
    
    if (viewState.products === 'table') {
        const tableContainer = document.createElement('div');
        tableContainer.className = 'table-responsive';
        tableContainer.innerHTML = `
            <table class="items-table" style="width: 100%;">
                <thead>
                    <tr>
                        <th style="width: 60px;">תמונה</th>
                        <th>שם המוצר</th>
                        <th>מק"ט</th>
                        <th>קטגוריה</th>
                        <th>מחיר</th>
                        <th>אפשרויות</th>
                        <th>פעולות</th>
                    </tr>
                </thead>
                <tbody>
                    ${pagedProducts.map(product => `
                        <tr>
                            <td>
                                ${product.image_url ? 
                                    `<img src="${product.image_url}" alt="${product.product_name.replace(/"/g, '&quot;')}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px; cursor: pointer;" data-url="${product.image_url}" data-name="${product.product_name.replace(/"/g, '&quot;')}" onclick="openImageModal(this.dataset.url, this.dataset.name)" onerror="this.src='images/placeholder.png'; this.onerror=null;">` : 
                                    `<span style="font-size: 1.5rem;">${APP_ICONS.PACKAGE}</span>`}
                            </td>
                            <td><strong>${product.product_name}</strong></td>
                            <td><span class="badge badge-pending" style="font-size: 0.75rem;">${product.sku || '-'}</span></td>
                            <td>${product.category || '-'}</td>
                            <td>₪${product.price ? product.price.toFixed(2) : '0.00'}</td>
                            <td>
                                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                    ${product.requires_color ? '<span class="badge" style="background: var(--bg-secondary); color: var(--text-primary);">🎨 צבע</span>' : ''}
                                    ${product.requires_size ? '<span class="badge" style="background: var(--bg-secondary); color: var(--text-primary);">📏 מידה</span>' : ''}
                                    ${!product.requires_color && !product.requires_size ? '-' : ''}
                                </div>
                            </td>
                            <td>
                                <div style="display: flex; gap: 0.5rem;">
                                    <button class="btn btn-sm btn-secondary btn-icon" onclick="editProductById('${product.product_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                                    <button class="btn btn-sm btn-danger btn-icon" onclick="deleteProduct('${product.product_id}')" title="מחק">${APP_ICONS.TRASH}</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        container.appendChild(tableContainer);
    } else {
        const grid = document.createElement('div');
        grid.className = 'products-grid';
        
        pagedProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            // Check if product has an image URL
            const imageSection = product.image_url 
                ? `<div class="product-card-image" data-url="${product.image_url}" data-name="${product.product_name.replace(/"/g, '&quot;')}" onclick="openImageModal(this.dataset.url, this.dataset.name)" style="cursor: pointer;">
                       <img src="${product.image_url}" alt="${product.product_name.replace(/"/g, '&quot;')}" onerror="this.parentElement.innerHTML='<span class=\\'product-card-image-placeholder\\'>${APP_ICONS.PACKAGE}</span>'">
                   </div>`
                : `<div class="product-card-image">
                       <span class="product-card-image-placeholder">${APP_ICONS.PACKAGE}</span>
                   </div>`;
            
            card.innerHTML = `
                ${imageSection}
                <div class="product-card-content">
                    <div class="product-card-header">
                        <div class="product-card-title">${product.product_name}</div>
                        ${product.sku ? `<span class="badge badge-new" style="font-size: 0.65rem; padding: 2px 5px;">${product.sku}</span>` : ''}
                    </div>
                    <div class="product-card-category">${product.category || 'ללא קטגוריה'}</div>
                    <div class="product-card-price">₪${product.price ? product.price.toFixed(2) : '0.00'}</div>
                    <div class="product-card-meta">
                        ${product.requires_color ? '<span>🎨 צבע</span>' : ''}
                        ${product.requires_size ? '<span>📏 מידה</span>' : ''}
                    </div>
                    <div class="product-card-actions">
                        <button class="btn btn-secondary btn-icon" onclick="editProductById('${product.product_id}')" title="ערוך">
                            ${APP_ICONS.EDIT}
                        </button>
                        <button class="btn btn-danger btn-icon" onclick="deleteProduct('${product.product_id}')" title="מחק">
                            ${APP_ICONS.TRASH}
                        </button>
                    </div>
                </div>
            `;
            
            grid.appendChild(card);
        });
        
        container.appendChild(grid);
    }
    
    container.innerHTML += renderPagination(filteredProducts.length, page, 'products');
}

// ============================================
// Product Management
// ============================================

function openProductModal(product = null) {
    const modal = document.getElementById('product-modal');
    const title = document.getElementById('product-modal-title');
    const form = document.getElementById('product-form');
    
    form.reset();
    
    if (product) {
        // Edit mode
        title.textContent = 'ערוך מוצר';
        document.getElementById('edit-product-id').value = product.product_id;
        document.getElementById('product-name').value = product.product_name || '';
        document.getElementById('product-category').value = product.category || '';
        document.getElementById('product-sku').value = product.sku || '';
        document.getElementById('product-price').value = product.price || '';
        document.getElementById('product-description').value = product.description || '';
        document.getElementById('product-image').value = product.image_url || '';
        document.getElementById('product-requires-color').checked = product.requires_color || false;
        document.getElementById('product-requires-size').checked = product.requires_size || false;
        document.getElementById('product-show-in-inventory').checked = product.show_in_inventory !== false;
        
        // Populate size prices
        const list = document.getElementById('size-prices-list');
        list.innerHTML = '';
        if (product.size_prices && Array.isArray(product.size_prices)) {
            product.size_prices.forEach(sp => addSizePriceRow(sp.size, sp.price));
            toggleSizePricesSection(true);
        } else {
            toggleSizePricesSection(product.requires_size);
        }
    } else {
        // Create mode
        title.textContent = 'מוצר חדש';
        document.getElementById('edit-product-id').value = '';
        document.getElementById('size-prices-list').innerHTML = '';
        toggleSizePricesSection(false);
        document.getElementById('product-show-in-inventory').checked = true;
    }
    
    modal.classList.add('active');
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
}

function toggleSizePricesSection(checked) {
    const section = document.getElementById('size-prices-section');
    if (checked) {
        section.classList.remove('hidden');
    } else {
        section.classList.add('hidden');
    }
}

function addSizePriceRow(size = '', price = '') {
    const list = document.getElementById('size-prices-list');
    const div = document.createElement('div');
    div.style.display = 'flex';
    div.style.gap = '0.5rem';
    div.style.alignItems = 'center';
    div.innerHTML = `
        <input type="text" class="form-input size-name-input" placeholder="מידה (למשל: 35/50)" value="${size}" style="flex: 2;">
        <input type="number" class="form-input size-price-input" placeholder="מחיר (₪)" value="${price}" style="flex: 1;" step="0.01">
        <button type="button" class="btn btn-outline-danger btn-sm" onclick="this.parentElement.remove()" style="padding: 0 10px; min-width: auto; height: 38px;">&times;</button>
    `;
    list.appendChild(div);
}

// Image lightbox modal
function openImageModal(imageUrl, imageName) {
    // Create modal if it doesn't exist
    let modal = document.getElementById('image-lightbox-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'image-lightbox-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 90vw; max-height: 90vh; background: transparent; box-shadow: none; padding: 0; overflow: visible; position: relative;">
                <button onclick="closeImageModal()" style="position: fixed; top: 20px; right: 20px; background: white; color: #333; border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 24px; padding: 0; line-height: 1; cursor: pointer; z-index: 10001; box-shadow: 0 4px 12px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; transition: transform 0.2s;">&times;</button>
                <div id="image-lightbox-content" style="display: flex; flex-direction: column; align-items: center; gap: 1rem;">
                    <img id="image-lightbox-img" src="" alt="" style="max-width: 100%; max-height: 80vh; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.5);">
                    <div id="image-lightbox-title" style="color: white; font-size: 1.1rem; font-weight: 600; text-shadow: 0 2px 4px rgba(0,0,0,0.5);"></div>
                </div>
            </div>
        `;
        modal.style.background = 'rgba(0,0,0,0.85)';
        modal.onclick = function(e) {
            if (e.target === modal) closeImageModal();
        };
        document.body.appendChild(modal);
    }
    
    // Set image and title
    document.getElementById('image-lightbox-img').src = imageUrl;
    document.getElementById('image-lightbox-img').alt = imageName;
    document.getElementById('image-lightbox-title').textContent = imageName;
    
    // Show modal
    modal.classList.add('active');
}

function closeImageModal() {
    const modal = document.getElementById('image-lightbox-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function editProductById(productId) {
    const product = products.find(p => p.product_id === productId);
    if (product) {
        editProduct(product);
    } else {
        supabaseClient.from('products').select('*').eq('product_id', productId).single()
            .then(({data}) => {
                if (data) editProduct(data);
            });
    }
}

function editProduct(product) {
    openProductModal(product);
}

async function saveProduct(event) {
    event.preventDefault();
    
    try {
        const productId = document.getElementById('edit-product-id').value;
        const productDescription = document.getElementById('product-description').value || '';
        const showInInventory = document.getElementById('product-show-in-inventory').checked;
        
        let finalDescription = productDescription;
        if (!hasShowInInventoryColumn) {
            // strip existing tag
            finalDescription = finalDescription.replace(/\s*\[HIDE_IN_INVENTORY\]/g, '').trim();
            if (!showInInventory) {
                finalDescription = finalDescription + '\n[HIDE_IN_INVENTORY]';
            }
        }

        const productData = {
            product_name: document.getElementById('product-name').value,
            category: document.getElementById('product-category').value || null,
            sku: document.getElementById('product-sku').value || null,
            price: parseFloat(document.getElementById('product-price').value) || null,
            description: finalDescription || null,
            image_url: document.getElementById('product-image').value || null,
            requires_color: document.getElementById('product-requires-color').checked,
            requires_size: document.getElementById('product-requires-size').checked,
            active: true
        };

        if (hasShowInInventoryColumn) {
            productData.show_in_inventory = showInInventory;
        }
        
        // Collect size-specific prices
        const sizePrices = [];
        if (productData.requires_size) {
            document.querySelectorAll('.size-name-input').forEach((input, index) => {
                const name = input.value.trim();
                const price = parseFloat(document.querySelectorAll('.size-price-input')[index].value) || 0;
                if (name) {
                    sizePrices.push({ size: name, price: price });
                }
            });
        }
        productData.size_prices = sizePrices;
        
        // Fetch old state for logging if update
        let oldProductData = null;
        if (productId) {
            const { data } = await supabaseClient.from('products').select('*').eq('product_id', productId).single();
            oldProductData = data;
        }

        let result;
        if (productId) {
            // Update existing product
            result = await supabaseClient
                .from('products')
                .update(productData)
                .eq('product_id', productId)
                .select()
                .single();
        } else {
            // Create new product
            result = await supabaseClient
                .from('products')
                .insert(productData)
                .select()
                .single();
        }
        
        if (result.error) throw result.error;
        
        // Log the action with detailed changes
        logAction(
            productId ? 'update' : 'create',
            'product',
            result.data.product_id,
            result.data.product_name,
            productId ? 'עדכון פרטי מוצר' : 'הוספת מוצר חדש',
            oldProductData,
            productData
        );
        
        showAlert(productId ? 'המוצר עודכן בהצלחה!' : 'המוצר נוסף בהצלחה!', 'success');
        closeProductModal();
        await refreshAllUI();
        
    } catch (error) {
        console.error('❌ Error saving product:', error);
        
        if (error.code === '23505' || error.status === 409) {
            showAlert('שגיאה: קיים כבר מוצר עם מק"ט זהה במערכת.', 'error');
        } else {
            showAlert('שגיאה בשמירת המוצר: ' + (error.message || 'שגיאה לא ידועה'), 'error');
        }
    }
}

function deleteProduct(productId) {
    showConfirmModal('מחיקת מוצר', 'האם אתה בטוח שברצונך למחוק מוצר זה? אם המוצר נמצא בשימוש בעסקאות קיימות, הוא יועבר לארכיון ולא יופיע יותר לבחירה.', async () => {
        try {
            // Fetch info before delete
            const deletedProduct = products.find(p => p.product_id === productId) || {};
            const productName = deletedProduct.product_name || 'מוצר';
            const logDescription = `מחיקת מוצר (ארכוב): ${productName}. קטגוריה: ${deletedProduct.category || '-'}. מחיר: ₪${deletedProduct.price || 0}`;

            // We use soft delete because products are often linked to deal_items
            const { error } = await supabaseClient
                .from('products')
                .update({ active: false })
                .eq('product_id', productId);
            
            if (error) throw error;
            
            // Log the action
            logAction('delete', 'product', productId, productName, logDescription, deletedProduct, { active: false });
            
            showAlert('המוצר הוסר מהרשימה בהצלחה', 'success');
            await refreshAllUI();
            
        } catch (error) {
            console.error('❌ Error deleting product:', error);
            showAlert('שגיאה בתהליך המחיקה: ' + (error.message || 'לא ניתן למחוק מוצר זה כרגע'), 'error');
        }
    });
}

// ============================================
// Deals History Management
// ============================================

async function loadDealsHistory(preservePage = false) {
    const container = document.getElementById('deals-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    try {
        // Get filter values
        const statusFilter = document.getElementById('filter-status')?.value || '';
        const customerFilter = document.getElementById('filter-customer')?.value.toLowerCase() || '';
        const sortFilter = document.getElementById('filter-sort')?.value || 'newest';
        
        // Build query
        let query = supabaseClient
            .from('deals')
            .select(`
                *,
                contacts (
                    contact_name,
                    phone,
                    email
                ),
                customers (
                    business_name,
                    contact_name,
                    phone,
                    primary_contact_id,
                    primary_contact:contacts!customers_primary_contact_id_fkey (
                        contact_name,
                        phone,
                        email
                    )
                )
            `);
        
        // Apply status filter
        if (statusFilter) {
            query = query.eq('deal_status', statusFilter);
        }
        
        // Execute query
        const { data: deals, error } = await query;
        
        if (error) throw error;
        
        // Filter by customer name (client-side)
        let filteredDeals = deals || [];
        if (customerFilter) {
            filteredDeals = filteredDeals.filter(deal => 
                deal.customers.business_name.toLowerCase().includes(customerFilter)
            );
        }
        
        if (!preservePage) {
            paginationState.deals.page = 1;
        }
        
        // Sort deals
        filteredDeals.sort((a, b) => {
            switch (sortFilter) {
                case 'newest':
                    return new Date(b.created_at) - new Date(a.created_at);
                case 'oldest':
                    return new Date(a.created_at) - new Date(b.created_at);
                case 'highest':
                    return (b.final_amount || 0) - (a.final_amount || 0);
                case 'lowest':
                    return (a.final_amount || 0) - (b.final_amount || 0);
                default:
                    return 0;
            }
        });
        
        // Display deals
        if (filteredDeals.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">
                    <p style="font-size: 1.2rem; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">${APP_ICONS.CALENDAR} לא נמצאו עסקאות</p>
                    <p>נסה לשנות את הפילטרים או צור עסקה חדשה</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = '';

        const page = paginationState.deals.page;
        const limit = paginationState.deals.limit || 10;
        const start = (page - 1) * limit;
        const pagedDeals = filteredDeals.slice(start, start + limit);

        if (viewState.deals === 'table') {
            const tableContainer = document.createElement('div');
            tableContainer.className = 'table-responsive';
            tableContainer.innerHTML = `
                <table class="items-table" style="width: 100%;">
                    <thead>
                        <tr>
                            <th>תאריך</th>
                            <th>לקוח</th>
                            <th>איש קשר</th>
                            <th>סטטוס</th>
                            <th>סכום</th>
                            <th>פעולות</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${pagedDeals.map(deal => {
                            const statusBadgeClass = {
                                'טיוטה': 'badge-pending',
                                'חדש': 'badge-new',
                                'ממתין': 'badge-pending',
                                'זכייה': 'badge-won',
                                'הפסד': 'badge-lost'
                            }[deal.deal_status] || 'badge-new';
                            
                            const date = formatDateWithDay(deal.created_at, {
                                day: '2-digit',
                                month: '2-digit',
                                year: '2-digit'
                            });

                            const statusDisplay = deal.deal_status === 'זכייה' ? 'נסגר' : (deal.deal_status === 'הפסד' ? 'בוטל' : deal.deal_status);

                            return `
                            <tr>
                                <td>${date}</td>
                                <td>
                                    <strong>
                                        <a href="javascript:void(0)" onclick="viewCustomerDetails('${deal.customer_id}')" class="clickable-text" style="color: inherit; text-decoration: none;">
                                            <span class="sensitive-data">${deal.customers.business_name}</span>
                                        </a>
                                    </strong>
                               </td>
                                <td>
                                    ${(() => {
                                        const displayContact = deal.contacts || deal.customers?.primary_contact || deal.customers || {};
                                        const contactName = displayContact.contact_name || deal.customers?.contact_name || '-';
                                        const contactId = deal.contact_id || deal.customers?.primary_contact_id;
                                        return contactId ? 
                                            `<span class="clickable-text" style="color: var(--primary-color); font-weight: 500;" onclick="viewContactDetails('${contactId}')">${contactName !== '-' ? `<span class="sensitive-data">${contactName}</span>` : '-'}</span>` 
                                            : (contactName !== '-' ? `<span class="sensitive-data">${contactName}</span>` : '-');
                                    })()}
                                </td>
                                <td><span class="badge ${statusBadgeClass}">${statusDisplay}</span></td>
                                <td>₪${(deal.final_amount || 0).toFixed(2)}</td>
                                <td>
                                    <div style="display: flex; gap: 0.5rem;">
                                        <button class="btn btn-sm btn-primary btn-icon" onclick="viewDealDetails('${deal.deal_id}')" title="פרטים">${APP_ICONS.EYE}</button>
                                        <button class="btn btn-sm btn-secondary btn-icon" onclick="editDeal('${deal.deal_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                                        <button class="btn btn-sm btn-secondary btn-icon" onclick="generateQuotePDF('${deal.deal_id}')" title="ייצוא הצעת מחיר (PDF)">${APP_ICONS.PDF}</button>
                                        <button class="btn btn-sm btn-success btn-icon" onclick="sendDealWhatsApp('${deal.deal_id}', this)" title="שלח ווטסאפ" style="border: 1px solid #25D366; background-color: #25D366; display: inline-flex; align-items: center; justify-content: center;">
                                            ${APP_ICONS.WHATSAPP}
                                        </button>
                                        <button class="btn btn-sm btn-danger btn-icon" onclick="deleteDeal('${deal.deal_id}')" title="מחק">${APP_ICONS.TRASH}</button>
                                    </div>
                                </td>
                            </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            `;
            container.appendChild(tableContainer);
        } else {
            const dealsGrid = document.createElement('div');
            dealsGrid.className = 'deals-grid';
            
            pagedDeals.forEach(deal => {
                const card = createDealCard(deal);
                dealsGrid.appendChild(card);
            });
            
            container.appendChild(dealsGrid);
        }
        
        container.innerHTML += renderPagination(filteredDeals.length, page, 'deals');
        
    } catch (error) {
        console.error('❌ Error loading deals:', error);
        container.innerHTML = `
            <div class="alert alert-error">
                שגיאה בטעינת עסקאות: ${error.message}
            </div>
        `;
    }
}

function createDealCard(deal) {
    const card = document.createElement('div');
    card.className = 'deal-card';
    
    const statusBadgeClass = {
        'טיוטה': 'badge-pending',
        'חדש': 'badge-new',
        'ממתין': 'badge-pending',
        'זכייה': 'badge-won',
        'הפסד': 'badge-lost'
    }[deal.deal_status] || 'badge-new';
    
    const date = formatDateWithDay(deal.created_at, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const displayContact = deal.contacts || deal.customers?.primary_contact || deal.customers || {};
    const contactName = displayContact.contact_name || deal.customers?.contact_name || '-';
    const phone = displayContact.phone || deal.customers?.phone || '-';
    const contactId = deal.contact_id || deal.customers?.primary_contact_id;
    const customerName = deal.customers?.business_name || '';

    card.innerHTML = `
        <div class="deal-card-header">
            <div>
                <div class="deal-card-title">
                    <a href="javascript:void(0)" onclick="viewCustomerDetails('${deal.customer_id}')" class="clickable-text" style="color: inherit; text-decoration: none; display: flex; align-items: center; gap: 6px;">
                        <span style="color: var(--primary-color);">${APP_ICONS.BRIEFCASE}</span>
                        <span class="sensitive-data">${fixBiDi(deal.customers.business_name)}</span>
                    </a>
                </div>
                <div class="deal-card-date">${date}</div>
            </div>
            <span class="badge ${statusBadgeClass}">${deal.deal_status === 'זכייה' ? 'נסגר' : (deal.deal_status === 'הפסד' ? 'בוטל' : deal.deal_status)}</span>
        </div>
        <div class="deal-card-body">
            <div class="deal-card-info">
                <span class="deal-card-label">איש קשר:</span>
                <span class="deal-card-value">
                    ${contactId ? 
                        `<a href="javascript:void(0)" onclick="viewContactDetails('${contactId}')" style="font-weight: 500; color: inherit; text-decoration: underline;">${contactName !== '-' ? `<span class="sensitive-data">${contactName}</span>` : '-'}</a>` 
                        : (contactName !== '-' ? `<span class="sensitive-data">${contactName}</span>` : '-')}
                </span>
            </div>
            <div class="deal-card-info">
                <span class="deal-card-label">טלפון:</span>
                <span class="deal-card-value">
                    ${phone !== '-' ? `
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="color: var(--text-primary);"><span class="sensitive-data">${phone}</span></span>
                            <a href="tel:${phone}" title="התקשר" data-customer-name="${(customerName !== 'ללא לקוח' ? customerName : '').replace(/"/g, '&quot;')}" data-contact-name="${(contactName || '').replace(/"/g, '&quot;')}">
                                <img src="images/call.png" alt="Call" style="width: 16px; height: 16px; vertical-align: middle;">
                            </a>
                            ${isMobileNumber(phone) ? `
                            <a href="https://wa.me/${phone.replace(/\D/g, '').replace(/^0/, '972')}" target="_blank" title="שלח הודעה בווטסאפ">
                                <img src="images/whatsapp.png" alt="WhatsApp" style="width: 20px; height: 20px; vertical-align: middle;">
                            </a>` : ''}
                        </div>
                    ` : '-'}
                </span>
            </div>
            ${deal.notes ? `
                <div class="deal-card-info">
                    <span class="deal-card-label">הערות:</span>
                    <span class="deal-card-value" style="white-space: pre-wrap;"><span class="sensitive-data">${formatActivityText(deal.notes)}</span></span>
                </div>
            ` : ''}
        </div>
        <div class="deal-card-footer">
            <div class="deal-card-amount">₪${(deal.final_amount || 0).toFixed(2)}</div>
            <div class="deal-card-actions">
                <button class="btn btn-primary btn-icon" onclick="viewDealDetails('${deal.deal_id}')" title="צפה בפרטים">
                    ${APP_ICONS.EYE}
                </button>
                <button class="btn btn-secondary btn-icon" onclick="editDeal('${deal.deal_id}')" title="ערוך">
                    ${APP_ICONS.EDIT}
                </button>
                <button class="btn btn-danger btn-icon" onclick="deleteDeal('${deal.deal_id}')" title="מחק">
                    ${APP_ICONS.TRASH}
                </button>
            </div>
        </div>
    `;
    
    return card;
}

async function viewDealDetails(dealId) {
    try {
        // Fetch deal with all related data
        let { data: deal, error: dealError } = await supabaseClient
            .from('deals')
            .select(`
                *,
                contacts (
                    contact_name,
                    phone,
                    email,
                    role
                ),
                customers (
                    business_name,
                    contact_name,
                    phone,
                    email,
                    city,
                    primary_contact_id,
                    primary_contact:contacts!customers_primary_contact_id_fkey (
                        contact_name
                    )
                )
            `)
            .eq('deal_id', dealId)
            .single();
        
        // Fallback if contact join fails
        if (dealError && dealError.message && dealError.message.includes('contacts')) {
            console.warn('Deal fetch with contact join failed, trying without join:', dealError);
            const { data: fallbackDeal, error: fallbackError } = await supabaseClient
                .from('deals')
                .select(`
                    *,
                    customers (
                        business_name,
                        contact_name,
                        phone,
                        email,
                        city,
                        primary_contact_id,
                        primary_contact:contacts!customers_primary_contact_id_fkey (
                            contact_name
                        )
                    )
                `)
                .eq('deal_id', dealId)
                .single();
            
            if (fallbackError) throw fallbackError;
            deal = fallbackDeal;
        } else if (dealError) {
            throw dealError;
        }
        
        // Fetch deal items
        const { data: items, error: itemsError } = await supabaseClient
            .from('deal_items')
            .select(`
                *,
                products (
                    product_id,
                    product_name,
                    category,
                    image_url
                )
            `)
            .eq('deal_id', dealId);
        
        if (itemsError) throw itemsError;
        
        // Display in modal
        const modal = document.getElementById('deal-modal');
        const content = document.getElementById('deal-details-content');
        
        const dateObj = new Date(deal.created_at);
        const date = dateObj.toLocaleDateString('he-IL', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        const dealDay = String(dateObj.getDate()).padStart(2, '0');
        const dealMonth = String(dateObj.getMonth() + 1).padStart(2, '0');
        const dealYear = dateObj.getFullYear();
        const dealTitle = `הצעת מחיר עבור ${deal.customers.business_name} ${dealDay}${dealMonth}${dealYear}`;
        
        // Update modal header title directly
        const modalHeaderTitle = modal.querySelector('.modal-header h2');
        if (modalHeaderTitle) {
            modalHeaderTitle.innerHTML = `הצעת מחיר עבור <span class="sensitive-data">${deal.customers.business_name}</span> ${dealDay}${dealMonth}${dealYear}`;
        }

        const statusBadgeClass = {
            'טיוטה': 'badge-pending',
            'חדש': 'badge-new',
            'ממתין': 'badge-pending',
            'זכייה': 'badge-won',
            'הפסד': 'badge-lost'
        }[deal.deal_status] || 'badge-new';
        
        content.innerHTML = `
            <div style="margin-bottom: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                    <!-- Title removed from here as it is now in header -->
                    <div></div> 
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <button class="btn btn-primary btn-compact" onclick="closeDealModal(); editDeal('${deal.deal_id}')">
                            ערוך עסקה
                        </button>
                        <span class="badge ${statusBadgeClass}">${deal.deal_status === 'זכייה' ? 'נסגר' : (deal.deal_status === 'הפסד' ? 'בוטל' : deal.deal_status)}</span>
                    </div>
                </div>
                <p style="color: var(--text-secondary);">נוצרה ב: ${date}</p>
            </div>
            
            <div class="customer-section" style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">פרטי לקוח</h3>
                <div class="customer-details">
                    <p><strong>שם העסק:</strong> <a href="javascript:void(0)" onclick="window.returnToDealId = '${deal.deal_id}'; closeDealModal(); viewCustomerDetails('${deal.customer_id}')" style="color: inherit; text-decoration: underline; font-weight: 500;"><span class="sensitive-data">${fixBiDi(deal.customers.business_name)}</span></a></p>
                    <p><strong>איש קשר (עסקה):</strong> ${deal.contact_id ? `
                        <a href="javascript:void(0)" onclick="window.returnToDealId = '${deal.deal_id}'; closeDealModal(); viewContactDetails('${deal.contact_id}')" style="color: var(--primary-color); font-weight: 500; text-decoration: underline;">${deal.contacts?.contact_name && deal.contacts?.contact_name !== 'נבחר אך ללא שם' ? `<span class="sensitive-data">${deal.contacts.contact_name}</span>` : 'נבחר אך ללא שם'}</a>
                    ` : `<span style="color: var(--primary-color); font-weight: 500;">${deal.contacts?.contact_name && deal.contacts?.contact_name !== 'לא נבחר' ? `<span class="sensitive-data">${deal.contacts.contact_name}</span>` : 'לא נבחר'}</span>`}</p>
                    ${(deal.contacts?.contact_name !== (deal.customers.primary_contact?.contact_name || deal.customers.contact_name)) ? `
                        <p><strong>איש קשר (לקוח):</strong> ${deal.customers.primary_contact_id ? `
                            <a href="javascript:void(0)" onclick="window.returnToDealId = '${deal.deal_id}'; closeDealModal(); viewContactDetails('${deal.customers.primary_contact_id}')" style="color: inherit; text-decoration: underline;">${(deal.customers.primary_contact?.contact_name || deal.customers.contact_name) ? `<span class="sensitive-data">${deal.customers.primary_contact?.contact_name || deal.customers.contact_name}</span>` : 'נבחר אך ללא שם'}</a>
                        ` : ((deal.customers.primary_contact?.contact_name || deal.customers.contact_name) ? `<span class="sensitive-data">${deal.customers.primary_contact?.contact_name || deal.customers.contact_name}</span>` : '-')}</p>
                    ` : ''}
                    ${(() => {
                        const displayContact = deal.contacts || deal.customers?.primary_contact || deal.customers || {};
                        const phone = displayContact.phone;
                        const email = displayContact.email;
                        
                        return `
                        <div class="deal-card-info" style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem; justify-content: flex-start; direction: rtl;">
                            <strong>טלפון:</strong> 
                            ${phone ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <span style="color: var(--text-primary); direction: ltr;"><span class="sensitive-data">${phone}</span></span>
                                    <a href="tel:${phone}" title="התקשר" data-customer-name="${(deal.customers?.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(displayContact.contact_name || deal.customers?.contact_name || '').replace(/"/g, '&quot;')}">
                                        <img src="images/call.png" alt="Call" style="width: 16px; height: 16px; vertical-align: middle;">
                                    </a>
                                    ${isMobileNumber(phone) ? `
                                    <a href="https://wa.me/${phone.replace(/\D/g, '').replace(/^0/, '972')}" target="_blank" title="שלח הודעה בווטסאפ">
                                        <img src="images/whatsapp.png" alt="WhatsApp" style="width: 20px; height: 20px; vertical-align: middle;">
                                    </a>` : ''}
                                </div>
                            ` : '-'}
                        </div>
                        <div class="deal-card-info" style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                            <strong>אימייל:</strong> 
                            ${email ? `
                                <a href="mailto:${email}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${email}</span></a>
                                <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${email}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                            ` : '-'}
                        </div>
                        `;
                    })()}
                    <div class="deal-card-info" style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                        <strong>כתובת:</strong> ${deal.customers.city ? `<span class="sensitive-data">${deal.customers.city}</span>` : '-'} ${deal.customers.city ? renderNavigationIcon(deal.customers.city) : ''}
                    </div>
                </div>
            </div>
            
            <!-- Payment Terms Section -->
            <div style="margin-bottom: 2rem; background: rgba(37, 99, 235, 0.1); padding: 1rem; border-radius: 8px;">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <label style="font-weight: 600;">💳 תנאי תשלום:</label>
                    <select id="deal-payment-terms" class="form-select" style="width: auto; min-width: 200px;" onchange="updateDealPaymentTerms('${deal.deal_id}', this.value)">
                        <option value="שוטף + 30" ${deal.payment_terms === 'שוטף + 30' ? 'selected' : ''}>שוטף + 30</option>
                        <option value="שוטף + 60" ${deal.payment_terms === 'שוטף + 60' ? 'selected' : ''}>שוטף + 60</option>
                        <option value="שוטף + 90" ${deal.payment_terms === 'שוטף + 90' ? 'selected' : ''}>שוטף + 90</option>
                        <option value="שוטף + 120" ${deal.payment_terms === 'שוטף + 120' || !deal.payment_terms ? 'selected' : ''}>שוטף + 120</option>
                        <option value="מזומן" ${deal.payment_terms === 'מזומן' ? 'selected' : ''}>מזומן</option>
                        <option value="אשראי" ${deal.payment_terms === 'אשראי' ? 'selected' : ''}>אשראי</option>
                        <option value="העברה בנקאית" ${deal.payment_terms === 'העברה בנקאית' ? 'selected' : ''}>העברה בנקאית</option>
                    </select>
                </div>
            </div>
            
            ${deal.notes ? `
                <div style="margin-bottom: 2rem;">
                    <h3 style="margin-bottom: 0.5rem;">הערות כלליות</h3>
                    <div style="color: var(--text-secondary); white-space: pre-wrap;"><span class="sensitive-data">${formatActivityText(deal.notes)}</span></div>
                </div>
            ` : ''}
            
            <div style="margin-bottom: 2rem;">
                <h3 style="margin-bottom: 1rem;">פריטים בעסקה</h3>
                <div class="table-responsive">
                    <table class="items-table" style="width: 100%; min-width: 600px;">
                        <thead>
                            <tr>
                                <th style="width: 50px;">#</th>
                                <th style="width: 60px;">תמונה</th>
                                <th>מוצר</th>
                                <th style="width: 80px;">כמות</th>
                                <th style="width: 110px;">מחיר יח'</th>
                                <th style="width: 100px;">צבע</th>
                                <th style="width: 80px;">מידה</th>
                                <th style="width: 110px;">סה"כ</th>
                            </tr>
                        </thead>
                        <tbody>
                             ${items.map((item, index) => {
                                let imageUrl = item.products?.image_url;
                                if (imageUrl && !imageUrl.startsWith('http') && !imageUrl.startsWith('data:')) {
                                    const cleanPath = imageUrl.startsWith('/') ? imageUrl.substring(1) : imageUrl;
                                    imageUrl = `https://anfialuminium.github.io/catalog/${cleanPath}`;
                                }
                                return `
                                <tr>
                                    <td>${index + 1}</td>
                                    <td>
                                        ${imageUrl ? 
                                            `<img src="${imageUrl}" onclick="openImageModal('${imageUrl}')" style="width: 40px; height: 40px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-color); cursor: zoom-in;" title="הגדל תמונה">` : 
                                            '<div style="width: 40px; height: 40px; background: var(--bg-tertiary); border-radius: 6px; display: flex; align-items: center; justify-content: center; color: var(--text-tertiary); font-size: 1rem;">📦</div>'
                                        }
                                    </td>
                                    <td><strong>${fixBiDi(item.products.product_name)}</strong><br>
                                        <small style="color: var(--text-tertiary);">${fixBiDi(item.products.category || '')}</small>
                                        ${item.notes ? `<div style="margin-top: 4px; padding: 4px 8px; background: #f1f5f9; border-radius: 4px; font-size: 0.8rem; color: #475569; border-right: 2px solid #cbd5e1; white-space: pre-wrap;">${formatActivityText(item.notes)}</div>` : ''}
                                    </td>
                                    <td>${item.quantity}</td>
                                    <td>₪${item.unit_price.toFixed(2)}${(item.products.product_name.includes('מברשת') || (item.products.category && item.products.category.includes('מברשות'))) ? ' <small>(לקרטון)</small>' : ''}</td>
                                    <td>${item.color || '-'}</td>
                                    <td>
                                        ${item.is_roll ? `${(item.quantity * 30).toFixed(0)} מ' (גליל)` : ''}
                                        ${item.is_carton ? `${(item.quantity * getBrushCartonMultiplier(item.products, item.size, item.is_fin_brush)).toFixed(0)} קרטונים` : ''}
                                        ${(!item.is_roll && !item.is_carton) ? (item.size || '-') : ''}
                                        ${item.is_fin_brush ? '<br><span class="badge badge-success" style="font-size: 0.75rem; margin-top: 0.25rem;">מברשת סנפיר</span>' : ''}
                                        ${item.is_roll ? '<br><span class="badge badge-primary" style="font-size: 0.75rem; margin-top: 0.25rem;">גליל רשת</span>' : ''}
                                        ${item.is_carton ? '<br><span class="badge" style="background: #fef3c7; color: #d97706; border: 1px solid #fcd34d; font-size: 0.75rem; margin-top: 0.25rem;">קרטון מברשות</span>' : ''}
                                    </td>
                                    <td><strong>₪${item.total_price.toFixed(2)}</strong></td>
                                </tr>
                                `;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="summary-card">
                <div class="summary-row">
                    <span class="summary-label">סכום ביניים:</span>
                    <span class="summary-value">₪${(deal.total_amount || 0).toFixed(2)}</span>
                </div>
                ${deal.discount_percentage > 0 ? `
                    <div class="summary-row">
                        <span class="summary-label">הנחה (${deal.discount_percentage}%):</span>
                        <span class="summary-value">₪${(deal.discount_amount || 0).toFixed(2)}</span>
                    </div>
                ` : ''}
                <div class="summary-row">
                    <span class="summary-label">מע"מ (18%):</span>
                    <span class="summary-value">₪${((deal.final_amount || 0) * 0.18).toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span class="summary-label">סה"כ לתשלום:</span>
                    <span class="summary-value summary-total">₪${((deal.final_amount || 0) * 1.18).toFixed(2)}</span>
                </div>
            </div>

            <!-- Resource Links Section -->
            <div class="resource-links-section">
                <div class="resource-links-header">
                    <h3 style="margin: 0;">🔗 קישורים ומשאבים</h3>
                    <button class="btn btn-primary btn-sm" onclick="openLinkModal('${deal.deal_id}', 'deal')">
                        הוסף קישור
                    </button>
                </div>
                <div id="resource-links-container-${deal.deal_id}" class="resource-links-container">
                    <div class="spinner"></div>
                </div>
            </div>
        `;
        
        // Load links
        loadResourceLinks(deal.deal_id, 'deal');
        
        // Load notes
        loadDealNotes(dealId);
        
        // Store deal ID for adding notes
        document.getElementById('deal-modal').dataset.currentDealId = dealId;
        document.getElementById('deal-modal').dataset.currentCustomerId = deal.customer_id;
        
        // Load saved username if exists
        const savedAuthor = localStorage.getItem('crm_username');
        if (savedAuthor) {
            document.getElementById('note-author').value = savedAuthor;
        }

        // Set default activity date and time to now + 2 hours
        const now = new Date();
        now.setHours(now.getHours() + 2);
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        
        document.getElementById('activity-date').value = `${year}-${month}-${day}`;
        document.getElementById('activity-time').value = `${hours}:${minutes}`;
        
        setupMentionAutocomplete('new-note-text');

        modal.classList.add('active');
        
    } catch (error) {
        console.error('❌ Error loading deal details:', error);
        showAlert('שגיאה בטעינת פרטי העסקה: ' + error.message, 'error');
    }
}

async function loadDealNotes(dealId) {
    const container = document.getElementById('deal-notes-list');
    container.innerHTML = '<div class="text-center" style="color: var(--text-tertiary);">טוען פעילויות...</div>';
    
    try {
        const { data: notes, error } = await supabaseClient
            .from('activities')
            .select('*')
            .eq('deal_id', dealId)
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        
        if (!notes || notes.length === 0) {
            container.innerHTML = '<div class="text-center" style="color: var(--text-tertiary);">אין פעילויות</div>';
            return;
        }
        
        const typeIconsList = {
            'הערה': APP_ICONS.NOTE,
            'שיחה': '',
            'פגישה': APP_ICONS.CALENDAR,
            'מייל': APP_ICONS.MAIL,
            'משימה': APP_ICONS.CHECK_CIRCLE
        };

        container.innerHTML = notes.map(note => {
            const createdDate = new Date(note.created_at).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
            const activityDate = note.activity_date ? new Date(note.activity_date).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : null;
            const icon = typeIconsList[note.activity_type] || APP_ICONS.NOTE;
            const editedInfo = note.edited_at ? `<div class="note-edited">עריכה על ידי ${note.edited_by || 'לא ידוע'} ב-${new Date(note.edited_at).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>` : '';
            
            const isDone = note.completed;
            const canPostpone = !isDone && note.activity_type !== 'הערה';
            
            return `
                <div class="note-item" style="${isDone ? 'opacity: 0.7; border-right: 4px solid #10b981;' : ''}">
                    <div class="note-header">
                        <span class="note-author">${icon} ${note.created_by || 'משתמש מערכת'}</span>
                        <span style="font-size: 0.85rem; color: var(--text-tertiary);">${createdDate}</span>
                        <div style="display: flex; gap: 5px;">
                            <button class="btn btn-sm ${isDone ? 'btn-success' : 'btn-secondary'} btn-icon" 
                                onclick="toggleActivityCompletion('${note.activity_id}', ${!isDone}, '${dealId}')" 
                                title="${isDone ? 'סמן כלא בוצע' : 'סמן כבוצע'}">
                                ${isDone ? APP_ICONS.CHECK_CIRCLE : APP_ICONS.CHECK}
                            </button>
                            ${canPostpone ? `
                                <button class="btn btn-sm btn-icon" style="background: #fbbf24; color: white;" onclick="togglePostponeDaysRow(this, '${note.activity_id}')" title="דחה ליום העסקים הבא">${APP_ICONS.SUN}</button>
                                <button class="btn btn-sm btn-icon" style="background: #818cf8; color: white;" onclick="togglePostponeNextWeekDaysRow(this, '${note.activity_id}')" title="דחה בשבוע">${APP_ICONS.CALENDAR}</button>
                            ` : ''}
                            <button class="btn btn-sm btn-primary btn-icon" onclick="editNote('${note.activity_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                            <button class="btn btn-sm btn-danger btn-icon" onclick="deleteNote('${note.activity_id}')" title="מחק">${APP_ICONS.TRASH}</button>
                        </div>
                    </div>
                    <div class="note-content" style="${isDone ? 'text-decoration: line-through; color: var(--text-tertiary);' : ''}">
                        ${activityDate ? `<div style="margin-bottom: 5px; color: var(--primary-color); font-weight: 500; display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.CALENDAR} תאריך יעד/פעילות: ${activityDate}</div>` : ''}
                        <div style="white-space: pre-wrap;"><strong>${note.activity_type}:</strong> ${formatActivityText(note.description)}</div>
                    </div>
                    ${editedInfo}
                </div>`;
        }).join('');
        
    } catch (error) {
        console.error('❌ Error loading notes:', error);
        container.innerHTML = '<div class="text-center" style="color: var(--error-color);">שגיאה בטעינת פעילויות</div>';
    }
}

async function addDealNote() {
    const noteText = document.getElementById('new-note-text').value.trim();
    const author = document.getElementById('note-author').value.trim() || 'משתמש מערכת';
    
    // Auto-detect activity type if keywords found
    autoDetectActivityType(noteText, 'activity-type');
    
    const activityType = document.getElementById('activity-type').value;
    const datePart = document.getElementById('activity-date').value;
    const timePart = document.getElementById('activity-time').value || '00:00';
    const activityDate = datePart ? `${datePart}T${timePart}` : null;
    const dealId = document.getElementById('deal-modal').dataset.currentDealId;
    const customerId = document.getElementById('deal-modal').dataset.currentCustomerId;
    
    if (!noteText) {
        showAlert('אנא כתוב תיאור לפעילות', 'warning');
        return;
    }
    
    try {
        // Save author name for future use
        localStorage.setItem('crm_username', author);
        syncHeaderUser();

        const { error } = await supabaseClient
            .from('activities')
            .insert({
                deal_id: dealId,
                customer_id: customerId,
                activity_type: activityType,
                description: noteText,
                created_by: author,
                activity_date: activityDate ? new Date(activityDate).toISOString() : null
            });
            
        if (error) throw error;
        
        // Clear input and reload notes
        document.getElementById('new-note-text').value = '';
        document.getElementById('activity-date').value = '';
        document.getElementById('activity-time').value = '';
        loadDealNotes(dealId);
        
    } catch (error) {
        console.error('❌ Error adding note:', error);
        showAlert('שגיאה בהוספת פעילות: ' + error.message, 'error');
    }
}
// Delete a note
function deleteNote(activityId) {
    showConfirmModal('מחיקת הערה', 'האם אתה בטוח שברצונך למחוק את ההערה?', async () => {
        try {
            const { error } = await supabaseClient
                .from('activities')
                .delete()
                .eq('activity_id', activityId);
            if (error) throw error;
            showAlert('ההערה נוספה!', 'success');
            await refreshAllUI();
        } catch (err) {
            console.error('❌ Error deleting note:', err);
            showAlert('שגיאה במחיקת ההערה: ' + err.message, 'error');
        }
    });
}

// Edit a note/activity - opens a modal to edit all properties
async function editNote(activityId) {
    // Fetch current note
    const { data: note, error } = await supabaseClient
        .from('activities')
        .select('*')
        .eq('activity_id', activityId)
        .single();
    if (error) {
        console.error('❌ Error fetching note:', error);
        showAlert('שגיאה בטעינת ההערה לעריכה', 'error');
        return;
    }
    
    // Show edit modal
    showEditActivityModal(note);
}

// ============================================
// Activity Notes Logic
// ============================================

async function loadActivityNotes(activityId, containerId = 'activity-notes-list') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '<div class="text-center" style="font-size: 0.8rem; color: var(--text-tertiary);">טוען...</div>';
    
    try {
        const { data: notes, error } = await supabaseClient
            .from('activity_notes')
            .select('*')
            .eq('activity_id', activityId)
            .order('completed', { ascending: true })
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        
        if (!notes || notes.length === 0) {
            container.innerHTML = '<div class="text-center" style="font-size: 0.8rem; color: var(--text-tertiary);">אין הערות</div>';
            return;
        }
        
        container.innerHTML = notes.map(note => {
            // First format mentions, then simple URL linking if needed
            // Since formatActivityText returns HTML with <a> tags, we should be careful.
            // Let's rely on formatActivityText for mentions. If linkify exists, we might lose mentions if it escapes HTML.
            // Assuming formatActivityText is safe for now.
            const formattedContent = formatActivityText(note.content);
            const isEditing = container.dataset.editingId == note.id;
            
            if (isEditing) {
                return `
                <div style="background: var(--bg-primary); padding: 0.5rem; border-radius: 4px; margin-bottom: 0.5rem; border: 1px solid var(--border-color);">
                    <div style="display: flex; justify-content: flex-end; margin-bottom: 0.25rem;">
                        <button type="button" class="btn btn-sm btn-secondary" onclick="insertNamedLink('edit-note-input-${note.id}')" title="הוסף קישור עם שם" style="padding: 2px 8px; font-size: 0.8rem;">🔗 הוסף קישור</button>
                    </div>
                    <textarea id="edit-note-input-${note.id}" class="form-textarea" rows="3" style="width: 100%; margin-bottom: 0.5rem;">${note.content}</textarea>
                    <div style="display: flex; gap: 0.5rem;">
                        <button onclick="saveActivityNoteEdit(${note.id}, '${activityId}', '${container.id}')" class="btn btn-sm btn-primary">${APP_ICONS.SAVE} שמור</button>
                        <button onclick="cancelActivityNoteEdit('${activityId}', '${container.id}')" class="btn btn-sm btn-secondary">ביטול</button>
                    </div>
                </div>`;
            }

            const isDone = note.completed;
            return `
            <div style="background: var(--bg-primary); padding: 0.5rem; border-radius: 4px; margin-bottom: 0.5rem; border: 1px solid var(--border-color); ${isDone ? 'opacity: 0.7; border-right: 4px solid #10b981;' : ''}">
                <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                     <div style="font-size: 0.9rem; white-space: pre-wrap; ${isDone ? 'text-decoration: line-through;' : ''}"><span class="sensitive-data">${formattedContent}</span></div>
                     <div style="display: flex; gap: 0.5rem; align-items: center;">
                        <button onclick="toggleActivityNoteCompletion(${note.id}, '${activityId}', ${isDone}, '${container.id}')" type="button" 
                            style="background: none; border: none; cursor: pointer; padding: 0 0.2rem; font-size: 1.1rem; color: ${isDone ? 'var(--success-color)' : 'var(--text-tertiary)'};" 
                            title="${isDone ? 'סמן כלא בוצע' : 'סמן כבוצע'}">
                            ${isDone ? APP_ICONS.CHECK_CIRCLE : APP_ICONS.CHECK}
                        </button>
                        <button onclick="editActivityNote(${note.id}, '${activityId}', '${container.id}')" type="button" 
                            style="background: none; border: none; cursor: pointer; padding: 0 0.2rem; font-size: 1rem; color: var(--text-secondary);" title="ערוך">
                            ${APP_ICONS.EDIT}
                        </button>
                        <button onclick="deleteActivityNote(${note.id}, '${activityId}')" type="button" 
                            style="color: var(--danger-color); background: none; border: none; cursor: pointer; padding: 0 0.2rem; font-size: 1.1em;" title="מחק">
                            ×
                        </button>
                     </div>
                </div>
                <div style="font-size: 0.75rem; color: var(--text-tertiary); margin-top: 0.25rem; display: flex; justify-content: space-between;">
                    <span>${note.created_by} • ${new Date(note.created_at).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                    ${note.completed_at ? `<span style="color: var(--success-color);">בוצע ב-${new Date(note.completed_at).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>` : ''}
                </div>
            </div>
        `}).join('');

        // Handle scrolling to edit input if applicable
        if (container.dataset.editingId) {
            setTimeout(() => {
                const editInput = document.getElementById(`edit-note-input-${container.dataset.editingId}`);
                if (editInput) {
                    editInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    editInput.focus();
                }
            }, 50);
        }
        
    } catch (error) {
        console.error('❌ Error loading activity notes:', error);
        container.innerHTML = '<div class="text-center" style="color: var(--danger-color);">שגיאה בטעינת הערות</div>';
    }
}

function editActivityNote(noteId, activityId, containerId) {
    const container = containerId ? document.getElementById(containerId) : (document.getElementById('activity-notes-list') || document.getElementById('view-activity-notes-list'));
    if (container) {
        container.dataset.editingId = noteId;
        loadActivityNotes(activityId, container.id);
    }
}

function cancelActivityNoteEdit(activityId, containerId) {
    const container = containerId ? document.getElementById(containerId) : (document.getElementById('activity-notes-list') || document.getElementById('view-activity-notes-list'));
    if (container) {
        delete container.dataset.editingId;
        loadActivityNotes(activityId, container.id);
    }
}

async function saveActivityNoteEdit(noteId, activityId, containerId) {
    try {
        const input = document.getElementById(`edit-note-input-${noteId}`);
        const newContent = input.value.trim();
        
        if (!newContent) {
            showAlert('אנא הזן תוכן להערה', 'warning');
            return;
        }
        
        const { error } = await supabaseClient
            .from('activity_notes')
            .update({ content: newContent })
            .eq('id', noteId);
            
        if (error) throw error;
        
        // Clear editing state and reload
        const container = containerId ? document.getElementById(containerId) : (document.getElementById('activity-notes-list') || document.getElementById('view-activity-notes-list'));
        if (container) {
            delete container.dataset.editingId;
            loadActivityNotes(activityId, container.id);
            
            // If we are in the other view, reload that too
            const otherContainerId = container.id === 'activity-notes-list' ? 'view-activity-notes-list' : 'activity-notes-list';
            loadActivityNotes(activityId, otherContainerId);
        }

        refreshOpenCustomerHistory();
        
    } catch (error) {
        console.error('❌ Error saving activity note:', error);
        showAlert('שגיאה בשמירת הערה', 'error');
    }
}

function linkify(text) {
    if (!text) return '';
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    return text.replace(urlRegex, function(url) {
        return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color: var(--primary-color); text-decoration: underline;">${url}</a>`;
    });
}

async function addActivityNote() {
    const activityId = document.getElementById('edit-activity-id').value;
    const input = document.getElementById('new-activity-note');
    const content = input.value.trim();
    
    if (!content) return;
    
    try {
        await insertActivityNoteToDb(activityId, content);
        input.value = '';
        await loadActivityNotes(activityId, 'activity-notes-list');
        await loadActivityNotes(activityId, 'view-activity-notes-list');
        refreshOpenCustomerHistory();
    } catch (error) {
        console.error('❌ Error adding activity note:', error);
        showAlert('שגיאה בהוספת הערה', 'error');
    }
}

async function addActivityNoteFromView(activityId) {
    const input = document.getElementById('view-activity-new-note');
    const content = input.value.trim();
    
    if (!content) return;
    
    try {
        await insertActivityNoteToDb(activityId, content);
        input.value = '';
        await loadActivityNotes(activityId, 'activity-notes-list');
        await loadActivityNotes(activityId, 'view-activity-notes-list');
        refreshOpenCustomerHistory();
    } catch (error) {
        console.error('❌ Error adding activity note from view:', error);
        showAlert('שגיאה בהוספת הערה', 'error');
    }
}

async function insertActivityNoteToDb(activityId, content) {
    const performedBy = localStorage.getItem('crm_username') || 'משתמש מערכת';
    const { error } = await supabaseClient.from('activity_notes').insert({
        activity_id: activityId, content, created_by: performedBy
    });
    if (error) throw error;

    // Log the addition of a note to the activity
    try {
        const { data: activity } = await supabaseClient
            .from('activities')
            .select('*, customers(business_name)')
            .eq('activity_id', activityId)
            .single();
            
        if (activity) {
            const customerName = activity.customers?.business_name || 'לא ידוע';
            const descriptiveName = `${activity.activity_type || 'פעילות'} - ${customerName}`;
            logAction('update', 'activity', activityId, descriptiveName, `הערה חדשה לפעילות: ${content}`, null, { note_added: content });
        }
    } catch (e) {
        console.warn('Failed to log activity note addition:', e);
    }
}

async function deleteActivityNote(noteId, activityId) {
    showConfirmModal('מחיקת הערה', 'האם למחוק את ההערה?', async () => {
        try {
            // Fetch note before deleting for logging
            const { data: noteBefore } = await supabaseClient.from('activity_notes').select('*').eq('id', noteId).single();

            const { error } = await supabaseClient
                .from('activity_notes')
                .delete()
                .eq('id', noteId);
                
            if (error) throw error;
            
            // Log the deletion
            if (noteBefore) {
                 try {
                     const { data: activity } = await supabaseClient
                        .from('activities')
                        .select('*, customers(business_name)')
                        .eq('activity_id', activityId)
                        .single();
                    const customerName = activity?.customers?.business_name || 'לא ידוע';
                    const descriptiveName = `${activity?.activity_type || 'פעילות'} - ${customerName}`;
                    logAction('update', 'activity', activityId, descriptiveName, `מחיקת הערה מהפעילות: ${noteBefore.content}`, { note_deleted: noteBefore.content }, null);
                 } catch (e) { console.warn('Failed to log note deletion', e); }
            }
            
            // Try reload both containers if they exist
            loadActivityNotes(activityId, 'activity-notes-list');
            loadActivityNotes(activityId, 'view-activity-notes-list');
            refreshOpenCustomerHistory();
            
        } catch (error) {
            console.error('❌ Error deleting activity note:', error);
            showAlert('שגיאה במחיקת הערה', 'error');
        }
    });
}

// Helper to load contacts for activity dropdown
async function loadCustomerContactsForActivity(customerId, selectId, preselectId = null, searchTerm = '') {
    const select = document.getElementById(selectId);
    if (!select) return;
    
    select.innerHTML = '<option value="">-- ראשי (ברירת מחדל) --</option>';
    
    // If no customerId, we allow loading ALL contacts if no searchTerm is provided?
    // User wants "Add option to associate activities with contacts". 
    // They might mean being able to find the contact directly.
    
    try {
        let query = supabaseClient
            .from('contacts')
            .select('*')
            .order('contact_name');
            
        if (customerId) {
            query = query.eq('customer_id', customerId);
        } else if (searchTerm) {
            query = query.ilike('contact_name', `%${searchTerm}%`);
        } else {
            // If neither, and it's a huge list, maybe limit or just disable if needed.
            // But let's allow it for now.
            query = query.limit(50);
        }
            
        const { data: contacts, error } = await query;
            
        if (error) throw error;
        
        if (contacts) {
            contacts.forEach(contact => {
                const option = document.createElement('option');
                option.value = contact.contact_id;
                // Add business name in parenthesis if available and no customerId provided
                let display = contact.contact_name;
                if (!customerId && contact.customer_id) {
                    const cust = customers.find(c => c.customer_id === contact.customer_id);
                    if (cust) display += ` [${cust.business_name}]`;
                }
                if (contact.role) display += ` (${contact.role})`;
                
                option.textContent = display;
                if (preselectId && contact.contact_id === preselectId) {
                    option.selected = true;
                }
                select.appendChild(option);
            });
        }
        
        select.disabled = false;
    } catch (err) {
        console.error('Error loading contacts:', err);
    }
}

function filterActivityContacts(searchTerm, customerId, selectId) {
    loadCustomerContactsForActivity(customerId, selectId, null, searchTerm);
}

// Show edit activity modal with all editable fields
function showEditActivityModal(activity) {
    // Generate users options
    const users = systemSettings.system_users || ['שחר', 'עופר', 'רקפת'];
    let usersOptions = '<option value="">-- בחר משתמש --</option>';
    users.forEach(u => {
        usersOptions += `<option value="${u}">${u}</option>`;
    });

    // Create or get modal
    let modal = document.getElementById('edit-activity-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'edit-activity-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 550px;">
                <div class="modal-header">
                    <h2>${APP_ICONS.EDIT} עריכת פעילות</h2>
                    <button class="modal-close" onclick="closeEditActivityModal()">${APP_ICONS.X}</button>
                </div>
                <form id="edit-activity-form" onsubmit="saveActivityEdit(event)">
                    <input type="hidden" id="edit-activity-id">
                    
                    <div class="form-grid">
                        <div class="form-group">
                            <label class="form-label">סוג פעילות</label>
                            <select id="edit-activity-type" class="form-select">
                                <option value="הערה">הערה</option>
                                <option value="שיחה">שיחה</option>
                                <option value="פגישה">פגישה</option>
                                <option value="מייל">מייל</option>
                                <option value="משימה">משימה</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">תאריך וזמן</label>
                            <div class="datetime-picker-group">
                                <div class="date-input-wrapper">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    <input type="date" id="edit-activity-date" class="form-input date-input" onclick="this.showPicker()">
                                </div>
                                <div class="time-input-wrapper">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                    <input type="time" id="edit-activity-time" class="form-input time-input" onclick="this.showPicker()">
                                </div>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">סטטוס</label>
                            <select id="edit-activity-status" class="form-select">
                                <option value="false">ממתין לביצוע</option>
                                <option value="true">בוצע</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
                            <label class="form-label">תיאור</label>
                            <button type="button" class="btn btn-sm btn-secondary" onclick="insertNamedLink('edit-activity-description')" title="הוסף קישור עם שם" style="padding: 2px 8px; font-size: 0.8rem;">🔗 הוסף קישור</button>
                        </div>
                        <textarea id="edit-activity-description" class="form-textarea" rows="3" required oninput="autoDetectActivityType(this.value, 'edit-activity-type')"></textarea>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">קשר לעסקה</label>
                        <select id="edit-activity-deal" class="form-select">
                            <option value="">-- ללא עסקה --</option>
                        </select>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">קשר ללקוח</label>
                        <input type="text" id="edit-activity-customer-search" class="form-input" placeholder="חפש לקוח..." style="margin-bottom: 0.5rem;" onkeyup="filterEditActivityCustomers(this.value)">
                        <select id="edit-activity-customer" class="form-select" size="5" onchange="document.getElementById('edit-activity-contact-search').value = ''; loadCustomerContactsForActivity(this.value, 'edit-activity-contact'); populateEditActivityDeals(null, this.value);">
                            <option value="">-- ללא לקוח --</option>
                        </select>
                    </div>

                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">איש קשר</label>
                        <input type="text" id="edit-activity-contact-search" class="form-input" placeholder="חפש איש קשר..." style="margin-bottom: 0.5rem;" onkeyup="filterActivityContacts(this.value, document.getElementById('edit-activity-customer').value, 'edit-activity-contact')">
                        <select id="edit-activity-contact" class="form-select" size="5">
                            <option value="">-- ראשי (ברירת מחדל) --</option>
                        </select>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">שם העורך</label>
                        <select id="edit-activity-editor" class="form-select">
                            ${usersOptions}
                        </select>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">שויך ל</label>
                        <select id="edit-activity-assigned-to" class="form-select">
                            ${usersOptions}
                        </select>
                    </div>
                    
                    <div style="margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                        <h3 style="font-size: 1rem; margin-top: 1.5rem; margin-bottom: 0.5rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.BRIEFCASE} עסקאות</h3>
                <div id="edit-activity-deals-list" style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 6px; padding: 1rem; max-height: 250px; overflow-y: auto; margin-bottom: 1.5rem;">
                    <div class="spinner"></div>
                </div>

                <h3 style="font-size: 1rem; margin-top: 1.5rem; margin-bottom: 0.5rem; color: var(--text-primary);">📜 היסטוריית הערות ופעילויות</h3>
                        <div id="activity-notes-list" style="margin-bottom: 1rem; max-height: 150px; overflow-y: auto; background: var(--bg-secondary); padding: 0.5rem; border-radius: 6px; border: 1px solid var(--border-color);">
                            <!-- Notes will be loaded here -->
                        </div>
                        <div style="display: flex; gap: 0.85rem; flex-direction: column;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: -0.5rem;">
                                <label class="form-label">הערה חדשה</label>
                                <button type="button" class="btn btn-sm btn-secondary" onclick="insertNamedLink('new-activity-note')" title="הוסף קישור עם שם" style="padding: 2px 8px; font-size: 0.8rem;">🔗 הוסף קישור</button>
                            </div>
                            <textarea id="new-activity-note" class="form-textarea" rows="3" placeholder="הוסף הערה..."></textarea>
                            <button type="button" class="btn btn-secondary" style="align-self: flex-start;" onclick="addActivityNote()">הוסף הערה</button>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <button type="submit" class="btn btn-primary">${APP_ICONS.SAVE} שמור שינויים</button>
                        <button type="button" class="btn btn-secondary" onclick="closeEditActivityModal()">ביטול</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    // Populate form with current values
    document.getElementById('edit-activity-id').value = activity.activity_id;
    document.getElementById('edit-activity-type').value = activity.activity_type || 'הערה';
    document.getElementById('edit-activity-status').value = activity.completed ? 'true' : 'false';
    document.getElementById('edit-activity-description').value = activity.description || '';
    
    // Format date for separate date and time inputs
    if (activity.activity_date) {
        const date = new Date(activity.activity_date);
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        const hh = String(date.getHours()).padStart(2, '0');
        const min = String(date.getMinutes()).padStart(2, '0');
        
        document.getElementById('edit-activity-date').value = `${yyyy}-${mm}-${dd}`;
        document.getElementById('edit-activity-time').value = `${hh}:${min}`;
    } else {
        document.getElementById('edit-activity-date').value = '';
        document.getElementById('edit-activity-time').value = '';
    }
    
    // Load saved editor name
    const savedEditor = localStorage.getItem('crm_username') || '';

    // Wait for elements to be present in DOM (they are now selects)
    const editorSelect = document.getElementById('edit-activity-editor');
    if (editorSelect) {
        // Find if user exists in options, if not add it
        if (!Array.from(editorSelect.options).some(o => o.value === savedEditor) && savedEditor) {
            editorSelect.insertAdjacentHTML('beforeend', `<option value="${savedEditor}">${savedEditor}</option>`);
        }
        editorSelect.value = savedEditor;
    }
    const assignedToInput = document.getElementById('edit-activity-assigned-to');
    if (assignedToInput) {
        const targetVal = activity.assigned_to || activity.created_by || '';
        if (!Array.from(assignedToInput.options).some(o => o.value === targetVal) && targetVal) {
            assignedToInput.insertAdjacentHTML('beforeend', `<option value="${targetVal}">${targetVal}</option>`);
        }
        assignedToInput.value = targetVal;
    }
    
    // Start populating dropdowns (async)
    populateEditActivityDeals(activity.deal_id, activity.customer_id);
    populateEditActivityCustomers(activity.customer_id);
    
    // Load activity notes
    loadActivityNotes(activity.activity_id);

    // Load customer deals if customer is linked
    // Load customer deals if customer is linked
    if (activity.customer_id) {
        if (typeof loadCustomerDeals === 'function') {
            loadCustomerDeals(activity.customer_id, 'edit-activity-deals-list');
        }
        // Load contacts logic added here
        loadCustomerContactsForActivity(activity.customer_id, 'edit-activity-contact', activity.contact_id, '');
    } else {
        const dealsList = document.getElementById('edit-activity-deals-list');
        if (dealsList) dealsList.innerHTML = '<p style="text-align:center; color: var(--text-tertiary); padding: 1rem;">אין לקוח מקושר לפעילות זו</p>';
    }
    
    // Initialize Mention Autocomplete
    setupMentionAutocomplete('edit-activity-description');

    modal.classList.add('active');
    
    // Focus the description field
    setTimeout(() => {
        const descField = document.getElementById('edit-activity-description');
        if (descField) descField.focus();
    }, 100);
}

async function populateEditActivityDeals(currentDealId, filterCustomerId = null) {
    const select = document.getElementById('edit-activity-deal');
    if (!select) return;
    select.innerHTML = '<option value="">-- ללא עסקה --</option>';
    
    // If filtering by customer and no customer selected, leave empty
    // But maybe the user wants to pick a deal first?
    // The requirement is "Show only deals linked to the SAME customer".
    // So if filterCustomerId is present, strictly filter.
    // If NOT present, maybe show all? Or clear?
    
    try {
        let query = supabaseClient
            .from('deals')
            .select('deal_id, customers(business_name), created_at')
            .order('created_at', { ascending: false })
            .limit(50);
            
        if (filterCustomerId) {
            query = query.eq('customer_id', filterCustomerId);
        }
            
        const { data: deals, error } = await query;
        
        if (error) throw error;
        
        if (deals) {
            deals.forEach(deal => {
                const date = new Date(deal.created_at).toLocaleDateString('he-IL');
                const option = document.createElement('option');
                option.value = deal.deal_id;
                option.textContent = `${deal.customers?.business_name || 'ללא לקוח'} - ${date}`;
                if (deal.deal_id === currentDealId) {
                    option.selected = true;
                }
                select.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Error loading deals for activity edit:', error);
    }
}

function populateEditActivityCustomers(currentCustomerId) {
    const select = document.getElementById('edit-activity-customer');
    select.innerHTML = '<option value="">-- ללא לקוח --</option>';
    
    customers.forEach(customer => {
        const option = document.createElement('option');
        option.value = customer.customer_id;
        option.textContent = customer.business_name;
        if (customer.customer_id === currentCustomerId) {
            option.selected = true;
        }
        select.appendChild(option);
    });
}

function filterEditActivityCustomers(searchTerm) {
    const select = document.getElementById('edit-activity-customer');
    // Ensure we keep the currently selected value if possible
    const currentSelected = select.value;
    const lowerTerm = searchTerm.toLowerCase();
    
    select.innerHTML = '<option value="">-- ללא לקוח --</option>';
    
    // Use global customers array
    if (typeof customers !== 'undefined' && customers) {
        customers.forEach(customer => {
            if (customer.business_name.toLowerCase().includes(lowerTerm)) {
                const option = document.createElement('option');
                option.value = customer.customer_id;
                option.textContent = customer.business_name;
                if (customer.customer_id === currentSelected) {
                    option.selected = true;
                }
                select.appendChild(option);
            }
        });
        
        // If current selected is NOT in filtered list but exists (and search term is not empty), maybe we should add it?
        // OR the user is searching for something ELSE, so it's fine to lose selection?
        // Usually fine to lose it if it doesn't match search.
    }
}

function closeEditActivityModal() {
    const modal = document.getElementById('edit-activity-modal');
    if (modal) {
        modal.classList.remove('active');
    }
    if (window.returnToCustomerId) {
        const viewCustomerModal = document.getElementById('customer-details-modal');
        if (!viewCustomerModal || !viewCustomerModal.classList.contains('active')) {
            const customerId = window.returnToCustomerId;
            window.returnToCustomerId = null;
            viewCustomerDetails(customerId);
            return true;
        }
    }
    return false;
}

async function saveActivityEdit(event) {
    event.preventDefault();
    
    const activityId = document.getElementById('edit-activity-id').value;
    const description = document.getElementById('edit-activity-description').value;
    
    // Auto-detect activity type if keywords found
    autoDetectActivityType(description.trim(), 'edit-activity-type');
    
    // Fetch current state for logging BEFORE update
    let currentActivity = null;
    try {
        const { data } = await supabaseClient.from('activities').select('*').eq('activity_id', activityId).single();
        currentActivity = data;
    } catch (e) {
        console.warn('Could not fetch old activity for logging', e);
    }

    const activityType = document.getElementById('edit-activity-type').value;
    const datePart = document.getElementById('edit-activity-date').value;
    const timePart = document.getElementById('edit-activity-time').value || '00:00';
    const activityDate = datePart ? `${datePart}T${timePart}` : null;
    const completedStatus = document.getElementById('edit-activity-status').value === 'true';
    const dealId = document.getElementById('edit-activity-deal').value;
    const customerId = document.getElementById('edit-activity-customer').value;
    const contactElement = document.getElementById('edit-activity-contact');
    const contactIdRaw = contactElement ? contactElement.value : '';
    const contactId = contactIdRaw === '' ? null : contactIdRaw;
    
    const editorInput = document.getElementById('edit-activity-editor').value.trim();
    const editor = editorInput || 'משתמש מערכת';
    const assignedToInput = document.getElementById('edit-activity-assigned-to').value.trim();
    
    // Save editor name for future use
    if (editorInput) {
        localStorage.setItem('crm_username', editorInput);
        syncHeaderUser();
    }
    
    try {
        const updateData = {
            activity_type: activityType,
            description: description,
            completed: completedStatus,
            assigned_to: assignedToInput || null
        };
        
        // Add optional fields only if schema supports them (to avoid 400 errors)
        if (window.crmCapabilities?.editTracking) {
             updateData.edited_at = new Date().toISOString();
             updateData.edited_by = editor;
        }
        
        if (window.crmCapabilities?.contactInActivity) {
             updateData.contact_id = contactId;
        } else if (contactId) {
             // Warn user if they tried to set a contact but capability is missing
             console.warn('Skipping save of contact_id because schema capability is missing');
        }
        
        // Only update activity_date if provided
        if (activityDate) {
            updateData.activity_date = new Date(activityDate).toISOString();
        } else {
            updateData.activity_date = null;
        }
        
        // Update deal and customer linkage
        if (dealId) {
            updateData.deal_id = dealId;
            // Get customer_id from deal
            const { data: deal } = await supabaseClient
                .from('deals')
                .select('customer_id')
                .eq('deal_id', dealId)
                .single();
            if (deal) {
                updateData.customer_id = deal.customer_id;
            }
        } else {
            updateData.deal_id = null;
            updateData.customer_id = customerId || null;
        }
        
        // Attempt 1: Full update (including contact_id and edit tracking)
        const { error: firstAttemptError } = await supabaseClient
            .from('activities')
            .update(updateData)
            .eq('activity_id', activityId);
            
        if (firstAttemptError) {
            console.warn('First update attempt failed (Full data), trying fallback 1 (No contact_id):', firstAttemptError);
            
            // Fallback 1: Remove contact_id
            const fallbackData1 = { ...updateData };
            delete fallbackData1.contact_id;
            
            const { error: secondAttemptError } = await supabaseClient
                .from('activities')
                .update(fallbackData1)
                .eq('activity_id', activityId);
                
            if (secondAttemptError) {
                console.warn('Second update attempt failed (No contact_id), trying fallback 2 (No edit tracking):', secondAttemptError);
                
                // Fallback 2: Remove edit tracking columns as well
                const fallbackData2 = { ...fallbackData1 };
                delete fallbackData2.edited_at;
                delete fallbackData2.edited_by;
                
                const { error: thirdAttemptError } = await supabaseClient
                    .from('activities')
                    .update(fallbackData2)
                    .eq('activity_id', activityId);
                    
                if (thirdAttemptError) {
                    console.error('All update attempts failed.');
                    throw firstAttemptError; // Throw the original error
                } else {
                    showAlert(' הפעילות עודכנה (שים לב: נתוני עריכה ואיש קשר לא נשמרו - חסרות עמודות במסד הנתונים)', 'warning');
                }
            } else {
                showAlert(' הפעילות עודכנה (אך שיוך איש הקשר נכשל - חסרה עמודת contact_id)', 'warning');
            }
        } else {
            showAlert(' הפעילות עודכנה בהצלחה', 'success');
        }

        // Log the action with detailed objects for the improved email notification
        const customerName = customers.find(c => c.customer_id === (updateData.customer_id || customerId))?.business_name || 'לא ידוע';
        const newValue = {
            ...updateData,
            customer_name: customerName
        };
        const oldValue = currentActivity; // We'll fetch this at the start of the function

        const descriptiveName = `${activityType} - ${customerName}`;
        logAction('update', 'activity', activityId, descriptiveName, `עדכון פעילות: ${description}`, oldValue, newValue);

        const returnedToCustomerFromEdit = closeEditActivityModal();

        // If activity was marked as completed, automatically open new activity modal
        if (completedStatus) {
            setTimeout(() => {
                openNewActivityModal({
                    deal_id: dealId,
                    customer_id: customerId
                });
            }, 500);
        }
        
        // Reload notes for current deal
        const currentDealId = document.getElementById('deal-modal').dataset.currentDealId;
        if (currentDealId) {
            loadDealNotes(currentDealId);
        }
        
        // Reload activities tab if visible
        const activitiesTab = document.getElementById('activities-tab');
        if (activitiesTab && !activitiesTab.classList.contains('hidden')) {
            loadActivities();
        }

        // Reload This Week if visible
        const weekTab = document.getElementById('thisweek-tab');
        if (weekTab && !weekTab.classList.contains('hidden')) {
             loadThisWeek();
        }

        // Reload customer history if edit modal is open
        const editCustomerModal = document.getElementById('customer-modal');
        if (editCustomerModal && editCustomerModal.classList.contains('active')) {
             const form = document.getElementById('customer-form');
             if (form && form.dataset.customerId) {
                 loadCustomerNotesHistory(form.dataset.customerId, 'customer-notes-history');
             }
        }

        // Reload customer details if details modal is open (skip if already reopened above)
        if (!returnedToCustomerFromEdit) {
            const viewCustomerModal = document.getElementById('customer-details-modal');
            if (viewCustomerModal && viewCustomerModal.classList.contains('active')) {
                 if (viewCustomerModal.dataset.currentCustomerId) {
                     loadCustomerNotesHistory(viewCustomerModal.dataset.currentCustomerId, 'view-customer-notes-history');
                 }
            }
        }
        
    } catch (err) {
        console.error('❌ Error updating activity:', err);
        
        if (err.message && err.message.includes('column') && err.message.includes('does not exist')) {
            showAlert('שגיאה: מסד הנתונים לא מעודכן. אנא הרץ את קובץ המיגרציה add_edit_tracking.sql', 'error');
        } else {
            showAlert('שגיאה בעדכון הפעילות: ' + err.message, 'error');
        }
    }
}

// ============================================
// New Activity Modal (from Activities Tab)
// ============================================

function openNewActivityModal(prefillData = null) {
    // Generate users options
    const users = systemSettings.system_users || ['שחר', 'עופר', 'רקפת'];
    let usersOptions = '<option value="">-- בחר משתמש --</option>';
    users.forEach(u => {
        usersOptions += `<option value="${u}">${u}</option>`;
    });

    // Create or get modal
    let modal = document.getElementById('new-activity-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'new-activity-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 550px;">
                <div class="modal-header">
                    <h2 style="display: flex; align-items: center; gap: 0.5rem;">פעילות חדשה</h2>
                    <button class="modal-close" onclick="closeNewActivityModal()">${APP_ICONS.X}</button>
                </div>
                <form id="new-activity-form" onsubmit="saveNewActivity(event)">
                    <div class="form-grid">
                        <div class="form-group">
                            <label class="form-label">סוג פעילות</label>
                            <select id="new-activity-type" class="form-select" required>
                                <option value="שיחה">שיחה</option>
                                <option value="פגישה">פגישה</option>
                                <option value="מייל">מייל</option>
                                <option value="משימה" selected>משימה</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">תאריך וזמן</label>
                            <div class="datetime-picker-group">
                                <div class="date-input-wrapper">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    <input type="date" id="new-activity-date-input" class="form-input date-input" onclick="this.showPicker()">
                                </div>
                                <div class="time-input-wrapper">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                    <input type="time" id="new-activity-time-input" class="form-input time-input" onclick="this.showPicker()">
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.25rem;">
                            <label class="form-label required">תיאור</label>
                            <button type="button" class="btn btn-sm btn-secondary" onclick="insertNamedLink('new-activity-description')" title="הוסף קישור עם שם" style="padding: 2px 8px; font-size: 0.8rem;">🔗 הוסף קישור</button>
                        </div>
                        <textarea id="new-activity-description" class="form-textarea" rows="3" required placeholder="תאר את הפעילות..." oninput="autoDetectActivityType(this.value, 'new-activity-type')"></textarea>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">קשר ללקוח</label>
                        <input type="text" id="new-activity-customer-search" class="form-input" placeholder="חפש לקוח..." style="margin-bottom: 0.5rem;" onkeyup="filterNewActivityCustomers(this.value)">
                        <select id="new-activity-customer" class="form-select" size="5" onchange="document.getElementById('new-activity-contact-search').value = ''; loadCustomerContactsForActivity(this.value, 'new-activity-contact'); populateNewActivityDeals(this.value)">
                            <option value="">-- ללא לקוח --</option>
                        </select>
                    </div>

                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">איש קשר</label>
                        <input type="text" id="new-activity-contact-search" class="form-input" placeholder="חפש איש קשר..." style="margin-bottom: 0.5rem;" onkeyup="filterActivityContacts(this.value, document.getElementById('new-activity-customer').value, 'new-activity-contact')">
                        <select id="new-activity-contact" class="form-select" size="5">
                            <option value="">-- ראשי (ברירת מחדל) --</option>
                        </select>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">קשר לעסקה</label>
                        <select id="new-activity-deal" class="form-select">
                            <option value="">-- ללא עסקה --</option>
                        </select>
                    </div>

                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">נוצר על ידי</label>
                        <select id="new-activity-author" class="form-select">
                            ${usersOptions}
                        </select>
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 1rem;">
                        <label class="form-label">שויך ל</label>
                        <select id="new-activity-assigned-to" class="form-select">
                            ${usersOptions}
                        </select>
                    </div>
                    
                    <div class="modal-footer">
                        <button type="submit" class="btn btn-primary">${APP_ICONS.SAVE} שמור פעילות</button>
                        <button type="button" class="btn btn-secondary" onclick="closeNewActivityModal()">ביטול</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);
    }
    
    // Populate deals dropdown (initially all or limited)
    populateNewActivityDeals();
    
    // Populate customers dropdown
    populateNewActivityCustomers();
    
    // Reset search and contact
    const searchInput = document.getElementById('new-activity-customer-search');
    if (searchInput) searchInput.value = '';
    const contactSearchInput = document.getElementById('new-activity-contact-search');
    if (contactSearchInput) contactSearchInput.value = '';
    const contactSelect = document.getElementById('new-activity-contact');
    if (contactSelect) contactSelect.innerHTML = '<option value="">-- ראשי (ברירת מחדל) --</option>';

    // Load saved author name
    const savedAuthor = localStorage.getItem('crm_username') || '';
    document.getElementById('new-activity-author').value = savedAuthor;
    
    // Reset form
    document.getElementById('new-activity-form').reset();
    // Ensure user options exist for reset
    const authorSelect = document.getElementById('new-activity-author');
    if (authorSelect) {
        if (!Array.from(authorSelect.options).some(o => o.value === savedAuthor) && savedAuthor) {
            authorSelect.insertAdjacentHTML('beforeend', `<option value="${savedAuthor}">${savedAuthor}</option>`);
        }
        authorSelect.value = savedAuthor;
    }
    const assignedToSelect = document.getElementById('new-activity-assigned-to');
    if (assignedToSelect) {
        if (!Array.from(assignedToSelect.options).some(o => o.value === savedAuthor) && savedAuthor) {
            assignedToSelect.insertAdjacentHTML('beforeend', `<option value="${savedAuthor}">${savedAuthor}</option>`);
        }
        assignedToSelect.value = savedAuthor;
    }
    
    // Set default date to now + 2 hours
    const now = new Date();
    now.setHours(now.getHours() + 2);
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    document.getElementById('new-activity-date-input').value = `${year}-${month}-${day}`;
    document.getElementById('new-activity-time-input').value = `${hours}:${minutes}`;

    // Apply prefill data
    if (prefillData) {
        if (prefillData.deal_id) {
             const dealSelect = document.getElementById('new-activity-deal');
             if (dealSelect) dealSelect.value = prefillData.deal_id;
        }
        if (prefillData.customer_id) {
             const customerSelect = document.getElementById('new-activity-customer');
             if (customerSelect) {
                 customerSelect.value = prefillData.customer_id;
                 // Trigger load contacts
                 loadCustomerContactsForActivity(prefillData.customer_id, 'new-activity-contact', prefillData.contact_id, '');
             }
        }
    }

    // Initialize Mention Autocomplete
    setupMentionAutocomplete('new-activity-description');

    modal.classList.add('active');
}

async function toggleActivityNoteCompletion(noteId, activityId, currentStatus, containerId) {
    try {
        const newStatus = !currentStatus;
        const { error } = await supabaseClient
            .from('activity_notes')
            .update({ 
                completed: newStatus,
                completed_at: newStatus ? new Date().toISOString() : null
            })
            .eq('id', noteId);
            
        if (error) throw error;
        
        showAlert(newStatus ? 'הערה סומנה כבוצעה!' : 'הערה הוחזרה למצב פתוח', 'success');
        
        // Refresh notes in all potential views
        loadActivityNotes(activityId, 'activity-notes-list');
        loadActivityNotes(activityId, 'view-activity-notes-list');
        refreshOpenCustomerHistory();
        
    } catch (error) {
        console.error('❌ Error toggling note status:', error);
        showAlert('שגיאה בעדכון סטטוס ההערה', 'error');
    }
}

async function populateNewActivityDeals(filterCustomerId = null) {
    const select = document.getElementById('new-activity-deal');
    if (!select) return;
    
    try {
        let query = supabaseClient
            .from('deals')
            .select(`
                deal_id,
                total_amount,
                deal_status,
                customers (business_name)
            `)
            .neq('deal_status', 'זכייה')
            .neq('deal_status', 'הפסד')
            .order('created_at', { ascending: false });
            
        if (filterCustomerId) {
            query = query.eq('customer_id', filterCustomerId);
        } else {
            query = query.limit(50);
        }

        const { data: activeDeals, error } = await query;
            
        if (error) throw error;
        
        select.innerHTML = '<option value="">-- ללא עסקה --</option>';
        
        if (activeDeals) {
            activeDeals.forEach(deal => {
                const customerName = deal.customers?.business_name || 'לקוח לא ידוע';
                const amount = Number(deal.total_amount || 0).toLocaleString();
                const option = document.createElement('option');
                option.value = deal.deal_id;
                option.textContent = `${customerName} - ₪${amount} (${deal.deal_status || 'עסקה'})`;
                select.appendChild(option);
            });
        }
        
    } catch (error) {
        console.error('❌ Error populating deals:', error);
    }
}

function filterNewActivityCustomers(searchTerm) {
    const select = document.getElementById('new-activity-customer');
    if (!select) return;
    
    const currentSelected = select.value;
    const lowerTerm = searchTerm.toLowerCase();
    
    select.innerHTML = '<option value="">-- ללא לקוח --</option>';
    
    if (typeof customers !== 'undefined' && customers) {
        customers.forEach(customer => {
            if (customer.business_name.toLowerCase().includes(lowerTerm)) {
                const option = document.createElement('option');
                option.value = customer.customer_id;
                option.textContent = customer.business_name;
                if (customer.customer_id === currentSelected) {
                    option.selected = true;
                }
                select.appendChild(option);
            }
        });
    }
}

function populateNewActivityCustomers() {
    const select = document.getElementById('new-activity-customer');
    select.innerHTML = '<option value="">-- ללא לקוח --</option>';
    
    customers.forEach(customer => {
        const option = document.createElement('option');
        option.value = customer.customer_id;
        option.textContent = customer.business_name;
        select.appendChild(option);
    });
}

function closeNewActivityModal() {
    const modal = document.getElementById('new-activity-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

async function saveNewActivity(event) {
    event.preventDefault();
    
    const description = document.getElementById('new-activity-description').value;
    
    // Auto-detect activity type if keywords found
    autoDetectActivityType(description.trim(), 'new-activity-type');
    
    const activityType = document.getElementById('new-activity-type').value;
    const datePart = document.getElementById('new-activity-date-input').value;
    const timePart = document.getElementById('new-activity-time-input').value || '00:00';
    const activityDate = datePart ? `${datePart}T${timePart}` : null;
    const dealId = document.getElementById('new-activity-deal').value;
    const customerId = document.getElementById('new-activity-customer').value;
    const contactElement = document.getElementById('new-activity-contact');
    const contactId = (contactElement && contactElement.value) ? contactElement.value : null;
    const authorInput = document.getElementById('new-activity-author').value.trim();
    const author = authorInput || 'משתמש מערכת';
    const assignedToInput = document.getElementById('new-activity-assigned-to').value.trim();
    const assignedTo = assignedToInput || author;
    
    // Save author name for future use
    if (authorInput) {
        localStorage.setItem('crm_username', authorInput);
        syncHeaderUser();
    }
    
    try {
        const activityData = {
            activity_type: activityType,
            description: description,
            created_by: author,
            assigned_to: assignedTo,
            activity_date: activityDate ? new Date(activityDate).toISOString() : null,
            completed: false
        };
        
        // Link to deal if selected
        if (dealId) {
            activityData.deal_id = dealId;
            // Get customer_id from deal
            const { data: deal } = await supabaseClient
                .from('deals')
                .select('customer_id')
                .eq('deal_id', dealId)
                .single();
            if (deal) {
                activityData.customer_id = deal.customer_id;
            }
        } else if (customerId) {
            // Only link to customer if no deal selected
            activityData.customer_id = customerId;
        }

        if (contactId) {
            activityData.contact_id = contactId;
        }
        
        const { data: newActivity, error } = await supabaseClient
            .from('activities')
            .insert(activityData)
            .select()
            .single();
        
        if (error) throw error;
        
        // Log the action
        const customerName = customers.find(c => c.customer_id === activityData.customer_id)?.business_name || 'לקוח';
        const descriptiveName = `${activityData.activity_type} - ${customerName}`;
        logAction('create', 'activity', newActivity.activity_id, descriptiveName, `יצירת פעילות: ${activityData.description || activityData.activity_type}`);
        
        showAlert(' הפעילות נוספה בהצלחה', 'success');
        closeNewActivityModal();
        
        // Reload activities
        loadActivities();

        // Reload This Week if visible
        const weekTab = document.getElementById('thisweek-tab');
        if (weekTab && !weekTab.classList.contains('hidden')) {
             loadThisWeek();
        }

        refreshOpenCustomerHistory();
        
    } catch (error) {
        console.error('❌ Error saving new activity:', error);
        showAlert('שגיאה בשמירת הפעילות: ' + error.message, 'error');
    }
}


function closeDealModal() {
    document.getElementById('deal-modal').classList.remove('active');

    // Navigate back to customer if history exists
    if (window.returnToCustomerId) {
        const customerId = window.returnToCustomerId;
        window.returnToCustomerId = null;
        viewCustomerDetails(customerId);
        return;
    }

    // Navigate back to contact if history exists
    if (window.returnToContactId) {
        const contactId = window.returnToContactId;
        window.returnToContactId = null;
        viewContactDetails(contactId);
        return;
    }

    // Navigate back to activity if history exists
    if (window.returnToActivityId) {
        const activityId = window.returnToActivityId;
        window.returnToActivityId = null;
        viewActivityDetails(activityId);
    }
}

// Update payment terms for a deal
async function updateDealPaymentTerms(dealId, paymentTerms) {
    try {
        const { error } = await supabaseClient
            .from('deals')
            .update({ payment_terms: paymentTerms })
            .eq('deal_id', dealId);
        
        if (error) throw error;
        
        showAlert(' תנאי התשלום עודכנו', 'success');
        
    } catch (error) {
        console.error('❌ Error updating payment terms:', error);
        showAlert('שגיאה בעדכון תנאי התשלום: ' + error.message, 'error');
    }
}

function deleteDeal(dealId) {
    showConfirmModal('מחיקת עסקה', 'האם אתה בטוח שברצונך למחוק עסקה זו? פעולה זו אינה ניתנת לביטול.', async () => {
        try {
            // Fetch deal info before deleting for logging
            const { data: deal } = await supabaseClient
                .from('deals')
                .select('*, customers(business_name)')
                .eq('deal_id', dealId)
                .single();

            const customerName = deal?.customers?.business_name || 'לא ידוע';
            const dealAmount = deal?.total_amount ? `₪${deal.total_amount.toLocaleString()}` : '';
            const dealNotes = deal?.notes || 'ללא הערות';
            const logDescription = `מחיקת עסקה של ${customerName} בסך ${dealAmount}. הערות: ${dealNotes}`;

            // Delete deal items first (cascade should handle this, but being explicit)
            const { error: itemsError } = await supabaseClient
                .from('deal_items')
                .delete()
                .eq('deal_id', dealId);
            
            if (itemsError) throw itemsError;
            
            // Delete deal
            const { error: dealError } = await supabaseClient
                .from('deals')
                .delete()
                .eq('deal_id', dealId);
            
            if (dealError) throw dealError;
            
            logAction('delete', 'deal', dealId, `עסקה - ${customerName}`, logDescription);
            
            showAlert(' העסקה נמחקה בהצלחה', 'success');
            await refreshAllUI();
            
        } catch (error) {
            console.error('❌ Error deleting deal:', error);
            showAlert('שגיאה במחיקת העסקה: ' + error.message, 'error');
        }
    });
}

async function editDeal(dealId) {
    try {
        // Fetch deal with all related data
        let { data: deal, error: dealError } = await supabaseClient
            .from('deals')
            .select(`
                *,
                contacts (contact_name),
                customers (
                    customer_id,
                    business_name
                )
            `)
            .eq('deal_id', dealId)
            .single();
        
        // Fallback if contact join fails
        if (dealError && dealError.message && dealError.message.includes('contacts')) {
             const { data: fallbackDeal, error: fallbackError } = await supabaseClient
                .from('deals')
                .select(`
                    *,
                    customers (
                        customer_id,
                        business_name
                    )
                `)
                .eq('deal_id', dealId)
                .single();
            
            if (fallbackError) throw fallbackError;
            deal = fallbackDeal;
        } else if (dealError) {
            throw dealError;
        }
        
        // Fetch deal items
        const { data: items, error: itemsError } = await supabaseClient
            .from('deal_items')
            .select(`
                *,
                products (
                    product_id,
                    product_name,
                    price,
                    image_url,
                    requires_color,
                    requires_size
                )
            `)
            .eq('deal_id', dealId);
        
        if (itemsError) throw itemsError;
        
        // Switch to deals tab
        const navSelect = document.getElementById('main-navigation');
        if (navSelect) {
            navSelect.value = 'deals';
            // Manually trigger change to update UI
            const event = new Event('change');
            navSelect.dispatchEvent(event);
        } else {
             // Fallback if no dropdown (old code mainly)
             document.querySelectorAll('.tab-content').forEach(content => content.classList.add('hidden'));
             document.getElementById('deals-tab').classList.remove('hidden');
        }
        
        // Populate form
        document.getElementById('customer-select').value = deal.customer_id;
        const searchInput = document.getElementById('customer-search-input');
        if (searchInput && deal.customers) {
            searchInput.value = deal.customers.business_name;
        }

        // Populate Lead Contact
        const contactSelect = document.getElementById('deal-contact-select');
        const contactSearchInput = document.getElementById('deal-contact-search-input');
        if (contactSelect && contactSearchInput) {
            contactSelect.value = deal.contact_id || '';
            contactSearchInput.value = deal.contacts?.contact_name || '';
        }
        document.getElementById('deal-status').value = deal.deal_status;
        document.getElementById('deal-notes').value = deal.notes || '';
        document.getElementById('discount-percentage').value = deal.discount_percentage || 0;
        
        // Clear existing items
        dealItems = [];
        
        // Add items from the deal
        items.forEach(item => {
            const newItem = {
                id: `item-${itemCounter++}`,
                product_id: item.product_id,
                quantity: item.quantity,
                unit_price: item.unit_price,
                color: item.color || '',
                size: item.size || '',
                is_fin_brush: !!item.is_fin_brush,
                is_roll: !!item.is_roll,
                is_carton: !!item.is_carton,
                notes: item.notes || '',
                requires_color: item.products.requires_color,
                requires_size: item.products.requires_size
            };
            dealItems.push(newItem);
        });
        
        // Render items
        renderDealItems();
        updateEmptyState();
        calculateTotal();
        
        // Store deal ID for update
        document.getElementById('deals-tab').dataset.editDealId = dealId;
        
        // Duplicate switch logic removed as it's redundant/handled above

        showAlert(' עריכת עסקה - ערוך את הפרטים ושמור שוב', 'info');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
    } catch (error) {
        console.error('❌ Error loading deal for edit:', error);
        showAlert('שגיאה בטעינת העסקה לעריכה: ' + error.message, 'error');
    }
}

// ============================================
// Activities Management
// ============================================

function deleteActivity(activityId) {
    showConfirmModal('מחיקת פעילות', 'האם אתה בטוח שברצונך למחוק פעילות זו? פעולה זו אינה ניתנת לביטול.', async () => {
        try {
            // Fetch info before delete for detailed logging
            const { data: oldActivity } = await supabaseClient
                .from('activities')
                .select('*, customers(business_name)')
                .eq('activity_id', activityId)
                .single();

            const { error } = await supabaseClient
                .from('activities')
                .delete()
                .eq('activity_id', activityId);
            
            if (error) throw error;
            
            const activityType = oldActivity?.activity_type || 'פעילות';
            const customerName = oldActivity?.customers?.business_name || 'לקוח לא ידוע';
            
            const descriptiveName = `${activityType} - ${customerName}`;
            logAction('delete', 'activity', activityId, descriptiveName, `מחיקת פעילות של ${customerName}`, oldActivity, null);
            showAlert(' הפעילות נמחקה בהצלחה', 'success');
            
            await refreshAllUI();
        } catch (error) {
            console.error('❌ Error deleting activity:', error);
            showAlert('שגיאה במחיקת הפעילות: ' + error.message, 'error');
        }
    });
}

// ============================================
// This Week Tab
// ============================================

const todayDay = new Date().getDay();
let currentWeekOffset = (todayDay === 5 || todayDay === 6) ? 1 : 0; // Friday/Saturday -> Next Week, else Current Week

function getWeekDates(offset = 0) {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Sunday
    
    // Start of current week (Sunday)
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - dayOfWeek + (offset * 7));
    startOfWeek.setHours(0, 0, 0, 0);
    
    // End of week (Saturday)
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);
    
    return { startOfWeek, endOfWeek };
}

function formatDateRange(start, end) {
    const options = { day: 'numeric', month: 'long' };
    const startStr = start.toLocaleDateString('he-IL', options);
    const endStr = end.toLocaleDateString('he-IL', options);
    const year = end.getFullYear();
    return `${startStr} - ${endStr}, ${year}`;
}

function changeWeek(direction) {
    currentWeekOffset += direction;
    loadThisWeek();
}

function goToCurrentWeek() {
    currentWeekOffset = 0;
    loadThisWeek();
}

async function loadThisWeek() {
    const container = document.getElementById('thisweek-list');
    
    // Check if overdue section was open before rendering
    const overdueEl = document.getElementById('day-activities-overdue');
    const wasOverdueOpen = overdueEl ? (overdueEl.style.display !== 'none') : false;

    container.innerHTML = '<div class="spinner"></div>';
    const nowForOverdue = new Date();
    
    // Update date range display
    const { startOfWeek, endOfWeek } = getWeekDates(currentWeekOffset);
    const dateRangeDisplay = document.getElementById('thisweek-date-range');
    if (dateRangeDisplay) {
        let weekLabel = '';
        if (currentWeekOffset === 0) {
            weekLabel = 'השבוע: ';
        } else if (currentWeekOffset === -1) {
            weekLabel = 'שבוע שעבר: ';
        } else if (currentWeekOffset === 1) {
            weekLabel = 'שבוע הבא: ';
        } else if (currentWeekOffset < 0) {
            weekLabel = `לפני ${Math.abs(currentWeekOffset)} שבועות: `;
        } else {
            weekLabel = `בעוד ${currentWeekOffset} שבועות: `;
        }
        dateRangeDisplay.innerHTML = `<strong>${weekLabel}</strong>${formatDateRange(startOfWeek, endOfWeek)}`;
    }
    
    try {
        // Populate creator filter if needed
        const creatorSelect = document.getElementById('filter-thisweek-creator');
        if (creatorSelect && creatorSelect.options.length <= 1) {
            const { data: creatorsData } = await supabaseClient
                .from('activities')
                .select('created_by');
                
            if (creatorsData) {
                const creators = [...new Set(creatorsData.map(i => i.created_by).filter(Boolean))].sort();
                creators.forEach(creator => {
                    const option = document.createElement('option');
                    option.value = creator;
                    option.textContent = creator;
                    creatorSelect.appendChild(option);
                });
                
                // Set default to current user if exists in list
                const currentUser = localStorage.getItem('crm_username');
                if (currentUser && creators.includes(currentUser)) {
                    creatorSelect.value = currentUser;
                }
            }
        }

        // Get filter values
        const creatorFilter = document.getElementById('filter-thisweek-creator')?.value || '';
        const typeFilter = document.getElementById('filter-thisweek-type')?.value || '';
        const statusFilter = document.getElementById('filter-thisweek-status')?.value || '';
        const searchFilter = document.getElementById('filter-thisweek-search')?.value.toLowerCase() || '';
        const sortFilter = document.getElementById('filter-thisweek-sort')?.value || 'upcoming';
        
        // Build query for activities in this week
        let query = supabaseClient
            .from('activities')
            .select(`
                *,
                deals (
                    deal_id,
                    deal_status,
                    final_amount,
                    contact_id,
                    contacts (
                        contact_name,
                        phone,
                        email
                    ),
                    customers (
                        customer_id,
                        business_name,
                        contact_name,
                        phone,
                        email,
                        city,
                        primary_contact_id,
                        primary_contact:contacts!customers_primary_contact_id_fkey (
                            contact_name,
                            phone,
                            email
                        )
                    )
                ),
                customers (
                    customer_id,
                    business_name,
                    contact_name,
                    phone,
                    email,
                    city,
                    primary_contact_id,
                    primary_contact:contacts!customers_primary_contact_id_fkey (
                        contact_name,
                        phone,
                        email
                    )
                ),
                contacts (
                    contact_name,
                    phone,
                    email
                )
            `);
            // Note: We keep neq('activity_type', 'הערה') for the main weekly list as these are usually just logs,
            // but for overdue we will check if the user wants all.
        
        let overdueQuery = supabaseClient
            .from('activities')
            .select(`
                *,
                deals (
                    deal_id, 
                    deal_status, 
                    final_amount, 
                    contact_id,
                    contacts (contact_name, phone, email),
                    customers (
                        customer_id, 
                        business_name, 
                        contact_name, 
                        phone, 
                        email, 
                        city, 
                        primary_contact_id, 
                        primary_contact:contacts!customers_primary_contact_id_fkey (contact_name, phone, email)
                    )
                ),
                customers (
                    customer_id, 
                    business_name, 
                    contact_name, 
                    phone, 
                    email, 
                    city, 
                    primary_contact_id, 
                    primary_contact:contacts!customers_primary_contact_id_fkey (contact_name, phone, email)
                ),
                contacts (contact_name, phone, email)
            `)
            .or('completed.is.null,completed.eq.false')
            .lt('activity_date', nowForOverdue.toISOString());
        
        // Fetch global overdue activities
        const { data: globalOverdueActivities, error: overdueError } = await overdueQuery;
        if (overdueError) throw overdueError;

        // Apply week filters to main query
        query = query.neq('activity_type', 'הערה')
                     .gte('activity_date', startOfWeek.toISOString())
                     .lte('activity_date', endOfWeek.toISOString());
        
        // Apply creator filter
        if (creatorFilter) {
            query = query.or(`assigned_to.eq.${creatorFilter},and(assigned_to.is.null,created_by.eq.${creatorFilter})`);
        }

        // Apply type filter
        if (typeFilter) {
            query = query.eq('activity_type', typeFilter);
        }
        
        // Apply status filter
        if (statusFilter === 'pending') {
            query = query.or('completed.is.null,completed.eq.false');
        } else if (statusFilter === 'completed') {
            query = query.eq('completed', true);
        }
        
        // Apply sorting
        if (sortFilter === 'activity-date' || sortFilter === 'upcoming') {
            query = query.order('activity_date', { ascending: true });
        } else if (sortFilter === 'customer') {
            query = query.order('activity_date', { ascending: true });
        } else if (sortFilter === 'type') {
            query = query.order('activity_type', { ascending: true });
        }
        
        const { data: activities, error } = await query;
        
        if (error) throw error;
        
        // Filter main weekly activities by search
        let filteredActivities = activities || [];
        if (searchFilter) {
            filteredActivities = filteredActivities.filter(activity => {
                const customerName = activity.deals?.customers?.business_name || 
                                    activity.customers?.business_name || '';
                const description = activity.description || '';
                return customerName.toLowerCase().includes(searchFilter) ||
                       description.toLowerCase().includes(searchFilter);
            });
        }

        // Sort by customer if needed (client-side)
        if (sortFilter === 'customer') {
            filteredActivities.sort((a, b) => {
                const nameA = a.deals?.customers?.business_name || a.customers?.business_name || '';
                const nameB = b.deals?.customers?.business_name || b.customers?.business_name || '';
                return nameA.localeCompare(nameB, 'he');
            });
        }

        // Filter out overdue activities from the main weekly list (they have their own section)
        // An activity is overdue if it's not completed AND its date is before NOW
        const now = new Date();
        filteredActivities = filteredActivities.filter(activity => {
            const isCompleted = activity.completed === true;
            const isOverdue = !isCompleted && new Date(activity.activity_date) < now;
            return !isOverdue; // Keep only those that are NOT overdue
        });

        // Process Overdue Activities with same filters (except time-range)
        let filteredOverdue = globalOverdueActivities || [];
        
        // Note: For overdue we ignore creator and type filters to show "all activities in the system"
        // as requested. We only keep searchFilter if user is searching for something specific.

        // Filter by search
        if (searchFilter) {
            filteredOverdue = filteredOverdue.filter(activity => {
                const customerName = activity.deals?.customers?.business_name || 
                                    activity.customers?.business_name || '';
                const description = activity.description || '';
                return customerName.toLowerCase().includes(searchFilter) ||
                       description.toLowerCase().includes(searchFilter);
            });
        }
        
        // Sort by date (descending)
        filteredOverdue.sort((a, b) => new Date(b.activity_date) - new Date(a.activity_date));

        if (filteredActivities.length === 0 && filteredOverdue.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">
                    <p style="font-size: 1.3rem;">📭 אין פעילויות מתוכננות השבוע</p>
                    <p>נסה לשנות את הסינון או הוסף פעילויות חדשות</p>
                </div>
            `;
            return;
        }
        
        // Group activities by day
        const groupedByDay = {};
        const dayNames = ['יום ראשון', 'יום שני', 'יום שלישי', 'יום רביעי', 'יום חמישי', 'יום שישי', 'שבת'];
        
        filteredActivities.forEach(activity => {
            const activityDate = new Date(activity.activity_date);
            const dateKey = activityDate.toISOString().split('T')[0];
            const dayName = dayNames[activityDate.getDay()];
            const formattedDate = activityDate.toLocaleDateString('he-IL', { day: 'numeric', month: 'long' });
            
            if (!groupedByDay[dateKey]) {
                groupedByDay[dateKey] = {
                    dayName,
                    formattedDate,
                    activities: []
                };
            }
            groupedByDay[dateKey].activities.push(activity);
        });
        
        // Build HTML
        let html = '';
        const sortedDateKeys = Object.keys(groupedByDay).sort();
        const todayKey = new Date().toISOString().split('T')[0];
        
        // Filter keys into past and current/future
        const pastKeys = sortedDateKeys.filter(k => k < todayKey);
        const currentAndFutureKeys = sortedDateKeys.filter(k => k >= todayKey);

        // 0. Render Overdue Activities (Collapsible)
        const overdueActivities4Section = filteredOverdue;
        
        if (overdueActivities4Section.length > 0) {
            const displayStyle = wasOverdueOpen ? 'grid' : 'none';
            const labelText = wasOverdueOpen ? '▲ לחץ לסגירה' : '▼ לחץ להצגה';
            html += `
                <div style="margin-bottom: 2rem;">
                    <div style="display: flex; justify-content: flex-start; align-items: center; gap: 1rem; margin-bottom: 1rem; cursor: pointer; padding: 0.5rem; border-radius: 8px; transition: background 0.2s;" 
                         onmouseover="this.style.background='rgba(220, 38, 38, 0.05)'" 
                         onmouseout="this.style.background='transparent'"
                         onclick="toggleThisWeekDay('overdue')">
                        <h4 style="margin: 0; color: #dc2626; display: flex; align-items: center; gap: 0.5rem;">
                            <span>🚨</span> פעילויות באיחור (${overdueActivities4Section.length})
                        </h4>
                        <span id="label-overdue" style="font-size: 0.8rem; color: var(--primary-color);">${labelText}</span>
                    </div>
                    <div id="day-activities-overdue" class="deals-grid" style="display: ${displayStyle}; gap: 1rem; border: 1px solid #fee2e2; padding: 1.5rem; border-radius: 12px; background: #fff5f5;">
                        ${overdueActivities4Section.map(activity => renderThisWeekActivityCard(activity)).join('')}
                    </div>
                </div>
            `;
        }

        // 1. Render Past Days (Summaries only, expandable)
        if (pastKeys.length > 0) {
            html += `
                <div style="display: flex; justify-content: flex-start; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                    <h4 style="margin: 0; color: var(--text-secondary); display: flex; align-items: center; gap: 0.5rem;">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform: translateY(1px);"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg> 
                        סיכום ימים קודמים בשבוע
                    </h4>
                    <button class="btn btn-sm btn-secondary" onclick="toggleAllPastDays(this)" data-state="collapsed" style="font-size: 0.8rem; padding: 0.25rem 0.75rem;">
                         הרחב הכל
                    </button>
                </div>
            `;
            
            pastKeys.forEach(dateKey => {
                const dayData = groupedByDay[dateKey];
                const total = dayData.activities.length;
                const completed = dayData.activities.filter(a => a.completed).length;
                const pending = total - completed;

                html += `
                    <div class="thisweek-day-section-summary" 
                         onclick="toggleThisWeekDay('${dateKey}')"
                         style="margin-bottom: 0.75rem; padding: 0.75rem; background: #f8fafc; border: 1px solid var(--border-color); border-radius: 12px; cursor: pointer; transition: all 0.2s ease;">
                         <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                            <div style="display: flex; align-items: center; gap: 0.75rem;">
                                <span style="font-weight: 600; color: var(--text-secondary);">${dayData.dayName}</span>
                                <span style="color: var(--text-tertiary); font-size: 0.85rem;">${dayData.formattedDate}</span>
                                <span style="font-size: 0.8rem; color: var(--primary-color);">▼ לחץ להרחבה</span>
                            </div>
                            <div style="display: flex; gap: 0.5rem; font-size: 0.85rem;">
                                <span class="badge" style="background: #e2e8f0; color: #475569;">${total} פעילויות</span>
                                <span class="badge badge-won">${completed} הושלמו</span>
                                ${pending > 0 ? `<span class="badge badge-lost" style="background: #fee2e2; color: #dc2626;">${pending} באיחור</span>` : '<span class="badge badge-won">אין איחורים</span>'}
                            </div>
                         </div>
                         
                         <div id="day-activities-${dateKey}" class="deals-grid past-day-container" style="display: none; margin-top: 1.5rem; gap: 1rem; border-top: 1px dashed var(--border-color); padding-top: 1rem;">
                            ${dayData.activities.map(activity => renderThisWeekActivityCard(activity)).join('')}
                         </div>
                    </div>
                `;
            });
            html += `<hr style="margin: 2rem 0; border: none; border-top: 1px solid var(--border-color);">`;
        }

        // 2. Render Current & Future Days (Full details)
        currentAndFutureKeys.forEach(dateKey => {
            const dayData = groupedByDay[dateKey];
            const isToday = dateKey === todayKey;
            
            const allCompleted = dayData.activities.length > 0 && dayData.activities.every(a => a.completed === true);
            
            if (allCompleted) {
                const total = dayData.activities.length;
                html += `
                    <div class="thisweek-day-section-summary" 
                         onclick="toggleThisWeekDay('${dateKey}')"
                         style="margin-bottom: 0.75rem; padding: 0.75rem; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; cursor: pointer; transition: all 0.2s ease;">
                         <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                            <div style="display: flex; align-items: center; gap: 0.75rem;">
                                <span style="font-weight: 600; color: #166534;">${dayData.dayName}</span>
                                <span style="color: var(--text-tertiary); font-size: 0.85rem;">${dayData.formattedDate}</span>
                                <span style="background: #10b981; color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.75rem;">הושלם</span>
                                <span style="font-size: 0.8rem; color: var(--primary-color);">▼ לחץ להרחבה</span>
                            </div>
                            <div style="display: flex; gap: 0.5rem; font-size: 0.85rem;">
                                <span class="badge badge-won" style="background: #10b981; color: white;">${total} פעילויות בוצעו</span>
                            </div>
                         </div>
                         
                         <div id="day-activities-${dateKey}" class="deals-grid past-day-container" style="display: none; margin-top: 1.5rem; gap: 1rem; border-top: 1px dashed var(--border-color); padding-top: 1rem;">
                            ${dayData.activities.map(activity => renderThisWeekActivityCard(activity)).join('')}
                         </div>
                    </div>
                `;
            } else {
                html += `
                    <div class="thisweek-day-section" style="margin-bottom: 2rem;">
                        <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid ${isToday ? 'var(--primary-color)' : 'var(--border-color)'}; flex-wrap: wrap;">
                            <span style="font-size: 1.1rem; font-weight: 600; color: ${isToday ? 'var(--primary-color)' : 'var(--text-primary)'};">
                                ${dayData.dayName}
                            </span>
                            <span style="color: var(--text-secondary); font-size: 0.9rem;">${dayData.formattedDate}</span>
                            ${isToday ? '<span style="background: var(--primary-color); color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.75rem;">היום</span>' : ''}
                            <span style="background: var(--bg-tertiary); padding: 2px 8px; border-radius: 10px; font-size: 0.75rem; color: var(--text-secondary);">
                                ${dayData.activities.length} פעילויות
                            </span>
                        </div>
                        <div class="deals-grid" style="gap: 1rem;">
                            ${dayData.activities.map(activity => renderThisWeekActivityCard(activity)).join('')}
                        </div>
                    </div>
                `;
            }
        });
        
        // Add summary at top
        const overdueCount = filteredOverdue.length;
        
        const totalActivities = filteredActivities.length;
        const pendingCount = filteredActivities.filter(a => !a.completed).length;
        const completedCount = filteredActivities.filter(a => a.completed === true).length;
        
        const summaryHtml = `
            <div style="display: flex; gap: 0.75rem; margin-bottom: 2rem; flex-wrap: nowrap; justify-content: center;">
                <div style="background: var(--primary-color); color: white; padding: 0.75rem 1rem; border-radius: 12px; text-align: center; min-width: 90px; flex: 1; max-width: 140px;">
                    <div style="font-size: 1.5rem; font-weight: 700;">${totalActivities}</div>
                    <div style="font-size: 0.75rem; opacity: 0.9;">סה"כ פעילויות</div>
                </div>
                <div style="background: var(--warning-color); color: white; padding: 0.75rem 1rem; border-radius: 12px; text-align: center; min-width: 90px; flex: 1; max-width: 140px;">
                    <div style="font-size: 1.5rem; font-weight: 700;">${pendingCount}</div>
                    <div style="font-size: 0.75rem; opacity: 0.9;">ממתינות</div>
                </div>
                <div style="background: var(--success-color); color: white; padding: 0.75rem 1rem; border-radius: 12px; text-align: center; min-width: 90px; flex: 1; max-width: 140px;">
                    <div style="font-size: 1.5rem; font-weight: 700;">${completedCount}</div>
                    <div style="font-size: 0.75rem; opacity: 0.9;">הושלמו</div>
                </div>
                <div style="background: var(--error-color, #dc2626); color: white; padding: 0.75rem 1rem; border-radius: 12px; text-align: center; min-width: 90px; flex: 1; max-width: 140px;">
                    <div style="font-size: 1.5rem; font-weight: 700;">${overdueCount}</div>
                    <div style="font-size: 0.75rem; opacity: 0.9;">באיחור</div>
                </div>
            </div>
        `;
        
        container.innerHTML = summaryHtml + html;
        
    } catch (error) {
        console.error('❌ Error loading this week activities:', error);
        container.innerHTML = `
            <div class="alert alert-error">שגיאה בטעינת פעילויות השבוע: ${error.message}</div>
        `;
    }
}

function renderThisWeekActivityCard(activity) {
    const customer = activity.deals?.customers || activity.customers;
    const customerName = customer?.business_name || 
                                    activity.customers?.business_name || 'ללא לקוח';
    
    // Priority: Activity Contact > Deal Contact > Primary Contact > Customer Record
    const displayContact = activity.contacts || activity.deals?.contacts || customer?.primary_contact || customer || {};
    const contactName = displayContact.contact_name || customer?.contact_name || '';
    const contactId = activity.contact_id || activity.deals?.contact_id || customer?.primary_contact_id;
    const phone = displayContact.phone || customer?.phone || '';
    
    const dealId = activity.deal_id;
    const dealAmount = activity.deals?.final_amount;
    
    const activityTime = new Date(activity.activity_date).toLocaleTimeString('he-IL', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const typeIcons = {
        'שיחה': '',
        'פגישה': APP_ICONS.CALENDAR,
        'מייל': APP_ICONS.MAIL,
        'משימה': APP_ICONS.CHECK_CIRCLE,
        'הערה': APP_ICONS.NOTE
    };
    const icon = typeIcons[activity.activity_type] || APP_ICONS.NOTE;
    
    const isCompleted = activity.completed === true;
    const statusClass = isCompleted ? 'badge-won' : 'badge-pending';
    const statusText = isCompleted ? 'בוצע' : 'ממתין';

    // Determine if we should show postpone buttons (only for pending tasks that are today or overdue)
    const activityDate = new Date(activity.activity_date);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const activityDay = new Date(activityDate.getFullYear(), activityDate.getMonth(), activityDate.getDate());
    const canPostpone = !isCompleted;
    
    return `
        <div class="deal-card" style="padding: 1rem;">
            <div class="deal-card-header" style="margin-bottom: 0.75rem; padding-bottom: 0.75rem;">
                <div>
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                        <span style="display: flex; align-items: center; color: var(--primary-color);">${icon}</span>
                        <span class="deal-card-title" style="font-size: 1rem;">${activity.activity_type}</span>
                        <span style="color: var(--text-tertiary); font-size: 0.85rem; margin-right: auto; display: flex; align-items: center; gap: 4px;"> <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> ${activityTime}</span>
                    </div>
                    <div class="deal-card-date" style="font-size: 0.9rem; display: flex; align-items: center; flex-wrap: wrap; gap: 4px;">
                        <span>${APP_ICONS.LOCATION}</span> ${customer ? `<a href="javascript:void(0)" onclick="viewCustomerDetails('${customer.customer_id}')" style="color: inherit; text-decoration: underline; font-weight: 500;"><span class="sensitive-data">${customerName}</span></a>` : (customerName !== 'ללא לקוח' ? `<span class="sensitive-data">${customerName}</span>` : 'ללא לקוח')}
                        ${(contactName && contactId) 
                            ? ` • <a href="javascript:void(0)" onclick="viewContactDetails('${contactId}')" style="color: inherit; text-decoration: underline;"><span class="sensitive-data">${contactName}</span></a>` 
                            : (contactName ? ` • <span class="sensitive-data">${contactName}</span>` : '')}
                        ${customer?.city ? (() => {
                            const cityName = getCityFromAddress(customer.city);
                            return cityName ? ` • ${cityName} ${renderNavigationIcon(customer.city)}` : '';
                        })() : ''}
                    </div>
                </div>
                <div style="text-align: left;">
                    <span class="badge ${statusClass}">${statusText}</span>
                    ${activity.completed && activity.completed_at ? `
                        <div style="font-size: 0.75rem; color: var(--success-color); margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                            ${APP_ICONS.CALENDAR} ${formatDateWithDay(activity.completed_at, { day: '2-digit', month: '2-digit' })} • ${new Date(activity.completed_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    ` : ''}
                </div>
            </div>
            
            ${activity.description ? `
                <div style="margin-bottom: 0.75rem; padding: 0.5rem; background: var(--bg-tertiary); border-radius: 8px; font-size: 0.9rem; overflow-wrap: break-word; word-break: break-word; white-space: pre-wrap;"><span class="sensitive-data">${formatActivityText(activity.description)}</span></div>
            ` : ''}
            
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
                <div style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.8rem;">
                    ${phone ? `
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <span style="color: var(--text-primary);"><span class="sensitive-data">${phone}</span></span>
                            <a href="tel:${phone}" title="התקשר" data-customer-name="${(customerName !== 'ללא לקוח' ? customerName : '').replace(/"/g, '&quot;')}" data-contact-name="${(contactName || '').replace(/"/g, '&quot;')}">
                                <img src="images/call.png" alt="Call" style="width: 16px; height: 16px; vertical-align: middle;">
                            </a>
                            ${isMobileNumber(phone) ? `
                            <a href="https://wa.me/${phone.replace(/\D/g, '').replace(/^0/, '972')}" target="_blank" title="שלח הודעה בווטסאפ">
                                <img src="images/whatsapp.png" alt="WhatsApp" style="width: 20px; height: 20px; vertical-align: middle;">
                            </a>` : ''}
                        </div>
                    ` : ''}
                    ${displayContact.email || customer?.email ? (() => {
                        const email = displayContact.email || customer?.email;
                        return `
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            ${APP_ICONS.MAIL} 
                            <a href="mailto:${email}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${email}</span></a>
                            <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${email}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                        </div>
                        `;
                    })() : ''}
                    ${dealId ? `<span onclick="viewDealDetails('${dealId}')" class="deal-link clickable-text" style="color: var(--primary-color);" title="פתח עסקה">${APP_ICONS.BRIEFCASE} עסקה${dealAmount ? ` • ₪${dealAmount.toFixed(0)}` : ''}</span>` : ''}
                </div>
                <div style="display: flex; gap: 0.4rem; align-items: center;">
                    ${!isCompleted ? `
                        <button class="btn btn-success btn-icon" style="width: 68px; height: 32px;" 
                                onclick="markActivityComplete('${activity.activity_id}')" title="סמן כבוצע">
                            ✓ בוצע
                        </button>
                    ` : `
                        <button class="btn btn-warning btn-icon" style="width: 68px; height: 32px;" 
                                onclick="toggleActivityCompletion('${activity.activity_id}', false)" title="בטל סימון כבוצע">
                            בטל
                        </button>
                    `}
                    <button class="btn btn-info btn-icon" style="width: 32px; height: 32px;" 
                            onclick="viewActivityDetails('${activity.activity_id}')" title="צפה בפרטים">
                        ${APP_ICONS.EYE}
                    </button>
                    <button class="btn btn-secondary btn-icon" style="width: 32px; height: 32px;" 
                            onclick="editActivity('${activity.activity_id}')" title="ערוך">
                        ${APP_ICONS.EDIT}
                    </button>
                    ${canPostpone ? `
                        <button class="btn btn-warning btn-icon" style="width: 32px; height: 32px; background: #fbbf24; border-color: #fbbf24;" 
                                onclick="togglePostponeDaysRow(this, '${activity.activity_id}')" title="דחה ליום העסקים הבא">
                            ${APP_ICONS.SUN}
                        </button>
                        <button class="btn btn-icon" style="width: 32px; height: 32px; background: #818cf8; border-color: #818cf8; color: white;" 
                                onclick="togglePostponeNextWeekDaysRow(this, '${activity.activity_id}')" title="דחה בשבוע">
                            ${APP_ICONS.CALENDAR}
                        </button>
                    ` : ''}
                    ${dealId ? `
                        <button class="btn btn-primary btn-icon" style="width: 32px; height: 32px;" 
                                onclick="viewDealDetails('${dealId}')" title="פתח עסקה">
                            ${APP_ICONS.BRIEFCASE}
                        </button>
                    ` : ''}
                    <button class="btn btn-danger btn-icon" style="width: 32px; height: 32px;" 
                            onclick="deleteActivity('${activity.activity_id}')" title="מחק">
                        ${APP_ICONS.TRASH}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function toggleThisWeekDay(dateKey) {
    const container = document.getElementById(`day-activities-${dateKey}`);
    if (container) {
        const isHidden = container.style.display === 'none';
        container.style.display = isHidden ? 'grid' : 'none';
        
        // Update the arrow/text if desired
        const headerText = container.previousElementSibling.querySelector('span[style*="color: var(--primary-color)"]');
        if (headerText) {
            if (dateKey === 'overdue') {
                headerText.textContent = isHidden ? '▲ לחץ לסגירה' : '▼ לחץ להצגה';
            } else {
                headerText.textContent = isHidden ? '▲ לחץ לסגירה' : '▼ לחץ להרחבה';
            }
        }
    }
}

function toggleAllPastDays(btn) {
    // Prevent event bubbling if button is clicked inside a container (though here it's separate)
    if (event) event.stopPropagation();

    const isCollapsed = btn.dataset.state === 'collapsed';
    const containers = document.querySelectorAll('.past-day-container');
    
    containers.forEach(container => {
        container.style.display = isCollapsed ? 'grid' : 'none';
        
        // Update individual toggle status text
        const headerText = container.previousElementSibling.querySelector('span[style*="color: var(--primary-color)"]');
        if (headerText) {
            headerText.textContent = isCollapsed ? '▲ לחץ לסגירה' : '▼ לחץ להרחבה';
        }
    });
    
    // Update button state
    btn.dataset.state = isCollapsed ? 'expanded' : 'collapsed';
    btn.textContent = isCollapsed ? 'סגור הכל' : 'הרחב הכל';
}


async function markActivityComplete(activityId) {
    try {
        const { data: updatedActivity, error } = await supabaseClient
            .from('activities')
            .update({ 
                completed: true,
                completed_at: new Date().toISOString()
            })
            .eq('activity_id', activityId)
            .select()
            .single();
        
        if (error) throw error;
        
        // Log the action
        const customer = customers.find(c => c.customer_id === updatedActivity.customer_id);
        const customerName = customer ? customer.business_name : 'לקוח';
        const descriptiveName = `${updatedActivity.activity_type} - ${customerName}`;
        logAction('update', 'activity', activityId, descriptiveName, 'סימון פעילות כבוצעה', { completed: false }, { completed: true });
        
        showAlert('הפעילות סומנה כבוצעה!', 'success');
        loadThisWeek();
        
        // Automatically open new activity modal
        setTimeout(() => {
            openNewActivityModal(updatedActivity);
        }, 500);
        
    } catch (error) {
        console.error('❌ Error marking activity complete:', error);
        showAlert('שגיאה בעדכון הפעילות: ' + error.message, 'error');
    }
}

async function postponeActivity(activityId, type) {
    try {
        // Fetch current activity to get the base date and details for logging
        const { data: activity, error: fetchError } = await supabaseClient
            .from('activities')
            .select('*, customers(business_name), deals(customers(business_name))')
            .eq('activity_id', activityId)
            .single();
        
        if (fetchError) throw fetchError;

        const originalDate = new Date(activity.activity_date);
        let newDate;
        
        if (type instanceof Date) {
            newDate = new Date(type);
        } else if (typeof type === 'string' && type.match(/^\d{4}-\d{2}-\d{2}/)) {
            const [y, m, d] = type.split('-').map(Number);
            newDate = new Date(originalDate);
            newDate.setFullYear(y);
            newDate.setMonth(m - 1);
            newDate.setDate(d);
        } else {
            newDate = new Date(originalDate); // Start from original activity date for postponement
            
            if (type === 'tomorrow') {
                newDate.setDate(newDate.getDate() + 1);
                
                // Skip Friday and Saturday (5 and 6) and move to Sunday (0)
                if (newDate.getDay() === 5) {
                    newDate.setDate(newDate.getDate() + 2);
                } else if (newDate.getDay() === 6) {
                    newDate.setDate(newDate.getDate() + 1);
                }
            } else if (type === 'next-week') {
                newDate.setDate(newDate.getDate() + 7);
            }
        }

        // Keep the original time
        newDate.setHours(originalDate.getHours(), originalDate.getMinutes(), 0, 0);

        const { error: updateError } = await supabaseClient
            .from('activities')
            .update({ 
                activity_date: newDate.toISOString(),
                completed: false,
                completed_at: null
            })
            .eq('activity_id', activityId);

        if (updateError) throw updateError;

        const dayName = newDate.toLocaleDateString('he-IL', { weekday: 'long' });
        const dateStr = newDate.toLocaleDateString('he-IL', { day: 'numeric', month: 'long' });
        let targetDesc;
        if (type === 'tomorrow') {
            targetDesc = dayName;
        } else if (type === 'next-week') {
            targetDesc = 'שבוע';
        } else {
            targetDesc = dayName;
        }
        
        // Check if advanced
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const isAdvanced = newDate < originalDate || newDate < today;
        const actionVerb = isAdvanced ? 'הוקדמה' : 'נדחתה';
        const actionNoun = isAdvanced ? 'הקדמת' : 'דחיית';
        
        const customerName = activity.customers?.business_name || activity.deals?.customers?.business_name;
        const descriptiveName = `${activity.activity_type}${customerName ? ` - ${customerName}` : ''}`;
        
        const descSuffix = activity.description ? ` ("${activity.description}")` : '';
        const logContent = customerName 
            ? `${actionNoun} פעילות${descSuffix} עבור הלקוח ${customerName} ל${targetDesc} (${dateStr})`
            : `${actionNoun} פעילות${descSuffix} ל${targetDesc} (${dateStr})`;

        logAction('update', 'activity', activityId, descriptiveName, 
            logContent, 
            { activity_date: originalDate.toISOString() }, 
            { activity_date: newDate.toISOString() });

        showAlert(` הפעילות ${actionVerb} ל${targetDesc === 'שבוע' ? 'בעוד שבוע' : targetDesc} (${dateStr})`, 'success');
        
        // Refresh the UI
        loadThisWeek();
        loadActivities(true);
        
        // Refresh deal notes if inside a deal modal
        if (activity.deal_id) {
            const dealModal = document.getElementById('deal-modal');
            if (dealModal && (dealModal.style.display === 'flex' || dealModal.classList.contains('active'))) {
                loadDealNotes(activity.deal_id);
            }
        }
        
    } catch (error) {
        console.error('❌ Error postponing activity:', error);
        showAlert('שגיאה בדחיית הפעילות: ' + error.message, 'error');
    }
}

function getRemainingDaysOfWeek() {
    const days = [];
    const now = new Date();
    const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    
    // Hebrew day names (0 = Sunday, 1 = Monday, ..., 4 = Thursday)
    const dayNames = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי'];
    
    // If today is Sunday-Wednesday (0-3), we show the remaining days of the CURRENT week
    if (currentDay >= 0 && currentDay < 4) {
        for (let d = currentDay + 1; d <= 4; d++) {
            const targetDate = new Date(now);
            targetDate.setDate(now.getDate() + (d - currentDay));
            days.push({
                name: dayNames[d],
                date: targetDate,
                isNextWeek: false
            });
        }
    } else {
        // If today is Thursday (4), Friday (5), or Saturday (6),
        // we show the days of the NEXT week (Sunday to Thursday)
        const daysToSunday = (7 - currentDay) % 7;
        const nextSunday = new Date(now);
        nextSunday.setDate(now.getDate() + daysToSunday);
        
        for (let d = 0; d <= 4; d++) {
            const targetDate = new Date(nextSunday);
            targetDate.setDate(nextSunday.getDate() + d);
            days.push({
                name: dayNames[d],
                date: targetDate,
                isNextWeek: true
            });
        }
    }
    return days;
}

function getNextWeekDays() {
    const days = [];
    const now = new Date();
    const currentDay = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    
    // Hebrew day names (0 = Sunday, 1 = Monday, ..., 4 = Thursday)
    const dayNames = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי'];
    
    const daysToNextSunday = 7 - currentDay;
    const nextSunday = new Date(now);
    nextSunday.setDate(now.getDate() + daysToNextSunday);
    
    for (let d = 0; d <= 4; d++) {
        const targetDate = new Date(nextSunday);
        targetDate.setDate(nextSunday.getDate() + d);
        days.push({
            name: dayNames[d],
            date: targetDate,
            isNextWeek: true
        });
    }
    return days;
}

function togglePostponeDaysRow(buttonElement, activityId) {
    if (event) event.stopPropagation();
    
    // Find the target buttons container (direct parent of the button)
    const parentContainer = buttonElement.parentElement;
    if (!parentContainer) return;
    
    // Check if the container already has an open postpone row
    const existingRow = parentContainer.querySelector('.postpone-days-container');
    let isSameType = false;
    if (existingRow) {
        const existingType = existingRow.getAttribute('data-postpone-type');
        isSameType = (existingType === 'remaining');
        existingRow.remove();
    }
    
    // Remove any other open postpone rows on the page to keep it clean
    document.querySelectorAll('.postpone-days-container').forEach(el => el.remove());
    
    if (isSameType) {
        return;
    }
    
    // Get the remaining days of the week (Sunday-Thursday)
    const remainingDays = getRemainingDaysOfWeek();
    if (remainingDays.length === 0) {
        postponeActivity(activityId, 'tomorrow');
        return;
    }
    
    // Create the row element
    const rowEl = document.createElement('div');
    rowEl.className = 'postpone-days-container';
    rowEl.setAttribute('data-postpone-type', 'remaining');
    
    let html = `<span class="postpone-days-title">הזז ליום:</span>`;
    
    remainingDays.forEach(day => {
        const dateStr = day.date.toISOString().split('T')[0]; // 'YYYY-MM-DD'
        const displayLabel = day.isNextWeek ? `${day.name} (שבוע הבא)` : day.name;
        const formattedDate = day.date.toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' });
        
        html += `
            <button class="postpone-day-btn" 
                    onclick="executePostponeFromRow('${activityId}', '${dateStr}', this)" 
                    title="הזז ליום ${day.name} (${formattedDate})">
                ${displayLabel} (${formattedDate})
            </button>
        `;
    });
    
    // Add close button
    html += `
        <button class="postpone-cancel-btn" onclick="if(event)event.stopPropagation(); this.parentElement.remove()" title="ביטול">
            ביטול
        </button>
    `;
    
    rowEl.innerHTML = html;
    
    // Set position relative on parent buttons container to position the absolute popover correctly
    parentContainer.style.position = 'relative';
    parentContainer.appendChild(rowEl);
}

function togglePostponeNextWeekDaysRow(buttonElement, activityId) {
    if (event) event.stopPropagation();
    
    // Find the target buttons container (direct parent of the button)
    const parentContainer = buttonElement.parentElement;
    if (!parentContainer) return;
    
    // Check if the container already has an open postpone row
    const existingRow = parentContainer.querySelector('.postpone-days-container');
    let isSameType = false;
    if (existingRow) {
        const existingType = existingRow.getAttribute('data-postpone-type');
        isSameType = (existingType === 'next-week');
        existingRow.remove();
    }
    
    // Remove any other open postpone rows on the page to keep it clean
    document.querySelectorAll('.postpone-days-container').forEach(el => el.remove());
    
    if (isSameType) {
        return;
    }
    
    // Get the days of the next week (Sunday-Thursday)
    const nextWeekDays = getNextWeekDays();
    if (nextWeekDays.length === 0) return;
    
    // Create the row element
    const rowEl = document.createElement('div');
    rowEl.className = 'postpone-days-container';
    rowEl.setAttribute('data-postpone-type', 'next-week');
    
    let html = `<span class="postpone-days-title">דחה ליום (שבוע הבא):</span>`;
    
    nextWeekDays.forEach(day => {
        const dateStr = day.date.toISOString().split('T')[0]; // 'YYYY-MM-DD'
        const displayLabel = day.name;
        const formattedDate = day.date.toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric' });
        
        html += `
            <button class="postpone-day-btn" 
                    onclick="executePostponeFromRow('${activityId}', '${dateStr}', this)" 
                    title="הזז ליום ${day.name} (${formattedDate})">
                ${displayLabel} (${formattedDate})
            </button>
        `;
    });
    
    // Add close button
    html += `
        <button class="postpone-cancel-btn" onclick="if(event)event.stopPropagation(); this.parentElement.remove()" title="ביטול">
            ביטול
        </button>
    `;
    
    rowEl.innerHTML = html;
    
    // Set position relative on parent buttons container to position the absolute popover correctly
    parentContainer.style.position = 'relative';
    parentContainer.appendChild(rowEl);
}

async function executePostponeFromRow(activityId, dateStr, btnElement) {
    if (event) event.stopPropagation();
    
    // Disable all buttons in the container to prevent double clicks
    const container = btnElement.parentElement;
    const buttons = container.querySelectorAll('button');
    buttons.forEach(btn => btn.disabled = true);
    
    // Show spinner or loading state
    btnElement.innerHTML = `<span style="display:inline-block; animation: spin 1s linear infinite;">⌛</span> טוען...`;
    
    // Call postponeActivity with the selected date
    await postponeActivity(activityId, dateStr);
}

async function editActivity(activityId) {
    try {
        // Load activity from database
        const { data: activity, error } = await supabaseClient
            .from('activities')
            .select('*')
            .eq('activity_id', activityId)
            .single();
        
        if (error) throw error;
        
        if (!activity) {
            showAlert('הפעילות לא נמצאה', 'error');
            return;
        }
        
        // Open edit modal with the activity data
        showEditActivityModal(activity);
        
    } catch (error) {
        console.error('❌ Error loading activity for edit:', error);
        showAlert('שגיאה בטעינת הפעילות: ' + error.message, 'error');
    }
}

async function viewActivityDetails(activityId) {
    try {
        // Load activity details with relations
        const { data: activity, error } = await supabaseClient
            .from('activities')
            .select(`
                *,
                deals (
                    deal_id,
                    customers (
                        customer_id,
                        business_name,
                        contact_name,
                        phone,
                        email,
                        primary_contact_id,
                        primary_contact:contacts!customers_primary_contact_id_fkey (
                            contact_name
                        )
                    )
                ),
                customers (
                    customer_id,
                    business_name,
                    contact_name,
                    phone,
                    email,
                    primary_contact_id,
                    primary_contact:contacts!customers_primary_contact_id_fkey (
                        contact_name
                    )
                )
            `)
            .eq('activity_id', activityId)
            .single();
            
        if (error) throw error;
        
        if (!activity) {
            showAlert('הפעילות לא נמצאה', 'error');
            return;
        }

        // Manually fetch linked contact if exists (to avoid 400 error on join)
        let linkedContact = null;
        if (activity.contact_id) {
            const { data: contactData } = await supabaseClient
                .from('contacts')
                .select('contact_id, contact_name, phone, email, role')
                .eq('contact_id', activity.contact_id)
                .single();
            linkedContact = contactData;
        }
        
        let modal = document.getElementById('view-activity-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'view-activity-modal';
            modal.className = 'modal';
            document.body.appendChild(modal);
        }
        
        const typeIconsList = {
            'שיחה': '',
            'פגישה': APP_ICONS.CALENDAR,
            'מייל': APP_ICONS.MAIL,
            'משימה': APP_ICONS.CHECK_CIRCLE,
            'הערה': APP_ICONS.NOTE
        };
        const icon = typeIconsList[activity.activity_type] || APP_ICONS.NOTE;
        
        // Resolve customer/contact info
        let customerHtml = '-';
        let contactHtml = '-';
        
        const customer = activity.deals?.customers || activity.customers;
        
        if (customer) {
            // Customer Link
            customerHtml = `<span style="color: var(--primary-color); cursor: pointer; font-weight: 500; text-decoration: underline;" onclick="window.returnToActivityId = '${activity.activity_id}'; closeViewActivityModal(true); viewCustomerDetails('${customer.customer_id}')"><span class="sensitive-data">${customer.business_name}</span></span>`;
            
            // Contact Link
            if (linkedContact) {
                // Use specific linked contact
                 contactHtml = `<span style="color: var(--primary-color); cursor: pointer; font-weight: 500; text-decoration: underline;" onclick="window.returnToActivityId = '${activity.activity_id}'; closeViewActivityModal(true); viewContactDetails('${linkedContact.contact_id}')"><span class="sensitive-data">${linkedContact.contact_name}</span> ${linkedContact.role ? `(${linkedContact.role})` : ''}</span>`;
            } else if (customer.primary_contact_id) {
                // Fallback to primary
                const primaryName = customer.primary_contact?.contact_name || customer.contact_name || '-';
                contactHtml = `<span style="color: var(--text-tertiary); cursor: pointer; text-decoration: underline;" title="איש קשר ראשי (לא שויך ספציפית)" onclick="window.returnToActivityId = '${activity.activity_id}'; closeViewActivityModal(true); viewContactDetails('${customer.primary_contact_id}')">${primaryName !== '-' ? `<span class="sensitive-data">${primaryName}</span>` : '-'} (ראשי)</span>`;
            } else {
                const cName = customer.contact_name || '-';
                contactHtml = cName !== '-' ? `<span class="sensitive-data">${cName}</span>` : '-';
            }
        } else if (linkedContact) {
            // No customer, but has a linked contact
            contactHtml = `<span style="color: var(--primary-color); cursor: pointer; font-weight: 500; text-decoration: underline;" onclick="window.returnToActivityId = '${activity.activity_id}'; closeViewActivityModal(true); viewContactDetails('${linkedContact.contact_id}')"><span class="sensitive-data">${linkedContact.contact_name}</span> ${linkedContact.role ? `(${linkedContact.role})` : ''}</span>`;
            customerHtml = '-'; // Explicitly no customer
        }
        
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 600px;">
                <div class="modal-header">
                    <div style="display: flex; align-items: center; gap: 10px;">
                         <h2 style="display: flex; align-items: center; gap: 10px;">${APP_ICONS.INFO} פרטי פעילות</h2>
                         <button class="btn btn-sm btn-secondary btn-icon" onclick="closeViewActivityModal(true); editActivity('${activity.activity_id}')" title="ערוך פרטים">${APP_ICONS.EDIT}</button>
                    </div>
                    <button class="modal-close" onclick="closeViewActivityModal()">${APP_ICONS.X}</button>
                </div>
                
                <div class="form-grid">
                    <div class="deal-card-info">
                        <span class="deal-card-label">סוג:</span>
                        <span class="deal-card-value">${activity.activity_type}</span>
                    </div>
                    <div class="deal-card-info">
                        <span class="deal-card-label">תאריך:</span>
                        <span class="deal-card-value">${activity.activity_date ? new Date(activity.activity_date).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-'}</span>
                    </div>
                    <div class="deal-card-info">
                        <span class="deal-card-label">סטטוס:</span>
                        <span class="deal-card-value">
                            <button class="btn btn-sm ${activity.completed ? 'btn-success' : 'btn-secondary'}" 
                                onclick="toggleActivityCompletionFromDetails('${activity.activity_id}', ${!activity.completed})" 
                                style="display: flex; align-items: center; gap: 5px;">
                                ${activity.completed ? APP_ICONS.CHECK_CIRCLE + ' בוצע' : APP_ICONS.CHECK + ' סמן כבוצע'}
                            </button>
                            ${activity.completed && activity.completed_at ? `
                                <div style="font-size: 0.8rem; color: var(--success-color); margin-top: 5px;">
                                    <strong>ביצוע:</strong> <span style="display: flex; align-items: center; gap: 4px;">${APP_ICONS.CALENDAR} ${formatDateWithDay(activity.completed_at)}</span>
                                </div>
                            ` : ''}
                        </span>
                    </div>
                    <div class="deal-card-info">
                        <span class="deal-card-label">משויך ל:</span>
                        <span class="deal-card-value">${activity.assigned_to || activity.created_by || 'מערכת'}</span>
                    </div>
                    ${activity.assigned_to && activity.created_by && activity.assigned_to !== activity.created_by ? `
                    <div class="deal-card-info">
                        <span class="deal-card-label">נוצר ע"י:</span>
                        <span class="deal-card-value">${activity.created_by}</span>
                    </div>` : ''}
                    
                    <div class="deal-card-info">
                        <span class="deal-card-label">לקוח:</span>
                        <span class="deal-card-value">${customerHtml}</span>
                    </div>
                    <div class="deal-card-info">
                        <span class="deal-card-label">איש קשר:</span>
                        <span class="deal-card-value">${contactHtml}</span>
                    </div>
                    ${activity.deal_id ? `
                    <div class="deal-card-info">
                        <span class="deal-card-label">עסקה:</span>
                        <span class="deal-card-value">
                            <span class="deal-link clickable-text" style="color: var(--primary-color);" onclick="window.returnToActivityId = '${activity.activity_id}'; closeViewActivityModal(true); viewDealDetails('${activity.deal_id}')">${APP_ICONS.BRIEFCASE} עסקה מקושרת</span>
                        </span>
                    </div>` : ''}
                    <div class="deal-card-info">
                        <span class="deal-card-label">טלפון:</span>
                        <span class="deal-card-value">
                            ${customer?.phone || linkedContact?.phone ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <span style="color: var(--text-primary);"><span class="sensitive-data">${customer?.phone || linkedContact?.phone}</span></span>
                                    <a href="tel:${customer?.phone || linkedContact?.phone}" title="התקשר" data-customer-name="${(customer?.business_name || '').replace(/"/g, '&quot;')}" data-contact-name="${(linkedContact?.contact_name || customer?.contact_name || '').replace(/"/g, '&quot;')}">
                                        <img src="images/call.png" alt="Call" style="width: 16px; height: 16px; vertical-align: middle;">
                                    </a>
                                    ${isMobileNumber(customer?.phone || linkedContact?.phone) ? `
                                    <a href="https://wa.me/${(customer?.phone || linkedContact?.phone).replace(/\D/g, '').replace(/^0/, '972')}" target="_blank" title="שלח הודעה בווטסאפ">
                                        <img src="images/whatsapp.png" alt="WhatsApp" style="width: 20px; height: 20px; vertical-align: middle;">
                                    </a>` : ''}
                                </div>
                            ` : '-'}
                        </span>
                    </div>
                </div>
                
                <div style="margin-top: 1rem; padding: 1rem; background: var(--bg-tertiary); border-radius: 8px; overflow-wrap: break-word; word-break: break-word;">
                    <label style="font-weight: 600; display: block; margin-bottom: 0.5rem; color: var(--text-secondary);">תיאור הפעילות:</label>
                    <div style="white-space: pre-wrap;">${(activity.description && activity.description !== '-') ? `<span class="sensitive-data">${formatActivityText(activity.description)}</span>` : '-'}</div>
                </div>
                
                <div style="margin-top: 1.5rem; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                    <h3 style="font-size: 1rem; margin-bottom: 0.5rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.NOTE} הערות</h3>
                    <div id="view-activity-notes-list" style="margin-bottom: 1rem; max-height: 200px; overflow-y: auto; background: var(--bg-secondary); padding: 0.5rem; border-radius: 6px; border: 1px solid var(--border-color);">
                        <div class="spinner"></div>
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <label class="form-label" style="margin: 0;">הערה חדשה</label>
                            <button type="button" class="btn btn-sm btn-secondary" onclick="insertNamedLink('view-activity-new-note')" title="הוסף קישור עם שם" style="padding: 2px 8px; font-size: 0.8rem;">🔗 הוסף קישור</button>
                        </div>
                        <textarea id="view-activity-new-note" class="form-textarea" placeholder="הוסף הערה חדשה..." rows="3"></textarea>
                        <div style="display: flex; justify-content: flex-end;">
                            <button type="button" class="btn btn-primary" onclick="addActivityNoteFromView('${activityId}')">${APP_ICONS.SAVE} הוסף</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
        
        // Load notes
        loadActivityNotes(activityId, 'view-activity-notes-list');

        // Setup Autocomplete for new note
        setupMentionAutocomplete('view-activity-new-note');
        
    } catch (error) {
        console.error('❌ Error viewing activity details:', error);
        showAlert('שגיאה בטעינת פרטי הפעילות', 'error');
    }
}

function closeViewActivityModal(skipReturn = false) {
    const modal = document.getElementById('view-activity-modal');
    if (modal) {
        modal.classList.remove('active');
    }
    if (!skipReturn && window.returnToCustomerId) {
        const customerId = window.returnToCustomerId;
        window.returnToCustomerId = null;
        viewCustomerDetails(customerId);
    }
}

// Activities view mode: 'cards' or 'table'
let activitiesViewMode = localStorage.getItem('activitiesViewMode') || 'cards';

function setActivitiesView(mode) {
    activitiesViewMode = mode;
    localStorage.setItem('activitiesViewMode', mode);
    
    // Update button styles
    const cardsBtn = document.getElementById('activities-view-cards');
    const tableBtn = document.getElementById('activities-view-table');
    
    if (cardsBtn && tableBtn) {
        if (mode === 'cards') {
            cardsBtn.style.background = 'var(--primary-color)';
            cardsBtn.style.color = 'white';
            tableBtn.style.background = '';
            tableBtn.style.color = '';
        } else {
            tableBtn.style.background = 'var(--primary-color)';
            tableBtn.style.color = 'white';
            cardsBtn.style.background = '';
            cardsBtn.style.color = '';
        }
    }
    
    loadActivities(true);
}

function copyToClipboard(text) {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
        showAlert('האימייל הועתק ללוח', 'success');
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

// Activities Multi-Select State
const selectedActivityIds = new Set();
let currentDisplayedActivityIds = [];

async function loadActivities(preservePage = false) {
    if (!preservePage) {
        selectedActivityIds.clear();
    }
    const container = document.getElementById('activities-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    try {
        // Get filter values
        const typeFilter = document.getElementById('filter-activity-type')?.value || '';
        const statusFilter = document.getElementById('filter-activity-status')?.value || '';
        const searchFilter = document.getElementById('filter-activity-search')?.value.toLowerCase() || '';
        const creatorFilter = document.getElementById('filter-activity-creator')?.value || '';
        
        // Auto-sort based on status
        const sortSelect = document.getElementById('filter-activity-sort');
        if (sortSelect) {
            if (statusFilter === 'completed') {
                sortSelect.value = 'activity-date'; // Descending
            } else if (statusFilter === 'pending') {
                sortSelect.value = 'upcoming'; // Ascending
            }
        }
        const sortFilter = sortSelect?.value || 'upcoming';
        
        // Build query - exclude "הערה" type
        let query = supabaseClient
            .from('activities')
            .select(`
                *,
                deals (
                    deal_id,
                    deal_status,
                    contact_id,
                    contacts (
                        contact_name,
                        phone,
                        email
                    ),
                    customers (
                        customer_id,
                        business_name,
                        contact_name,
                        phone,
                        email,
                        primary_contact_id,
                        primary_contact:contacts!customers_primary_contact_id_fkey (
                            contact_name,
                            phone,
                            email
                        )
                    )
                ),
                customers (
                    customer_id,
                    business_name,
                    contact_name,
                    phone,
                    email,
                    primary_contact_id,
                    primary_contact:contacts!customers_primary_contact_id_fkey (
                        contact_name,
                        phone,
                        email
                    )
                ),
                contacts (
                    contact_name,
                    phone,
                    email
                )
            `)
            .neq('activity_type', 'הערה');
        
        // Apply type filter
        if (typeFilter) {
            query = query.eq('activity_type', typeFilter);
        }
        
        // Apply status filter
        if (statusFilter === 'completed') {
            query = query.eq('completed', true);
        } else if (statusFilter === 'pending') {
            query = query.eq('completed', false);
        }
        
        // Apply creator filter
        if (creatorFilter) {
            query = query.or(`assigned_to.eq.${creatorFilter},and(assigned_to.is.null,created_by.eq.${creatorFilter})`);
        }
        
        // Execute query
        const { data: activities, error } = await query;
        
        if (error) throw error;
        
        // Populate creator dropdown with unique creators
        const creatorSelect = document.getElementById('filter-activity-creator');
        if (creatorSelect && activities) {
            const currentValue = creatorSelect.value;
            const creators = [...new Set(activities.map(a => a.assigned_to || a.created_by).filter(Boolean))].sort();
            creatorSelect.innerHTML = '<option value="">הכל</option>';
            creators.forEach(creator => {
                const option = document.createElement('option');
                option.value = creator;
                option.textContent = creator;
                if (creator === currentValue) option.selected = true;
                creatorSelect.appendChild(option);
            });
        }
        
        // Filter by search text (client-side)
        let filteredActivities = activities || [];
        if (searchFilter) {
            filteredActivities = filteredActivities.filter(activity =>
                activity.description?.toLowerCase().includes(searchFilter) ||
                activity.deals?.customers?.business_name?.toLowerCase().includes(searchFilter)
            );
        }
        
        // Sort activities
        filteredActivities.sort((a, b) => {
            switch (sortFilter) {
                case 'newest':
                    return new Date(b.created_at) - new Date(a.created_at);
                case 'oldest':
                    return new Date(a.created_at) - new Date(b.created_at);
                case 'activity-date':
                    const dateA = a.activity_date ? new Date(a.activity_date) : new Date(0);
                    const dateB = b.activity_date ? new Date(b.activity_date) : new Date(0);
                    return dateB - dateA;
                case 'upcoming':
                    const upDateA = a.activity_date ? new Date(a.activity_date) : new Date(0);
                    const upDateB = b.activity_date ? new Date(b.activity_date) : new Date(0);
                    return upDateA - upDateB;
                default:
                    return 0;
            }
        });
        
        if (!preservePage) {
            paginationState.activities.page = 1;
        }

        // Display activities
        if (filteredActivities.length === 0) {
            currentDisplayedActivityIds = [];
            if (typeof updateActivitiesBulkToolbar === 'function') updateActivitiesBulkToolbar();
            container.innerHTML = `
                <div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">${APP_ICONS.NOTE}</div>
                    <p style="font-size: 1.2rem;">לא נמצאו פעילויות</p>
                    <p>נסה לשנות את הפילטרים</p>
                </div>
            `;
            return;
        }
        
        const typeIcons = {
            'שיחה': '',
            'פגישה': APP_ICONS.CALENDAR,
            'מייל': APP_ICONS.MAIL,
            'משימה': APP_ICONS.CHECK_CIRCLE,
            'הערה': APP_ICONS.NOTE
        };
        const cardsBtn = document.getElementById('activities-view-cards');
        const tableBtn = document.getElementById('activities-view-table');
        if (cardsBtn && tableBtn) {
            if (viewState.activities === 'cards') {
                cardsBtn.style.background = 'var(--text-primary)';
                cardsBtn.style.color = 'var(--bg-primary)';
                tableBtn.style.background = 'transparent';
                tableBtn.style.color = 'var(--text-primary)';
            } else {
                tableBtn.style.background = 'var(--text-primary)';
                tableBtn.style.color = 'var(--bg-primary)';
                cardsBtn.style.background = 'transparent';
                cardsBtn.style.color = 'var(--text-primary)';
            }
        }
        
        container.innerHTML = '';

        const page = paginationState.activities.page;
        const limit = paginationState.activities.limit || 10;
        const start = (page - 1) * limit;
        const pagedActivities = filteredActivities.slice(start, start + limit);
        currentDisplayedActivityIds = pagedActivities.map(a => a.activity_id);
        
        // Render based on view mode
        if (viewState.activities === 'table') {
            // Table view
            const table = document.createElement('div');
            table.style.overflowX = 'auto';
            table.innerHTML = `
                <table class="items-table" style="width: 100%; min-width: 800px;">
                    <thead>
                        <tr>
                            <th style="width: 40px; text-align: center;">
                                <input type="checkbox" id="activity-select-all-header" class="activity-select-checkbox" onchange="toggleSelectAllActivities(this.checked)" title="בחר הכל בעמוד">
                            </th>
                            <th style="width: 80px;">סוג</th>
                            <th style="width: 80px;">סטטוס</th>
                            <th>תיאור</th>
                            <th style="width: 120px;">לקוח</th>
                            <th style="width: 140px;">תאריך פעילות</th>
                            <th style="width: 100px;">נוצר ע"י</th>
                            <th style="width: 120px;">פעולות</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${pagedActivities.map(activity => {
                            const icon = typeIcons[activity.activity_type] || APP_ICONS.NOTE;
                            const activityDate = activity.activity_date 
                                ? formatDateWithDay(activity.activity_date)
                                : '-';
                            
                             let rowBusinessName = 'לא משויך';
                            let rowCustomerId = null;
                            let contactNameRaw = '-';
                            let primaryContactId = null;

                            const rowStyle = activity.completed ? 'opacity: 0.6; background: #f0fdf4;' : '';
                            const textStyle = activity.completed ? 'text-decoration: line-through;' : '';

                            if (activity.deals?.customers) {
                                const cust = activity.deals.customers;
                                rowBusinessName = cust.business_name || 'לא משויך';
                                rowCustomerId = cust.customer_id;
                                contactNameRaw = activity.contacts?.contact_name || activity.deals?.contacts?.contact_name || cust.primary_contact?.contact_name || cust.contact_name || '-';
                                primaryContactId = activity.contact_id || activity.deals?.contact_id || cust.primary_contact_id;
                            } else if (activity.customers) {
                                const cust = activity.customers;
                                rowBusinessName = cust.business_name || 'לא משויך';
                                rowCustomerId = cust.customer_id;
                                contactNameRaw = activity.contacts?.contact_name || activity.deals?.contacts?.contact_name || cust.primary_contact?.contact_name || cust.contact_name || '-';
                                primaryContactId = activity.contact_id || cust.primary_contact_id;
                            } else if (activity.contacts) {
                                // No customer, but has contact
                                contactNameRaw = activity.contacts.contact_name;
                                primaryContactId = activity.contact_id;
                                rowBusinessName = contactNameRaw; // Show contact in business name column as requested
                            }
                            
                            const contactDisplay = (primaryContactId && contactNameRaw !== '-')
                                ? `<a href="javascript:void(0)" onclick="viewContactDetails('${primaryContactId}')" style="font-weight: 500;">${contactNameRaw !== '-' && contactNameRaw !== 'לא משויך' ? `<span class="sensitive-data">${contactNameRaw}</span>` : contactNameRaw}</a>`
                                : (contactNameRaw !== '-' && contactNameRaw !== 'לא משויך' ? `<span class="sensitive-data">${contactNameRaw}</span>` : contactNameRaw);

                            const activityDateObj = new Date(activity.activity_date);
                            const now = new Date();
                            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                            const activityDay = new Date(activityDateObj.getFullYear(), activityDateObj.getMonth(), activityDateObj.getDate());
                            const canPostpone = !activity.completed;
                            const isSelected = selectedActivityIds.has(activity.activity_id);
                            const selectedRowClass = isSelected ? ' activity-row-selected' : '';

                            return `
                                <tr class="${selectedRowClass}" style="${rowStyle}" id="activity-row-${activity.activity_id}">
                                    <td style="text-align: center; vertical-align: middle; width: 40px;">
                                        <input type="checkbox" class="activity-select-checkbox" value="${activity.activity_id}" ${isSelected ? 'checked' : ''} onchange="toggleActivitySelection('${activity.activity_id}', this.checked, event)" onclick="event.stopPropagation();" title="סמן פעילות">
                                    </td>
                                    <td>${icon} ${activity.activity_type}</td>
                                    <td>
                                        ${activity.completed 
                                            ? '<span class="badge badge-won" style="font-size: 0.7rem;">בוצע</span>'
                                            : '<span class="badge badge-pending" style="font-size: 0.7rem;">ממתין</span>'}
                                    </td>
                                    <td style="${textStyle}">
                                        <div style="max-width: 50ch; overflow-x: auto; white-space: pre-wrap; direction: rtl;">${activity.description ? `<span class="sensitive-data">${formatActivityText(activity.description)}</span>` : '-'}</div>
                                    </td>
                                    <td>
                                        ${rowCustomerId 
                                            ? `<a href="javascript:void(0)" onclick="viewCustomerDetails('${rowCustomerId}')" style="font-weight: 500;">${rowBusinessName !== 'לא משויך' ? `<span class="sensitive-data">${rowBusinessName}</span>` : rowBusinessName}</a>`
                                            : (primaryContactId && rowBusinessName === contactNameRaw 
                                                ? `<a href="javascript:void(0)" onclick="viewContactDetails('${primaryContactId}')" style="font-weight: 500;">${rowBusinessName !== '-' ? `<span class="sensitive-data">${rowBusinessName}</span>` : '-'}</a>`
                                                : (rowBusinessName !== 'לא משויך' && rowBusinessName !== '-' ? `<span class="sensitive-data">${rowBusinessName}</span>` : rowBusinessName))
                                        }
                                        <div style="font-size: 0.8em; color: var(--text-tertiary);">${contactDisplay}</div>
                                        ${activity.deal_id ? `
                                            <div class="deal-link clickable-text" style="font-size: 0.8em; color: var(--primary-color);" onclick="viewDealDetails('${activity.deal_id}')">
                                                ${APP_ICONS.BRIEFCASE} עסקה מקושרת
                                            </div>` : ''}
                                    </td>
                                    <td style="color: var(--primary-color);">${activityDate}</td>
                                    <td>
                                        <div>${activity.assigned_to || activity.created_by || 'מערכת'}</div>
                                        ${activity.assigned_to && activity.created_by && activity.assigned_to !== activity.created_by ? `<div style="font-size: 0.75rem; color: var(--text-tertiary);">נוצר ע"י: ${activity.created_by}</div>` : ''}
                                    </td>
                                    <td>
                                        <div style="display: flex; gap: 0.25rem; align-items: center; justify-content: flex-start; flex-wrap: nowrap;">
                                            ${canPostpone ? `
                                                <button class="btn btn-sm" style="padding: 0.3rem 0.5rem; font-size: 0.8rem; background: #fbbf24; color: white;" onclick="togglePostponeDaysRow(this, '${activity.activity_id}')" title="דחה ליום העסקים הבא">${APP_ICONS.SUN}</button>
                                                <button class="btn btn-sm" style="padding: 0.3rem 0.5rem; font-size: 0.8rem; background: #818cf8; color: white;" onclick="togglePostponeNextWeekDaysRow(this, '${activity.activity_id}')" title="דחה בשבוע">${APP_ICONS.CALENDAR}</button>
                                            ` : ''}
                                            ${activity.deals ? `<button class="btn btn-sm btn-primary" style="padding: 0.3rem 0.5rem; font-size: 0.8rem;" onclick="viewDealDetails('${activity.deal_id}')" title="צפה בעסקה">${APP_ICONS.BRIEFCASE}</button>` : ''}
                                            <button class="btn btn-sm btn-info btn-icon" onclick="viewActivityDetails('${activity.activity_id}')" title="צפה בפרטים">${APP_ICONS.EYE}</button>
                                            <button class="btn btn-sm btn-secondary btn-icon" onclick="editActivity('${activity.activity_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                                            <button class="btn btn-sm ${activity.completed ? 'btn-secondary' : 'btn-success'} btn-icon" 
                                                    onclick="toggleActivityCompletion('${activity.activity_id}', ${!activity.completed})" title="${activity.completed ? 'סמן כלא בוצע' : 'סמן כבוצע'}">
                                                ${activity.completed ? APP_ICONS.UNDO : APP_ICONS.CHECK_CIRCLE}
                                            </button>
                                            <button class="btn btn-sm btn-danger btn-icon" onclick="deleteActivity('${activity.activity_id}')" title="מחק">${APP_ICONS.TRASH}</button>
                                        </div>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            `;
            container.appendChild(table);
        } else {
            // Cards view
            const activitiesGrid = document.createElement('div');
            activitiesGrid.className = 'deals-grid';
            
            pagedActivities.forEach(activity => {
                const isSelected = selectedActivityIds.has(activity.activity_id);
                const card = document.createElement('div');
                card.className = `deal-card${isSelected ? ' activity-card-selected' : ''}`;
                card.id = `activity-card-${activity.activity_id}`;
                
                // Add completed styling
                if (activity.completed) {
                    card.style.opacity = '0.7';
                    card.style.background = 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)';
                }
                
                const icon = typeIcons[activity.activity_type] || APP_ICONS.NOTE;
                const createdDate = new Date(activity.created_at).toLocaleString('he-IL', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
                
                const activityDate = activity.activity_date 
                    ? new Date(activity.activity_date).toLocaleString('he-IL', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                    })
                    : null;
                
                // Get customer info
                let rowBusinessName = 'לא משויך';
                let rowCustomerId = null;
                let contactName = '';
                let phone = '';
                let email = '';
                let primaryContactId = null;
                
                if (activity.deals?.customers) {
                    const cust = activity.deals.customers;
                    rowBusinessName = cust.business_name || 'לא משויך';
                    rowCustomerId = cust.customer_id;
                    const displayContact = activity.contacts || activity.deals?.contacts || cust.primary_contact || cust || {};
                    contactName = displayContact.contact_name || cust.contact_name || '';
                    phone = displayContact.phone || cust.phone || '';
                    email = displayContact.email || cust.email || '';
                    primaryContactId = activity.contact_id || activity.deals?.contact_id || cust.primary_contact_id;
                } else if (activity.customers) {
                    const cust = activity.customers;
                    rowBusinessName = cust.business_name || 'לא משויך';
                    rowCustomerId = cust.customer_id;
                    const displayContact = activity.contacts || cust.primary_contact || cust || {};
                    contactName = displayContact.contact_name || cust.contact_name || '';
                    phone = displayContact.phone || cust.phone || '';
                    email = displayContact.email || cust.email || '';
                    primaryContactId = activity.contact_id || cust.primary_contact_id;
                } else if (activity.contacts) {
                    // No customer, but has contact
                    contactName = activity.contacts.contact_name;
                    phone = activity.contacts.phone || '';
                    email = activity.contacts.email || '';
                    primaryContactId = activity.contact_id;
                    rowBusinessName = contactName; // Priority
                }
                
                const contactDisplay = (primaryContactId && contactName)
                    ? `<a href="javascript:void(0)" onclick="viewContactDetails('${primaryContactId}')" style="font-weight: 500; color: inherit; text-decoration: underline;">${contactName !== '-' && contactName !== 'לא משויך' ? `<span class="sensitive-data">${contactName}</span>` : contactName}</a>`
                    : (contactName !== '-' && contactName !== 'לא משויך' ? `<span class="sensitive-data">${contactName}</span>` : contactName);
                
                // Format phone for WhatsApp
                let whatsappLink = '';
                if (phone && isMobileNumber(phone)) {
                    let cleanPhone = phone.replace(/\D/g, '');
                    if (cleanPhone.startsWith('0')) cleanPhone = '972' + cleanPhone.substring(1);
                    whatsappLink = `https://wa.me/${cleanPhone}`;
                }

                const activityDateObj = new Date(activity.activity_date);
                const now = new Date();
                const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                const activityDay = new Date(activityDateObj.getFullYear(), activityDateObj.getMonth(), activityDateObj.getDate());
                const canPostpone = !activity.completed;
                
                card.innerHTML = `
                    <div class="deal-card-header" style="padding: 0.5rem 0.75rem;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; flex: 1;">
                            <input type="checkbox" class="activity-select-checkbox" value="${activity.activity_id}" ${isSelected ? 'checked' : ''} onchange="toggleActivitySelection('${activity.activity_id}', this.checked, event)" onclick="event.stopPropagation();" style="width: 18px; height: 18px; cursor: pointer; accent-color: var(--primary-color);" title="סמן פעילות">
                            <span style="font-size: 1rem;">${icon}</span>
                            <span style="font-weight: 600; font-size: 0.9rem;">${activity.activity_type}</span>
                            ${activity.completed 
                                ? `<span class="badge badge-won" style="font-size: 0.65rem; padding: 2px 6px;">בוצע</span>`
                                : `<span class="badge badge-pending" style="font-size: 0.65rem; padding: 2px 6px;">ממתין</span>`}
                        </div>
                        <div style="display: flex; gap: 0.25rem; align-items: center;">
                            <button class="btn btn-sm ${activity.completed ? 'btn-secondary' : 'btn-success'}" 
                                    style="padding: 0.2rem 0.4rem; font-size: 0.7rem; width: 60px;"
                                    onclick="toggleActivityCompletion('${activity.activity_id}', ${!activity.completed})" title="${activity.completed ? 'סמן כלא בוצע' : 'סמן כבוצע'}">
                                ${activity.completed ? 'בטל' : '✓ בוצע'}
                            </button>
                            <button class="btn btn-sm btn-info" style="padding: 0.2rem 0.4rem; font-size: 0.7rem;" onclick="viewActivityDetails('${activity.activity_id}')" title="צפה בפרטים">${APP_ICONS.EYE}</button>
                            <button class="btn btn-sm btn-secondary" style="padding: 0.2rem 0.4rem; font-size: 0.7rem;" onclick="editActivity('${activity.activity_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                            ${canPostpone ? `
                                <button class="btn btn-sm" style="padding: 0.2rem 0.4rem; font-size: 0.7rem; background: #fbbf24; color: white;" onclick="togglePostponeDaysRow(this, '${activity.activity_id}')" title="דחה ליום העסקים הבא">${APP_ICONS.SUN}</button>
                                <button class="btn btn-sm" style="padding: 0.2rem 0.4rem; font-size: 0.7rem; background: #818cf8; color: white;" onclick="togglePostponeNextWeekDaysRow(this, '${activity.activity_id}')" title="דחה בשבוע">${APP_ICONS.CALENDAR}</button>
                            ` : ''}
                            ${activity.deals ? `<button class="btn btn-sm btn-primary" style="padding: 0.2rem 0.4rem; font-size: 0.7rem;" onclick="viewDealDetails('${activity.deal_id}')" title="צפה בעסקה">${APP_ICONS.BRIEFCASE}</button>` : ''}
                            <button class="btn btn-sm btn-danger" style="padding: 0.2rem 0.4rem; font-size: 0.7rem;" onclick="deleteActivity('${activity.activity_id}')" title="מחק">${APP_ICONS.TRASH}</button>
                        </div>
                    </div>
                    <div class="deal-card-body" style="padding: 0.5rem 0.75rem; font-size: 0.85rem;">
                        <div style="margin-bottom: 0.4rem; white-space: pre-wrap; ${activity.completed ? 'text-decoration: line-through; opacity: 0.7;' : ''}"><strong>תיאור:</strong> ${activity.description ? `<span class="sensitive-data">${formatActivityText(activity.description)}</span>` : '-'}</div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.25rem 1rem; font-size: 0.8rem; color: var(--text-secondary);">
                            ${activityDate ? `<div><strong>תאריך:</strong> <span style="color: var(--primary-color);">${activityDate}</span></div>` : ''}
                            <div><strong>לקוח:</strong> ${rowCustomerId 
                                ? `<a href="javascript:void(0)" onclick="viewCustomerDetails('${rowCustomerId}')" style="color: inherit; text-decoration: underline;">${rowBusinessName !== 'לא משויך' ? `<span class="sensitive-data">${rowBusinessName}</span>` : rowBusinessName}</a>`
                                : (primaryContactId && rowBusinessName === contactName
                                    ? `<a href="javascript:void(0)" onclick="viewContactDetails('${primaryContactId}')" style="color: inherit; text-decoration: underline;">${rowBusinessName !== '-' ? `<span class="sensitive-data">${rowBusinessName}</span>` : '-'}</a>`
                                    : (rowBusinessName !== 'לא משויך' && rowBusinessName !== '-' ? `<span class="sensitive-data">${rowBusinessName}</span>` : rowBusinessName))}</div>
                            ${contactName && rowBusinessName !== contactName ? `<div><strong>איש קשר:</strong> ${contactDisplay}</div>` : ''}
                            ${activity.deal_id ? `<div><strong>עסקה:</strong> <a href="javascript:void(0)" onclick="viewDealDetails('${activity.deal_id}')" class="deal-link clickable-text" style="color: var(--primary-color); padding: 1px 4px; font-size: 0.75rem;">${APP_ICONS.BRIEFCASE} עסקה מקושרת</a></div>` : ''}
                            ${email ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <strong>מייל:</strong> 
                                    <a href="mailto:${email}" style="color: var(--primary-color); direction: ltr; text-align: right; display: inline-block;"><span class="sensitive-data">${email}</span></a>
                                    <img src="images/copy.png" alt="Copy" style="cursor: pointer; width: 14px; height: 14px;" data-copy="${email}" onclick="copyToClipboard(this.dataset.copy)" title="העתק אימייל">
                                </div>
                            ` : ''}
                            ${phone ? `
                                <div style="display: flex; align-items: center; gap: 0.5rem;">
                                    <strong>טלפון:</strong> 
                                    <a href="tel:${phone}" style="color: var(--text-primary); text-decoration: none;"><span class="sensitive-data">${phone}</span></a>
                                    ${whatsappLink ? `<a href="${whatsappLink}" target="_blank" title="שלח הודעה בווטסאפ"><img src="images/whatsapp.png" alt="WhatsApp" style="width: 20px; height: 20px; vertical-align: middle;"></a>` : ''}
                                </div>
                            ` : ''}
                            <div><strong>משויך ל:</strong> ${activity.assigned_to || activity.created_by || 'מערכת'}</div>
                            ${activity.assigned_to && activity.created_by && activity.assigned_to !== activity.created_by ? `<div style="font-size: 0.75rem; color: var(--text-tertiary);">נוצר ע"י: ${activity.created_by}</div>` : ''}
                            ${activity.completed && activity.completed_at ? `<div><strong>בוצע:</strong> <span style="color: var(--success-color); display: flex; align-items: center; gap: 4px;">${APP_ICONS.CALENDAR} ${formatDateWithDay(activity.completed_at, { day: '2-digit', month: '2-digit' })} • ${new Date(activity.completed_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}</span></div>` : ''}
                        </div>
                        <div style="font-size: 0.7rem; color: var(--text-tertiary); margin-top: 0.3rem;">נוצר: ${createdDate}</div>
                    </div>
                `;
                
                activitiesGrid.appendChild(card);
            });
            
            container.appendChild(activitiesGrid);
        }

        container.innerHTML += renderPagination(filteredActivities.length, page, 'activities');
        if (typeof updateActivitiesBulkToolbar === 'function') updateActivitiesBulkToolbar();
        
    } catch (error) {
        console.error('❌ Error loading activities:', error);
        container.innerHTML = `
            <div class="alert alert-error">
                שגיאה בטעינת פעילויות: ${error.message}
            </div>
        `;
        if (typeof updateActivitiesBulkToolbar === 'function') updateActivitiesBulkToolbar();
    }
}

// ============================================
// Activities Bulk Operations & Selection
// ============================================

function updateActivitiesBulkToolbar() {
    const toolbar = document.getElementById('activities-bulk-toolbar');
    const countEl = document.getElementById('activities-selected-count');
    const masterCheckbox = document.getElementById('activities-master-checkbox');
    const tableHeaderCheckbox = document.getElementById('activity-select-all-header');
    
    const count = selectedActivityIds.size;
    if (countEl) countEl.textContent = count;
    
    // Check current page selection state
    const allPageSelected = currentDisplayedActivityIds.length > 0 && 
        currentDisplayedActivityIds.every(id => selectedActivityIds.has(id));
    const somePageSelected = currentDisplayedActivityIds.length > 0 && 
        currentDisplayedActivityIds.some(id => selectedActivityIds.has(id));
        
    [masterCheckbox, tableHeaderCheckbox].forEach(cb => {
        if (!cb) return;
        cb.checked = allPageSelected;
        cb.indeterminate = !allPageSelected && somePageSelected;
    });
    
    if (toolbar) {
        if (count > 0) {
            toolbar.style.display = 'flex';
        } else {
            toolbar.style.display = 'none';
        }
    }
}

function toggleActivitySelection(activityId, isChecked, event) {
    if (event) event.stopPropagation();
    
    if (isChecked) {
        selectedActivityIds.add(activityId);
    } else {
        selectedActivityIds.delete(activityId);
    }
    
    // Update visual highlighting on row/card
    const row = document.getElementById(`activity-row-${activityId}`);
    if (row) {
        if (isChecked) row.classList.add('activity-row-selected');
        else row.classList.remove('activity-row-selected');
    }
    
    const card = document.getElementById(`activity-card-${activityId}`);
    if (card) {
        if (isChecked) card.classList.add('activity-card-selected');
        else card.classList.remove('activity-card-selected');
    }
    
    updateActivitiesBulkToolbar();
}

function toggleSelectAllActivities(checked) {
    if (currentDisplayedActivityIds.length === 0) return;
    
    currentDisplayedActivityIds.forEach(id => {
        if (checked) {
            selectedActivityIds.add(id);
        } else {
            selectedActivityIds.delete(id);
        }
        
        // Update checkboxes
        document.querySelectorAll(`.activity-select-checkbox[value="${id}"]`).forEach(cb => {
            cb.checked = checked;
        });
        
        // Update styling
        const row = document.getElementById(`activity-row-${id}`);
        if (row) {
            if (checked) row.classList.add('activity-row-selected');
            else row.classList.remove('activity-row-selected');
        }
        const card = document.getElementById(`activity-card-${id}`);
        if (card) {
            if (checked) card.classList.add('activity-card-selected');
            else card.classList.remove('activity-card-selected');
        }
    });
    
    updateActivitiesBulkToolbar();
}

function clearSelectedActivities() {
    selectedActivityIds.clear();
    
    document.querySelectorAll('.activity-select-checkbox').forEach(cb => {
        cb.checked = false;
    });
    document.querySelectorAll('.activity-row-selected').forEach(el => {
        el.classList.remove('activity-row-selected');
    });
    document.querySelectorAll('.activity-card-selected').forEach(el => {
        el.classList.remove('activity-card-selected');
    });
    
    updateActivitiesBulkToolbar();
}

async function bulkCompleteActivities() {
    if (selectedActivityIds.size === 0) {
        showAlert('נא לסמן פעילות אחת לפחות', 'info');
        return;
    }
    
    const count = selectedActivityIds.size;
    const result = await Swal.fire({
        title: `השלמת ${count} פעילויות`,
        text: `האם ברצונך לסמן ${count} פעילויות שנבחרו כהושלמו?`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#10b981',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'כן, סמן כבוצע',
        cancelButtonText: 'ביטול',
        reverseButtons: true
    });
    
    if (!result.isConfirmed) return;
    
    try {
        Swal.fire({
            title: 'מעדכן פעילויות...',
            text: 'אנא המתן',
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading()
        });
        
        const nowIso = new Date().toISOString();
        const { error } = await supabaseClient
            .from('activities')
            .update({
                completed: true,
                completed_at: nowIso
            })
            .in('activity_id', Array.from(selectedActivityIds));
            
        if (error) throw error;
        
        logAction('update', 'activity', 'bulk', `השלמת ${count} פעילויות`, `סימון ${count} פעילויות נבחרות כהושלמו`);
        
        Swal.close();
        showAlert(`${count} פעילויות סומנו כבוצעו בהצלחה!`, 'success');
        
        selectedActivityIds.clear();
        await loadActivities(true);
        if (typeof loadThisWeek === 'function') loadThisWeek();
    } catch (err) {
        console.error('❌ Error in bulk complete activities:', err);
        Swal.close();
        showAlert('שגיאה בסימון הפעילויות: ' + err.message, 'error');
    }
}

async function bulkDeleteActivities() {
    if (selectedActivityIds.size === 0) {
        showAlert('נא לסמן פעילות אחת לפחות', 'info');
        return;
    }
    
    const count = selectedActivityIds.size;
    const result = await Swal.fire({
        title: `מחיקת ${count} פעילויות`,
        text: `האם אתה בטוח שברצונך למחוק ${count} פעילויות שנבחרו? פעולה זו אינה ניתנת לביטול!`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'כן, מחק פעילויות',
        cancelButtonText: 'ביטול',
        reverseButtons: true
    });
    
    if (!result.isConfirmed) return;
    
    try {
        Swal.fire({
            title: 'מוחק פעילויות...',
            text: 'אנא המתן',
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading()
        });
        
        const { error } = await supabaseClient
            .from('activities')
            .delete()
            .in('activity_id', Array.from(selectedActivityIds));
            
        if (error) throw error;
        
        logAction('delete', 'activity', 'bulk', `מחיקת ${count} פעילויות`, `מחיקת ${count} פעילויות נבחרות מהמערכת`);
        
        Swal.close();
        showAlert(`${count} פעילויות נמחקו בהצלחה`, 'success');
        
        selectedActivityIds.clear();
        await loadActivities(true);
        if (typeof loadThisWeek === 'function') loadThisWeek();
    } catch (err) {
        console.error('❌ Error in bulk delete activities:', err);
        Swal.close();
        showAlert('שגיאה במחיקת הפעילויות: ' + err.message, 'error');
    }
}

async function bulkPostponeActivitiesPrompt() {
    if (selectedActivityIds.size === 0) {
        showAlert('נא לסמן פעילות אחת לפחות', 'info');
        return;
    }
    
    const count = selectedActivityIds.size;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    // Calculate Next Business Day
    const dayOfWeek = today.getDay();
    let addDays = 1;
    if (dayOfWeek === 4) addDays = 3; // Thu -> Sun
    else if (dayOfWeek === 5) addDays = 2; // Fri -> Sun
    else if (dayOfWeek === 6) addDays = 1; // Sat -> Sun
    const nextBizDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + addDays);
    const nextBizDateStr = `${nextBizDate.getFullYear()}-${String(nextBizDate.getMonth() + 1).padStart(2, '0')}-${String(nextBizDate.getDate()).padStart(2, '0')}`;
    const nextBizDayName = nextBizDate.toLocaleDateString('he-IL', { weekday: 'long' });
    const nextBizFormatted = `${nextBizDate.getDate()}/${nextBizDate.getMonth() + 1}`;
    
    // Calculate Days of Next Week (Sunday to Thursday)
    const daysToNextSunday = 7 - dayOfWeek;
    const nextSunday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + daysToNextSunday);
    const nextWeekDayNames = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי'];
    const nextWeekDays = [];
    for (let i = 0; i < 5; i++) {
        const d = new Date(nextSunday.getFullYear(), nextSunday.getMonth(), nextSunday.getDate() + i);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const dayNum = String(d.getDate()).padStart(2, '0');
        nextWeekDays.push({
            name: nextWeekDayNames[i],
            date: d,
            dateStr: `${y}-${m}-${dayNum}`,
            formatted: `${d.getDate()}/${d.getMonth() + 1}`
        });
    }

    // Default selection: next business day
    let selectedDateStr = nextBizDateStr;
    let calYear = nextBizDate.getFullYear();
    let calMonth = nextBizDate.getMonth(); // 0-indexed
    
    const hebrewMonths = [
        'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
        'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'
    ];
    
    function formatSelectedLabel(dateStr) {
        const [y, m, d] = dateStr.split('-').map(Number);
        const dateObj = new Date(y, m - 1, d);
        return dateObj.toLocaleDateString('he-IL', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
    
    const chipsHtml = nextWeekDays.map(day => `
        <button type="button" class="next-week-day-chip ${day.dateStr === selectedDateStr ? 'active' : ''}" data-date="${day.dateStr}">
            <span class="chip-day">${day.name}</span>
            <span class="chip-date">${day.formatted}</span>
        </button>
    `).join('');
    
    const result = await Swal.fire({
        title: count === 1 ? 'דחיית פעילות נבחרת' : `דחיית ${count} פעילויות נבחרות`,
        width: '500px',
        html: `
            <div class="postpone-modal-content">
                <!-- Section 1: Quick Next Business Day -->
                <div>
                    <div class="postpone-section-title">
                        <span>☀️</span> יום העסקים הבא
                    </div>
                    <button type="button" class="next-business-day-btn ${nextBizDateStr === selectedDateStr ? 'active' : ''}" id="btn-quick-next-biz" data-date="${nextBizDateStr}">
                        <span style="font-size: 1.3rem;">☀️</span>
                        <div style="flex: 1; text-align: right;">
                            <div style="font-weight: 700; font-size: 0.95rem;">${nextBizDayName} (${nextBizFormatted})</div>
                            <div class="next-biz-sub" style="font-size: 0.78rem; color: #b45309;">המועד המהיר הקרוב ביותר</div>
                        </div>
                        <span style="font-size: 0.8rem; font-weight: 600;">בחר ❯</span>
                    </button>
                </div>
                
                <!-- Section 2: Choose day of Next Week -->
                <div>
                    <div class="postpone-section-title">
                        <span>📅</span> בחר יום בשבוע הבא
                    </div>
                    <div class="next-week-chips-grid">
                        ${chipsHtml}
                    </div>
                </div>
                
                <!-- Section 3: Interactive Custom Calendar -->
                <div>
                    <div class="postpone-section-title">
                        <span>🗓️</span> בחירת תאריך ספציפי בלוח שנה
                    </div>
                    <div class="crm-calendar-widget">
                        <div class="crm-cal-header">
                            <div class="crm-cal-title" id="crm-cal-title-label"></div>
                            <div class="crm-cal-nav">
                                <button type="button" class="crm-cal-today-btn" id="crm-cal-btn-today" title="קפוץ להיום">היום</button>
                                <button type="button" class="crm-cal-nav-btn" id="crm-cal-btn-prev" title="חודש קודם">›</button>
                                <button type="button" class="crm-cal-nav-btn" id="crm-cal-btn-next" title="חודש הבא">‹</button>
                            </div>
                        </div>
                        <div class="crm-cal-weekdays">
                            <div>א׳</div>
                            <div>ב׳</div>
                            <div>ג׳</div>
                            <div>ד׳</div>
                            <div>ה׳</div>
                            <div>ו׳</div>
                            <div>ש׳</div>
                        </div>
                        <div class="crm-cal-grid" id="crm-cal-grid"></div>
                    </div>
                </div>
                
                <!-- Section 4: Selection Confirmation Banner -->
                <div class="postpone-selected-banner">
                    <div>
                        <span style="opacity: 0.85;">מועד יעד שנבחר: </span>
                        <strong id="crm-cal-selected-display">${formatSelectedLabel(selectedDateStr)}</strong>
                    </div>
                    <span style="font-size: 1.1rem;">✓</span>
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonColor: '#f59e0b',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'דחה פעילויות לתאריך זה',
        cancelButtonText: 'ביטול',
        reverseButtons: true,
        didOpen: (popup) => {
            const gridEl = popup.querySelector('#crm-cal-grid');
            const titleEl = popup.querySelector('#crm-cal-title-label');
            const displayEl = popup.querySelector('#crm-cal-selected-display');
            const prevBtn = popup.querySelector('#crm-cal-btn-prev');
            const nextBtn = popup.querySelector('#crm-cal-btn-next');
            const todayBtn = popup.querySelector('#crm-cal-btn-today');
            const nextBizBtn = popup.querySelector('#btn-quick-next-biz');
            const nextWeekChips = popup.querySelectorAll('.next-week-day-chip');
            
            function renderCalendar() {
                titleEl.textContent = `${hebrewMonths[calMonth]} ${calYear}`;
                
                // Disable prev button if viewing current or past month
                const isCurrentMonthOrPast = (calYear < today.getFullYear()) || 
                    (calYear === today.getFullYear() && calMonth <= today.getMonth());
                prevBtn.disabled = isCurrentMonthOrPast;
                
                // Calculate month details
                const firstDayIndex = new Date(calYear, calMonth, 1).getDay(); // 0 = Sun
                const totalDaysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
                const totalDaysInPrevMonth = new Date(calYear, calMonth, 0).getDate();
                
                let cellsHtml = '';
                
                // Previous month padding cells
                for (let p = firstDayIndex - 1; p >= 0; p--) {
                    const prevDateNum = totalDaysInPrevMonth - p;
                    cellsHtml += `<div class="crm-cal-day crm-cal-other-month crm-cal-disabled">${prevDateNum}</div>`;
                }
                
                // Current month days
                for (let d = 1; d <= totalDaysInMonth; d++) {
                    const dateObj = new Date(calYear, calMonth, d);
                    const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                    const isPast = dateObj < today;
                    const isToday = dateObj.getTime() === today.getTime();
                    const isWeekend = dateObj.getDay() === 5 || dateObj.getDay() === 6; // Fri / Sat
                    const isSelected = (dateStr === selectedDateStr);
                    
                    let classNames = ['crm-cal-day'];
                    if (isPast) classNames.push('crm-cal-disabled');
                    if (isToday) classNames.push('crm-cal-today');
                    if (isWeekend) classNames.push('crm-cal-weekend');
                    if (isSelected) classNames.push('crm-cal-selected');
                    
                    cellsHtml += `
                        <div class="${classNames.join(' ')}" data-date="${dateStr}">
                            ${d}
                        </div>
                    `;
                }
                
                // Next month padding cells to complete final row
                const totalRendered = firstDayIndex + totalDaysInMonth;
                const nextMonthPadding = (7 - (totalRendered % 7)) % 7;
                for (let n = 1; n <= nextMonthPadding; n++) {
                    cellsHtml += `<div class="crm-cal-day crm-cal-other-month crm-cal-disabled">${n}</div>`;
                }
                
                gridEl.innerHTML = cellsHtml;
                
                // Attach click handlers to active days
                gridEl.querySelectorAll('.crm-cal-day:not(.crm-cal-disabled)').forEach(dayEl => {
                    dayEl.addEventListener('click', () => {
                        const dateVal = dayEl.getAttribute('data-date');
                        if (dateVal) selectDate(dateVal);
                    });
                });
            }
            
            function selectDate(dateVal) {
                selectedDateStr = dateVal;
                displayEl.textContent = formatSelectedLabel(dateVal);
                
                // Sync next business day button
                if (nextBizBtn) {
                    if (dateVal === nextBizDateStr) nextBizBtn.classList.add('active');
                    else nextBizBtn.classList.remove('active');
                }
                
                // Sync next week chips
                nextWeekChips.forEach(chip => {
                    if (chip.getAttribute('data-date') === dateVal) {
                        chip.classList.add('active');
                    } else {
                        chip.classList.remove('active');
                    }
                });
                
                // Sync calendar month if date is in different month
                const [y, m] = dateVal.split('-').map(Number);
                if (calYear !== y || calMonth !== m - 1) {
                    calYear = y;
                    calMonth = m - 1;
                }
                
                renderCalendar();
            }
            
            // Event listeners
            if (nextBizBtn) {
                nextBizBtn.addEventListener('click', () => {
                    selectDate(nextBizDateStr);
                });
            }
            
            nextWeekChips.forEach(chip => {
                chip.addEventListener('click', () => {
                    const dateVal = chip.getAttribute('data-date');
                    if (dateVal) selectDate(dateVal);
                });
            });
            
            prevBtn.addEventListener('click', () => {
                if (calMonth === 0) {
                    calMonth = 11;
                    calYear--;
                } else {
                    calMonth--;
                }
                renderCalendar();
            });
            
            nextBtn.addEventListener('click', () => {
                if (calMonth === 11) {
                    calMonth = 0;
                    calYear++;
                } else {
                    calMonth++;
                }
                renderCalendar();
            });
            
            todayBtn.addEventListener('click', () => {
                calYear = today.getFullYear();
                calMonth = today.getMonth();
                selectDate(nextBizDateStr);
            });
            
            // Initial render
            renderCalendar();
        },
        preConfirm: () => {
            if (!selectedDateStr) {
                Swal.showValidationMessage('נא לבחור תאריך יעד');
                return false;
            }
            return selectedDateStr;
        }
    });
    
    if (!result.isConfirmed || !result.value) return;
    
    await executeBulkPostpone(result.value);
}

async function executeBulkPostpone(targetDateStr) {
    try {
        Swal.fire({
            title: 'מעדכן תאריכי פעילויות...',
            text: 'אנא המתן',
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading()
        });
        
        const count = selectedActivityIds.size;
        const [y, m, d] = targetDateStr.split('-').map(Number);
        
        // Fetch existing activity details to preserve original hours & minutes and for detailed audit logging
        const { data: activities, error: fetchErr } = await supabaseClient
            .from('activities')
            .select('activity_id, activity_date, activity_type, description, customers(business_name), deals(customers(business_name))')
            .in('activity_id', Array.from(selectedActivityIds));
            
        if (fetchErr) throw fetchErr;
        
        const updatePromises = (activities || []).map(act => {
            const origDate = act.activity_date ? new Date(act.activity_date) : null;
            const newDate = new Date(y, m - 1, d);
            if (origDate && !isNaN(origDate.getTime())) {
                newDate.setHours(origDate.getHours(), origDate.getMinutes(), 0, 0);
            } else {
                newDate.setHours(9, 0, 0, 0);
            }
            
            return supabaseClient
                .from('activities')
                .update({
                    activity_date: newDate.toISOString(),
                    completed: false,
                    completed_at: null
                })
                .eq('activity_id', act.activity_id);
        });
        
        const results = await Promise.all(updatePromises);
        const hasError = results.find(r => r.error);
        if (hasError) throw hasError.error;
        
        const targetDateObj = new Date(y, m - 1, d);
        const formattedDate = targetDateObj.toLocaleDateString('he-IL', { weekday: 'long', day: 'numeric', month: 'long' });
        
        // Log individual date changes for the audit log
        for (const act of (activities || [])) {
            const origDate = act.activity_date ? new Date(act.activity_date) : null;
            const newDate = new Date(y, m - 1, d);
            if (origDate && !isNaN(origDate.getTime())) {
                newDate.setHours(origDate.getHours(), origDate.getMinutes(), 0, 0);
            } else {
                newDate.setHours(9, 0, 0, 0);
            }

            const customerName = act.customers?.business_name || act.deals?.customers?.business_name || '';
            const actType = act.activity_type || 'פעילות';
            const descriptiveName = `${actType}${customerName ? ` - ${customerName}` : ''}`;
            const desc = act.description ? ` ("${act.description}")` : '';

            const origDateStr = origDate 
                ? origDate.toLocaleDateString('he-IL', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })
                : 'ללא תאריך';
            const newDateFormatted = newDate.toLocaleDateString('he-IL', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });

            const logContent = customerName
                ? `דחיית פעילות${desc} עבור הלקוח ${customerName} ל-${newDateFormatted}`
                : `דחיית פעילות${desc} ל-${newDateFormatted}`;

            logAction(
                'update',
                'activity',
                act.activity_id,
                descriptiveName,
                logContent,
                { activity_date: origDate ? origDate.toISOString() : null },
                { activity_date: newDate.toISOString() }
            );
        }
        
        Swal.close();
        showAlert(`${count} פעילויות נדחו בהצלחה ל-${formattedDate}`, 'success');
        
        selectedActivityIds.clear();
        await loadActivities(true);
        if (typeof loadThisWeek === 'function') loadThisWeek();
    } catch (err) {
        console.error('❌ Error executing bulk postpone:', err);
        Swal.close();
        showAlert('שגיאה בדחיית הפעילויות: ' + err.message, 'error');
    }
}

// Toggle activity completion status
async function toggleActivityCompletion(activityId, completed, dealId = null) {
    try {
        const updateData = {
            completed: completed,
            completed_at: completed ? new Date().toISOString() : null
        };
        
        const { error } = await supabaseClient
            .from('activities')
            .update(updateData)
            .eq('activity_id', activityId);
        
        if (error) throw error;
        
        // Fetch activity for descriptive logging
        const { data: activity } = await supabaseClient
            .from('activities')
            .select('*, customers(business_name)')
            .eq('activity_id', activityId)
            .single();

        const customerName = activity?.customers?.business_name || 'לקוח';
        const activityType = activity?.activity_type || 'פעילות';
        const descriptiveName = `${activityType} - ${customerName}`;
        
        logAction('update', 'activity', activityId, descriptiveName, 
            completed ? `סימון פעילות כבוצעה: ${activity.description}` : `החזרת פעילות למצב פתוח: ${activity.description}`, 
            { completed: !completed }, 
            { completed: completed }
        );
        
        showAlert(completed ? 'הפעילות סומנה כבוצעה!' : 'הפעילות הוחזרה למצב פתוח', 'success');
        
        // Refresh appropriate views
        if (dealId && dealId !== 'undefined') {
            loadDealNotes(dealId);
        }
        
        if (typeof loadActivities === 'function') loadActivities(true);
        if (typeof loadThisWeek === 'function') loadThisWeek();
        refreshOpenCustomerHistory();
        
    } catch (error) {
        console.error('❌ Error toggling activity completion:', error);
        showAlert('שגיאה בעדכון הפעילות: ' + error.message, 'error');
    }
}

async function toggleActivityCompletionFromDetails(activityId, completed) {
    try {
        await toggleActivityCompletion(activityId, completed);
        // Re-open details to refresh
        viewActivityDetails(activityId);
    } catch (error) {
        console.error('❌ Error toggling activity from details:', error);
    }
}

// ============================================
// PDF Quote Generation
// ============================================

async function generateQuotePDF(specificDealId = null) {
    const dealId = specificDealId || document.getElementById('deal-modal').dataset.currentDealId;
    
    if (!dealId) {
        showAlert('לא נמצאה עסקה פעילה', 'error');
        return;
    }
    
    try {
        showAlert('מייצר הצעת מחיר...', 'info');
        
        // Fetch full deal data
        const { data: deal, error: dealError } = await supabaseClient
            .from('deals')
            .select(`
                *,
                contacts (
                    contact_name,
                    phone,
                    email
                ),
                customers (
                    business_name,
                    contact_name,
                    phone,
                    email,
                    city,
                    primary_contact_id,
                    primary_contact:contacts!customers_primary_contact_id_fkey (
                        contact_name,
                        phone,
                        email
                    )
                )
            `)
            .eq('deal_id', dealId)
            .single();
        
        if (dealError) throw dealError;
        
        // Fetch deal items
        const { data: items, error: itemsError } = await supabaseClient
            .from('deal_items')
            .select(`
                *,
                products (
                    product_name,
                    category
                )
            `)
            .eq('deal_id', dealId);
        
        if (itemsError) throw itemsError;
        
        // Create a hidden container for the quote
        const quoteContainer = document.createElement('div');
        quoteContainer.style.position = 'absolute';
        quoteContainer.style.left = '-9999px';
        quoteContainer.style.width = '900px';
        quoteContainer.style.background = 'white';
        quoteContainer.style.padding = '3rem';
        quoteContainer.style.fontFamily = "'Heebo', sans-serif";
        quoteContainer.style.direction = 'rtl';
        
        const quoteDate = new Date().toLocaleDateString('he-IL');
        const quoteNumber = `Q-${new Date().getFullYear()}-${deal.deal_id.substring(0, 6)}`;
        
        // Get payment terms for this deal
        const paymentTerms = deal.payment_terms || 'שוטף + 120';
        
        // Build the quote HTML with page-break-inside:// This tool call is just for inspection, I will not replace yet.
// I will split this into two steps: View, then Replace.
// But I need to proceed efficiently.
// I'll read the function `renderGlobalSearchResults` first.s
        quoteContainer.innerHTML = `
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700&display=swap');
                
                /* Prevent page breaks inside sections */
                .quote-section {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }
                
                /* Keep table rows together */
                .quote-table tr {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }
                
                /* Keep summary section together */
                .quote-summary {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }
                
                /* Keep terms together */
                .quote-terms {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }
                
                /* Keep footer together */
                .quote-footer {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }
                
                @media print {
                    .quote-section, .quote-summary, .quote-terms, .quote-footer {
                        page-break-inside: avoid !important;
                        break-inside: avoid !important;
                    }
                }
            </style>
            
            <!-- Header -->
            <div class="quote-section" style="display: flex; justify-content: space-between; align-items: start; border-bottom: 3px solid #2563eb; padding-bottom: 2rem; margin-bottom: 2rem;">
                <div>
                    <img src="images/logo.png" alt="אנפי ייבוא ושיווק" style="height: 80px; margin-bottom: 1rem;">
                    <p style="color: #64748b; margin: 0.25rem 0; display: flex; align-items: center; gap: 4px;">${APP_ICONS.LOCATION} תל אביב</p>
                    <p style="color: #64748b; margin: 0.25rem 0;">טלפון: 050-6946650</p>
                    <p style="color: #64748b; margin: 0.25rem 0;">✉️ אימייל: anfi@bezeqint.net</p>
                </div>
                
                <div style="text-align: left; direction: ltr;">
                    <h2 style="color: #2563eb; font-size: 1.5rem; margin-bottom: 0.5rem; font-weight: 600;">הצעת מחיר</h2>
                    <p style="color: #64748b; margin: 0.25rem 0;"><strong>תאריך:</strong> ${quoteDate}</p>
                    <p style="color: #64748b; margin: 0.25rem 0;"><strong>תוקף:</strong> 30 יום</p>
                </div>
            </div>
            
            <!-- Customer Information -->
            <div class="quote-section" style="background: #f8fafc; padding: 1.5rem; border-radius: 8px; margin-bottom: 2rem;">
                <h3 style="color: #1e293b; margin-bottom: 1rem; font-size: 1.2rem; font-weight: 600;">פרטי לקוח</h3>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
                    <p style="color: #475569; margin: 0.25rem 0;"><strong style="color: #1e293b;">שם העסק:</strong> ${deal.customers.business_name}</p>
                    ${(() => {
                        const displayContact = deal.contacts || deal.customers?.primary_contact || deal.customers || {};
                        const contactName = displayContact.contact_name || deal.customers?.contact_name || '-';
                        const contactPhone = displayContact.phone || deal.customers?.phone || '-';
                        return `
                            <p style="color: #475569; margin: 0.25rem 0;"><strong style="color: #1e293b;">איש קשר:</strong> ${contactName}</p>
                            <p style="color: #475569; margin: 0.25rem 0;"><strong style="color: #1e293b;">טלפון:</strong> ${contactPhone}</p>
                        `;
                    })()}
                    <p style="color: #475569; margin: 0.25rem 0;"><strong style="color: #1e293b;">כתובת:</strong> ${deal.customers.city || '-'}</p>
                </div>
            </div>
            
            <!-- Items Table -->
            <div class="quote-section">
                <table class="quote-table" style="width: 100%; border-collapse: collapse; margin-bottom: 2rem;">
                    <thead>
                        <tr style="background: #2563eb; color: white;">
                            <th style="padding: 1rem; text-align: right; font-weight: 600;">#</th>
                            <th style="padding: 1rem; text-align: right; font-weight: 600;">תיאור המוצר</th>
                            <th style="padding: 1rem; text-align: right; font-weight: 600;">כמות</th>
                            <th style="padding: 1rem; text-align: right; font-weight: 600;">מחיר יחידה (₪)</th>
                            <th style="padding: 1rem; text-align: right; font-weight: 600;">צבע</th>
                            <th style="padding: 1rem; text-align: right; font-weight: 600;">מידה</th>
                            <th style="padding: 1rem; text-align: right; font-weight: 600;">סה"כ</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.map((item, index) => `
                            <tr style="border-bottom: 1px solid #e2e8f0;">
                                <td style="padding: 1rem;">${index + 1}</td>
                                <td style="padding: 1rem;">
                                    <strong>${fixBiDi(item.products.product_name)}</strong>
                                    ${item.notes ? `<div style="margin-top: 6px; padding: 6px 10px; background: #fffbeb; border-right: 4px solid #facc15; border-radius: 4px; font-size: 0.82rem; color: #4b5563; line-height: 1.5;">${fixBiDi(item.notes)}</div>` : ''}
                                </td>
                                <td style="padding: 1rem;">${item.quantity}</td>
                                <td style="padding: 1rem;">₪${item.unit_price.toFixed(2)}${(item.products.product_name.includes('מברשת') || (item.products.category && item.products.category.includes('מברשות'))) ? ' <small>(לקרטון)</small>' : ''}</td>
                                <td style="padding: 1rem;">${fixBiDi(item.color) || '-'}</td>
                                <td style="padding: 1rem;">
                                    ${item.is_roll ? `${(item.quantity * 30).toFixed(0)} מ' (גליל)` : ''}
                                    ${item.is_carton ? `${(item.quantity * getBrushCartonMultiplier(item.products, item.size, item.is_fin_brush)).toFixed(0)} קרטונים` : ''}
                                    ${(!item.is_roll && !item.is_carton) ? (fixBiDi(item.size) || '-') : ''}
                                    ${item.is_fin_brush ? '<br><span style="color: #059669; font-size: 0.8rem; font-weight: 600;">מברשת סנפיר</span>' : ''}
                                    ${item.is_roll ? '<br><span style="color: #2563eb; font-size: 0.8rem; font-weight: 600;">גליל רשת (30 מ\')</span>' : ''}
                                    ${item.is_carton ? '<br><span style="color: #d97706; font-size: 0.8rem; font-weight: 600;">קרטון מברשות</span>' : ''}
                                </td>
                                <td style="padding: 1rem;">₪${item.total_price.toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            
            <!-- Summary -->
            <div class="quote-summary" style="margin-right: auto; width: 300px;">
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #e2e8f0;">
                    <span>סכום ביניים:</span>
                    <span>₪${(deal.total_amount || 0).toFixed(2)}</span>
                </div>
                ${deal.discount_percentage > 0 ? `
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #e2e8f0; color: #16a34a;">
                    <span>הנחה (${deal.discount_percentage}%):</span>
                    <span>-₪${(deal.discount_amount || 0).toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #e2e8f0;">
                    <span>סה"כ לאחר הנחה:</span>
                    <span>₪${(deal.final_amount || 0).toFixed(2)}</span>
                </div>
                ` : ''}
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #e2e8f0;">
                    <span>מע"מ (18%):</span>
                    <span>₪${((deal.final_amount || 0) * 0.18).toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-top: 2px solid #2563eb; border-bottom: 2px solid #2563eb; font-size: 1.25rem; font-weight: 700; color: #2563eb; margin-top: 0.5rem;">
                    <span>סה"כ לתשלום:</span>
                    <span>₪${((deal.final_amount || 0) * 1.18).toFixed(2)}</span>
                </div>
            </div>
            
            <!-- Terms and Conditions -->
            <div class="quote-terms" style="margin-top: 3rem; padding-top: 2rem; border-top: 2px solid #e2e8f0;">
                <h3 style="color: #1e293b; margin-bottom: 1rem; font-weight: 600;">תנאים והערות</h3>
                <ul style="list-style-position: inside; color: #475569; line-height: 1.8; margin-bottom: 1.5rem;">
                    <li>המחירים אינם כוללים מע"מ</li>
                    <li>תוקף ההצעה: 30 יום מתאריך ההנפקה</li>
                    <li>תנאי תשלום: ${paymentTerms}</li>
                    <li>משלוח: עד 7 ימי עסקים</li>
                    ${items.some(item => (item.products.category && item.products.category.includes('מברשות')) || item.products.product_name.includes('מברשת')) ? '<li>עבור מברשות המחיר הינו לקרטון אחד</li>' : ''}
                </ul>
                
                ${deal.notes ? `
                <div style="background: #f1f5f9; padding: 1rem; border-radius: 6px; border-right: 4px solid #64748b; color: #334155; font-size: 0.95rem;">
                    <div style="font-weight: 600; margin-bottom: 0.5rem;">הערות נוספות:</div>
                    <div dir="auto" style="white-space: pre-wrap;">${fixBiDi(deal.notes)}</div>
                </div>
                ` : ''}
            </div>
            
            <!-- Footer -->
            <div class="quote-footer" style="margin-top: 3rem; text-align: center; color: #94a3b8; font-size: 0.9rem;">
                <p>תודה על פנייתך! נשמח לעמוד לשירותך בכל שאלה.</p>
            </div>
        `;
        
        document.body.appendChild(quoteContainer);
        
        // Generate PDF using html2canvas and jsPDF
        const canvas = await html2canvas(quoteContainer, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });
        
        const imgData = canvas.toDataURL('image/png');
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        
        const imgWidth = 210; // A4 width in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
        
        // Save the PDF
        const dateObj = new Date(deal.created_at);
        const dealDay = String(dateObj.getDate()).padStart(2, '0');
        const dealMonth = String(dateObj.getMonth() + 1).padStart(2, '0');
        const dealYear = dateObj.getFullYear();
        const cleanDate = `${dealDay}${dealMonth}${dealYear}`;
        
        const fileName = `הצעת מחיר עבור ${deal.customers.business_name} ${cleanDate}.pdf`;
        
        // Save the file
        pdf.save(fileName);
        
        // Clean up
        document.body.removeChild(quoteContainer);
        
        showAlert('הצעת המחיר יוצאה בהצלחה!', 'success');
        
    } catch (error) {
        console.error('❌ Error generating PDF:', error);
        showAlert('שגיאה ביצירת הצעת מחיר: ' + error.message, 'error');
    }
}

async function sendDealWhatsApp(specificDealId = null, btnElement = null) {
    const dealId = specificDealId || document.getElementById('deal-modal').dataset.currentDealId;
    if (!dealId) {
        showAlert('לא נמצאה עסקה פעילה', 'error');
        return;
    }

    try {
        // Fetch deal and items
        const { data: deal, error: dealError } = await supabaseClient
            .from('deals')
            .select(`
                *, 
                customers(business_name, contact_name, phone),
                contacts(phone)
            `)
            .eq('deal_id', dealId)
            .single();

        if (dealError) throw dealError;

        // Encode and Open
        const rawPhone = (deal.contacts && deal.contacts.phone) ? deal.contacts.phone : (deal.customers ? deal.customers.phone : '');
        const phone = rawPhone ? rawPhone.replace(/\D/g, '').replace(/^0/, '972') : '';
        
        if (!phone) {
            if (btnElement) {
                const originalContent = btnElement.innerHTML;
                const originalWidth = btnElement.style.width;
                const originalColor = btnElement.style.color;
                const originalBg = btnElement.style.backgroundColor;
                const originalBorder = btnElement.style.borderColor;
                
                btnElement.innerHTML = 'חסר טלפון';
                btnElement.style.width = 'auto';
                btnElement.style.minWidth = '80px';
                btnElement.style.fontSize = '0.8rem';
                btnElement.style.background = '#ef4444';
                btnElement.style.color = '#ffffff';
                btnElement.style.borderColor = '#ef4444';
                btnElement.style.fontWeight = 'bold';
                
                setTimeout(() => {
                    btnElement.innerHTML = originalContent;
                    btnElement.style.width = originalWidth;
                    btnElement.style.minWidth = '';
                    btnElement.style.fontSize = '';
                    btnElement.style.backgroundColor = originalBg;
                    btnElement.style.borderColor = originalBorder;
                    btnElement.style.color = originalColor;
                    btnElement.style.fontWeight = '';
                }, 3000);
            } else {
                showAlert('לא קיים מספר טלפון לאיש הקשר', 'warning');
            }
            return;
        }

        const url = `https://wa.me/${phone}`;
        window.open(url, '_blank');

    } catch (err) {
        console.error('Error sending WhatsApp:', err);
        showAlert('שגיאה בשליחת הודעה', 'error');
    }
}

// ============================================
// Utility Functions
// ============================================

function resetForm() {
    document.getElementById('customer-select').value = '';
    const searchInput = document.getElementById('customer-search-input');
    if (searchInput) searchInput.value = '';
    document.getElementById('deal-status').value = 'זכייה';
    document.getElementById('deal-contact-select').value = '';
    const contactSearchInput = document.getElementById('deal-contact-search-input');
    if (contactSearchInput) contactSearchInput.value = '';
    document.getElementById('deal-notes').value = '';
    document.getElementById('discount-percentage').value = '0';
    
    dealItems = [];
    addDealItem(); // Add one default item
    // renderDealItems(); // Handled by addDealItem
    // updateEmptyState(); // Handled by addDealItem
    // calculateTotal(); // Handled by addDealItem -> renderDealItems
    
    // Clear edit mode
    delete document.getElementById('deals-tab').dataset.editDealId;
}

function showAlert(message, type = 'info') {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
    
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.style.whiteSpace = 'pre-line';
    
    let icon = '';
    if (type === 'success') icon = APP_ICONS.CHECK_CIRCLE;
    else if (type === 'error') icon = APP_ICONS.X_CIRCLE;
    else if (type === 'warning') icon = APP_ICONS.SUN;
    else icon = APP_ICONS.INFO;

    alertDiv.innerHTML = `<span style="display: flex; align-items: center; gap: 10px;">${icon} ${message}</span>`;
    
    toastContainer.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.style.opacity = '0';
        alertDiv.style.transform = 'translateY(-20px)';
        alertDiv.style.transition = 'all 0.3s ease-out';
        setTimeout(() => alertDiv.remove(), 300);
    }, 5000);
}

// ============================================
// Export for debugging
// ============================================

window.CRM = {
    products,
    customers,
    dealItems,
    supabaseClient,
    loadProducts,
    loadCustomers,
    saveDeal,
    resetForm
};

// ============================================
// Audit Log Functions
// ============================================

async function logAction(actionType, entityType, entityId, entityName, description, oldValue = null, newValue = null) {
    try {
        const performedBy = localStorage.getItem('crm_username') || 'משתמש מערכת';
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        const validEntityId = (entityId && typeof entityId === 'string' && uuidRegex.test(entityId)) ? entityId : null;
        
        const record = {
            action_type: actionType,
            entity_type: entityType,
            entity_id: validEntityId,
            entity_name: entityName,
            description: description,
            old_value: oldValue,
            new_value: newValue,
            performed_by: performedBy
        };

        const { error: insertErr } = await supabaseClient
            .from('audit_log')
            .insert(record);
            
        if (insertErr) {
            console.error('❌ Error inserting audit log record:', insertErr);
        }
            
        // Handle Email Notification
        const notifyEmail = localStorage.getItem('crm_notification_email');
        const notifyEnabled = localStorage.getItem('crm_notification_enabled') === 'true';
        const scriptUrl = localStorage.getItem('crm_notification_script_url');
        const myName = localStorage.getItem('crm_notification_myname') || '';

        console.log('--- Email Check ---');
        console.log('Enabled:', notifyEnabled);
        console.log('Recipient:', notifyEmail);
        console.log('PerformedBy:', performedBy);
        console.log('MyName (exclude):', myName);

        if (notifyEnabled && notifyEmail && scriptUrl && performedBy !== myName) {
            console.log('Triggering email send...');
            sendNotificationEmail(record, notifyEmail, scriptUrl);
        } else {
            console.log('Email skipped. Reason:', 
                !notifyEnabled ? 'Notifications disabled' :
                !notifyEmail ? 'Missing email' :
                !scriptUrl ? 'Missing script URL' :
                performedBy === myName ? 'Action by self (excluded)' : 'Generic skip');
        }
            
    } catch (error) {
        console.error('❌ Error logging action:', error);
    }
}

/**
 * Refreshes all active UI components (tabs and modals) 
 * to ensure data consistency after saving or deleting.
 */
async function refreshAllUI() {
    console.log('🔄 Refreshing UI components...');
    
    // 1. Refresh data in memory
    await Promise.all([
        loadCustomers(),
        loadContacts(),
        loadProducts()
    ]);

    // 2. Refresh active tab
    const activeTab = document.querySelector('.tab-content:not(.hidden)');
    if (activeTab) {
        if (activeTab.id === 'deals-tab' || activeTab.id === 'history-tab') {
             if (typeof loadDealsHistory === 'function') loadDealsHistory(true);
        }
        else if (activeTab.id === 'customers-tab') {
             if (typeof displayCustomers === 'function') displayCustomers();
        }
        else if (activeTab.id === 'contacts-tab') {
             if (typeof displayContacts === 'function') displayContacts();
        }
        else if (activeTab.id === 'products-tab') {
             if (typeof displayProducts === 'function') displayProducts();
        }
        else if (activeTab.id === 'activities-tab') {
             if (typeof loadActivities === 'function') loadActivities();
        }
        else if (activeTab.id === 'thisweek-tab') {
             if (typeof loadThisWeek === 'function') loadThisWeek();
        }
        else if (activeTab.id === 'suppliers-tab') {
             if (typeof loadSuppliers === 'function') loadSuppliers();
        }
        else if (activeTab.id === 'supplier-orders-tab') {
             if (typeof loadSupplierOrders === 'function') loadSupplierOrders();
        }
        else if (activeTab.id === 'auditlog-tab') {
             if (typeof loadAuditLog === 'function') loadAuditLog();
        }
        else if (activeTab.id === 'reports-tab') {
             if (typeof loadReports === 'function') loadReports();
        }
        else if (activeTab.id === 'search-tab') {
             const query = document.getElementById('global-search-input')?.value.trim();
             if (query && query.length >= 2) {
                 if (typeof performGlobalSearch === 'function') performGlobalSearch();
             }
        }
    }

    // 3. Refresh active modals that might depend on updated data
    const customerDetailsModal = document.getElementById('customer-details-modal');
    if (customerDetailsModal && customerDetailsModal.classList.contains('active')) {
        const cid = customerDetailsModal.dataset.currentCustomerId;
        if (cid) viewCustomerDetails(cid);
    }

    const customerModal = document.getElementById('customer-modal');
    if (customerModal && customerModal.classList.contains('active')) {
        const form = document.getElementById('customer-form');
        if (form && form.dataset.customerId) {
            if (typeof loadCustomerNotesHistory === 'function') {
                loadCustomerNotesHistory(form.dataset.customerId, 'customer-notes-history');
            }
        }
    }

    const contactDetailsModal = document.getElementById('contact-details-modal');
    if (contactDetailsModal && contactDetailsModal.classList.contains('active')) {
        const cid = contactDetailsModal.dataset.currentContactId;
        if (cid) viewContactDetails(cid);
    }

    const dealDetailsModal = document.getElementById('deal-details-modal');
    if (dealDetailsModal && dealDetailsModal.classList.contains('active')) {
        const did = dealDetailsModal.dataset.currentDealId;
        if (did) viewDealDetails(did);
    }
}

async function sendNotificationEmail(action, email, url) {
    try {
        // Translation Maps
        const actionTranslations = {
            'create': 'יצירת',
            'update': 'עדכון',
            'delete': 'מחיקת',
            'reschedule': 'שינוי מועד',
            'login': 'התחברות',
            'export': 'ייצוּא'
        };

        const entityTranslations = {
            'deal': 'עסקה',
            'customer': 'לקוח',
            'product': 'מוצר',
            'activity': 'פעילות',
            'supplier': 'ספק',
            'supplier_order': 'הזמנת רכש',
            'contact': 'איש קשר',
            'color': 'צבע',
            'note': 'הערה',
            'setting': 'הגדרות'
        };

        const fieldTranslations = {
            'business_name': 'שם העסק',
            'contact_name': 'איש קשר',
            'phone': 'טלפון',
            'email': 'אימייל',
            'city': 'עיר',
            'address': 'כתובת',
            'notes': 'הערות',
            'category': 'קטגוריה',
            'price': 'מחיר',
            'total_amount': 'סכום כולל',
            'deal_status': 'סטטוס',
            'order_status': 'סטטוס הזמנה',
            'description': 'תיאור',
            'quantity': 'כמות',
            'unit_price': 'מחיר יחידה',
            'discount_percentage': 'אחוז הנחה',
            'role': 'תפקיד',
            'sku': 'מק"ט',
            'active': 'פעיל',
            'activity_date': 'תאריך פעילות'
        };

        const actionHeb = actionTranslations[action.action_type] || action.action_type;
        const entityHeb = entityTranslations[action.entity_type] || action.entity_type;
        const subject = `מערכת ה-CRM: ${actionHeb} ${entityHeb} - ${action.entity_name}`;

        // Helper to format values
        const formatVal = (val) => {
            if (val === null || val === undefined) return '-';
            if (typeof val === 'boolean') return val ? 'כן' : 'לא';
            if (typeof val === 'string' && val.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/)) {
                const d = new Date(val);
                if (!isNaN(d.getTime())) {
                    return `${d.toLocaleDateString('he-IL', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })} ${d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}`;
                }
            }
            if (typeof val === 'object') return JSON.stringify(val);
            return val;
        };

        let detailsHtml = '';

        // Handle UPDATE logic (Diff)
        if (action.action_type === 'update' && action.old_value && action.new_value && typeof action.old_value === 'object' && typeof action.new_value === 'object') {
            detailsHtml += '<div style="margin-top: 15px;"><strong>שינויים שבוצעו:</strong><table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px;">';
            detailsHtml += '<tr style="background: #f1f5f9;"><th style="padding: 8px; border: 1px solid #e0e0e0; text-align: right;">שדה</th><th style="padding: 8px; border: 1px solid #e0e0e0; text-align: right;">ערך קודם</th><th style="padding: 8px; border: 1px solid #e0e0e0; text-align: right;">ערך חדש</th></tr>';
            
            const keys = new Set([...Object.keys(action.old_value), ...Object.keys(action.new_value)]);
            let hasChanges = false;
            
            keys.forEach(key => {
                if (['updated_at', 'created_at', 'id', 'customer_id', 'deal_id', 'product_id', 'contact_id', 'activity_id'].some(ignore => key.toLowerCase().includes(ignore))) return;
                
                const oldV = action.old_value[key];
                const newV = action.new_value[key];
                
                if (JSON.stringify(oldV) !== JSON.stringify(newV)) {
                    hasChanges = true;
                    detailsHtml += `<tr>
                        <td style="padding: 8px; border: 1px solid #e0e0e0; font-weight: bold;">${fieldTranslations[key] || key}</td>
                        <td style="padding: 8px; border: 1px solid #e0e0e0; color: #dc2626; text-decoration: line-through;">${formatVal(oldV)}</td>
                        <td style="padding: 8px; border: 1px solid #e0e0e0; color: #16a34a; font-weight: bold;">${formatVal(newV)}</td>
                    </tr>`;
                }
            });
            
            if (!hasChanges) detailsHtml = '<p style="margin-top: 15px;">בוצע עדכון כללי ללא שינוי בשדות המרכזיים.</p>';
            else detailsHtml += '</table></div>';
        }
        // Handle DELETE logic (Object Details)
        else if (action.action_type === 'delete' && action.old_value && typeof action.old_value === 'object') {
            detailsHtml += '<div style="margin-top: 15px;"><strong>פרטי הישות שנמחקה:</strong><table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px;">';
            Object.keys(action.old_value).forEach(key => {
                if (['updated_at', 'created_at', 'id', 'customer_id', 'deal_id', 'product_id', 'contact_id', 'activity_id'].some(ignore => key.toLowerCase().includes(ignore))) return;
                const val = action.old_value[key];
                if (val === null || val === undefined || val === '') return;
                
                detailsHtml += `<tr>
                    <td style="padding: 8px; border: 1px solid #e0e0e0; width: 30%; background: #f8fafc; font-weight: bold;">${fieldTranslations[key] || key}</td>
                    <td style="padding: 8px; border: 1px solid #e0e0e0;">${formatVal(val)}</td>
                </tr>`;
            });
            detailsHtml += '</table></div>';
        }
        // Handle CREATE logic (Object Details)
        else if (action.action_type === 'create' && action.new_value && typeof action.new_value === 'object') {
            detailsHtml += '<div style="margin-top: 15px;"><strong>פרטים:</strong><table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px;">';
            Object.keys(action.new_value).forEach(key => {
                if (['updated_at', 'created_at', 'id', 'customer_id', 'deal_id', 'product_id', 'contact_id', 'activity_id'].some(ignore => key.toLowerCase().includes(ignore))) return;
                const val = action.new_value[key];
                if (val === null || val === undefined || val === '') return;
                
                detailsHtml += `<tr>
                    <td style="padding: 8px; border: 1px solid #e0e0e0; width: 30%; background: #f8fafc; font-weight: bold;">${fieldTranslations[key] || key}</td>
                    <td style="padding: 8px; border: 1px solid #e0e0e0;">${formatVal(val)}</td>
                </tr>`;
            });
            detailsHtml += '</table></div>';
        }
        // Fallback for simple values
        else {
            if (action.new_value) detailsHtml += `<p style="margin: 5px 0;"><strong>ערך חדש:</strong> ${formatVal(action.new_value)}</p>`;
            if (action.old_value) detailsHtml += `<p style="margin: 5px 0;"><strong>ערך קודם:</strong> ${formatVal(action.old_value)}</p>`;
        }

        const htmlBody = `
            <div dir="rtl" style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                <div style="background-color: #2563eb; color: white; padding: 25px; text-align: center;">
                    <h2 style="margin: 0; font-size: 26px; letter-spacing: 1px;">עדכון ממערכת ה-CRM</h2>
                </div>
                <div style="padding: 30px; background-color: #ffffff;">
                    <p style="font-size: 18px; margin-bottom: 20px;">שלום,</p>
                    <p style="font-size: 16px;">המערכת עודכנה בפעולה חדשה על ידי <strong>${action.performed_by}</strong>:</p>
                    
                    <div style="background-color: #f8fafc; border-right: 4px solid #2563eb; padding: 20px; margin: 25px 0; border-radius: 6px;">
                        <p style="margin: 5px 0; font-size: 16px;"><strong>סוג פעולה:</strong> ${actionHeb}</p>
                        <p style="margin: 5px 0; font-size: 16px;"><strong>ישות:</strong> ${entityHeb} (${action.entity_name})</p>
                        <p style="margin: 5px 0; font-size: 16px;"><strong>תיאור:</strong> ${action.description}</p>
                        
                        ${detailsHtml}
                    </div>
                    
                    <p style="font-size: 14px; color: #64748b; margin-top: 30px;">לצפייה בפרטים המלאים היכנס למערכת בכתובת המוכרת לך.</p>
                </div>
                <div style="background-color: #f1f5f9; color: #64748b; padding: 20px; text-align: center; font-size: 12px; border-top: 1px solid #e2e8f0; direction: rtl;" dir="rtl">
                    <span style="unicode-bidi: isolate;">המייל נשלח באופן אוטומטי ממערכת ה-CRM</span>
                    <span style="margin: 0 5px;">•</span>
                    <span style="unicode-bidi: isolate; direction: ltr; display: inline-block;">${new Date().toLocaleDateString('he-IL')}</span>
                    <span style="margin: 0 5px;">•</span>
                    <span style="unicode-bidi: isolate; direction: ltr; display: inline-block;">${new Date().toLocaleTimeString('he-IL', {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
            </div>
        `;

        const params = new URLSearchParams({
            action: 'sendNotification',
            email: email,
            subject: subject,
            htmlBody: htmlBody.trim()
        });

        fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: params.toString()
        });
    } catch (err) {
        console.error('Error sending notification email:', err);
    }
}

async function testEmailNotification() {
    const email = document.getElementById('settings-notifications-email').value;
    const url = document.getElementById('settings-notifications-script-url').value;
    
    if (!email || !url) {
        showAlert('יש להזין מייל וכתובת סקריפט', 'error');
        return;
    }

    showAlert('שולח מייל בדיקה...', 'info');
    
    const fakeAction = {
        performed_by: 'בדיקה',
        action_type: 'ייצוּא',
        entity_type: 'מערכת',
        entity_name: 'מייל בדיקה',
        description: 'זהו מייל בדיקה לווידוא תקינות ההגדרות.'
    };

    await sendNotificationEmail(fakeAction, email, url);
    
    setTimeout(() => {
        showAlert('פעולת הבדיקה נשלחה. בדוק את המייל שלך (כולל ספאם)', 'success');
    }, 1500);
}

function saveNotificationSettings() {
    const enabled = document.getElementById('settings-notifications-enabled').checked;
    const email = document.getElementById('settings-notifications-email').value;
    const myName = document.getElementById('settings-notifications-myname').value;
    const scriptUrl = document.getElementById('settings-notifications-script-url').value;

    localStorage.setItem('crm_notification_enabled', enabled);
    localStorage.setItem('crm_notification_email', email);
    localStorage.setItem('crm_notification_myname', myName);
    localStorage.setItem('crm_notification_script_url', scriptUrl);

    showAlert('הגדרות התקבלו בהצלחה', 'success');
}

function loadBlurSensitiveMode() {
    const isBlurActive = localStorage.getItem('crm_blur_sensitive_data') === 'true';
    const elCheckbox = document.getElementById('settings-blur-sensitive');
    if (elCheckbox) {
        elCheckbox.checked = isBlurActive;
    }
    if (isBlurActive) {
        document.body.classList.add('blur-sensitive-data');
    } else {
        document.body.classList.remove('blur-sensitive-data');
    }
}

function toggleBlurSensitiveMode() {
    const elCheckbox = document.getElementById('settings-blur-sensitive');
    if (!elCheckbox) return;
    const isBlurActive = elCheckbox.checked;
    localStorage.setItem('crm_blur_sensitive_data', isBlurActive ? 'true' : 'false');
    
    if (isBlurActive) {
        document.body.classList.add('blur-sensitive-data');
        showAlert('מצב צילום הופעל. נתוני הלקוחות מטושטשים.', 'success');
    } else {
        document.body.classList.remove('blur-sensitive-data');
        showAlert('מצב צילום כובה. נתוני הלקוחות מוצגים כרגיל.', 'success');
    }
}

function loadNotificationSettings() {
    const enabled = localStorage.getItem('crm_notification_enabled') === 'true' || true;
    const email = localStorage.getItem('crm_notification_email') || 'anfialuminium@gmail.com';
    const myName = localStorage.getItem('crm_notification_myname') || 'שחר';
    const scriptUrl = localStorage.getItem('crm_notification_script_url') || 'https://script.google.com/macros/s/AKfycbxx8T4slSNPW5nIoRG-uwH94C3Dh_fo8iReuhfCPWVvi6geSx4CQNYF4nJI4T90klY02w/exec';

    const elEnabled = document.getElementById('settings-notifications-enabled');
    const elEmail = document.getElementById('settings-notifications-email');
    const elMyName = document.getElementById('settings-notifications-myname');
    const elScriptUrl = document.getElementById('settings-notifications-script-url');

    if (elEnabled) {
        elEnabled.checked = localStorage.getItem('crm_notification_enabled') === null ? true : (localStorage.getItem('crm_notification_enabled') === 'true');
    }
    if (elEmail) elEmail.value = email;
    if (elMyName) elMyName.value = myName;
    if (elScriptUrl) elScriptUrl.value = scriptUrl;
    
    // Save defaults to storage if not exists
    if (localStorage.getItem('crm_notification_script_url') === null) {
        localStorage.setItem('crm_notification_enabled', 'true');
        localStorage.setItem('crm_notification_email', 'anfialuminium@gmail.com');
        localStorage.setItem('crm_notification_myname', 'שחר');
        localStorage.setItem('crm_notification_script_url', 'https://script.google.com/macros/s/AKfycbxx8T4slSNPW5nIoRG-uwH94C3Dh_fo8iReuhfCPWVvi6geSx4CQNYF4nJI4T90klY02w/exec');
    }

    loadCallNotificationSettings();
}

// ============================================
// Call Push Notifications (ntfy to iPhone / mobile)
// ============================================

async function sendCallNotification(phoneNumber, customerName, contactName) {
    const topic = (localStorage.getItem('crm_call_ntfy_topic') || 'anfi-crm-calls').trim();
    const enabled = localStorage.getItem('crm_call_notifications_enabled') !== 'false';
    
    if (!enabled || !topic) {
        return false;
    }
    
    try {
        const response = await fetch('/api/notify-call', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                topic: topic,
                phoneNumber: phoneNumber,
                customerName: customerName || '',
                contactName: contactName || ''
            })
        });
        
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            console.error('Failed to send call notification via /api/notify-call:', response.status, errData);
            return false;
        }
        
        const data = await response.json().catch(() => ({}));
        return Boolean(data.success);
    } catch (err) {
        console.error('Failed to send call notification via /api/notify-call:', err);
        return false;
    }
}

function saveCallNotificationSettings() {
    const elEnabled = document.getElementById('settings-call-notify-enabled');
    const elTopic = document.getElementById('settings-call-ntfy-topic');
    
    const enabled = elEnabled ? elEnabled.checked : true;
    const topic = elTopic ? (elTopic.value.trim() || 'anfi-crm-calls') : 'anfi-crm-calls';
    
    localStorage.setItem('crm_call_notifications_enabled', enabled ? 'true' : 'false');
    localStorage.setItem('crm_call_ntfy_topic', topic);
    
    if (typeof showAlert === 'function') {
        showAlert('הגדרות החיוג לנייד נשמרו בהצלחה', 'success');
    }
}

function loadCallNotificationSettings() {
    const enabled = localStorage.getItem('crm_call_notifications_enabled') !== 'false';
    const topic = localStorage.getItem('crm_call_ntfy_topic') || 'anfi-crm-calls';
    
    if (!localStorage.getItem('crm_call_ntfy_topic')) {
        localStorage.setItem('crm_call_ntfy_topic', 'anfi-crm-calls');
        localStorage.setItem('crm_call_notifications_enabled', 'true');
    }
    
    const elEnabled = document.getElementById('settings-call-notify-enabled');
    const elTopic = document.getElementById('settings-call-ntfy-topic');
    
    if (elEnabled) elEnabled.checked = enabled;
    if (elTopic) elTopic.value = topic;
}

async function testCallNotification() {
    const elTopic = document.getElementById('settings-call-ntfy-topic');
    const topic = elTopic ? elTopic.value.trim() : (localStorage.getItem('crm_call_ntfy_topic') || 'anfi-crm-calls');
    
    if (!topic) {
        if (typeof showAlert === 'function') {
            showAlert('נא להזין שם ערוץ ב-ntfy תחילה', 'warning');
        }
        return;
    }
    
    saveCallNotificationSettings();
    
    if (typeof showAlert === 'function') {
        showAlert('📲 שולח התראת בדיקה לאייפון...', 'info');
    }
    
    const success = await sendCallNotification('050-1234567', 'אנפי אלומיניום (בדיקה)', 'שחר');
    if (success) {
        if (typeof showAlert === 'function') {
            showAlert('✅ התראת בדיקה נשלחה בהצלחה! בדוק את מסך האייפון שלך', 'success');
        }
    } else {
        if (typeof showAlert === 'function') {
            showAlert('❌ שגיאה בשליחת בדיקה. ודא חיבור תקין לאינטרנט ושם ערוץ חוקי', 'error');
        }
    }
}

// Global click delegation for any tel: link in the system
document.addEventListener('click', async (e) => {
    const telLink = e.target.closest('a[href^="tel:"]');
    if (!telLink) return;
    
    const topic = (localStorage.getItem('crm_call_ntfy_topic') || 'anfi-crm-calls').trim();
    const enabled = localStorage.getItem('crm_call_notifications_enabled') !== 'false';
    
    if (enabled && topic) {
        const href = telLink.getAttribute('href') || '';
        const rawPhone = href.replace(/^tel:/i, '').trim();
        if (!rawPhone) return;
        
        // 1. First, check direct data attributes on the <a> link
        let customerName = telLink.getAttribute('data-customer-name') || '';
        let contactName = telLink.getAttribute('data-contact-name') || '';
        
        // 2. If missing, smartly look in enclosing card or row
        const card = telLink.closest('.deal-card, tr, .customer-modal, .modal-body, .timeline-item, .quote-card, .activity-item, .customer-section');
        if (card) {
            if (!customerName) {
                const custEl = card.querySelector('.deal-card-title, .customer-business-name, .customer-name, [data-field="business_name"], h3');
                if (custEl) {
                    customerName = custEl.textContent.trim().split('\n')[0].replace(/👤|🏢/g, '').trim();
                }
            }
            if (!contactName) {
                const contEl = card.querySelector('.contact-name, .deal-card-date a, [onclick*="viewContactDetails"], td strong');
                if (contEl) {
                    contactName = contEl.textContent.trim().split('\n')[0].replace(/👤|🏢/g, '').trim();
                }
            }
        }
        
        // Clean placeholders
        if (contactName === 'ללא איש קשר' || contactName === '-' || contactName === 'לא נבחר') contactName = '';
        if (customerName === 'ללא לקוח' || customerName === '-') customerName = '';
        
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        if (!isMobile) {
            e.preventDefault();
        }
        
        let label = rawPhone;
        if (customerName && contactName && customerName !== contactName) {
            label = `${customerName} (${contactName} - ${rawPhone})`;
        } else if (customerName) {
            label = `${customerName} (${rawPhone})`;
        } else if (contactName) {
            label = `${contactName} (${rawPhone})`;
        }
        
        if (typeof showAlert === 'function') {
            showAlert(`📲 שולח התראה לאייפון לחיוג אל ${label}...`, 'info');
        }
        
        const success = await sendCallNotification(rawPhone, customerName, contactName);
        if (success) {
            if (typeof showAlert === 'function') {
                showAlert(`✅ התראה נשלחה לאייפון לחיוג אל ${label}`, 'success');
            }
        } else {
            if (typeof showAlert === 'function') {
                showAlert('❌ שגיאה בשליחת ההתראה לנייד. בדוק את החיבור ואת שם הערוץ ב-ntfy', 'error');
            }
        }
    }
});

// Import Functionality
// Import Functionality
async function handleImportFile(event, type) {
    console.log('📂 Import started for:', type);
    const file = event.target.files[0];
    if (!file) {
        console.log('❌ No file selected');
        return;
    }
    
    // Reset input so same file can be selected again if needed
    event.target.value = '';
    
    // Clear existing overlay if any (rare case)
    const existingOverlay = document.getElementById('import-loading-overlay');
    if (existingOverlay) existingOverlay.remove();

    // Indication
    const overlay = document.createElement('div');
    overlay.id = 'import-loading-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.7);color:white;display:flex;flex-direction:column;justify-content:center;align-items:center;z-index:10000;font-size:1.5rem;font-weight:bold;font-family:Segoe UI, sans-serif;';
    overlay.innerHTML = '<div>معבד נתונים...</div><div style="font-size:1rem;margin-top:10px;font-weight:normal;">אנא המתן, פעולה זו עשויה לקחת מספר רגעים</div>';
    document.body.appendChild(overlay);
    
    try {
        if (typeof XLSX === 'undefined') {
            throw new Error('XLSX library not loaded. Please refresh the page.');
        }

        // Add small delay to ensure overlay renders before heavy parsing freezes UI
        await new Promise(r => setTimeout(r, 100));

        const data = await readExcelFile(file);
        console.log(`Loaded CSV/Excel data: ${data.length} rows`);
        if (data.length > 0) {
            console.log('First row headers:', Object.keys(data[0]));
        } else {
            showAlert('הקובץ ריק או לא נקרא בהצלחה', 'warning');
            return;
        }
        
        if (type === 'customers') {
            await processImportCustomers(data);
        } else if (type === 'contacts') {
            await processImportContacts(data);
        }
        
    } catch (error) {
        console.error('Import Error:', error);
        showAlert('שגיאה בייבוא הקובץ: ' + (error.message || error), 'error');
    } finally {
        const overlay = document.getElementById('import-loading-overlay');
        if (overlay) overlay.remove();
    }
}

function readExcelFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const firstSheetName = workbook.SheetNames[0];
                const worksheet = workbook.Sheets[firstSheetName];
                // Use defval: '' to ensure empty cells are not skipped in CSV but here we want JSON
                const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
                resolve(jsonData);
            } catch (error) {
                reject(error);
            }
        };
        reader.onerror = (error) => reject(error);
        reader.readAsArrayBuffer(file);
    });
}

async function processImportCustomers(rows) {
    let createdRequest = 0;
    let updatedRequest = 0;
    let contactsCreated = 0;
    let contactsUpdated = 0;
    
    // Get existing customers to check for updates vs inserts
    // We match by 'business_name'
    const { data: existingCustomers } = await supabaseClient.from('customers').select('customer_id, business_name');
    const existingMap = new Map((existingCustomers || []).map(c => [c.business_name.trim(), c.customer_id]));
    
    for (const rawRow of rows) {
        // Map columns with trim on keys if needed
        const row = {};
        Object.keys(rawRow).forEach(key => {
            row[key.trim()] = rawRow[key];
        });
        
        // Expected headers variations
        const businessName = row['שם עסק'] || row['שם העסק'] || row['Business Name'] || row['שם'];
        
        if (!businessName) continue;
        
        const customerData = {
            business_name: businessName,
            contact_name: row['איש קשר'] || row['שם איש קשר'] || row['Contact Name'] || null,
            phone: row['טלפון'] || row['Phone'] || null,
            email: row['אימייל'] || row['Email'] || null,
            city: row['כתובת'] || row['עיר'] || row['City'] || null,
            customer_type: row['סוג לקוח'] || row['Type'] || null,
            source: row['מקור'] || row['Source'] || null,
            order_number: row['מספר הזמנה'] || row['Order Number'] || null, // Added order_number
            updated_at: new Date().toISOString()
        };
        
        // Optional notes handling if column exists
        if (row['הערות'] || row['Notes']) {
            customerData.notes = row['הערות'] || row['Notes'];
        }
        
        // Clean undefined/null/empty to avoid overwriting existing data with empty values
        Object.keys(customerData).forEach(key => {
            if (customerData[key] === undefined || customerData[key] === null || (typeof customerData[key] === 'string' && customerData[key].trim() === '')) {
                delete customerData[key];
            }
        });

        const existingId = existingMap.get(businessName.trim());
        let currentCustomerId = existingId;
        
        if (existingId) {
            // Update
            const { error } = await supabaseClient.from('customers').update(customerData).eq('customer_id', existingId);
            if (!error) updatedRequest++;
        } else {
            // Insert
            const { data, error } = await supabaseClient.from('customers').insert(customerData).select('customer_id').single();
            if (!error && data) {
                createdRequest++;
                currentCustomerId = data.customer_id;
            }
        }

        // Handle Automatic Contact Creation/Update from Customer Row
        if (currentCustomerId && customerData.contact_name) {
            // Check if this contact already exists for this customer
            const { data: existingContact, error: fetchError } = await supabaseClient
                .from('contacts')
                .select('contact_id')
                .eq('customer_id', currentCustomerId)
                .eq('contact_name', customerData.contact_name)
                .maybeSingle();
            
            if (fetchError) console.error('Error fetching existing contact:', fetchError);

            const contactData = {
                contact_name: customerData.contact_name,
                customer_id: currentCustomerId,
                phone: customerData.phone || null,
                email: customerData.email || null
            };
            
            // Clean contact data
             Object.keys(contactData).forEach(key => {
                if (contactData[key] === undefined || contactData[key] === null || (typeof contactData[key] === 'string' && contactData[key].trim() === '')) {
                    delete contactData[key];
                }
            });

            if (existingContact) {
                // Update existing contact details
                const { error } = await supabaseClient.from('contacts').update(contactData).eq('contact_id', existingContact.contact_id);
                if (!error) contactsUpdated++;
                else console.error('Error updating contact:', error);
            } else {
                // Create new contact
                const { error } = await supabaseClient.from('contacts').insert(contactData);
                if (!error) {
                    contactsCreated++;
                }
                else console.error('Error creating contact:', error);
            }
        }
    }
    
    let message = `הייבוא הושלם: ${createdRequest} לקוחות חדשים, ${updatedRequest} לקוחות עודכנו`;
    if (contactsCreated > 0 || contactsUpdated > 0) {
        message += `\nאנשי קשר: ${contactsCreated} נוצרו, ${contactsUpdated} עודכנו`;
    }
    showAlert(message, 'success');
    await loadCustomers(); // Refresh
    filterCustomers();
    
    await loadContacts();  // Refresh contacts tab as well
    filterContacts();
}


async function processImportContacts(rows) {
    let createdRequest = 0;
    let updatedRequest = 0;
    let skipped = 0;
    
    // We need customers to link
    const { data: customersList } = await supabaseClient.from('customers').select('customer_id, business_name');
    // Normalize names for matching
    const customerMap = new Map((customersList || []).map(c => [c.business_name.trim(), c.customer_id]));
    
    // Existing contacts to check for updates
    // Matching logic for contacts is harder. Name + Customer? Or just Name?
    // Let's match by Name.
    const { data: existingContacts } = await supabaseClient.from('contacts').select('contact_id, contact_name, customer_id');
    
    for (const rawRow of rows) {
        // Normalize keys
        const row = {};
        Object.keys(rawRow).forEach(key => {
            row[key.trim()] = rawRow[key];
        });

        // Headers: 'שם', 'תפקיד', 'טלפון', 'אימייל', 'לקוח'
        const contactName = row['שם'] || row['Name'] || row['Contact Name'];
        if (!contactName) continue;
        
        const customerName = row['לקוח'] || row['Customer'] || row['Business Name'];
        let customerId = null;
        
        if (customerName) {
            customerId = customerMap.get(customerName.trim());
        }
        
        // Match existing: Try to find by contact_name AND customerLink (if provided in excel)
        // If excel doesn't have customer, just match by name? Risky.
        // Let's require customer name for robust matching, OR if no customer in excel, match by name only?
        // Let's iterate existing to find matches.
        
        let existingId = null;
        if (existingContacts) {
             const match = existingContacts.find(c => 
                c.contact_name === contactName && 
                (!customerId || c.customer_id === customerId) // If we know customer, match it.
             );
             if (match) existingId = match.contact_id;
        }

        const contactData = {
            contact_name: contactName,
            role: row['תפקיד'] || row['Role'] || null,
            phone: row['טלפון'] || row['Phone'] || null,
            email: row['אימייל'] || row['Email'] || null,
            notes: row['הערות'] || row['Notes'] || null,
            is_active: true
        };
        
        // Clean undefined/null to avoid overwriting existing data with empty values
        Object.keys(contactData).forEach(key => {
            if (contactData[key] === undefined || contactData[key] === null || contactData[key] === '') {
                delete contactData[key];
            }
        });
        
        if (customerId) {
            contactData.customer_id = customerId;
        }
        
        if (existingId) {
             await supabaseClient.from('contacts').update(contactData).eq('contact_id', existingId);
             updatedRequest++;
        } else {
             // Create new
             await supabaseClient.from('contacts').insert(contactData);
             createdRequest++;
        }
    }
    
    showAlert(`הייבוא הושלם: ${createdRequest} אנשי קשר חדשים, ${updatedRequest} עודכנו`, 'success');
    await loadContacts();
    filterContacts();
}

function setAuditEntityFilter(value) {
    const select = document.getElementById('filter-audit-entity');
    if (select) {
        select.value = value;
        loadAuditLog();
    }
}

async function loadAuditLog() {
    const container = document.getElementById('auditlog-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    try {
        // Get filter values
        const actionFilter = document.getElementById('filter-audit-action')?.value || '';
        const entityFilter = document.getElementById('filter-audit-entity')?.value || '';
        const searchFilter = document.getElementById('filter-audit-search')?.value.toLowerCase() || '';
        const dateFilter = document.getElementById('filter-audit-date')?.value || '';
        const performerFilter = document.getElementById('filter-audit-performer')?.value || '';
        
        // Build query
        let query = supabaseClient
            .from('audit_log')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(200);
        
        // Apply filters
        if (actionFilter) {
            if (actionFilter === 'reschedule') {
                query = query.or('action_type.eq.reschedule,entity_type.eq.activity');
            } else {
                query = query.eq('action_type', actionFilter);
            }
        }
        
        if (entityFilter) {
            if (entityFilter === 'notes') {
                // Filter for anything that might be a note: entity_type 'note', 'activity', 
                // or any log where the description contains note-related keywords
                query = query.or('entity_type.eq.note,entity_type.eq.activity,description.ilike.%הערה%');
            } else {
                query = query.eq('entity_type', entityFilter);
            }
        }
        
        // Apply performer filter
        if (performerFilter) {
            query = query.eq('performed_by', performerFilter);
        }
        
        // Date filter
        if (dateFilter) {
            const now = new Date();
            let startDate;
            
            if (dateFilter === 'today') {
                startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            } else if (dateFilter === 'week') {
                startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            } else if (dateFilter === 'month') {
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            }
            
            if (startDate) {
                query = query.gte('created_at', startDate.toISOString());
            }
        }
        
        const { data: logs, error } = await query;
        
        if (error) throw error;
        
        // Populate performer dropdown with unique performers
        const performerSelect = document.getElementById('filter-audit-performer');
        if (performerSelect && logs) {
            const currentValue = performerSelect.value;
            const performers = [...new Set(logs.map(l => l.performed_by).filter(Boolean))].sort();
            performerSelect.innerHTML = '<option value="">הכל</option>';
            performers.forEach(performer => {
                const option = document.createElement('option');
                option.value = performer;
                option.textContent = performer;
                if (performer === currentValue) option.selected = true;
                performerSelect.appendChild(option);
            });
        }
        
        // Helper to check if an audit log entry is an activity date change / reschedule
        const isAuditDateChange = (log) => {
            if (!log) return false;
            if (log.action_type === 'reschedule') return true;
            if (log.entity_type !== 'activity') return false;
            
            const oldDate = log.old_value?.activity_date;
            const newDate = log.new_value?.activity_date;
            if (newDate && (!oldDate || oldDate !== newDate)) return true;
            
            const desc = log.description || '';
            return desc.includes('דחיי') || desc.includes('הקדמ') || desc.includes('שינוי מועד') || desc.includes('מועד') || desc.includes('לשבוע הבא');
        };

        // Filter by search (client-side)
        let filteredLogs = logs || [];
        if (searchFilter) {
            filteredLogs = filteredLogs.filter(log => {
                const name = (log.entity_name || '').toLowerCase();
                const desc = (log.description || '').toLowerCase();
                const performer = (log.performed_by || '').toLowerCase();
                return name.includes(searchFilter) || 
                       desc.includes(searchFilter) || 
                       performer.includes(searchFilter);
            });
        }

        // Filter by action if reschedule (client-side precision)
        if (actionFilter === 'reschedule') {
            filteredLogs = filteredLogs.filter(log => isAuditDateChange(log));
        }
        
        if (filteredLogs.length === 0) {
            container.innerHTML = `
                <div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">
                    <p style="font-size: 1.3rem; display: flex; align-items: center; gap: 0.5rem; justify-content: center;">${APP_ICONS.NOTE} אין פעולות להצגה</p>
                    <p>לא נמצאו רשומות ביומן הפעולות${actionFilter || entityFilter || dateFilter ? ' לפי הסינון שנבחר' : ''}</p>
                </div>
            `;
            return;
        }
        
        // Action type icons and labels
        const actionLabels = {
            'create': { icon: APP_ICONS.PLUS, label: 'יצירה', class: 'badge-won' },
            'update': { icon: APP_ICONS.EDIT, label: 'עדכון', class: 'badge-pending' },
            'delete': { icon: APP_ICONS.TRASH, label: 'מחיקה', class: 'badge-lost' },
            'reschedule': { icon: APP_ICONS.CALENDAR, label: 'שינוי מועד', class: 'badge-reschedule' }
        };
        
        // Entity type labels
        const entityLabels = {
            'customer': 'לקוח',
            'deal': 'עסקה',
            'product': 'מוצר',
            'activity': 'פעילות',
            'contact': 'איש קשר',
            'supplier': 'ספק',
            'supplier_order': 'הזמנת רכש',
            'note': 'הערה'
        };
        
        // Helper to map technical status names to user-friendly ones
        const formatAuditText = (text) => {
            if (!text || typeof text !== 'string') return text;
            const formatted = text
                .replace(/זכייה|נסגר/g, '<span class="status-text-won">נסגר</span>')
                .replace(/הפסד|בוטל/g, '<span class="status-text-lost">בוטל</span>');
            return formatActivityText(formatted);
        };

        // Build HTML
        let html = `
            <div class="audit-list-container">
                <p style="margin-bottom: 0.5rem; color: var(--text-secondary); font-size: 0.9rem;">
                    מציג ${filteredLogs.length} פעולות אחרונות
                </p>
        `;
        
        // Group by date
        const groupedByDate = {};
        
        const page = paginationState.audit.page || 1;
        const limit = paginationState.audit.limit || 10;
        const start = (page - 1) * limit;
        const pagedLogs = filteredLogs.slice(start, start + limit);

        pagedLogs.forEach(log => {
            const dateKey = new Date(log.created_at).toLocaleDateString('he-IL', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            if (!groupedByDate[dateKey]) {
                groupedByDate[dateKey] = [];
            }
            groupedByDate[dateKey].push(log);
        });
        
        Object.keys(groupedByDate).forEach(dateKey => {
            html += `
                <div class="audit-date-group">
                    <div class="audit-date-title">
                        <span class="audit-date-text">${dateKey}</span>
                        <span class="audit-item-count">${groupedByDate[dateKey].length} פעולות</span>
                    </div>
                    <div class="audit-items-stack">
            `;
            
            groupedByDate[dateKey].forEach(log => {
                const isDateChange = isAuditDateChange(log);
                const effectiveActionType = isDateChange ? 'reschedule' : log.action_type;
                const action = actionLabels[effectiveActionType] || { icon: '📌', label: log.action_type, class: 'badge-new' };
                const entity = entityLabels[log.entity_type] || log.entity_type;
                const time = new Date(log.created_at).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
                
                // Check for detailed changes
                let itemChangesHtml = '';
                
                // Case 1: Specific itemChanges array (used in deals)
                if (log.new_value && log.new_value.itemChanges && Array.isArray(log.new_value.itemChanges) && log.new_value.itemChanges.length > 0) {
                    itemChangesHtml = `
                        <div class="audit-changes-box">
                            <div class="audit-changes-title">
                                <span>${APP_ICONS.NOTE}</span> פירוט שינויים
                            </div>
                            <div class="audit-changes-list">
                                ${log.new_value.itemChanges.map(change => `
                                    <div class="audit-change-line">
                                        ${formatAuditText(change)}
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                } 
                // Case 2: Generic old/new value comparison for update or reschedule
                else if ((log.action_type === 'update' || effectiveActionType === 'reschedule') && (log.old_value || log.new_value)) {
                    const changes = [];
                    const fieldLabels = {
                        'status': 'סטטוס',
                        'total': 'סכום',
                        'discount': 'הנחה',
                        'price': 'מחיר',
                        'quantity': 'כמות',
                        'supplier_id': 'ספק',
                        'order_status': 'סטטוס הזמנה',
                        'expected_date': 'תאריך צפוי',
                        'total_amount': 'סכום כולל',
                        'final_amount': 'סכום סופי',
                        'discount_amount': 'סכום הנחה',
                        'discount_percentage': 'אחוז הנחה',
                        'notes': 'הערות',
                        'business_name': 'שם עסק',
                        'city': 'עיר',
                        'customer_type': 'סוג לקוח',
                        'source': 'מקור',
                        'contact_name': 'איש קשר',
                        'phone': 'טלפון',
                        'email': 'אימייל',
                        'product_name': 'שם מוצר',
                        'category': 'קטגוריה',
                        'sku': 'מק"ט',
                        'description': 'תיאור',
                        'requires_color': 'דורש צבע',
                        'requires_size': 'דורש מידה',
                        'edited_at': 'תאריך עדכון',
                        'edited_by': 'עודכן ע"י',
                        'activity_date': 'תאריך פעילות',
                        'customer_name': 'שם לקוח',
                        'activity_type': 'סוג פעילות',
                        'completed': 'בוצע',
                        'is_fin_brush': 'מברשת סנפיר',
                        'is_roll': 'גליל רשת (30 מ\')',
                        'primary_contact_id': 'איש קשר ראשי',
                        'deal_status': 'סטטוס עסקה'
                    };

                    const formatVal = (v) => {
                        if (v === true) return 'כן';
                        if (v === false) return 'לא';
                        if (v === null || v === undefined || v === '') return '-';
                        
                        // Check if it's an ISO date string
                        if (typeof v === 'string' && v.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/)) {
                            const d = new Date(v);
                            if (!isNaN(d.getTime())) {
                                const weekday = d.toLocaleDateString('he-IL', { weekday: 'long' });
                                const dateStr = d.toLocaleDateString('he-IL', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: 'numeric'
                                });
                                const timeStr = d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
                                return `${weekday}, ${dateStr} ${timeStr}`;
                            }
                        }
                        
                        // Check for YYYY-MM-DD
                        if (typeof v === 'string' && v.match(/^\d{4}-\d{2}-\d{2}$/)) {
                            const [y, m, d] = v.split('-').map(Number);
                            const dt = new Date(y, m - 1, d);
                            if (!isNaN(dt.getTime())) {
                                const weekday = dt.toLocaleDateString('he-IL', { weekday: 'long' });
                                const dStr = String(d).padStart(2, '0');
                                const mStr = String(m).padStart(2, '0');
                                return `${weekday}, ${dStr}/${mStr}/${y}`;
                            }
                            return `${d}/${m}/${y}`;
                        }

                        // Check if it's a number
                        if (typeof v === 'number') {
                             return v.toLocaleString('he-IL', { maximumFractionDigits: 2 });
                        }

                        // Check if it's a string that looks like a number
                        if (typeof v === 'string' && v.trim() !== '' && !isNaN(v) && (!v.startsWith('0') || v === '0')) {
                             const n = parseFloat(v);
                             return n.toLocaleString('he-IL', { maximumFractionDigits: 2 });
                        }

                        return v;
                    };

                    const oldObj = (log.old_value && typeof log.old_value === 'object') ? log.old_value : {};
                    const newObj = (log.new_value && typeof log.new_value === 'object') ? log.new_value : {};
                    const combinedKeys = new Set([...Object.keys(oldObj), ...Object.keys(newObj)]);

                    for (const key of combinedKeys) {
                        if (['itemChanges', 'items', 'updated_at', 'created_at', 'created_by', 'edited_at', 'edited_by', 'performed_by', 'active', 'customer_id', 'product_id', 'order_id', 'activity_id', 'id'].includes(key)) continue;
                        
                        let oldVal = oldObj[key];
                        let newVal = newObj[key];
                        
                        // Handle Notes with Extended Data
                        if (key === 'notes' && typeof extractExtendedData === 'function') {
                             const oldParsed = extractExtendedData(oldVal || '');
                             const newParsed = extractExtendedData(newVal || '');
                             const cleanOld = oldParsed.text;
                             const cleanNew = newParsed.text;
                             
                             if (cleanOld !== cleanNew) {
                                  changes.push(`${fieldLabels['notes'] || 'הערות'}: ${formatVal(cleanOld)} ← ${formatVal(cleanNew)}`);
                             }
                             
                             const oldAddrs = JSON.stringify(oldParsed.data?.additional_addresses || []);
                             const newAddrs = JSON.stringify(newParsed.data?.additional_addresses || []);
                             
                             if (oldAddrs !== newAddrs) {
                                  changes.push(`כתובות נוספות: עודכן`);
                             }
                             continue;
                        }

                        if (String(oldVal) !== String(newVal)) {
                            const label = fieldLabels[key] || key;
                            changes.push({
                                label: label,
                                old: formatVal(oldVal),
                                new: formatVal(newVal)
                            });
                        }
                    }

                    if (changes.length > 0) {
                        itemChangesHtml = `
                            <div class="audit-changes-box">
                                <div class="audit-changes-title">
                                    <span>${APP_ICONS.NOTE}</span> פירוט שינויים
                                </div>
                                <div class="audit-changes-list">
                                    ${changes.map(c => {
                                        if (typeof c === 'string') {
                                            return `<div class="audit-change-line">${formatAuditText(c)}</div>`;
                                        }
                                        
                                        // Special formatting for description or long text
                                        const isLongText = c.label === 'תיאור' || c.label === 'הערות' || (c.new && c.new.length > 50);
                                        
                                        return `
                                            <div class="audit-change-line ${isLongText ? 'audit-change-line-vertical' : ''}">
                                                <div class="audit-change-label" style="min-width: 120px;">${c.label}</div>
                                                <div class="audit-change-values" style="display: flex; align-items: center; gap: 0.75rem; flex: 1; justify-content: flex-start; ${isLongText ? 'flex-direction: column; align-items: flex-start; width: 100%;' : ''}">
                                                    <span class="audit-change-old" style="color: var(--text-tertiary); ${isLongText ? 'max-width: none; white-space: normal; overflow: visible;' : ''}" title="${c.old}">${(c.old && c.old !== '-') ? `<span class="sensitive-data">${c.old}</span>` : '-'}</span>
                                                    <span class="audit-change-arrow" style="color: var(--primary-color); ${isLongText ? 'margin: 0.25rem 0;' : ''}">${isLongText ? '↓' : '←'}</span>
                                                    <span class="audit-change-new" style="color: var(--success-color); font-weight: 600; ${isLongText ? 'max-width: none; white-space: normal; overflow: visible;' : ''}" title="${c.new}">${(c.new && c.new !== '-') ? `<span class="sensitive-data">${c.new}</span>` : '-'}</span>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        `;
                    }
                }
                // Case 3: Deletion details
                else if (log.action_type === 'delete' && log.old_value) {
                    const info = [];
                    if (log.entity_type === 'customer') {
                        info.push(`שם עסק: ${log.old_value.business_name ? `<span class="sensitive-data">${log.old_value.business_name}</span>` : '-'}`);
                        if (log.old_value.phone) info.push(`טלפון: <span class="sensitive-data">${log.old_value.phone}</span>`);
                    } else if (log.entity_type === 'supplier_order') {
                        if (log.old_value.total_amount) info.push(`סכום: ₪${log.old_value.total_amount}`);
                        if (log.old_value.created_at) info.push(`תאריך: ${new Date(log.old_value.created_at).toLocaleDateString('he-IL')}`);
                    } else if (log.entity_type === 'product') {
                        info.push(`מק"ט: ${log.old_value.sku || '-'}`);
                        info.push(`מחיר: ₪${log.old_value.price || 0}`);
                    }

                    if (info.length > 0) {
                        itemChangesHtml = `
                            <div class="audit-changes-box">
                                <div class="audit-changes-title">
                                    <span>${APP_ICONS.TRASH}</span> נתוני הרשומה שנמחקה
                                </div>
                                <div class="audit-changes-list">
                                    ${info.map(line => `
                                        <div class="audit-change-line">
                                            <span>🔸</span> ${line}
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `;
                    }
                }
                
                html += `
                    <div class="audit-item action-${effectiveActionType || 'update'}">
                        <div class="audit-item-icon">
                            ${action.icon}
                        </div>
                        <div class="audit-item-content">
                            <div class="audit-item-header">
                                <div class="audit-entity-info">
                                    <span class="audit-entity-type">${entity}</span>
                                    <span class="audit-entity-name">${(log.entity_name && log.entity_name !== '-') ? `<span class="sensitive-data">${formatAuditText(log.entity_name)}</span>` : '-'}</span>
                                </div>
                                <span class="badge ${action.class}">${action.label}</span>
                            </div>
                            
                            <div class="audit-description">
                                ${log.description && log.description !== 'אין תיאור נוסף' ? `<span class="sensitive-data">${formatAuditText(log.description)}</span>` : 'אין תיאור נוסף'}
                            </div>

                            ${itemChangesHtml}

                            <div class="audit-item-meta">
                                <div class="audit-performer">
                                    ${APP_ICONS.USER} ${log.performed_by}
                                </div>
                                <div class="audit-time">
                                    ${APP_ICONS.CLOCK} ${time}
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            html += `
                    </div>
                </div>
            `;
        });
        
        html += `</div>`; // Close audit-list-container
        
        container.innerHTML = html;
        container.innerHTML += renderPagination(filteredLogs.length, page, 'audit');
        
    } catch (error) {
        console.error('❌ Error loading audit log:', error);
        container.innerHTML = `
            <div class="alert alert-error">שגיאה בטעינת יומן הפעולות: ${error.message}</div>
        `;
    }
}

// ============================================
// Confirmation Modal
// ============================================

function showConfirmModal(title, message, onConfirm) {
    const modal = document.getElementById('confirmation-modal');
    if (!modal) return;
    
    document.getElementById('confirmation-title').textContent = title;
    document.getElementById('confirmation-message').textContent = message;
    
    const confirmBtn = document.getElementById('confirmation-confirm-btn');
    // Remove existing event listeners to prevent duplicates (cloning is a simple way)
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    
    newConfirmBtn.onclick = () => {
        closeConfirmationModal();
        if (onConfirm) onConfirm();
    };
    
    modal.classList.add('active');
}

function closeConfirmationModal() {
    const modal = document.getElementById('confirmation-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Promise-based confirmation helper using Swal
async function showConfirmation(title, message) {
    const result = await Swal.fire({
        title: title,
        text: message,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'כן, מחק',
        cancelButtonText: 'ביטול',
        reverseButtons: true
    });
    return result.isConfirmed;
}

// ============================================
// Reports & Analytics
// ============================================

let chartInstances = {};

function setupReportFilters() {
    const yearSelect = document.getElementById('report-filter-year');
    if (!yearSelect) return;
    
    // As requested: Only 2025 and 2026
    const years = [2026, 2025];
    
    yearSelect.innerHTML = years.map(y => `<option value="${y}">${y}</option>`).join('');
    
    // Default to current year or 2026
    const currentYear = new Date().getFullYear();
    yearSelect.value = years.includes(currentYear) ? currentYear : 2026;
}

/**
 * Setup tooltips for elements with overflowing text
 */
function setupOverflowTooltips() {
    // Create tooltip element if it doesn't exist
    let tooltip = document.getElementById('overflow-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'overflow-tooltip';
        tooltip.className = 'custom-tooltip';
        document.body.appendChild(tooltip);
    }

    let activeTarget = null;

    // Use mouseover for delegation
    document.addEventListener('mouseover', (e) => {
        const target = e.target;
        
        // Skip some elements
        if (!target || target.tagName === 'BODY' || target.tagName === 'HTML' || target.classList.contains('custom-tooltip')) return;

        // Skip scrollable containers - tooltips are for non-scrollable overflowing content (like ellipsis)
        const style = window.getComputedStyle(target);
        if (style.overflowX === 'auto' || style.overflowX === 'scroll' || style.overflowY === 'auto' || style.overflowY === 'scroll') return;

        // Ensure tooltip only shows for elements within the top-most active modal/window
        // This prevents tooltips from lower-level modals (behind the current one) from showing up
        const activeContainers = Array.from(document.querySelectorAll('.modal.active, .details-modal.active, [class*="-modal"].active'))
            .filter(el => {
                const style = window.getComputedStyle(el);
                return style.display !== 'none' && style.visibility !== 'hidden' && el.offsetWidth > 0;
            });

        if (activeContainers.length > 0) {
            // Sort by z-index descending to find top-most
            activeContainers.sort((a, b) => {
                const zA = parseInt(window.getComputedStyle(a).zIndex) || 0;
                const zB = parseInt(window.getComputedStyle(b).zIndex) || 0;
                return zB - zA;
            });
            
            const topContainer = activeContainers[0];
            // If the element being hovered is NOT inside the top-most container, ignore it
            if (!topContainer.contains(target)) return;
        }

        // Check for overflow
        // scrollWidth > clientWidth for horizontal overflow
        // scrollHeight > clientHeight for vertical overflow
        const isOverflowing = target.clientWidth > 0 && (target.scrollWidth > target.clientWidth + 1 || target.scrollHeight > target.clientHeight + 1);
        const forceTooltip = target.classList.contains('show-custom-tooltip') || (target.parentElement && target.parentElement.classList.contains('show-custom-tooltip'));
        
        if (isOverflowing || forceTooltip) {
            // Guard: Don't show automatic overflow tooltips for containers with children (prevents giant section dumps)
            // But allow it if the element specifically has a title or requested a tooltip via class
            const hasTitle = !!(target.title || target.dataset.originalTitle);
            if (!hasTitle && !forceTooltip && target.childElementCount > 0) return;

            // Avoid re-triggering for the same element
            if (activeTarget === target) return;
            activeTarget = target;

            // Prefer title if exists (it often contains the full text), otherwise use innerText
            const text = target.dataset.originalTitle || target.title || target.innerText || target.textContent;
            
            if (text && text.trim().length > 0) {
                // Guard: Don't show giant blobs of text in a tooltip unless it's an explicit title
                if (text.trim().length > 300 && !hasTitle) return;

                // Remove the native title temporarily to prevent double tooltip
                if (target.title) {
                    target.dataset.originalTitle = target.title;
                    target.title = '';
                }

                tooltip.innerText = text.trim();
                tooltip.classList.add('active');
                
                // Position tooltip
                updateTooltipPosition(target, tooltip);
            }
        }
    }, true); // Use capture phase to ensure we catch it before other handlers might stop propagation

    document.addEventListener('mouseout', (e) => {
        if (activeTarget && e.target === activeTarget) {
            tooltip.classList.remove('active');
            
            // Restore title if it was removed
            if (activeTarget.dataset.originalTitle) {
                activeTarget.title = activeTarget.dataset.originalTitle;
            }
            
            activeTarget = null;
        }
    }, true);

    // Update position on scroll or resize to keep it attached
    window.addEventListener('scroll', hideTooltip, true);
    window.addEventListener('resize', hideTooltip);

    function hideTooltip() {
        if (activeTarget) {
            tooltip.classList.remove('active');
            if (activeTarget.dataset.originalTitle) {
                activeTarget.title = activeTarget.dataset.originalTitle;
            }
            activeTarget = null;
        }
    }

    function updateTooltipPosition(target, tooltip) {
        const rect = target.getBoundingClientRect();
        const spacing = 8;
        
        // Reset styles to get natural size
        tooltip.style.visibility = 'hidden';
        tooltip.style.display = 'block';
        
        const tooltipHeight = tooltip.offsetHeight;
        const tooltipWidth = tooltip.offsetWidth;
        
        tooltip.style.visibility = 'visible';

        const preferBottom = target.classList.contains('tooltip-bottom') || (target.parentElement && target.parentElement.classList.contains('tooltip-bottom'));

        let top;
        if (preferBottom) {
            top = rect.bottom + spacing;
            // Ensure space at bottom, otherwise flip back up
            if (top + tooltipHeight > window.innerHeight - spacing) {
                top = rect.top - tooltipHeight - spacing;
            }
        } else {
            top = rect.top - tooltipHeight - spacing;
            // Flip to bottom if not enough space on top
            if (top < spacing) {
                top = rect.bottom + spacing;
            }
        }

        let left = rect.left + (rect.width / 2) - (tooltipWidth / 2);

        // Keep horizontal within bounds
        if (left < spacing) left = spacing;
        if (left + tooltipWidth > window.innerWidth - spacing) {
            left = window.innerWidth - tooltipWidth - spacing;
        }

        // Ensure bottom space
        if (top + tooltipHeight > window.innerHeight - spacing) {
            top = window.innerHeight - tooltipHeight - spacing;
        }

        tooltip.style.top = `${top}px`;
        tooltip.style.left = `${left}px`;
    }
}


function setReportPeriod(type) {
    const now = new Date();
    const yearSelect = document.getElementById('report-filter-year');
    const monthSelect = document.getElementById('report-filter-month');
    
    if (!yearSelect || !monthSelect) return;

    if (type === 'today') {
        yearSelect.value = now.getFullYear();
        monthSelect.value = now.getMonth() + 1;
    } else if (type === 'month') {
        yearSelect.value = now.getFullYear();
        monthSelect.value = now.getMonth() + 1;
    } else if (type === 'year') {
        yearSelect.value = now.getFullYear();
        monthSelect.value = '';
    }
    loadReports();
}

async function loadReports() {
    try {
        showAlert('טוען נתונים לדוחות...', 'info');

        const year = parseInt(document.getElementById('report-filter-year')?.value) || new Date().getFullYear();
        const month = document.getElementById('report-filter-month')?.value;

        // Fetch deals for the selected year
        const startDate = new Date(year, 0, 1, 0, 0, 0).toISOString();
        const endDate = new Date(year, 11, 31, 23, 59, 59).toISOString();

        const { data: deals, error: dealsError } = await supabaseClient
            .from('deals')
            .select('*')
            .gte('created_at', startDate)
            .lte('created_at', endDate);
            
        if (dealsError) throw dealsError;
        
        // Fetch Supplier Orders for Procurement Report
        const { data: supplierOrdersData, error: supplierOrdersError } = await supabaseClient
            .from('supplier_orders')
            .select('total_amount, order_status, created_at')
            .gte('created_at', startDate)
            .lte('created_at', endDate);

        if (supplierOrdersError) throw supplierOrdersError;
        const supplierOrders = supplierOrdersData || [];

        // Apply Month Filter if selected
        let filteredDeals = deals;
        let filteredSupplierOrders = supplierOrders;
        if (month) {
            const m = parseInt(month) - 1;
            filteredDeals = deals.filter(d => new Date(d.created_at).getMonth() === m);
            filteredSupplierOrders = supplierOrders.filter(o => new Date(o.created_at).getMonth() === m);
        }

        // Fetch deal items for the fetched deals
        const dealIds = deals.map(d => d.deal_id);
        let dealItems = [];
        if (dealIds.length > 0) {
            // Fetch in chunks of 500
            for (let i = 0; i < dealIds.length; i += 500) {
                const chunk = dealIds.slice(i, i + 500);
                const { data, error: itemsError } = await supabaseClient
                    .from('deal_items')
                    .select(`
                        deal_id,
                        quantity,
                        total_price,
                        products (
                            product_name
                        )
                    `)
                    .in('deal_id', chunk);
                    
                if (!itemsError && data) {
                    dealItems = dealItems.concat(data);
                }
            }
        }

        // Calculate Summary Stats (on filtered data)
        const wonDeals = filteredDeals.filter(d => d.deal_status === 'זכייה');
        const pendingDeals = filteredDeals.filter(d => ['חדש', 'ממתין', 'טיוטה'].includes(d.deal_status));
        const totalSales = wonDeals.reduce((sum, deal) => sum + (deal.final_amount || 0), 0);
        
        // Calculate Expenses (on filtered data)
        const activeOrders = filteredSupplierOrders.filter(o => o.order_status !== 'בוטל');
        const rateCache = {}; // Local to this function for backward compat with return logic
        
        await Promise.all(activeOrders.map(async (o) => {
             const dateStr = o.created_at ? new Date(o.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
             const rate = await getExchangeRate(dateStr, 'USD');
             rateCache[dateStr] = rate;
        }));

        const totalSupplierExpenses = activeOrders.reduce((sum, o) => {
             const dateStr = o.created_at ? new Date(o.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
             const rate = rateCache[dateStr] || 3.6;
             return sum + ((o.total_amount || 0) * rate);
        }, 0);
            
        const totalOrdersCount = filteredSupplierOrders.length;
        const openOrdersCount = filteredSupplierOrders.filter(o => !['התקבל', 'בוטל'].includes(o.order_status)).length;
        
        // Update DOM
        const expensesEl = document.getElementById('report-total-expenses');
        const ordersCountEl = document.getElementById('report-total-supplier-orders');
        const openOrdersEl = document.getElementById('report-open-supplier-orders');
        const totalSalesEl = document.getElementById('report-total-sales');
        const wonEl = document.getElementById('report-deals-won');
        const pendingEl = document.getElementById('report-deals-pending');

        if (expensesEl) expensesEl.textContent = `₪${totalSupplierExpenses.toLocaleString()}`;
        if (ordersCountEl) ordersCountEl.textContent = totalOrdersCount;
        if (openOrdersEl) openOrdersEl.textContent = openOrdersCount;
        if (totalSalesEl) totalSalesEl.textContent = `₪${totalSales.toLocaleString()}`;
        if (wonEl) wonEl.textContent = wonDeals.length;
        if (pendingEl) pendingEl.textContent = pendingDeals.length;

        // Render Charts
        renderSalesChart(deals.filter(d => d.deal_status === 'זכייה'), year);
        renderStatusChart(deals);
        if (typeof customers === 'undefined' || !customers || customers.length === 0) await loadCustomers();
        renderCustomersChart();

        // Business Insights
        if (typeof loadBusinessInsights === 'function') loadBusinessInsights(filteredDeals, customers, dealItems);

        // Top Products (filtered by month if selected)
        const dealsStatusMap = deals.reduce((acc, deal) => {
            acc[deal.deal_id] = deal.deal_status;
            return acc;
        }, {});
        
        let filteredItems = dealItems;
        if (month) {
             const m = parseInt(month) - 1;
             const monthDealIds = new Set(deals.filter(d => new Date(d.created_at).getMonth() === m).map(d => d.deal_id));
             filteredItems = dealItems.filter(item => monthDealIds.has(item.deal_id));
        }
        renderProductsChart(filteredItems, dealsStatusMap);

        showAlert('הדוחות עודכנו בהצלחה', 'success');
    } catch (error) {
        console.error('❌ Error loading reports:', error);
        showAlert('שגיאה בטעינת דוחות: ' + error.message, 'error');
    }
}

function renderSalesChart(wonDeals, yearSelection) {
    const ctx = document.getElementById('salesChart').getContext('2d');
    
    // Group by month
    const months = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
    const monthlyData = new Array(12).fill(0);

    wonDeals.forEach(deal => {
        const date = new Date(deal.created_at);
        if (date.getFullYear() === yearSelection) {
            monthlyData[date.getMonth()] += (deal.final_amount || 0);
        }
    });

    if (chartInstances.sales) chartInstances.sales.destroy();

    chartInstances.sales = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [{
                label: `מכירות ${yearSelection} (₪)`,
                data: monthlyData,
                backgroundColor: '#3b82f6',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

function renderStatusChart(deals) {
    const ctx = document.getElementById('statusChart').getContext('2d');
    
    const statusCounts = {};
    deals.forEach(deal => {
        statusCounts[deal.deal_status] = (statusCounts[deal.deal_status] || 0) + 1;
    });

    const labels = Object.keys(statusCounts).map(l => l === 'זכייה' ? 'נסגר' : l);
    const data = Object.values(statusCounts);
    
    const colors = {
        'טיוטה': '#94a3b8',
        'חדש': '#3b82f6',
        'ממתין': '#f59e0b',
        'נסגר': '#10b981', 
        'זכייה': '#10b981', 
        'הפסד': '#ef4444'
    };

    const bgColors = labels.map(label => colors[label] || '#cbd5e1');

    if (chartInstances.status) chartInstances.status.destroy();

    chartInstances.status = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: bgColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

function renderCustomersChart() {
    const ctx = document.getElementById('customersChart').getContext('2d');
    
    // Use global customers array
    const typeCounts = {};
    customers.forEach(c => {
        const type = c.customer_type || 'אחר';
        typeCounts[type] = (typeCounts[type] || 0) + 1;
    });

    const labels = Object.keys(typeCounts);
    const data = Object.values(typeCounts);

    if (chartInstances.customers) chartInstances.customers.destroy();

    chartInstances.customers = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#8b5cf6', '#ec4899', '#f97316', '#06b6d4', '#84cc16', '#64748b'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

function renderProductsChart(dealItems, dealsStatusMap) {
    const ctx = document.getElementById('productsChart').getContext('2d');
    
    // Filter only won deals items using the map
    const wonItems = dealItems.filter(item => dealsStatusMap[item.deal_id] === 'זכייה');
    
    const productStats = {};
    
    wonItems.forEach(item => {
        const name = item.products?.product_name || 'מוצר לא ידוע';
        productStats[name] = (productStats[name] || 0) + item.quantity;
    });

    // Sort by quantity desc and take top 5
    const sortedProducts = Object.entries(productStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    const labels = sortedProducts.map(p => p[0]);
    const data = sortedProducts.map(p => p[1]);

    if (chartInstances.products) chartInstances.products.destroy();

    chartInstances.products = new Chart(ctx, {
        type: 'bar',
        indexAxis: 'y', // Horizontal bar
        data: {
            labels: labels,
            datasets: [{
                label: 'כמות שנמכרה',
                data: data,
                backgroundColor: '#10b981',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { beginAtZero: true }
            }
        }
    });
}

// ============================================
// Export to Excel Functions
// ============================================

function exportToExcel(data, headers, fileName) {
    if (!data || data.length === 0) {
        showAlert('אין נתונים לייצוא', 'warning');
        return;
    }

    try {
        // Map data to headers
        const exportData = data.map(item => {
            const row = {};
            // If headers is an object mapping key -> label
            if (headers && !Array.isArray(headers) && typeof headers === 'object') {
                Object.keys(headers).forEach(key => {
                    // Handle nested properties (e.g., 'customer.name')
                    const value = key.split('.').reduce((obj, k) => (obj || {})[k], item);
                    row[headers[key]] = value !== undefined && value !== null ? value : '';
                });
            } 
            // If headers is just a list of keys, use keys as labels (fallback)
            else {
                return item;
            }
            return row;
        });

        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.json_to_sheet(exportData);
        
        // RTL direction for the sheet
        ws['!cols'] = Object.keys(exportData[0]).map(() => ({ wch: 20 })); // Set default width
        if (!wb.Workbook) wb.Workbook = {};
        if (!wb.Workbook.Views) wb.Workbook.Views = [];
        wb.Workbook.Views[0] = { RTL: true };

        XLSX.utils.book_append_sheet(wb, ws, "ייצוא נתונים");
        
        // Generate filename with date
        const date = new Date().toISOString().split('T')[0];
        const fullFileName = `${fileName}_${date}.xlsx`;
        
        XLSX.writeFile(wb, fullFileName);
        
        showAlert('הקובץ יוצא בהצלחה', 'success');
    } catch (error) {
        console.error('Export error:', error);
        showAlert('שגיאה בייצוא הנתונים: ' + error.message, 'error');
    }
}

async function exportThisWeek() {
    // Re-use logic from loadThisWeek to get data
    // Or just fetch with current filters
    const typeFilter = document.getElementById('filter-thisweek-type')?.value || '';
    const statusFilter = document.getElementById('filter-thisweek-status')?.value || '';
    const creatorFilter = document.getElementById('filter-thisweek-creator')?.value || '';
    const { startOfWeek, endOfWeek } = getWeekDates(currentWeekOffset);
    
    let query = supabaseClient
        .from('activities')
        .select(`
            *,
            deals (
                deal_status,
                customers (business_name)
            ),
            customers (business_name)
        `)
        .neq('activity_type', 'הערה')
        .gte('activity_date', startOfWeek.toISOString())
        .lte('activity_date', endOfWeek.toISOString());
    
    if (typeFilter) query = query.eq('activity_type', typeFilter);
    if (creatorFilter) query = query.eq('created_by', creatorFilter);
    if (statusFilter === 'pending') query = query.or('completed.is.null,completed.eq.false');
    else if (statusFilter === 'completed') query = query.eq('completed', true);
    
    const { data, error } = await query;
    if (error) {
        console.error(error);
        showAlert('שגיאה בטעינת נתונים לייצוא', 'error');
        return;
    }

    const headers = {
        'activity_date': 'תאריך',
        'activity_type': 'סוג',
        'description': 'תיאור',
        'customers.business_name': 'לקוח',
        'deal_id': 'מזהה עסקה', // Simplified
        'created_by': 'נוצר ע"י',
        'completed': 'בוצע'
    };
    
    // Add logic to get customer name correctly from either deal relation or direct customer relation
    const processedData = data.map(item => {
        const customerName = item.deals?.customers?.business_name || item.customers?.business_name || 'כללי';
        return {
            ...item,
            'customers': { business_name: customerName },
             'completed': item.completed ? 'כן' : 'לא',
             'activity_date': new Date(item.activity_date).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
        };
    });

    exportToExcel(processedData, headers, 'פעילויות_השבוע');
}

async function exportDeals() {
    const statusFilter = document.getElementById('filter-status')?.value || '';
    
    let query = supabaseClient
        .from('deals')
        .select(`
            *,
            customers (business_name, contact_name, phone)
        `)
        .order('created_at', { ascending: false });

    if (statusFilter) query = query.eq('deal_status', statusFilter);
    
    const { data: deals, error } = await query;
    if (error) {
        console.error(error);
        showAlert('שגיאה בטעינת נתונים לייצוא', 'error');
        return;
    }

    // Client-side filtering for customer name if needed (replicating loadDealsHistory logic)
    const searchFilter = document.getElementById('filter-customer')?.value.toLowerCase();
    let filteredDeals = deals;
    if (searchFilter) {
        filteredDeals = deals.filter(deal => 
            deal.customers?.business_name?.toLowerCase().includes(searchFilter)
        );
    }

    const headers = {
        'created_at': 'תאריך יצירה',
        'customers.business_name': 'שם עסק',
        'customers.contact_name': 'איש קשר',
        'customers.phone': 'טלפון',
        'deal_status': 'סטטוס',
        'final_amount': 'סכום (₪)',
        'notes': 'הערות'
    };
    
    // Add sorting logic if needed, but default is fine
    const processedData = filteredDeals.map(d => ({
        ...d,
        created_at: new Date(d.created_at).toLocaleDateString('he-IL'),
        deal_status: d.deal_status === 'זכייה' ? 'נסגר' : d.deal_status // Align with terminology
    }));

    exportToExcel(processedData, headers, 'היסטוריית_עסקאות');
}

async function exportActivities() {
    const typeFilter = document.getElementById('filter-activity-type')?.value || '';
    const statusFilter = document.getElementById('filter-activity-status')?.value || '';
    const creatorFilter = document.getElementById('filter-activity-creator')?.value || '';
    const searchFilter = document.getElementById('filter-activity-search')?.value.toLowerCase() || '';

    let query = supabaseClient
        .from('activities')
        .select(`
            *,
            customers (business_name),
            deals (deal_id, customers(business_name))
        `)
        .neq('activity_type', 'הערה');

    if (typeFilter) query = query.eq('activity_type', typeFilter);
    if (creatorFilter) query = query.eq('created_by', creatorFilter);
    if (statusFilter === 'pending') query = query.or('completed.is.null,completed.eq.false');
    else if (statusFilter === 'completed') query = query.eq('completed', true);

    const { data, error } = await query;
    if (error) {
        console.error(error);
        showAlert('שגיאה בטעינת נתונים לייצוא', 'error');
        return;
    }

    let filtered = data;
    if (searchFilter) {
        filtered = data.filter(a => a.description?.toLowerCase().includes(searchFilter));
    }

    const headers = {
        'activity_date': 'תאריך',
        'activity_type': 'סוג',
        'customer_name': 'לקוח', // Custom field
        'description': 'תיאור',
        'completed': 'סטטוס',
        'created_by': 'נוצר ע"י'
    };

    const processedData = filtered.map(item => ({
        ...item,
        customer_name: item.customers?.business_name || item.deals?.customers?.business_name || 'כללי',
        activity_date: new Date(item.activity_date).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
        completed: item.completed ? 'בוצע' : 'ממתין'
    }));

    exportToExcel(processedData, headers, 'פעילויות');
}

function exportCustomers() {
    // Customers are already loaded in global variable `customers` usually, but we filter them client side
    // It's safer to re-apply current filters to the global list
    
    // Check if customers loaded
    if (typeof customers === 'undefined' || !customers) {
        showAlert('טוען נתונים...', 'info');
        loadCustomers().then(exportCustomers);
        return;
    }

    const searchInput = document.getElementById('filter-customer-list-search')?.value.toLowerCase() || '';
    const typeFilter = document.getElementById('filter-customer-type')?.value || '';
    const cityFilter = document.getElementById('filter-customer-city')?.value.toLowerCase() || '';
    const sourceFilter = document.getElementById('filter-customer-source')?.value.toLowerCase() || '';

    let filtered = customers.filter(c => {
        const matchesSearch = !searchInput || 
            (c.business_name && c.business_name.toLowerCase().includes(searchInput)) ||
            (c.contact_name && c.contact_name.toLowerCase().includes(searchInput)) ||
            (c.phone && c.phone.includes(searchInput)) ||
            (c.email && c.email.toLowerCase().includes(searchInput));
            
        const matchesType = !typeFilter || c.customer_type === typeFilter;
        const matchesCity = !cityFilter || (c.city && c.city.toLowerCase().includes(cityFilter));
        const matchesSource = !sourceFilter || (c.source && c.source.toLowerCase().includes(sourceFilter));
        
        return matchesSearch && matchesType && matchesCity && matchesSource;
    });

    const processedData = filtered.map(c => {
        const { text, data } = extractExtendedData(c.notes || '');
        let additionalAddrsStr = '';
        if (data?.additional_addresses && Array.isArray(data.additional_addresses)) {
             additionalAddrsStr = data.additional_addresses.map(a => `${a.address} (${a.description || ''})`).join(', ');
        }
        
        return {
            ...c,
            notes: text,
            additional_addresses: additionalAddrsStr // Add to object so exportToExcel can find it
        };
    });

    const headers = {
        'business_name': 'שם עסק',
        'contact_name': 'איש קשר',
        'phone': 'טלפון',
        'email': 'אימייל',
        'city': 'כתובת',
        'customer_type': 'סוג לקוח',
        'source': 'מקור',
        'notes': 'הערות',
        'additional_addresses': 'כתובות נוספות'
    };

    exportToExcel(processedData, headers, 'לקוחות');
}

function exportContacts() {
    // Check if contacts loaded
    if (typeof contacts === 'undefined' || !contacts) {
        showAlert('טוען נתונים...', 'info');
        loadContacts().then(exportContacts);
        return;
    }
    
    const searchInput = document.getElementById('filter-contact-search')?.value.toLowerCase() || '';
    const customerFilter = document.getElementById('filter-contact-customer')?.value || '';

    let filtered = contacts.filter(c => {
        const matchesSearch = !searchInput ||
            (c.contact_name && c.contact_name.toLowerCase().includes(searchInput)) ||
            (c.phone && c.phone.includes(searchInput)) ||
            (c.email && c.email.toLowerCase().includes(searchInput));
        
        const matchesCustomer = !customerFilter || c.customer_id === customerFilter;
        
        return matchesSearch && matchesCustomer;
    });

    const headers = {
        'contact_name': 'שם',
        'role': 'תפקיד',
        'phone': 'טלפון',
        'email': 'אימייל',
        'customer_name': 'לקוח מקושר'
    };

    // Enrich with customer name
    const processedData = filtered.map(c => {
        const cust = customers.find(cus => cus.customer_id === c.customer_id);
        return {
            ...c,
            customer_name: cust ? cust.business_name : ''
        };
    });

    exportToExcel(processedData, headers, 'אנשי_קשר');
}

function exportProducts() {
    if (typeof products === 'undefined' || !products) {
        showAlert('טוען נתונים...', 'info');
        loadProducts().then(exportProducts);
        return;
    }

    const searchInput = document.getElementById('filter-product-search')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('filter-product-category')?.value || '';

    let filtered = products.filter(p => {
        const matchesSearch = !searchInput ||
            (p.product_name && p.product_name.toLowerCase().includes(searchInput)) ||
            (p.sku && p.sku.toLowerCase().includes(searchInput));
        
        const matchesCategory = !categoryFilter || p.category === categoryFilter;
        
        return matchesSearch && matchesCategory;
    });

    const headers = {
        'sku': 'מק"ט',
        'product_name': 'שם מוצר',
        'category': 'קטגוריה',
        'price': 'מחיר'
    };

    exportToExcel(filtered, headers, 'מוצרים');
}

async function exportAuditLog() {
    const actionFilter = document.getElementById('filter-audit-action')?.value || '';
    const entityFilter = document.getElementById('filter-audit-entity')?.value || '';
    const searchFilter = document.getElementById('filter-audit-search')?.value.toLowerCase() || '';
    const performerFilter = document.getElementById('filter-audit-performer')?.value || '';
    const dateFilter = document.getElementById('filter-audit-date')?.value || '';

    let query = supabaseClient
        .from('audit_log')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1000); // Reasonable limit for export

    if (actionFilter) {
        if (actionFilter === 'reschedule') {
            query = query.or('action_type.eq.reschedule,entity_type.eq.activity');
        } else {
            query = query.eq('action_type', actionFilter);
        }
    }
    if (entityFilter) query = query.eq('entity_type', entityFilter);
    if (performerFilter) query = query.eq('performed_by', performerFilter);
    
    // Apply date filter logic (simplified for export, ideally redundant with loadAuditLog)
    
    const { data, error } = await query;
    if (error) {
        console.error(error);
        showAlert('שגיאה בטעינת נתונים לייצוא', 'error');
        return;
    }

    const isAuditDateChange = (log) => {
        if (!log) return false;
        if (log.action_type === 'reschedule') return true;
        if (log.entity_type !== 'activity') return false;
        const oldDate = log.old_value?.activity_date;
        const newDate = log.new_value?.activity_date;
        if (newDate && (!oldDate || oldDate !== newDate)) return true;
        const desc = log.description || '';
        return desc.includes('דחיי') || desc.includes('הקדמ') || desc.includes('שינוי מועד') || desc.includes('מועד') || desc.includes('לשבוע הבא');
    };

    let filtered = data;
    if (searchFilter) {
        filtered = data.filter(log => 
            (log.description && log.description.toLowerCase().includes(searchFilter)) ||
            (log.entity_name && log.entity_name.toLowerCase().includes(searchFilter))
        );
    }

    if (actionFilter === 'reschedule') {
        filtered = filtered.filter(log => isAuditDateChange(log));
    }
    
    // Filter by date if needed (client side for simplicity or replicate getQueryDateRange)
    if (dateFilter) {
        const today = new Date();
        today.setHours(0,0,0,0);
        
        filtered = filtered.filter(log => {
            const logDate = new Date(log.created_at);
            if (dateFilter === 'today') return logDate >= today;
            if (dateFilter === 'week') {
                const weekAgo = new Date(today);
                weekAgo.setDate(today.getDate() - 7);
                return logDate >= weekAgo;
            }
            if (dateFilter === 'month') {
                const monthAgo = new Date(today);
                monthAgo.setMonth(today.getMonth() - 1);
                return logDate >= monthAgo;
            }
            return true;
        });
    }

    const headers = {
        'created_at': 'תאריך',
        'performed_by': 'בוצע ע"י',
        'action_type': 'פעולה',
        'entity_type': 'סוג',
        'entity_name': 'שם',
        'description': 'תיאור'
    };

    const actionMap = {
        'create': 'יצירה',
        'update': 'עדכון',
        'delete': 'מחיקה',
        'reschedule': 'שינוי מועד'
    };
    
    const entityMap = {
        'customer': 'לקוח',
        'deal': 'עסקה',
        'product': 'מוצר',
        'activity': 'פעילות',
        'contact': 'איש קשר'
    };

    const processedData = filtered.map(log => {
        const isDateChange = isAuditDateChange(log);
        return {
            ...log,
            created_at: new Date(log.created_at).toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
            action_type: isDateChange ? 'שינוי מועד' : (actionMap[log.action_type] || log.action_type),
            entity_type: entityMap[log.entity_type] || log.entity_type
        };
    });

    exportToExcel(processedData, headers, 'יומן_פעולות');
}

async function loadCustomerDeals(customerId, containerId = 'view-customer-deals-list') {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '<div class="spinner"></div>';
    
    try {
        const { data: deals, error } = await supabaseClient
            .from('deals')
            .select('*, customers(business_name)')
            .eq('customer_id', customerId)
            .order('created_at', { ascending: false });
            
        if (error) throw error;
        
        if (!deals || deals.length === 0) {
            container.innerHTML = '<p style="color: var(--text-tertiary); text-align: center;">אין עסקאות עבור לקוח זה</p>';
            return;
        }
        
        container.innerHTML = deals.map(deal => {
            const dateObj = new Date(deal.created_at);
            const formattedDate = formatDateWithDay(deal.created_at);
            
            // Format title
            const dealDay = String(dateObj.getDate()).padStart(2, '0');
            const dealMonth = String(dateObj.getMonth() + 1).padStart(2, '0');
            const dealYear = dateObj.getFullYear();
            const dealTitle = `הצעת מחיר עבור ${deal.customers?.business_name || 'לקוח'} ${dealDay}${dealMonth}${dealYear}`;

            const statusBadgeClass = {
                'טיוטה': 'badge-pending',
                'חדש': 'badge-new',
                'ממתין': 'badge-pending',
                'זכייה': 'badge-won',
                'הפסד': 'badge-lost'
            }[deal.deal_status] || 'badge-new';
            
            const statusDisplay = deal.deal_status === 'זכייה' ? 'נסגר' : (deal.deal_status === 'הפסד' ? 'בוטל' : deal.deal_status);

            return `
                <div style="padding: 0.75rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                    <div style="flex: 1;">
                        <div style="font-weight: 600; margin-bottom: 0.25rem;" class="deal-link clickable-text" onclick="window.returnToCustomerId = '${customerId}'; closeCustomerDetailsModal(); viewDealDetails('${deal.deal_id}');">
                            ${APP_ICONS.BRIEFCASE} <span class="sensitive-data">${dealTitle}</span>
                        </div>
                        <div style="font-size: 0.85rem; color: var(--text-tertiary);">
                            ${formattedDate} • ₪${(deal.final_amount || 0).toLocaleString()}
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span class="badge ${statusBadgeClass}" style="font-size: 0.75rem;">${statusDisplay}</span>
                        <button class="btn btn-sm btn-primary" onclick="window.returnToCustomerId = '${customerId}'; closeCustomerDetailsModal(); viewDealDetails('${deal.deal_id}');" title="צפה בפרטים">${APP_ICONS.EYE}</button>
                    </div>
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Error loading customer deals:', error);
        container.innerHTML = `<p style="color: var(--error-color);">שגיאה בטעינת עסקאות: ${error.message}</p>`;
    }
}

// ============================================
// Business Insights & Interactive Reports
// ============================================

function loadBusinessInsights(deals, customers, dealItems) {
    const container = document.getElementById('insights-content');
    if (!container) return;

    // Filter won deals for accurate data
    const wonDeals = deals.filter(d => d.deal_status === 'זכייה');
    
    // 1. Calculate Average Deal Size
    const totalRevenue = wonDeals.reduce((sum, d) => sum + (d.final_amount || 0), 0);
    const avgDealSize = wonDeals.length > 0 ? totalRevenue / wonDeals.length : 0;
    
    // 2. Calculate Win Rate (Won / Total Closed) - Considering closed as Won or Lost
    const closedDeals = deals.filter(d => ['זכייה', 'הפסד'].includes(d.deal_status));
    const winRate = closedDeals.length > 0 ? (wonDeals.length / closedDeals.length) * 100 : 0;
    
    // 3. Top Product Category
    const categoryRevenue = {};
    dealItems.forEach(item => {
        // We need product category, but item only has product name from current query
        // This is an estimation or we need full product data.
        // Let's rely on product name for "Top Product" instead of category for now to be safe, 
        // or check if products global is available.
    });

    // 3. Top Customer (by Revenue)
    const customerRevenue = {};
    wonDeals.forEach(deal => {
        if (deal.customer_id) {
            customerRevenue[deal.customer_id] = (customerRevenue[deal.customer_id] || 0) + (deal.final_amount || 0);
        }
    });
    
    let topCustomer = { name: 'אין נתונים', revenue: 0 };
    let topCustomerId = null;
    for (const [custId, revenue] of Object.entries(customerRevenue)) {
        if (revenue > topCustomer.revenue) {
            topCustomer.revenue = revenue;
            topCustomerId = custId;
        }
    }
    
    if (topCustomerId && customers) {
        const cust = customers.find(c => c.customer_id === topCustomerId);
        if (cust) topCustomer.name = cust.business_name;
    }

    // 4. Monthly Growth (This month vs Last month)
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    
    const thisMonthRevenue = wonDeals
        .filter(d => {
            const date = new Date(d.created_at);
            return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
        })
        .reduce((sum, d) => sum + (d.final_amount || 0), 0);
        
    const lastMonthRevenue = wonDeals
        .filter(d => {
            const date = new Date(d.created_at);
            return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear;
        })
        .reduce((sum, d) => sum + (d.final_amount || 0), 0);
        
    let growthRate = 0;
    if (lastMonthRevenue > 0) {
        growthRate = ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue) * 100;
    } else if (thisMonthRevenue > 0) {
        growthRate = 100; // 100% growth from 0
    }

    // Render Insights
    container.innerHTML = `
        <div class="insight-card" style="padding: 1rem; border-right: 3px solid var(--primary-color);">
            <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.25rem;">גודל עסקה ממוצע</div>
            <div style="font-size: 1.25rem; font-weight: 700;">₪${avgDealSize.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            <div style="font-size: 0.8rem; color: var(--text-tertiary);">מתוך ${wonDeals.length} עסקאות שנסגרו</div>
        </div>
        
        <div class="insight-card" style="padding: 1rem; border-right: 3px solid var(--success-color);">
            <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.25rem;">אחוז סגירה (Win Rate)</div>
            <div style="font-size: 1.25rem; font-weight: 700;">${winRate.toFixed(1)}%</div>
            <div style="font-size: 0.8rem; color: var(--text-tertiary);">מתוך ${closedDeals.length} עסקאות שהסתיימו</div>
        </div>
        
        <div class="insight-card" style="padding: 1rem; border-right: 3px solid var(--warning-color);">
            <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.25rem;">לקוח מוביל</div>
            <div style="font-size: 1.1rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${topCustomer.name}</div>
            <div style="font-size: 0.8rem; color: var(--text-tertiary);">הכנסות: ₪${topCustomer.revenue.toLocaleString()}</div>
        </div>
        
        <div class="insight-card" style="padding: 1rem; border-right: 3px solid ${growthRate >= 0 ? 'var(--success-color)' : 'var(--error-color)'};">
            <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.25rem;">צמיחה חודשית</div>
            <div style="font-size: 1.25rem; font-weight: 700; color: ${growthRate >= 0 ? 'var(--success-color)' : 'var(--error-color)'};">
                ${growthRate >= 0 ? '▲' : '▼'} ${Math.abs(growthRate).toFixed(1)}%
            </div>
            <div style="font-size: 0.8rem; color: var(--text-tertiary);">בהשוואה לחודש שעבר</div>
        </div>
    `;
}

async function exportInteractiveReport() {
    showAlert('מייצר דוח אינטראקטיבי...', 'info');
    
    try {
        // Collect current stats and HTML
        const totalSales = document.getElementById('report-total-sales').textContent;
        const wonDeals = document.getElementById('report-deals-won').textContent;
        const pendingDeals = document.getElementById('report-deals-pending').textContent;
        
        // Capture new Supplier Stats
        const totalExpenses = document.getElementById('report-total-expenses')?.textContent || '₪0.00';
        const totalSupplierOrders = document.getElementById('report-total-supplier-orders')?.textContent || '0';
        const openSupplierOrders = document.getElementById('report-open-supplier-orders')?.textContent || '0';

        const insightsHTML = document.getElementById('insights-content').innerHTML;

        // Capture Chart Data (Images) using toDataURL
        // Note: Charts must be rendered for this to work.
        const salesChart = document.getElementById('salesChart');
        const statusChart = document.getElementById('statusChart');
        const customersChart = document.getElementById('customersChart');
        const productsChart = document.getElementById('productsChart');

        const salesImg = salesChart ? salesChart.toDataURL('image/png') : '';
        const statusImg = statusChart ? statusChart.toDataURL('image/png') : '';
        const customersImg = customersChart ? customersChart.toDataURL('image/png') : '';
        const productsImg = productsChart ? productsChart.toDataURL('image/png') : '';

        // Generate full HTML content
        const htmlContent = `
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>דוח פעילות עסקי - מערכת CRM</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f8fafc; color: #1e293b; max-width: 1200px; margin: 0 auto; padding: 2rem; }
        h1 { text-align: center; color: #2563eb; margin-bottom: 0.5rem; }
        .date { text-align: center; color: #64748b; margin-bottom: 3rem; }
        
        .summary-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-bottom: 2rem; } /* Reduced margin */
        .card { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); text-align: center; }
        .card h3 { margin: 0 0 0.5rem 0; font-size: 1rem; color: #64748b; }
        .card .value { font-size: 2rem; font-weight: 800; color: #0f172a; }
        
        .insights-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-bottom: 3rem; background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }
        .insight-card { padding: 1rem; border-right: 3px solid #e2e8f0; }
        
        .charts-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 2rem; }
        .chart-box { background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); text-align: center; }
        .chart-box img { max-width: 100%; height: auto; }
        .chart-box h3 { margin-bottom: 1rem; color: #334155; }
        
        @media print { body { padding: 0; background: white; } .chart-box { box-shadow: none; border: 1px solid #ddd; } }
    </style>
</head>
<body>
    <h1>דוח פעילות ונתונים עסקיים</h1>
    <div class="date">נכון לתאריך: ${formatDateWithDay(new Date())} בשעה ${new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}</div>

    <div class="summary-grid">
        <div class="card">
            <h3>סה"כ מכירות</h3>
            <div class="value" style="color: #2563eb;">${totalSales}</div>
        </div>
        <div class="card">
            <h3>עסקאות שנסגרו</h3>
            <div class="value" style="color: #10b981;">${wonDeals}</div>
        </div>
        <div class="card">
            <h3>עסקאות בהמתנה</h3>
            <div class="value" style="color: #f59e0b;">${pendingDeals}</div>
        </div>
    </div>
    
    <h3 style="text-align: center; color: #64748b; margin-bottom: 1rem; margin-top: 1rem; border-top: 1px solid #e2e8f0; padding-top: 2rem;">רכש וספקים</h3>
    <div class="summary-grid">
        <div class="card">
            <h3>סה"כ הוצאות רכש</h3>
            <div class="value" style="color: #ef4444;">${totalExpenses}</div>
        </div>
        <div class="card">
            <h3>הזמנות רכש</h3>
            <div class="value" style="color: #8b5cf6;">${totalSupplierOrders}</div>
        </div>
        <div class="card">
            <h3>הזמנות פתוחות</h3>
            <div class="value" style="color: #f59e0b;">${openSupplierOrders}</div>
        </div>
    </div>

    <h2 style="font-size: 1.2rem; margin-bottom: 1rem;">💡 תובנות עסקיות</h2>
    <div class="insights-grid">
        ${insightsHTML}
    </div>

    <h2 style="font-size: 1.2rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg> גרפים ומגמות</h2>
    <div class="charts-grid">
        <div class="chart-box">
            <h3>מכירות חודשיות</h3>
            <img src="${salesImg}" alt="Sales Chart">
        </div>
        <div class="chart-box">
            <h3>סטטוס עסקאות</h3>
            <img src="${statusImg}" alt="Status Chart">
        </div>
        <div class="chart-box">
            <h3>פילוח לקוחות</h3>
            <img src="${customersImg}" alt="Customers Chart">
        </div>
        <div class="chart-box">
            <h3>מוצרים מובילים</h3>
            <img src="${productsImg}" alt="Products Chart">
        </div>
    </div>
    
    <div style="text-align: center; margin-top: 3rem; color: #94a3b8; font-size: 0.9rem;">
        הופק ע"י מערכת ניהול CRM
    </div>
</body>
</html>
        `;

        // Create Blob and Download
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `crm_report_${new Date().toISOString().split('T')[0]}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showAlert('הדוח יוצא בהצלחה!', 'success');

    } catch (error) {
        console.error('Export Error:', error);
        showAlert('שגיאה ביצוא הדוח: ' + error.message, 'error');
    }
}

function populateCityFilter() {
    const citySelect = document.getElementById('filter-customer-city');
    if (!citySelect) return;

    const currentVal = citySelect.value;
    const cityCounts = {};
    
    customers.forEach(c => {
        const city = getCityFromAddress(c.city);
        if (city) {
             cityCounts[city] = (cityCounts[city] || 0) + 1;
        }
    });

    const sortedCities = Object.keys(cityCounts).sort((a, b) => a.localeCompare(b, 'he'));

    let html = '<option value="">כל הערים</option>';
    sortedCities.forEach(city => {
        html += `<option value="${city}">${city} (${cityCounts[city]})</option>`;
    });

    citySelect.innerHTML = html;
    
    if (currentVal && cityCounts[currentVal]) {
        citySelect.value = currentVal;
    }
}

// ============================================
// Global Search Logic
// ============================================

let searchDebounceTimer;

function debounceSearch(event) {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
        performGlobalSearch();
    }, 500);
}

async function performGlobalSearch() {
    const query = document.getElementById('global-search-input').value.trim().toLowerCase();
    const container = document.getElementById('search-results-container');
    
    if (query.length < 2) {
        container.innerHTML = `
            <div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">
                <p style="font-size: 1.2rem;">הקלד לפחות 2 תווים לחיפוש</p>
            </div>`;
        return;
    }

    container.innerHTML = '<div class="spinner"></div>';
    
    const includeCustomers = document.getElementById('search-customers').checked;
    const includeContacts = document.getElementById('search-contacts').checked;
    const includeDeals = document.getElementById('search-deals').checked;
    const includeActivities = document.getElementById('search-activities').checked;
    const includeProducts = document.getElementById('search-products').checked;

    const results = {
        customers: [],
        contacts: [],
        deals: [],
        activities: [],
        products: []
    };

    const promises = [];

    // 1. Search Customers (Server - DB ILIKE)
    if (includeCustomers) {
        const custPromise = supabaseClient
            .from('customers')
            .select('*, primary_contact:contacts!customers_primary_contact_id_fkey(contact_name)')
            .or(`business_name.ilike.%${query}%,contact_name.ilike.%${query}%,phone.ilike.%${query}%,city.ilike.%${query}%,email.ilike.%${query}%`)
            .limit(20)
            .then(({data}) => {
                if (data) results.customers = data;
            });
         promises.push(custPromise);
    }

    // 1.5 Search Contacts
    if (includeContacts) {
        const contPromise = supabaseClient
            .from('contacts')
            .select('*, customers(business_name)')
            .or(`contact_name.ilike.%${query}%,phone.ilike.%${query}%,email.ilike.%${query}%,role.ilike.%${query}%`)
            .limit(20)
            .then(({data, error}) => {
                if (error) throw error;
                if (data) results.contacts = data;
            })
            .catch(async (err) => {
                console.warn('Contact search with join failed, trying simple search:', err);
                // Fallback: Simple search without join (in case FK is missing)
                const { data: contacts } = await supabaseClient
                    .from('contacts')
                    .select('*')
                    .or(`contact_name.ilike.%${query}%,phone.ilike.%${query}%,email.ilike.%${query}%`)
                    .limit(20);
                
                if (contacts && contacts.length > 0) {
                    // Manually fetch linked customer names since join failed
                    const customerIds = [...new Set(contacts.map(c => c.customer_id).filter(id => id))];
                    
                    if (customerIds.length > 0) {
                        const { data: customers } = await supabaseClient
                            .from('customers')
                            .select('customer_id, business_name')
                            .in('customer_id', customerIds);
                            
                        const custMap = {};
                        if (customers) {
                            customers.forEach(cust => custMap[cust.customer_id] = cust.business_name);
                        }
                        
                        // Attach business_name to contact objects
                        contacts.forEach(c => {
                            if (c.customer_id && custMap[c.customer_id]) {
                                c.customers = { business_name: custMap[c.customer_id] };
                            }
                        });
                    }
                    results.contacts = contacts;
                }
            });
        promises.push(contPromise);
    }

    // 2. Search Products (Server - DB ILIKE)
    if (includeProducts) {
       const prodPromise = supabaseClient
            .from('products')
            .select('*')
            .or(`product_name.ilike.%${query}%,sku.ilike.%${query}%,description.ilike.%${query}%`)
            .limit(20)
            .then(({data}) => {
                if (data) results.products = data;
            });
       promises.push(prodPromise);
    }

    // 4. Search Activities (Server - DB ILIKE)
    // Searches description (notes) and type
    if (includeActivities) {
        const actPromise = supabaseClient
            .from('activities')
            .select('*, customers(business_name), deals(deal_id)')
            .or(`description.ilike.%${query}%,activity_type.ilike.%${query}%`)
            .limit(20)
            .order('activity_date', { ascending: false })
            .then(({data}) => {
                if (data) results.activities = data;
            });
        promises.push(actPromise);
    }

    await Promise.all(promises);
    
    renderGlobalSearchResults(results, query);
}

function renderGlobalSearchResults(results, query) {
    const container = document.getElementById('search-results-container');
    let html = '';
    let foundAny = false;
    
    // Customers
    if (results.customers.length > 0) {
        foundAny = true;
        html += `<h3 style="margin-top: 1rem; color: var(--text-primary);">👥 לקוחות (${results.customers.length})</h3>`;
        html += `<div class="table-responsive"><table class="items-table" style="width:100%">
            <thead><tr><th>שם העסק</th><th>איש קשר</th><th>טלפון</th><th>כתובת</th><th>פעולות</th></tr></thead>
            <tbody>`;
        results.customers.forEach(c => {
             html += `<tr>
                <td><strong><span class="sensitive-data">${highlight(c.business_name, query)}</span></strong></td>
                <td>${(c.primary_contact?.contact_name || c.contact_name) ? `<span class="sensitive-data">${highlight(c.primary_contact?.contact_name || c.contact_name, query)}</span>` : '-'}</td>
                <td>${c.phone ? `<span class="sensitive-data">${highlight(c.phone, query)}</span>` : '-'}</td>
                <td>${c.city ? `<span class="sensitive-data">${highlight(c.city, query)}</span>` : '-'}</td>
                <td><button class="btn btn-sm btn-secondary" onclick="viewCustomerDetails('${c.customer_id}')">${APP_ICONS.EYE} צפה</button></td>
             </tr>`;
        });
        html += `</tbody></table></div>`;
    }

    // Contacts
    if (results.contacts && results.contacts.length > 0) {
        foundAny = true;
        html += `<h3 style="margin-top: 2rem; color: var(--text-primary);">👤 אנשי קשר (${results.contacts.length})</h3>`;
        html += `<div class="table-responsive"><table class="items-table" style="width:100%">
            <thead><tr><th>שם קשר</th><th>שם עסק (לקוח)</th><th>טלפון</th><th>אימייל</th><th>תפקיד</th><th>פעולות</th></tr></thead>
            <tbody>`;
        results.contacts.forEach(c => {
             const businessName = c.customers?.business_name || '-';
             
             // Phone formatted link
             let phoneHtml = '-';
             if (c.phone) {
                 const phones = c.phone.split(',');
                 phoneHtml = phones.map(p => {
                     const fullPhone = p.trim();
                     const match = fullPhone.match(/^(.*)\s\((.*)\)$/);
                     let phone = fullPhone;
                     let type = '';
                     if (match) {
                         phone = match[1];
                         type = match[2];
                     }
                     const cleanPhone = phone.replace(/\D/g, '').replace(/^0/, '972');
                     const cleanNumber = phone.replace(/[^0-9+]/g, '');
                     const phoneDisplay = highlight(phone, query);
                     
                     return `
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                        <div style="display: flex; flex-direction: column; line-height: 1.1;">
                            <span><span class="sensitive-data">${phoneDisplay}</span></span>
                            ${type ? `<span style="font-size: 0.75rem; color: var(--text-tertiary);">${type}</span>` : ''}
                        </div>
                        ${isMobileNumber(phone) ? `
                        <a href="https://wa.me/${cleanPhone}" target="_blank" title="שלח וואטסאפ" style="text-decoration: none; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            <img src="images/whatsapp.png" alt="WhatsApp" style="width: 25px; height: 25px; vertical-align: middle;">
                        </a>` : ''}
                        <a href="tel:${cleanNumber}" title="חייג" data-customer-name="${(businessName !== '-' ? businessName : '').replace(/"/g, '&quot;')}" data-contact-name="${(c.contact_name || '').replace(/"/g, '&quot;')}" style="text-decoration: none; transition: transform 0.2s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                            <img src="images/call.png" alt="Call" style="width: 20px; height: 20px; vertical-align: middle;">
                        </a>
                    </div>`;
                 }).join('');
             }

             // Email formatted link
             const emailDisplay = highlight(c.email || '-', query);
             let emailHtml = emailDisplay;
             if (c.email) {
                 emailHtml = `<a href="mailto:${c.email}" style="color: var(--primary-color); text-decoration: underline;" title="שלח מייל"><span class="sensitive-data">${emailDisplay}</span></a>`;
             }

             // Business Name link
             let businessHtml = businessName !== '-' ? `<span class="sensitive-data">${highlight(businessName, query)}</span>` : '-';
             if (c.customer_id) {
                 businessHtml = `<span onclick="viewCustomerDetails('${c.customer_id}')" style="cursor: pointer; color: var(--primary-color); font-weight: 500; text-decoration: underline;" title="צפה בלקוח">${businessName !== '-' ? `<span class="sensitive-data">${highlight(businessName, query)}</span>` : '-'}</span>`;
             }

             html += `<tr>
                <td><strong><span class="sensitive-data">${highlight(c.contact_name, query)}</span></strong></td>
                <td>${businessHtml}</td>
                <td>${phoneHtml}</td>
                <td>${emailHtml}</td>
                <td>${highlight(c.role || '-', query)}</td>
                <td><button class="btn btn-sm btn-secondary" onclick="viewContactDetails('${c.contact_id}')">${APP_ICONS.EYE} צפה</button></td>
             </tr>`;
        });
        html += `</tbody></table></div>`;
    }

    // Products
    if (results.products.length > 0) {
        foundAny = true;
        html += `<h3 style="margin-top: 2rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.PACKAGE} מוצרים (${results.products.length})</h3>`;
        html += `<div class="table-responsive"><table class="items-table" style="width:100%">
            <thead><tr><th>שם המוצר</th><th>מק"ט</th><th>מחיר</th><th>פעולות</th></tr></thead>
            <tbody>`;
        results.products.forEach(p => {
             html += `<tr>
                <td><strong>${highlight(p.product_name, query)}</strong></td>
                <td>${highlight(p.sku || '-', query)}</td>
                <td>₪${p.price}</td>
                <td>-</td>
             </tr>`;
        });
        html += `</tbody></table></div>`;
    }

    // Activities
    if (results.activities.length > 0) {
        foundAny = true;
        html += `<h3 style="margin-top: 2rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.CALENDAR} פעילויות (${results.activities.length})</h3>`;
        html += `<div class="table-responsive"><table class="items-table" style="width:100%">
            <thead><tr><th>סוג</th><th>תאריך</th><th>לקוח</th><th>תיאור</th><th>פעולות</th></tr></thead>
            <tbody>`;
        results.activities.forEach(a => {
             const date = a.activity_date ? new Date(a.activity_date).toLocaleDateString('he-IL') : '-';
             const client = a.customers?.business_name || '-';
             html += `<tr>
                <td>${a.activity_type}</td>
                <td>${date}</td>
                <td>${client !== '-' ? `<span class="sensitive-data">${client}</span>` : '-'}</td>
                                 <td>
                                     <div style="max-width: 50ch; overflow-x: auto; white-space: pre-wrap; direction: rtl;">${a.description ? `<span class="sensitive-data">${highlight(formatActivityText(a.description), query)}</span>` : '-'}</div>
                                 </td>
                <td>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-sm btn-info" onclick="viewActivityDetails('${a.activity_id}')">${APP_ICONS.EYE} צפה</button>
                        <button class="btn btn-sm btn-secondary" onclick="editActivity('${a.activity_id}')">${APP_ICONS.EDIT} ערוך</button>
                    </div>
                </td>
             </tr>`;
        });
        html += `</tbody></table></div>`;
    }
    
    // Deals
     if (results.deals.length > 0) {
        foundAny = true;
        html += `<h3 style="margin-top: 2rem; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">${APP_ICONS.BRIEFCASE} עסקאות (${results.deals.length})</h3>`;
        html += `<div class="table-responsive"><table class="items-table" style="width:100%">
            <thead><tr><th>לקוח</th><th>תאריך</th><th>סכום</th><th>סטטוס</th><th>פעולות</th></tr></thead>
            <tbody>`;
        results.deals.forEach(d => {
             const date = new Date(d.created_at).toLocaleDateString('he-IL');
             const client = d.customers?.business_name || '-';
             html += `<tr>
                <td><strong>${client !== '-' ? `<span class="sensitive-data">${highlight(client, query)}</span>` : '-'}</strong></td>
                <td>${date}</td>
                <td>₪${d.final_amount || 0}</td>
                <td>${d.deal_status}</td>
                <td><button class="btn btn-sm btn-secondary" onclick="viewDealDetails('${d.deal_id}')">${APP_ICONS.EYE} צפה</button></td>
             </tr>`;
        });
        html += `</tbody></table></div>`;
    }

    if (!foundAny) {
        html = `
            <div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">
                <p style="font-size: 1.2rem;">🚫 לא נמצאו תוצאות עבור "${query}"</p>
            </div>`;
    }

    container.innerHTML = html;
}

function highlight(text, query) {
    if (!text) return '';
    try {
        const regex = new RegExp(`(${query})`, 'gi');
        return text.toString().replace(regex, '<span style="background-color: yellow; color: black;">$1</span>');
    } catch (e) {
        return text;
    }
}

// ============================================
// SUPPLIERS LOGIC
// ============================================



async function loadSuppliers() {
    try {
        const { data, error } = await supabaseClient
            .from('suppliers')
            .select('*')
            .eq('active', true)
            .order('supplier_name');
            
        if (error) {
            if (error.code === '42P01') { // table undefined
                 console.warn('Suppliers table missing');
                 suppliers = [];
                 return;
            }
            throw error;
        }
        
        // Parse extra data (workaround) for all suppliers
        suppliers = (data || []).map(s => parseSupplier(s));
        
        // Populate filters if needed
        populateSupplierFilters();
        
    } catch (error) {
        console.error('Error loading suppliers:', error);
        showAlert('שגיאה בטעינת ספקים', 'error');
    }
}

function parseSupplier(s) {
    if (!s) return s;
    let notes = s.notes || '';
    let extraData = {};
    
    // Try different separators
    const separators = ['|||METADATA|||', '<<<EXTRA_DATA>>>', '<<>>', '&lt;&lt;&gt;&gt;'];
    let foundSep = null;
    
    for (const sep of separators) {
        if (notes.includes(sep)) {
            foundSep = sep;
            break;
        }
    }
    
    if (foundSep) {
        const parts = notes.split(foundSep);
        notes = parts[0]; // The real notes
        try {
            extraData = JSON.parse(parts[1]);
        } catch(e) { console.error('Failed to parse extra data', e); }
    }
    notes = notes.trim();
    
    return {
        ...s,
        website: s.website || extraData.website || '',
        additional_emails: s.additional_emails || extraData.additional_emails || [],
        extra_contacts: s.extra_contacts || extraData.extra_contacts || [],
        currency: s.currency || extraData.currency || 'ILS',
        clean_notes: notes // Use this for display
    };
}

function populateSupplierFilters() {
    const categorySelect = document.getElementById('filter-supplier-category');
    if (!categorySelect) return;
    
    // Save current selection
    const current = categorySelect.value;
    
    const categories = [...new Set(suppliers.map(s => s.category).filter(c => c))].sort();
    
    categorySelect.innerHTML = '<option value="">כל הקטגוריות</option>';
    categories.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = cat;
        categorySelect.appendChild(opt);
    });
    
    categorySelect.value = current;
    
    // Also populate order modal select
    const orderSelect = document.getElementById('order-supplier-select');
    if (orderSelect) {
         orderSelect.innerHTML = '<option value="">-- בחר ספק --</option>';
         suppliers.forEach(s => {
             const opt = document.createElement('option');
             opt.value = s.supplier_id;
             opt.textContent = s.supplier_name;
             orderSelect.appendChild(opt);
         });
    }
    
    const filterOrderSelect = document.getElementById('filter-supplier-order-supplier');
    if (filterOrderSelect) {
         filterOrderSelect.innerHTML = '<option value="">כל הספקים</option>';
         suppliers.forEach(s => {
             const opt = document.createElement('option');
             opt.value = s.supplier_id;
             opt.textContent = s.supplier_name;
             filterOrderSelect.appendChild(opt);
         });
    }
}

async function filterSuppliers() {
    if (suppliers.length === 0) await loadSuppliers();
    
    const query = document.getElementById('filter-supplier-search')?.value.toLowerCase() || '';
    const category = document.getElementById('filter-supplier-category')?.value || '';
    
    const filtered = suppliers.filter(s => {
        const matchQuery = !query || 
            s.supplier_name.toLowerCase().includes(query) ||
            s.contact_name?.toLowerCase().includes(query) ||
            s.category?.toLowerCase().includes(query);
            
        const matchCategory = !category || s.category === category;
        
        return matchQuery && matchCategory;
    });
    
    renderSuppliersList(filtered);
}

function renderSuppliersList(list) {
    const container = document.getElementById('suppliers-list');
    if (!container) return;
    
    if (list.length === 0) {
        container.innerHTML = `
            <div class="text-center" style="padding: 2rem; color: var(--text-tertiary);">
                <p>לא נמצאו ספקים</p>
            </div>
        `;
        return;
    }
    
    const tableHTML = `
        <div class="table-responsive">
            <table class="items-table" style="width: 100%; min-width: 1600px; table-layout: auto;">
                <thead>
                    <tr>
                        <th style="width: 15%;">שם הספק</th>
                        <th style="width: 10%;">קטגוריה</th>
                        <th style="width: 10%;">איש קשר</th>
                        <th style="width: 10%;">טלפון</th>
                        <th style="width: 15%;">אימייל</th>
                        <th style="width: 15%;">אתר</th>
                        <th style="width: 80px;">מטבע</th>
                        <th style="width: 140px;">פעולות</th>
                    </tr>
                </thead>
                <tbody>
                    ${list.map(s => `
                        <tr>
                            <td style="white-space: nowrap;" title="${s.supplier_name}" dir="auto">
                                <strong>${fixBiDi(s.supplier_name)}</strong>
                            </td>
                            <td><span class="badge badge-pending">${s.category || '-'}</span></td>
                            <td>${s.contact_name || '-'}</td>
                            <td style="direction: ltr; text-align: right;">${s.phone || '-'}</td>
                            <td style="white-space: nowrap;">
                                ${s.email ? `<a href="mailto:${s.email}">${s.email}</a>` : '-'}
                            </td>
                            <td style="white-space: nowrap;">
                                ${s.website ? `<a href="${s.website.startsWith('http') ? s.website : 'http://' + s.website}" target="_blank">${s.website}</a>` : '-'}
                            </td>
                            <td><span class="badge" style="background: var(--bg-secondary); color: var(--text-primary); border: 1px solid var(--border-color);">${s.currency || 'ILS'}</span></td>
                            <td>
                                <button class="btn btn-sm btn-info btn-icon" onclick="viewSupplierDetails('${s.supplier_id}')">${APP_ICONS.EYE}</button>
                                <button class="btn btn-sm btn-secondary btn-icon" onclick="openSupplierModal('${s.supplier_id}')">${APP_ICONS.EDIT}</button>
                                <button class="btn btn-sm btn-danger btn-icon" onclick="deleteSupplier('${s.supplier_id}')">${APP_ICONS.TRASH}</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
    
    container.innerHTML = tableHTML;
}

function openSupplierModal(supplierId = null) {
    const modal = document.getElementById('supplier-modal');
    const form = document.getElementById('supplier-form');
    // Reset form
    form.reset();
    document.getElementById('edit-supplier-id').value = '';
    document.getElementById('supplier-name').value = '';
    document.getElementById('supplier-category').value = '';
    document.getElementById('supplier-contact-name').value = '';
    document.getElementById('supplier-phone').value = '';
    document.getElementById('supplier-email').value = '';
    document.getElementById('supplier-website').value = '';
    document.getElementById('supplier-address').value = '';
    document.getElementById('supplier-currency').value = 'ILS';
    document.getElementById('supplier-notes').value = '';
    
    // Reset additional emails & contacts
    document.getElementById('supplier-additional-emails-container').innerHTML = '';
    document.getElementById('supplier-additional-contacts-container').innerHTML = '';
    
    if (supplierId) {
        document.getElementById('supplier-modal-title').textContent = 'ערוך ספק';
        let supplier = suppliers.find(s => s.supplier_id === supplierId);
        
        // If not in cache, fetch and populate async
        if (!supplier) {
            (async () => {
                try {
                    const { data, error } = await supabaseClient
                        .from('suppliers')
                        .select('*')
                        .eq('supplier_id', supplierId)
                        .single();
                    if (error) throw error;
                    openSupplierModalWithData(parseSupplier(data));
                } catch (e) {
                    console.error('Error fetching supplier for modal:', e);
                    showAlert('שגיאה בטעינת פרטי ספק', 'error');
                }
            })();
            return;
        }
        openSupplierModalWithData(supplier);
    } else {
        document.getElementById('supplier-modal-title').textContent = 'ספק חדש';
    }
    
    modal.classList.add('active');
}

function openSupplierModalWithData(supplier) {
    if (!supplier) return;
    document.getElementById('edit-supplier-id').value = supplier.supplier_id;
    document.getElementById('supplier-name').value = supplier.supplier_name;
    document.getElementById('supplier-category').value = supplier.category || '';
    document.getElementById('supplier-contact-name').value = supplier.contact_name || '';
    document.getElementById('supplier-phone').value = supplier.phone || '';
    document.getElementById('supplier-email').value = supplier.email || '';
    document.getElementById('supplier-website').value = supplier.website || '';
    document.getElementById('supplier-address').value = supplier.address || '';
    document.getElementById('supplier-currency').value = supplier.currency || 'ILS';
    
    // Handle Extra Data (Workaround for missing columns)
    let notes = supplier.notes || '';
    let extraData = {};
    const separators = ['|||METADATA|||', '<<<EXTRA_DATA>>>', '<<>>'];
    let foundSep = separators.find(sep => notes.includes(sep));
    if (foundSep) {
        const parts = notes.split(foundSep);
        notes = parts[0]; // The real notes
        try {
            extraData = JSON.parse(parts[1]);
            if (extraData.currency && !supplier.currency) {
                document.getElementById('supplier-currency').value = extraData.currency;
            }
        } catch(e) { console.error('Failed to parse extra data', e); }
    }
    notes = notes.trim();
    
    document.getElementById('supplier-notes').value = notes;
    document.getElementById('supplier-website').value = supplier.website || extraData.website || '';
    
    // Populate additional emails
    const emailsToLoad = supplier.additional_emails || extraData.additional_emails || [];
    if (emailsToLoad && Array.isArray(emailsToLoad)) {
        emailsToLoad.forEach(emailObj => {
            addSupplierEmailRow(emailObj.email, emailObj.role);
        });
    }

    // Populate additional contacts
    const contactsToLoad = supplier.extra_contacts || extraData.extra_contacts || [];
    if (contactsToLoad && Array.isArray(contactsToLoad)) {
        contactsToLoad.forEach(contact => {
            addSupplierContactRow(contact.name, contact.info);
        });
    }
    
    document.getElementById('supplier-modal').classList.add('active');
}

function closeSupplierModal() {
    document.getElementById('supplier-modal').classList.remove('active');
}

function addSupplierEmailRow(email = '', role = 'כללי') {
    const container = document.getElementById('supplier-additional-emails-container');
    const div = document.createElement('div');
    div.className = 'email-row';
    div.style.display = 'flex';
    div.style.gap = '0.5rem';
    div.style.marginBottom = '0.5rem';
    
    div.innerHTML = `
        <input type="email" class="form-input additional-email-input" value="${email}" placeholder="כתובת מייל נוספת" style="flex: 2;">
        <select class="form-select additional-email-role" style="flex: 1;">
            <option value="כללי" ${role === 'כללי' ? 'selected' : ''}>כללי</option>
            <option value="הזמנות" ${role === 'הזמנות' ? 'selected' : ''}>הזמנות</option>
            <option value="הנהח״ש" ${role === 'הנהח״ש' ? 'selected' : ''}>הנהח״ש</option>
            <option value="הנהלה" ${role === 'הנהלה' ? 'selected' : ''}>הנהלה</option>
            <option value="מחסן" ${role === 'מחסן' ? 'selected' : ''}>מחסן</option>
            <option value="אחר" ${role === 'אחר' ? 'selected' : ''}>אחר</option>
        </select>
        <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">${APP_ICONS.TRASH}</button>
    `;
    container.appendChild(div);
}

function addSupplierContactRow(name = '', info = '') {
    const container = document.getElementById('supplier-additional-contacts-container');
    const div = document.createElement('div');
    div.className = 'contact-row';
    div.style.display = 'flex';
    div.style.gap = '0.5rem';
    div.style.marginBottom = '0.5rem';
    
    div.innerHTML = `
        <input type="text" class="form-input additional-contact-name" value="${name}" placeholder="שם איש קשר" style="flex: 1;">
        <input type="text" class="form-input additional-contact-info" value="${info}" placeholder="טלפון / אימייל" style="flex: 1;">
        <button type="button" class="btn btn-danger btn-sm" onclick="this.parentElement.remove()">${APP_ICONS.TRASH}</button>
    `;
    container.appendChild(div);
}

async function saveSupplier(event) {
    event.preventDefault();
    
    const supplierId = document.getElementById('edit-supplier-id').value;
    const name = document.getElementById('supplier-name').value;
    
    // Collect additional emails
    const additionalEmails = [];
    document.querySelectorAll('#supplier-additional-emails-container .email-row').forEach(row => {
        const email = row.querySelector('.additional-email-input').value;
        const role = row.querySelector('.additional-email-role').value;
        if (email) {
            additionalEmails.push({ email, role });
        }
    });

    // Collect additional contacts
    const additionalContacts = [];
    document.querySelectorAll('#supplier-additional-contacts-container .contact-row').forEach(row => {
        const nameNode = row.querySelector('.additional-contact-name');
        const infoNode = row.querySelector('.additional-contact-info');
        if (nameNode && nameNode.value) {
            additionalContacts.push({ name: nameNode.value, info: infoNode ? infoNode.value : '' });
        }
    });

    const basicData = {
        supplier_name: name,
        category: document.getElementById('supplier-category').value,
        contact_name: document.getElementById('supplier-contact-name').value,
        phone: document.getElementById('supplier-phone').value,
        email: document.getElementById('supplier-email').value,
        address: document.getElementById('supplier-address').value,
        notes: document.getElementById('supplier-notes').value
    };

    const extendedData = {
        ...basicData,
        currency: document.getElementById('supplier-currency').value,
        website: document.getElementById('supplier-website').value,
        additional_emails: additionalEmails,
        extra_contacts: additionalContacts
    };
    
    try {
        let result;
        // 1. Try saving with extended data first (Best Case: DB updated)
        if (supplierId) {
             result = await supabaseClient.from('suppliers').update(extendedData).eq('supplier_id', supplierId);
        } else {
             result = await supabaseClient.from('suppliers').insert([extendedData]);
        }
        
        // 2. Fallback: Store extra data in notes if columns missing
        if (result.error) {
            if (result.status === 400 || result.error.code === '42703' || result.error.code === 'PGRST204') { 
                 console.warn('Extended fields failed, using Notes workaround...', result.error);
                 
                 const extraDataPayload = {
                     website: extendedData.website,
                     additional_emails: extendedData.additional_emails,
                     extra_contacts: extendedData.extra_contacts,
                     currency: extendedData.currency
                 };
                 
                 // Append to notes with delimiter
                 const basicDataWithWorkaround = { ...basicData };
                 basicDataWithWorkaround.notes = (basicData.notes || '') + '|||METADATA|||' + JSON.stringify(extraDataPayload);
                 
                 if (supplierId) {
                     result = await supabaseClient.from('suppliers').update(basicDataWithWorkaround).eq('supplier_id', supplierId);
                 } else {
                     result = await supabaseClient.from('suppliers').insert([basicDataWithWorkaround]);
                 }
                 
                 if (result.error) throw result.error;
                 // Success with workaround - don't scare the user, just work.
                 showAlert(supplierId ? 'הספק עודכן בהצלחה' : 'הספק נוצר בהצלחה', 'success');
                 closeSupplierModal();
                 await loadSuppliers();
                 filterSuppliers();
                 return;
            }
            throw result.error;
        }
        
        showAlert(supplierId ? 'הספק עודכן בהצלחה' : 'הספק נוצר בהצלחה', 'success');
        closeSupplierModal();
        await loadSuppliers(); 
        filterSuppliers(); 
        
        // Log action
        logAction(
            supplierId ? 'update' : 'create',
            'supplier',
            supplierId || result.data?.[0]?.supplier_id || 'new',
            name,
            supplierId ? 'עדכון פרטי ספק' : 'הוספת ספק חדש'
        );
        
    } catch (e) {
        console.error(e);
        showAlert('שגיאה בשמירת הספק: ' + e.message, 'error');
    }
}

async function viewSupplierDetails(id) {
    const modal = document.getElementById('supplier-details-modal');
    modal.classList.add('active');
    
    const content = document.getElementById('supplier-details-content');
    content.innerHTML = '<div class="spinner"></div>';
    
    try {
        // Find in local memory first (already parsed!)
        let s = suppliers.find(sup => sup.supplier_id === id);
        
        // If not found (rare), fetch
        if (!s) {
            const { data, error } = await supabaseClient
            .from('suppliers')
            .select('*')
            .eq('supplier_id', id)
            .single();
            if (error) throw error;
            s = parseSupplier(data); 
        }

        // Fetch recent orders
        const { data: orders } = await supabaseClient
            .from('supplier_orders')
            .select('*')
            .eq('supplier_id', id)
            .order('created_at', { ascending: false })
            .limit(5);

        content.innerHTML = `
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                <div>
                     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">
                         <h3 style="margin: 0;">${fixBiDi(s.supplier_name)}</h3>
                         <button class="btn btn-primary btn-sm" onclick="closeSupplierDetailsModal(); openSupplierOrderModal(null, false, '${s.supplier_id}')">
                            ${APP_ICONS.PLUS} הזמנת רכש חדשה
                         </button>
                     </div>
                     <p><strong>קטגוריה:</strong> ${s.category || '-'}</p>
                     <p><strong>איש קשר:</strong> ${s.contact_name || '-'}</p>
                     <p><strong>טלפון:</strong> <span style="direction: ltr; display: inline-block;">${s.phone || '-'}</span></p>
                     <p><strong>אימייל:</strong> ${s.email ? `<a href="mailto:${s.email}">${s.email}</a>` : '-'}</p>
                     
                     ${s.extra_contacts && s.extra_contacts.length > 0 ? `
                        <div style="margin-top: 0.5rem; background: #f0f7ff; padding: 0.5rem; border-radius: 4px; border-right: 3px solid var(--primary-color);">
                            <strong>אנשי קשר נוספים:</strong>
                            <ul style="margin: 0.25rem 0 0 1rem; padding: 0; list-style: none;">
                                ${s.extra_contacts.map(c => `<li>• <strong>${c.name}:</strong> ${c.info}</li>`).join('')}
                            </ul>
                        </div>
                     ` : ''}

                     ${s.website ? `<p><strong>אתר:</strong> <a href="${s.website.startsWith('http') ? s.website : 'http://' + s.website}" target="_blank">${s.website}</a></p>` : ''}
                     <p><strong>כתובת:</strong> ${s.address || '-'}</p>
                     
                     ${s.additional_emails && s.additional_emails.length > 0 ? `
                        <div style="margin-top: 0.5rem; background: #f8f9fa; padding: 0.5rem; border-radius: 4px;">
                            <strong>מיילים נוספים:</strong>
                            <ul style="margin: 0.5rem 0 0 1rem; padding: 0;">
                                ${s.additional_emails.map(e => `<li>${e.email} (${e.role})</li>`).join('')}
                            </ul>
                        </div>
                     ` : ''}
                     
                     <div class="deal-card-info" style="margin-top: 1rem; display: block; white-space: pre-wrap;" dir="auto"><strong>הערות:</strong><br>${(() => {
                         let n = s.clean_notes;
                         if (n === undefined) {
                             const raw = s.notes || '';
                             const metaRegex = /(?:\|\|\|METADATA\|\|\||<<<EXTRA_DATA>>>|<<>>|&lt;&lt;&gt;&gt;|<<<EXTRA_DATA>>>|<<>>).*$/s;
                             n = raw.replace(metaRegex, '').trim();
                         }
                         return n ? formatActivityText(n) : '-';
                     })()}</div>
                </div>
                <div>
                    <h4>הזמנות אחרונות</h4>
                    ${orders && orders.length > 0 ? `
                        <table class="items-table" style="width:100%">
                            <thead><tr><th>תאריך</th><th>סכום</th><th>סטטוס</th><th>פעולות</th></tr></thead>
                            <tbody>
                                ${orders.map(o => {
                                    const curr = o.currency || 'ILS';
                                    const currencySymbol = curr === 'USD' ? '$' : (curr === 'EUR' ? '€' : '₪');
                                    return `
                                    <tr>
                                        <td>${formatDateWithDay(o.created_at)}</td>
                                        <td>${currencySymbol}${(parseFloat(o.total_amount) || 0).toLocaleString()}</td>
                                        <td><span class="badge ${getStatusBadgeClass(o.order_status)}">${o.order_status}</span></td>
                                        <td>
                                            <button class="btn btn-sm btn-secondary btn-icon" onclick="viewSupplierOrder('${o.order_id}', '${s.supplier_id}')" title="צפה בפרטים">${APP_ICONS.EYE}</button>
                                        </td>
                                    </tr>
                                `}).join('')}
                            </tbody>
                        </table>
                    ` : '<p>אין הזמנות</p>'}
                </div>
            </div>
        `;
        
    } catch (e) {
        console.error(e);
        content.innerHTML = '<p>שגיאה בטעינת פרטים</p>';
    }
}

function closeSupplierDetailsModal() {
    document.getElementById('supplier-details-modal').classList.remove('active');
}

// ============================================
// CURRENCY & EXCHANGE RATES
// ============================================

const exchangeRatesCache = {};
const inflightRates = {};

async function fetchWithTimeout(resource, options = {}) {
    const { timeout = 5000 } = options;
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);
    try {
        const response = await fetch(resource, {
            ...options,
            signal: controller.signal
        });
        clearTimeout(id);
        return response;
    } catch (e) {
        clearTimeout(id);
        throw e;
    }
}

let currencyServiceAvailable = true;
let currencyApiFailCount = 0;

async function getExchangeRate(date, currency = 'USD') {
    if (!currency || currency === 'ILS') return 1;
    
    let defaultRate = (currency === 'USD' ? 3.6 : (currency === 'EUR' ? 3.8 : 1));
    if (!currencyServiceAvailable) return defaultRate;
    
    // Normalize date to YYYY-MM-DD
    let dateStr = date;
    if (date instanceof Date) dateStr = date.toISOString().split('T')[0];
    else if (typeof date === 'string' && date.includes('T')) dateStr = date.split('T')[0];
    
    if (!dateStr) dateStr = new Date().toISOString().split('T')[0];
    
    // Clamp to today
    const todayStr = new Date().toISOString().split('T')[0];
    if (dateStr > todayStr) dateStr = todayStr;

    const key = `${dateStr}_${currency}`;
    if (exchangeRatesCache[key]) return exchangeRatesCache[key];
    if (inflightRates[key]) return inflightRates[key];

    inflightRates[key] = (async () => {
        let rate = defaultRate;
        try {
            // Very short timeout to prevent hanging UI. If it's blocked, it should fail fast.
            const res = await fetchWithTimeout(`https://api.frankfurter.dev/${dateStr}?from=${currency}&to=ILS`, { timeout: 1000 });
            if (res.ok) {
                const json = await res.json();
                rate = json.rates.ILS;
                exchangeRatesCache[key] = rate;
            } else {
                currencyApiFailCount++;
                if (currencyApiFailCount > 2) currencyServiceAvailable = false;
            }
        } catch (e) {
            currencyApiFailCount++;
            if (currencyApiFailCount > 2) currencyServiceAvailable = false;
            console.warn(`[Currency] Failed to fetch rate for ${key}, using default ${rate}`);
        }
        delete inflightRates[key];
        return rate;
    })();

    return inflightRates[key];
}

// ============================================
// SUPPLIER ORDERS LOGIC
// ============================================

async function loadSupplierOrders() {
    const container = document.getElementById('supplier-orders-list');
    container.innerHTML = '<div class="spinner"></div>';
    
    try {
        // Build query
        let query = supabaseClient
            .from('supplier_orders')
            .select('*, suppliers(supplier_name, contact_name, address, email, notes, currency)')
            .order('created_at', { ascending: false });
            
        // Filters
        const statusFilter = document.getElementById('filter-supplier-order-status')?.value;
        const supplierFilter = document.getElementById('filter-supplier-order-supplier')?.value;
        const searchQuery = document.getElementById('filter-supplier-order-search')?.value?.toLowerCase() || '';
        
        if (statusFilter) query = query.eq('order_status', statusFilter);
        if (supplierFilter) query = query.eq('supplier_id', supplierFilter);
        
        let { data, error } = await query;
        
        // If the query fails because of missing 'currency' column on suppliers, retry without it
        if (error && (error.code === '42703' || error.message?.includes('currency'))) {
            console.warn('Supplier currency column not found, retrying without it...');
            let retryQuery = supabaseClient
                .from('supplier_orders')
                .select('*, suppliers(supplier_name, contact_name, address, email, notes)')
                .order('created_at', { ascending: false });
            if (statusFilter) retryQuery = retryQuery.eq('order_status', statusFilter);
            if (supplierFilter) retryQuery = retryQuery.eq('supplier_id', supplierFilter);
            ({ data, error } = await retryQuery);
        }

        if (error) {
             if (error.code === '42P01') { 
                 container.innerHTML = '<div class="text-center">טבלת הזמנות חסרה (רץ מיגרציה)</div>';
                 return;
             }
             throw error;
        }

        // Apply client-side search filter
        if (searchQuery && data) {
            data = data.filter(o => {
                const supplierName = o.suppliers?.supplier_name?.toLowerCase() || '';
                const orderNum = o.order_number?.toLowerCase() || '';
                const orderId = o.order_id.toLowerCase();
                return supplierName.includes(searchQuery) || 
                       orderNum.includes(searchQuery) || 
                       orderId.includes(searchQuery);
            });
        }
        
        supplierOrders = data || [];

        // Pre-fetch exchange rates for display with caching and deduplication
        const ordersWithRates = await Promise.all(supplierOrders.map(async (o) => {
            let orderNotes = o.notes || '';
            let orderExtraData = {};
            const separators = ['|||METADATA|||', '<<<EXTRA_DATA>>>', '<<>>'];
            let foundOrderSep = separators.find(sep => orderNotes.includes(sep));
            if (foundOrderSep) {
                const parts = orderNotes.split(foundOrderSep);
                try { orderExtraData = JSON.parse(parts[1]); } catch(e){}
            }

            const isPaid = o.is_paid || orderExtraData.is_paid || false;
            let currency = o.currency || orderExtraData.currency || 'ILS';
            let currencySymbol = (currency === 'USD' ? '$' : (currency === 'EUR' ? '€' : '₪'));
            let isUSDLegacy = false; // For old heuristic
            const s = o.suppliers;

            if (currency === 'ILS' && s) {
                if (s.currency && s.currency !== 'ILS') {
                    currency = s.currency;
                    currencySymbol = (s.currency === 'USD' ? '$' : '€');
                } else {
                    // Backwards compatibility / Heuristic from notes
                    const notes = s.notes || '';
                    let extraData = {};
                    let foundSupSep = separators.find(sep => notes.includes(sep));
                    if (foundSupSep) {
                        const parts = notes.split(foundSupSep);
                        try { extraData = JSON.parse(parts[1]); } catch(e){}
                    }
                    
                    if (extraData.currency && extraData.currency !== 'ILS') {
                        currency = extraData.currency;
                        currencySymbol = (extraData.currency === 'USD' ? '$' : '€');
                    } else if ((s.address && s.address.toLowerCase().includes('china')) || 
                             (s.supplier_name && /[\u4e00-\u9fa5]/.test(s.supplier_name)) ||
                             (s.supplier_name && s.supplier_name.toLowerCase().includes('china')) ||
                             (s.supplier_name && s.supplier_name.toLowerCase().includes('qingdao')) ||
                             (s.email && s.email.endsWith('.cn'))) {
                        currency = 'USD';
                        currencySymbol = '$';
                        isUSDLegacy = true; // Mark as legacy USD
                    }
                }
            }

            if (currency !== 'ILS') {
                const dateStr = o.created_at ? new Date(o.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
                const dpDateStr = o.down_payment_date ? new Date(o.down_payment_date).toISOString().split('T')[0] : (orderExtraData.down_payment_date ? orderExtraData.down_payment_date.split('T')[0] : dateStr);
                const fpDateStr = o.full_payment_date ? new Date(o.full_payment_date).toISOString().split('T')[0] : (orderExtraData.full_payment_date ? orderExtraData.full_payment_date.split('T')[0] : dateStr);
                const todayStr = new Date().toISOString().split('T')[0];

                // These use the cache automatically
                const rate = await getExchangeRate(dateStr, currency);
                const dpRate = await getExchangeRate(dpDateStr, currency);
                const fpRate = await getExchangeRate(fpDateStr, currency);
                const todayRate = await getExchangeRate(todayStr, currency);
                
                const totalAmt = parseFloat(o.total_amount) || 0;
                const dp = parseFloat(o.down_payment) || 0;
                const remaining = totalAmt - dp;
                const remRate = isPaid ? fpRate : todayRate;
                
                const ilsAmount = (dp * dpRate) + (remaining * remRate);
                
                return { ...o, is_paid: isPaid, currency, currencySymbol, isUSDLegacy, rate, dpRate, remRate, ilsAmount };
            }
            
            const dp = parseFloat(o.down_payment) || 0;
            const remaining = (parseFloat(o.total_amount) || 0) - dp;
            return { ...o, is_paid: isPaid, currency, currencySymbol, isUSDLegacy, rate: 1, dpRate: 1, remRate: 1, ilsAmount: parseFloat(o.total_amount) || 0 };
        }));

        renderSupplierOrdersList(ordersWithRates);
        
    } catch (e) {
        console.error(e);
        container.innerHTML = '<p class="text-center error">שגיאה בטעינת הזמנות</p>';
    }
}

function renderSupplierOrdersList(list) {
     const container = document.getElementById('supplier-orders-list');
     if (!container) return;
     
     if (list.length === 0) {
         container.innerHTML = '<div class="text-center p-3">לא נמצאו הזמנות</div>';
         return;
     }
     
     container.innerHTML = `
        <div class="table-responsive">
            <table class="items-table" style="width: 100%; min-width: 1000px; table-layout: fixed;">
                <thead>
                    <tr>
                        <th style="width: 100px;">מס׳ הזמנה</th>
                        <th style="width: 20%;">ספק</th>
                        <th style="width: 12%;">תאריך</th>
                        <th style="width: 12%;">צפי הגעה</th>
                        <th style="width: 15%;">סכום</th>
                        <th style="width: 15%;">המרה (ש״ח)</th>
                        <th style="width: 10%;">סטטוס</th>
                        <th style="width: 120px;">פעולות</th>
                    </tr>
                </thead>
                <tbody>
                    ${list.map(o => {
                        const amount = parseFloat(o.total_amount) || 0;
                        const primaryDisplay = `${o.currencySymbol}${amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
                        
                        let secondaryInfo = '-';
                        if (o.currency && o.currency !== 'ILS') {
                            const tils = o.ilsAmount || (o.rate ? amount * o.rate : 0);
                            const downPayment = parseFloat(o.down_payment) || 0;
                            let rateDisplay = '';
                            if (downPayment > 0) {
                                rateDisplay = `שער מקדמה: ${o.dpRate ? o.dpRate.toFixed(3) : '-'}<br>שער יתרה: ${o.remRate ? o.remRate.toFixed(3) : '-'}`;
                            } else {
                                rateDisplay = `לפי שער יציג: ${o.remRate ? o.remRate.toFixed(3) : '-'}`;
                            }
                            
                            secondaryInfo = `
                                <div style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.2;">
                                    <div style="font-weight: 700; border-bottom: 1px dashed #ccc; padding-bottom: 2px; margin-bottom: 2px;">₪${tils.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</div>
                                    <div style="font-size: 0.75rem; color: #64748b; line-height: 1.4;">${rateDisplay}</div>
                                </div>
                            `;
                        }

                        // Status Info
                        let statusInfo = '';
                        const downPayment = parseFloat(o.down_payment) || 0;
                        if (downPayment > 0) {
                            const remaining = amount - downPayment;
                            statusInfo = `<div style="color: #ef4444; font-size: 0.8rem; margin-top: 4px; display: inline-block;">
                                <span class="show-custom-tooltip tooltip-bottom" style="border-bottom: 1px dotted #ef4444; cursor: help;" title="מקדמה: ${o.currencySymbol}${downPayment.toLocaleString()} | יתרה: ${o.currencySymbol}${remaining.toLocaleString()}">
                                    שולמה מקדמה
                                </span>
                            </div>`;
                        }

                        return `
                        <tr>
                            <td><strong>${o.order_number ? '#' + o.order_number : '#' + o.order_id.slice(0, 6).toUpperCase()}</strong></td>
                            <td style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${o.suppliers?.supplier_name || ''}" dir="auto">${fixBiDi(o.suppliers?.supplier_name || 'לא ידוע')}</td>
                            <td>${formatDateWithDay(o.created_at)}</td>
                            <td>${o.expected_date ? formatDateWithDay(o.expected_date) : '-'}</td>
                            <td>
                                <div style="font-weight: 600; color: var(--primary-color);">${primaryDisplay}</div>
                                ${statusInfo}
                            </td>
                            <td>${secondaryInfo}</td>
                            <td>
                                <div style="display: flex; flex-direction: column; gap: 4px; align-items: start;">
                                    <span class="badge ${getStatusBadgeClass(o.order_status)}">${o.order_status}</span>
                                    ${o.is_paid ? '<span class="badge badge-won" style="font-size: 0.75rem; padding: 2px 6px;">שולם</span>' : ''}
                                </div>
                            </td>
                            <td style="white-space: nowrap;">
                                ${o.order_status === 'נשלח' && !o.inventory_updated ? `<button class="btn btn-sm btn-success" onclick="receiveSupplierOrderToInventory('${o.order_id}')" title="סמן כהתקבל וקלוט למלאי">${APP_ICONS.CHECK_CIRCLE}</button>` : ''}
                                <button class="btn btn-sm btn-info" onclick="viewSupplierOrder('${o.order_id}', '${o.supplier_id}')" title="צפה">${APP_ICONS.EYE}</button>
                                <button class="btn btn-sm btn-secondary" onclick="openSupplierOrderModal('${o.order_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                                <button class="btn btn-sm btn-danger" onclick="deleteSupplierOrder('${o.order_id}')" title="מחק">${APP_ICONS.TRASH}</button>
                            </td>
                        </tr>
                    `}).join('')}
                </tbody>
            </table>
        </div>
     `;
}

function getStatusBadgeClass(status) {
    switch(status) {
        case 'חדש': return 'badge-new';
        case 'נשלח': return 'badge-pending';
        case 'התקבל': return 'badge-won';
        case 'בוטל': return 'badge-lost';
        default: return 'badge-pending';
    }
}

// Order Items State (Local to modal)
let currentOrderItems = [];


let isSupplierOrderReadOnly = false;

function viewSupplierOrder(orderId, supplierId) {
    openSupplierOrderModal(orderId, true);
}

// Global/Module variables for modal context
let modalCurrencySymbol = '₪';
let modalExchangeRate = 1;
let modalCurrency = 'ILS'; // New state to hold current order currency

async function openSupplierOrderModal(orderId = null, readOnly = false, targetSupplierId = null) {
    const modal = document.getElementById('supplier-order-modal');
    isSupplierOrderReadOnly = readOnly;
    currentOrderItems = [];
    document.getElementById('edit-supplier-order-id').value = '';
    
    // Reset global currency state
    modalCurrencySymbol = '₪';
    modalExchangeRate = 1;
    modalCurrency = 'ILS';
    
    // Reset payment checkbox
    const paidCheckbox = document.getElementById('order-is-paid');
    if (paidCheckbox) paidCheckbox.checked = false;
    
    // UI Adjustments for Read Only
    const title = document.querySelector('#supplier-order-modal h2');
    const saveBtn = document.querySelector('#supplier-order-modal button[type="submit"]');
    const addBtn = document.querySelector('#supplier-order-modal .deal-items-header button');
    const inputs = document.querySelectorAll('#supplier-order-form input, #supplier-order-form select, #supplier-order-form textarea');
    
    // UI Toggle logic
    const editHeader = document.getElementById('supplier-order-edit-header');
    const viewHeader = document.getElementById('supplier-order-view-header');

    // UI Adjustments for Notes
    const notesHistory = document.getElementById('order-notes-history');
    const noteControls = document.getElementById('order-add-note-controls');
    const notesEditor = document.getElementById('order-notes');
    const editDetailsBtn = document.getElementById('btn-edit-order-details');

    if (readOnly) {
        modal.classList.add('read-only-mode');
        title.textContent = 'פרטי הזמנה';
        saveBtn.style.display = 'inline-block'; 
        saveBtn.innerHTML = `${APP_ICONS.SAVE} שמור שינויים`; 
        if (addBtn) addBtn.style.display = 'none';
        
        // Show edit button
        if (editDetailsBtn) {
            editDetailsBtn.style.display = 'inline-block';
            editDetailsBtn.onclick = () => openSupplierOrderModal(orderId, false);
        }
        
        // Headers
        editHeader.style.display = 'none';
        viewHeader.style.display = 'grid';
        
        // Notes View
        notesHistory.style.display = 'block';
        noteControls.style.display = 'flex';
        notesEditor.style.display = 'none';


        
    } else {
        modal.classList.remove('read-only-mode');
        // ... (existing code)
        

        
        title.textContent = orderId ? 'ערוך הזמנה' : 'הזמנה חדשה';
        saveBtn.style.display = 'inline-block';
        saveBtn.innerHTML = `${APP_ICONS.SAVE} שמור שינויים`; 
        if (addBtn) addBtn.style.display = 'inline-block';
        
        // Hide edit button
        if (editDetailsBtn) editDetailsBtn.style.display = 'none';
        
        // Headers
        editHeader.style.display = 'grid';
        viewHeader.style.display = 'none';
        
        // Notes Edit
        notesHistory.style.display = 'block'; 
        noteControls.style.display = 'flex';  
        notesEditor.style.display = 'none';   
        
        // Reset disabled state
        inputs.forEach(input => input.disabled = false);
    }

    // Ensure suppliers loaded for dropdown
    if (suppliers.length === 0) await loadSuppliers();
    
    if (targetSupplierId && !orderId) {
        const orderSupplierSelector = document.getElementById('order-supplier-select');
        if (orderSupplierSelector) {
            orderSupplierSelector.value = targetSupplierId;
            // Trigger change to update currency etc if needed
            const event = new Event('change');
            orderSupplierSelector.dispatchEvent(event);
        }
    }
    
    if (orderId) {
        try {
            // Fetch order
            const { data: order, error } = await supabaseClient
                .from('supplier_orders')
                .select('*, suppliers(supplier_name, address, email, notes, currency)')
                .eq('order_id', orderId)
                .single();
                
            if (error) throw error;
            
            document.getElementById('edit-supplier-order-id').value = order.order_id;
            
            // Handle Extra Data (Workaround for missing columns)
            let rawNotes = order.notes || '';
            let extraData = {};
            const separators = ['|||METADATA|||', '<<<EXTRA_DATA>>>', '<<>>'];
            let foundSep = separators.find(sep => rawNotes.includes(sep));
            if (foundSep) {
                const parts = rawNotes.split(foundSep);
                rawNotes = parts[0]; 
                try {
                    extraData = JSON.parse(parts[1]);
                } catch(e) { console.error('Failed to parse extra data', e); }
            }
            rawNotes = rawNotes.trim();

            const effectiveIsPaid = order.is_paid || extraData.is_paid || false;
            const effectiveCurrency = order.currency || extraData.currency || 'ILS';

            // Populate Inputs
            document.getElementById('order-supplier-select').value = order.supplier_id;
            document.getElementById('order-status').value = order.order_status;
            document.getElementById('order-expected-date').value = order.expected_date ? order.expected_date.split('T')[0] : '';
            document.getElementById('order-creation-date').value = order.created_at ? order.created_at.split('T')[0] : '';
            document.getElementById('order-notes').value = rawNotes;
            document.getElementById('order-down-payment').value = order.down_payment || 0;
            if (paidCheckbox) paidCheckbox.checked = effectiveIsPaid;
            
            const dpDate = order.down_payment_date || extraData.down_payment_date || '';
            const fpDate = order.full_payment_date || extraData.full_payment_date || '';
            document.getElementById('order-down-payment-date').value = dpDate ? dpDate.split('T')[0] : '';
            document.getElementById('order-full-payment-date').value = fpDate ? fpDate.split('T')[0] : '';
            
            // View Mode Payment Status
            const paymentBadge = document.getElementById('view-order-payment-status');
            if (paymentBadge) {
                paymentBadge.classList.remove('show-custom-tooltip');
                paymentBadge.title = '';
                
                if (effectiveIsPaid) {
                    paymentBadge.textContent = 'שולם במלואו';
                    paymentBadge.className = 'badge badge-won'; // Green
                } else if (order.down_payment > 0) {
                    const amount = order.total_amount || 0;
                    const dp = order.down_payment || 0;
                    const rem = amount - dp;
                    const sym = getCurrencySymbol(order.currency || 'ILS');
                    
                    paymentBadge.textContent = 'שולמה מקדמה';
                    paymentBadge.className = 'badge badge-pending show-custom-tooltip tooltip-bottom'; // Orange/Blue
                    paymentBadge.title = `מקדמה: ${sym}${dp.toLocaleString()} | יתרה: ${sym}${rem.toLocaleString()}`;
                    paymentBadge.style.cursor = 'help';
                } else {
                    paymentBadge.textContent = 'לא שולם';
                    paymentBadge.className = 'badge badge-lost'; // Red
                }
            }
            
            // Calculate Currency Info
            const s = order.suppliers;
            if (order.currency && order.currency !== 'ILS') {
                modalCurrency = order.currency;
                modalCurrencySymbol = (order.currency === 'USD' ? '$' : '€');
            } else if (s) {
                if (s.currency && s.currency !== 'ILS') {
                    modalCurrency = s.currency;
                    modalCurrencySymbol = (s.currency === 'USD' ? '$' : '€');
                } else {
                    // Backwards compatibility / Heuristic
                    const notes = s.notes || '';
                    let extraData = {};
                    const separators = ['|||METADATA|||', '<<<EXTRA_DATA>>>', '<<>>'];
                    let foundSep = separators.find(sep => notes.includes(sep));
                    if (foundSep) {
                        try { extraData = JSON.parse(notes.split(foundSep)[1]); } catch(e){}
                    }
                    
                    if (extraData.currency && extraData.currency !== 'ILS') {
                        modalCurrency = extraData.currency;
                        modalCurrencySymbol = (extraData.currency === 'USD' ? '$' : '€');
                    } else if ((s.address && s.address.toLowerCase().includes('china')) || 
                             (s.supplier_name && /[\u4e00-\u9fa5]/.test(s.supplier_name)) ||
                             (s.supplier_name && s.supplier_name.toLowerCase().includes('china')) ||
                             (s.supplier_name && s.supplier_name.toLowerCase().includes('qingdao')) ||
                             (s.email && s.email.endsWith('.cn'))) {
                        modalCurrency = 'USD';
                        modalCurrencySymbol = '$';
                    } else {
                        modalCurrency = 'ILS';
                        modalCurrencySymbol = '₪';
                    }
                }
            } else {
                modalCurrency = 'ILS';
                modalCurrencySymbol = '₪';
            }

            // Always attempt to fetch the rate initially based on the loaded order date
            await updateOrderExchangeRate(true);

            // Render Notes History
            renderOrderNotes(rawNotes);
            
            // Populate View Header (Read Only)
            if (readOnly) {
                const supplierName = suppliers.find(s => s.supplier_id === order.supplier_id)?.supplier_name || 'לא ידוע';
                document.getElementById('view-order-supplier').textContent = supplierName;
                
                // Status Badge logic
                const statusEl = document.getElementById('view-order-status');
                statusEl.textContent = order.order_status;
                statusEl.className = `badge ${getStatusBadgeClass(order.order_status)}`;
                
                document.getElementById('view-order-date').innerHTML = order.expected_date ? formatDateWithDay(order.expected_date) : '-';
                document.getElementById('view-order-creation-date').innerHTML = order.created_at ? formatDateWithDay(order.created_at) : '-';
            }
            
            // Fetch items
            const { data: items } = await supabaseClient
                .from('supplier_order_items')
                .select('*')
                .eq('order_id', orderId);
                
            // Fix legacy items where color is inside description
            currentOrderItems = (items || []).map(item => {
                let desc = item.description || '';
                let cartons = item.cartons || 1;
                let qtyPerCarton = item.qty_per_carton || item.quantity; // Default to quantity if column missing
                
                // 1. Parse Carton Breakdown from Description if present: "Name (Color) [399 x 100]"
                const cartonMatch = desc.match(/(.*)\s\[(\d+)\s*x\s*([\d.]+)\]$/);
                if (cartonMatch) {
                    desc = cartonMatch[1].trim();
                    cartons = parseFloat(cartonMatch[2]);
                    qtyPerCarton = parseFloat(cartonMatch[3]);
                } else if (item.cartons && item.cartons > 1) {
                    // If we have columns but no desc match, qtyPerCarton should be derived if qty_per_carton col is somehow empty
                    if (!item.qty_per_carton && item.quantity) {
                        qtyPerCarton = item.quantity / item.cartons;
                    }
                }

                // 2. Parse Color/Size from Description: "Name (Color, Size)"
                const detailsMatch = desc.match(/(.*)\s\((.+)\)$/);
                let color = item.color || '';
                let size = item.size || '';
                
                if (detailsMatch) {
                    desc = detailsMatch[1].trim();
                    const details = detailsMatch[2].split(',').map(d => d.trim());
                    // Heuristic: if item doesn't have color/size from columns, take from description
                    if (!color && details.length > 0) color = details[0];
                    if (!size && details.length > 1) size = details[1];
                }
                
                return {
                    ...item,
                    description: desc,
                    color: color,
                    size: size,
                    cartons: cartons,
                    quantity: qtyPerCarton // In UI, quantity field stores "qty per carton"
                };
            });
            
        } catch (e) {
            console.error(e);
            showAlert('שגיאה בטעינת הזמנה', 'error');
            return;
        }
    } else {
        // Defaults
        document.getElementById('order-status').value = 'חדש';
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('order-expected-date').value = today;
        document.getElementById('order-creation-date').value = today;
        document.getElementById('order-down-payment').value = 0;
        document.getElementById('order-down-payment-date').value = '';
        document.getElementById('order-full-payment-date').value = '';
        
        // Reset/Check supplier if selected for basic currency (won't have date/rate yet usually)
        // or just default
    }
    
    // Add event listeners once if not already added
    const dateInput = document.getElementById('order-creation-date');
    const supplierSelect = document.getElementById('order-supplier-select');
    
    if (dateInput && !dateInput.dataset.listener) {
        dateInput.addEventListener('change', () => updateOrderExchangeRate());
        dateInput.dataset.listener = 'true';
    }
    if (supplierSelect && !supplierSelect.dataset.listener) {
        supplierSelect.addEventListener('change', () => updateOrderExchangeRate());
        supplierSelect.dataset.listener = 'true';
    }

    renderSupplierOrderItems();
    modal.classList.add('active');
}

async function updateOrderExchangeRate(preserveCurrency = false) {
    const supplierId = document.getElementById('order-supplier-select').value;
    const dateVal = document.getElementById('order-creation-date').value;
    
    // Reset defaults only if not preserving currency
    if (!preserveCurrency) {
        modalCurrency = 'ILS';
        modalCurrencySymbol = '₪';
        
        if (supplierId) {
            const s = suppliers.find(sup => sup.supplier_id === supplierId);
            if (s) {
                if (s.currency && s.currency !== 'ILS') {
                    modalCurrency = s.currency;
                    modalCurrencySymbol = (s.currency === 'USD' ? '$' : '€');
                } else {
                    // Heuristic/ExtraData fallback
                    const notes = s.notes || '';
                    let extraData = {};
                    const separators = ['|||METADATA|||', '<<<EXTRA_DATA>>>', '<<>>'];
                    let foundSep = separators.find(sep => notes.includes(sep));
                    if (foundSep) {
                        try { extraData = JSON.parse(notes.split(foundSep)[1]); } catch(e){}
                    }
                    
                    if (extraData.currency && extraData.currency !== 'ILS') {
                        modalCurrency = extraData.currency;
                        modalCurrencySymbol = (extraData.currency === 'USD' ? '$' : '€');
                    } else if ((s.address && s.address.toLowerCase().includes('china')) || 
                             (s.supplier_name && /[\u4e00-\u9fa5]/.test(s.supplier_name)) ||
                             (s.supplier_name && s.supplier_name.toLowerCase().includes('china')) ||
                             (s.supplier_name && s.supplier_name.toLowerCase().includes('qingdao')) ||
                             (s.email && s.email.endsWith('.cn'))) {
                        modalCurrency = 'USD';
                        modalCurrencySymbol = '$';
                    }
                }
            }
        }
    }

    if (modalCurrency === 'ILS') {
        modalExchangeRate = 1;
        renderSupplierOrderItems();
        return;
    }

    const today = new Date().toISOString().split('T')[0];
    const queryDate = dateVal && dateVal <= today ? dateVal : today;
    
    const dpDateVal = document.getElementById('order-down-payment-date')?.value;
    const dpQueryDate = dpDateVal && dpDateVal <= today ? dpDateVal : queryDate;
    
    const fpDateVal = document.getElementById('order-full-payment-date')?.value;
    const fpQueryDate = fpDateVal && fpDateVal <= today ? fpDateVal : queryDate;

    modalExchangeRate = await getExchangeRate(queryDate, modalCurrency);
    window.modalTodayRate = await getExchangeRate(today, modalCurrency);
    
    if (dpQueryDate !== queryDate) {
        window.modalDownPaymentRate = await getExchangeRate(dpQueryDate, modalCurrency);
    } else {
        window.modalDownPaymentRate = modalExchangeRate;
    }
    
    if (fpQueryDate !== queryDate) {
        window.modalFullPaymentRate = await getExchangeRate(fpQueryDate, modalCurrency);
    } else {
        window.modalFullPaymentRate = modalExchangeRate;
    }

    renderSupplierOrderItems();
}

function closeSupplierOrderModal() {
    document.getElementById('supplier-order-modal').classList.remove('active');
}

function renderSupplierOrderItems() {
    const tbody = document.getElementById('supplier-order-items-tbody');
    const emptyState = document.getElementById('supplier-order-empty-state');
    const totalEl = document.getElementById('supplier-order-total');
    
    tbody.innerHTML = '';
    let total = 0;

    const hasAnyColor = currentOrderItems.some(item => {
        const prod = products.find(p => (item.product_id && p.product_id === item.product_id) || (!item.product_id && p.product_name === item.description));
        if (!prod) return true; // Default to showing if product not found (e.g. new item being added)
        const isWheel = (prod.category === 'גלגלים' || prod.product_name.includes('גלגל'));
        const isElectricLock = (prod.product_name && prod.product_name.includes('מנעול חשמלי'));
        return !isWheel && !isElectricLock;
    });

    const colorCol = document.getElementById('po-color-col');
    const colorHead = document.getElementById('po-color-head');
    if (colorCol) colorCol.style.display = hasAnyColor ? '' : 'none';
    if (colorHead) colorHead.style.display = hasAnyColor ? '' : 'none';

    // Check if any product in the order needs size (Pull handles, Brushes, Mesh)
    const hasAnySize = currentOrderItems.some(item => {
        const prod = products.find(p => (item.product_id && p.product_id === item.product_id) || (!item.product_id && p.product_name === item.description));
        if (!prod) return false;
        return (
            (prod.product_name && (prod.product_name.includes('ידית משיכה') || prod.product_name.includes('מברשת'))) ||
            (prod.category && prod.category.includes('מברשות')) ||
            isMeshProduct(prod)
        );
    });

    const sizeCol = document.getElementById('po-size-col');
    const sizeHead = document.getElementById('po-size-head');
    if (sizeCol) sizeCol.style.display = hasAnySize ? '' : 'none';
    if (sizeHead) sizeHead.style.display = hasAnySize ? '' : 'none';

    // Check if any product in the order is hardware (needs cartons)
    const hasAnyCartons = currentOrderItems.some(item => {
        const prod = products.find(p => (item.product_id && p.product_id === item.product_id) || (!item.product_id && p.product_name === item.description));
        if (!prod) return false;
        return (
            prod.category === 'גלגלים' || 
            prod.category === 'פרזול' || 
            (prod.product_name && (prod.product_name.includes('גלגל') || prod.product_name.includes('מחבר')))
        );
    });

    const qtyCartonCol = document.getElementById('po-qty-carton-col');
    const qtyCartonHead = document.getElementById('po-qty-carton-head');
    const cartonsCol = document.getElementById('po-cartons-col');
    const cartonsHead = document.getElementById('po-cartons-head');
    const totalUnitsCol = document.getElementById('po-total-units-col');
    const totalUnitsHead = document.getElementById('po-total-units-head');

    if (qtyCartonHead) qtyCartonHead.textContent = hasAnyCartons ? 'כמות בקרטון' : 'כמות';
    if (cartonsCol) cartonsCol.style.display = hasAnyCartons ? '' : 'none';
    if (cartonsHead) cartonsHead.style.display = hasAnyCartons ? '' : 'none';
    if (totalUnitsCol) totalUnitsCol.style.display = hasAnyCartons ? '' : 'none';
    if (totalUnitsHead) totalUnitsHead.style.display = hasAnyCartons ? '' : 'none';
    
    // Determine currency based on supplier selected in dropdown if specific order not loaded/overriding
    const supplierId = document.getElementById('order-supplier-select')?.value;
    let currencySymbol = modalCurrencySymbol;
    
    // Simplistic check if user changes supplier in edit mode to one that is foreign
    if (modalCurrency === 'ILS' && supplierId) { // Only override if not already determined by order load (or could be dynamic)
       const supplier = suppliers.find(s => s.supplier_id == supplierId);
       if (supplier && (
           (supplier.address && supplier.address.toLowerCase().includes('china')) || 
           (supplier.supplier_name && /[\u4e00-\u9fa5]/.test(supplier.supplier_name)) || 
           (supplier.supplier_name && supplier.supplier_name.toLowerCase().includes('china')) ||
           (supplier.email && supplier.email.endsWith('.cn'))
       )) {
           currencySymbol = '$';
       }
    }
    
    if (currentOrderItems.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        currentOrderItems.forEach((item, index) => {
            const prod = products.find(p => (item.product_id && p.product_id == item.product_id) || (!item.product_id && p.product_name === item.description));

            const isWheel = prod && (prod.category === 'גלגלים' || prod.product_name.includes('גלגל'));
            const isElectricLock = prod && prod.product_name && prod.product_name.includes('מנעול חשמלי');
            const requiresCartons = prod && (
                prod.category === 'גלגלים' || 
                prod.category === 'פרזול' || 
                (prod.product_name && (prod.product_name.includes('גלגל') || prod.product_name.includes('מחבר')))
            );

            // Preserve total units if a non-carton item (e.g. pull handles) was previously saved with cartons > 1
            if (prod && !requiresCartons && parseFloat(item.cartons || 1) > 1) {
                item.quantity = (parseFloat(item.quantity) || 0) * (parseFloat(item.cartons) || 1);
                item.cartons = 1;
            }

            const qtyPerCarton = parseFloat(item.quantity) || 0;
            const cartons = parseFloat(item.cartons || 1);
            const totalUnits = qtyPerCarton * cartons;

            // IMPORTANT: Do NOT overwrite supplier purchase unit_price with customer ILS retail prices (getPullHandlePrice)!
            const itemTotal = totalUnits * (parseFloat(item.unit_price) || 0);
            total += itemTotal;
            
            const tr = document.createElement('tr');
            
            // Build product options
            let productOptions = '<option value="">בחר מוצר...</option>';
            products.forEach(p => {
                const isSelected = (item.product_id && item.product_id === p.product_id) || 
                                   (!item.product_id && item.description === p.product_name);
                productOptions += `<option value="${p.product_id}" ${isSelected ? 'selected' : ''}>${p.product_name}</option>`;
            });
            productOptions += `<option value="__CUSTOM__" style="font-weight: bold; color: var(--secondary-color);">פריט בהתאמה אישית (לא במחירון)...</option>`;
            productOptions += `<option value="__NEW__" style="font-weight: bold; color: var(--primary-color);">הוסף מוצר חדש למערכת...</option>`;

            // Build color options
            let colorOptions = `<option value="" ${!item.color ? 'selected' : ''}>בחר...</option>`;
            const isPullHandle = prod && prod.product_name && prod.product_name.includes('ידית משיכה');
            
            if (isPullHandle) {
                const pullColors = ['נירוסטה', 'שחור'];
                pullColors.forEach(c => {
                    colorOptions += `<option value="${c}" ${item.color === c ? 'selected' : ''}>${c}</option>`;
                });
            } else {
                // Use dynamic colors from DB
                const dynamicColors = orderColors.map(c => c.color_name);
                dynamicColors.forEach(c => {
                    colorOptions += `<option value="${c}" ${item.color === c ? 'selected' : ''}>${c}</option>`;
                });

                // Handle cases where existing item has a color not in current list
                if (item.color && !dynamicColors.includes(item.color)) {
                    colorOptions += `<option value="${item.color}" selected>${item.color}</option>`;
                }
            }



            if (isSupplierOrderReadOnly) {
                // Read Only View - Plain Text
                tr.innerHTML = `
                    <td><span style="font-weight: 500;">${fixBiDi(item.description || '-')}</span></td>
                    ${hasAnyColor ? `<td>${(isWheel || isElectricLock) ? '-' : (item.color || '-')}</td>` : ''}
                    ${hasAnySize ? `<td>${item.size || '-'}</td>` : ''}
                    <td>${item.sku || '-'}</td>
                    <td style="text-align: center;">${qtyPerCarton}</td>
                    ${hasAnyCartons ? `
                    <td style="text-align: center;">${requiresCartons ? cartons : ''}</td>
                    <td style="text-align: center; font-weight: bold;">${totalUnits}</td>
                    ` : ''}
                    <td style="text-align: center;">${currencySymbol}${item.unit_price || 0}</td>
                    <td style="vertical-align: middle; font-weight: bold; color: var(--primary-dark); text-align: center;">${currencySymbol}${itemTotal.toLocaleString()}</td>
                    <td></td>
                `;
            } else {
                // Edit View - Inputs
                tr.innerHTML = `
                    <td>
                        <select class="form-select table-input" style="width: 100%" onchange="handleProductSelect(${index}, this)">
                            ${productOptions}
                        </select>
                    </td>
                    ${hasAnyColor ? `
                    <td>
                        ${(isWheel || isElectricLock) ? '<div style="text-align:center; color:var(--text-tertiary);">-</div>' : `
                        <select class="form-select table-input" onchange="updateOrderItem(${index}, 'color', this.value)" style="width: 100%">
                            ${colorOptions}
                        </select>
                        `}
                    </td>
                    ` : ''}
                    ${hasAnySize ? `
                    <td>
                        ${isPullHandle ? `
                        <select class="form-select table-input" onchange="updateOrderItem(${index}, 'size', this.value)" style="width: 100%">
                            <option value="">בחר</option>
                            ${['35/50', '50/70', '70/100', '90/120', '120/150'].map(s => `<option value="${s}" ${item.size === s ? 'selected' : ''}>${s}</option>`).join('')}
                            ${item.size && !['35/50', '50/70', '70/100', '90/120', '120/150'].includes(item.size) ? `<option value="${item.size}" selected>${item.size}</option>` : ''}
                        </select>
                        ` : `<input type="text" class="form-input table-input" value="${item.size || ''}" onchange="updateOrderItem(${index}, 'size', this.value)" placeholder="מידה" style="width: 100%">`}
                    </td>
                    ` : ''}
                    <td><input type="text" class="form-input table-input" value="${item.sku || ''}" onchange="updateOrderItem(${index}, 'sku', this.value)" placeholder="מק״ט" style="width: 100%"></td>
                    <td style="text-align: center;"><input type="text" class="form-input table-input" value="${item.quantity || 1}" inputmode="decimal" dir="ltr" onchange="updateOrderItem(${index}, 'quantity', this.value)" style="width: 60px; text-align: center;"></td>
                    ${hasAnyCartons ? `
                    <td style="text-align: center;">
                        ${requiresCartons ? 
                            `<input type="text" class="form-input table-input" value="${item.cartons || 1}" inputmode="decimal" dir="ltr" onchange="updateOrderItem(${index}, 'cartons', this.value)" style="width: 60px; text-align: center;">` 
                            : ''
                        }
                    </td>
                    <td style="text-align: center; font-weight: bold; vertical-align: middle;">${totalUnits}</td>
                    ` : ''}
                    <td style="text-align: center;">
                        <div style="display: flex; align-items: center; justify-content: center; gap: 4px;">
                            <span style="font-weight: 500;">${currencySymbol}</span>
                            <input type="text" class="form-input table-input" value="${item.unit_price || 0}" inputmode="decimal" dir="ltr" onchange="updateOrderItem(${index}, 'unit_price', this.value)" style="width: 80px; text-align: center;">
                        </div>
                    </td>
                    <td style="vertical-align: middle; font-weight: bold; color: var(--primary-dark); text-align: center;">${currencySymbol}${itemTotal.toLocaleString()}</td>
                    <td style="text-align: center;"><button type="button" class="btn btn-sm btn-danger btn-icon" onclick="removeSupplierOrderItem(${index})" title="הסר">${APP_ICONS.TRASH}</button></td>
                `;
            }
            tbody.appendChild(tr);
        });
    }
    
    const subtotalEl = document.getElementById('supplier-order-subtotal');
    const downPaymentInput = document.getElementById('order-down-payment');
    const downPaymentRow = document.getElementById('down-payment-input-row');
    
    const isPaid = document.getElementById('order-is-paid')?.checked;
    
    const downPayment = parseFloat(downPaymentInput?.value) || 0;
    const finalTotal = isPaid ? 0 : (total - downPayment);
    
    // Update subtotal (total items)
    if (subtotalEl) {
        subtotalEl.textContent = `${currencySymbol}${total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    }

    if (isPaid && finalTotal === 0) {
        if (downPaymentRow) downPaymentRow.style.opacity = '0.5';
    } else {
        if (downPaymentRow) downPaymentRow.style.opacity = '1';
    }

    // Update visibility of date containers
    const dpDateContainer = document.getElementById('down-payment-date-container');
    if (dpDateContainer) {
        dpDateContainer.style.display = downPayment > 0 ? 'flex' : 'none';
    }
    
    const fpDateContainer = document.getElementById('full-payment-date-container');
    if (fpDateContainer) {
        fpDateContainer.style.display = isPaid ? 'flex' : 'none';
    }

    let totalHtml = `${currencySymbol}${finalTotal.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
    let exchangeHtml = '';
    
    if (modalCurrency !== 'ILS') {
        const dpRate = window.modalDownPaymentRate || modalExchangeRate || 1;
        const fpRate = window.modalFullPaymentRate || modalExchangeRate || 1;
        const todayRate = window.modalTodayRate || modalExchangeRate || 1;
        
        const remainderRate = isPaid ? fpRate : todayRate;
        
        const ilsDownPayment = downPayment * dpRate;
        const displayRemainder = isPaid ? (total - downPayment) : finalTotal;
        const ilsRem = displayRemainder * remainderRate;
        const ilsTotal = ilsDownPayment + ilsRem;
        
        let details = [];
        if (downPayment > 0) {
            details.push(`מקדמה (לפי שער ${dpRate.toFixed(3)}): ₪${ilsDownPayment.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}`);
            if (finalTotal > 0 || (isPaid && total > downPayment)) {
                details.push(`יתרה (לפי שער ${remainderRate.toFixed(3)}): ₪${ilsRem.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}`);
            }
        } else {
            details.push(`לפי שער יציג: ${remainderRate.toFixed(3)}`);
        }
        
        exchangeHtml = `<div style="font-size: 0.9rem; opacity: 0.85; margin-top: 8px; padding-top: 8px; border-top: 1px dashed rgba(255,255,255,0.35); display: flex; flex-direction: column; gap: 4px;">`;
        details.forEach(d => exchangeHtml += `<span>${d}</span>`);
        exchangeHtml += `<span style="font-weight: 700; margin-top: 4px; font-size: 1rem;">סה"כ בשקלים: ₪${ilsTotal.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}</span>`;
        exchangeHtml += `</div>`;
    }
    
    if (totalEl) totalEl.textContent = totalHtml;
    const exchangeEl = document.getElementById('supplier-order-exchange-info');
    if (exchangeEl) exchangeEl.innerHTML = exchangeHtml;

    // Handle visibility of down payment input based on read-only mode (though usually handled by class, forcing here for clarity)
    if (isSupplierOrderReadOnly && downPaymentRow) {
        // In read-only mode, we can keep the row but maybe hide the input or replace with span
        // For now, index.html has it as input, but it's disabled in read-only mode if we set it.
        // Actually, let's just make sure it's disabled if needed.
        if (downPaymentInput) downPaymentInput.disabled = true;
    } else if (downPaymentInput) {
        downPaymentInput.disabled = false;
    }
}

async function handleProductSelect(index, selectEl) {
    const value = selectEl.value;
    
    if (value === '__NEW__') {
        // Reset select to previous valid value or empty for now
        selectEl.value = ''; 
        await addNewProductPrompt(index);
        return;
    }

    if (value === '__CUSTOM__') {
        const customName = prompt('הזן שם למוצר:');
        if (customName && customName.trim()) {
            currentOrderItems[index].description = customName.trim();
            currentOrderItems[index].product_id = null;
            currentOrderItems[index].sku = '';
            currentOrderItems[index].unit_price = 0;
            renderSupplierOrderItems();
        } else {
            selectEl.value = ''; // Reset if cancelled
        }
        return;
    }
    
    // Find selected product
    // value is string from select, product_id might be int? Supabase IDs are int usually? 
    // If UUID, string is fine. If int, we need Loose Equality or Parse.
    // Assuming product_id is UUID or we use loose equality for safety.
    const product = products.find(p => p.product_id == value);
    
    if (product) {
        currentOrderItems[index].description = product.product_name;
        currentOrderItems[index].sku = product.sku || '';
        currentOrderItems[index].unit_price = product.price || 0;
        currentOrderItems[index].product_id = product.product_id; // Save ID
        renderSupplierOrderItems();
    } else {
        // Cleared selection
        currentOrderItems[index].description = '';
        currentOrderItems[index].product_id = null;
        renderSupplierOrderItems();
    }
}

async function addNewProductPrompt(index) {
    // Save current modal state mostly handled by global vars, but good to know we are in a modal stack
    
    const { value: formValues } = await Swal.fire({
        title: 'הוסף מוצר חדש',
        html:
            '<input id="new-prod-name" class="swal2-input" placeholder="שם המוצר">' +
            '<input id="new-prod-sku" class="swal2-input" placeholder="מק״ט (אופציונלי)">' +
            '<input id="new-prod-price" type="text" inputmode="decimal" dir="ltr" class="swal2-input" placeholder="מחיר (אופציונלי)">',
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'שמור והוסף',
        cancelButtonText: 'ביטול',
        preConfirm: () => {
            const name = document.getElementById('new-prod-name').value;
            const sku = document.getElementById('new-prod-sku').value;
            const price = document.getElementById('new-prod-price').value;
            
            if (!name) {
                Swal.showValidationMessage('נא להזין שם מוצר');
            }
            return { name, sku, price };
        }
    });

    if (formValues) {
        try {
            // Save to database
            const { data, error } = await supabaseClient
                .from('products')
                .insert([{
                    product_name: formValues.name,
                    sku: formValues.sku || null,
                    price: parseFloat(formValues.price) || 0,
                    active: true,
                    description: 'נוצר דרך הזמנת רכש' // Optional description
                }])
                .select()
                .single();
                
            if (error) throw error;
            
            // Reload global products
            await loadProducts(); // This refreshes the 'products' array
            
            // Allow time for array update if async
            
            // Update the current line item
            if (data) {
                currentOrderItems[index].description = data.product_name;
                currentOrderItems[index].sku = data.sku || '';
                currentOrderItems[index].unit_price = data.price || 0;
                currentOrderItems[index].product_id = data.product_id; // Save ID
                renderSupplierOrderItems();
                
                showAlert('המוצר נוסף בהצלחה', 'success');
            }
            
        } catch (e) {
            console.error(e);
            showAlert('שגיאה ביצירת מוצר: ' + e.message, 'error');
        }
    }
}

function addSupplierOrderItem() {
    currentOrderItems.push({
        description: '',
        color: '',
        size: '',
        sku: '',
        quantity: 1, // Quantity per carton
        cartons: 1,
        unit_price: 0
    });
    renderSupplierOrderItems();
}

function removeSupplierOrderItem(index) {
    currentOrderItems.splice(index, 1);
    renderSupplierOrderItems();
}



// CONSTANTS for Notes
const NOTE_SEPARATOR = '\n----------------------------------------\n';

function renderOrderNotes(fullText) {
    const historyDiv = document.getElementById('order-notes-history');
    if (!historyDiv) return;
    
    // Clear current
    historyDiv.innerHTML = '';
    
    if (!fullText) {
        historyDiv.innerHTML = '<div style="color: #888; text-align: center; padding: 1rem;">אין הערות</div>';
        return;
    }

    // Split by metadata separator
    const metaRegex = /(?:\|\|\|METADATA\|\|\||<<<EXTRA_DATA>>>|<<>>|&lt;&lt;&gt;&gt;|<<<EXTRA_DATA>>>|<<>>).*$/s;
    let visibleText = fullText.replace(metaRegex, '').trim();
    
    const rawNotes = visibleText.split(NOTE_SEPARATOR).map(n => n.trim()).filter(n => n);
    // Tag each note with its original index before reversing for display (newest first)
    const notes = rawNotes.map((text, i) => ({ text, originalIndex: i })).reverse();
    
    notes.forEach((noteObj) => {
        const noteText = noteObj.text;
        const origIdx = noteObj.originalIndex;
        const noteEl = document.createElement('div');
        noteEl.id = `note-block-${origIdx}`;
        noteEl.style.cssText = 'background: #fff; border: 1px solid #eee; border-radius: 4px; padding: 2px 4px; margin-bottom: 2px; position: relative;';
        
        // Parse Header and Content
        const firstLineBreak = noteText.indexOf('\n');
        let header = noteText;
        let content = '';
        
        if (firstLineBreak !== -1) {
            header = noteText.substring(0, firstLineBreak);
            content = noteText.substring(firstLineBreak + 1);
        } else {
             content = noteText; // Fallback if no newline found, though unexpected for system notes
             header = '';
        }

        // Content
        const contentEl = document.createElement('div');
        
        let html = '';
        if (header) {
             html += `<div style="font-size: 0.85rem; color: #666; margin-bottom: 0px; direction: rtl; text-align: right; padding: 0 5px;">${header}</div>`;
        }
        html += `<div style="white-space: pre-wrap; padding: 0 5px; line-height: 1.2;">${content}</div>`;
        
        contentEl.innerHTML = html;
        noteEl.appendChild(contentEl);
        
        // Actions - use original index so edit/delete reference the correct note in storage
        const actionsEl = document.createElement('div');
        actionsEl.style.cssText = 'position: absolute; top: 5px; left: 5px; display: flex; gap: 5px; opacity: 1;'; 
        
        actionsEl.innerHTML = `
            <button type="button" class="btn btn-sm btn-light" style="padding: 1px 4px; font-size: 0.8rem;" onclick="enableInlineEdit(${origIdx})" title="ערוך">${APP_ICONS.EDIT}</button>
            <button type="button" class="btn btn-sm btn-light" style="padding: 1px 4px; font-size: 0.8rem; color: #ef4444;" onclick="deleteOrderNote(${origIdx})" title="מחק">${APP_ICONS.TRASH}</button>
        `;
        
        noteEl.appendChild(actionsEl);
        historyDiv.appendChild(noteEl);
    });
}

async function addSupplierOrderNote() {
    const input = document.getElementById('new-order-note-input');
    const text = input.value.trim();
    if (!text) return;
    
    const user = localStorage.getItem('crm_username') || 'משתמש';
    const timestamp = new Date().toLocaleString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    const newEntry = `[${timestamp}] | ${user}:\n${text}`; // Note: Separator added during join/save
    
    await saveNoteChange(newEntry, 'add');
    input.value = '';
}

function enableInlineEdit(index) {
    const editor = document.getElementById('order-notes');
    const fullText = editor.value;
    const notes = fullText.split(NOTE_SEPARATOR).map(n => n.trim()).filter(n => n);
    
    if (!notes[index]) return;

    const block = document.getElementById(`note-block-${index}`);
    if (!block) return;
    
    // Split header and content
    const noteParts = notes[index].split('\n');
    const header = noteParts[0]; // "[ DATE ] | USER:"
    const content = noteParts.slice(1).join('\n'); // Everything else is content
    
    // Replace block content with editor
    block.style.padding = '2px';
    block.innerHTML = `
        <div style="font-size: 0.8rem; color: #666; margin-bottom: 1px; direction: rtl; text-align: right; line-height: 1.2;">${header}</div>
        <textarea id="note-edit-area-${index}" class="form-textarea" style="width: 100%; min-height: 100px; margin: 2px 0; padding: 6px; resize: vertical; box-sizing: border-box; line-height: 1.3;" rows="4">${content}</textarea>
        <div style="display: flex; gap: 5px; justify-content: flex-end; padding-left: 2px;">
            <button type="button" class="btn btn-sm btn-primary" onclick="saveInlineNote(${index})" style="padding: 2px 8px;">שמור</button>
            <button type="button" class="btn btn-sm btn-secondary" onclick="cancelInlineEdit()" style="padding: 2px 8px;">ביטול</button>
        </div>
    `;

    // Scroll to the edit input and focus
    setTimeout(() => {
        const editInput = document.getElementById(`note-edit-area-${index}`);
        if (editInput) {
            editInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
            editInput.focus();
        }
    }, 50);
}

async function saveInlineNote(index) {
    const textarea = document.getElementById(`note-edit-area-${index}`);
    if (!textarea) return;
    
    const editor = document.getElementById('order-notes');
    const fullText = editor.value;
    const notes = fullText.split(NOTE_SEPARATOR).map(n => n.trim()).filter(n => n);
    
    if (!notes[index]) return;
    
    // Reconstruct note: Header + New Content
    // Reconstruct note: Header + New Content
    // We assume the first line is ALWAYS the header generated by the system
    const firstLineBreak = notes[index].indexOf('\n');
    let header = notes[index];
    if (firstLineBreak !== -1) {
        header = notes[index].substring(0, firstLineBreak);
    }
    
    const newContent = textarea.value.trim();
    
    if (newContent) {
        const updatedNote = `${header}\n${newContent}`;
        await saveNoteChange(updatedNote, 'edit', index);
    }
}

function cancelInlineEdit() {
    // Just re-render from current state (discard changes)
    const editor = document.getElementById('order-notes');
    renderOrderNotes(editor.value);
}

async function deleteOrderNote(index) {
    const result = await Swal.fire({
        title: 'מחק הערה?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonText: 'ביטול',
        confirmButtonText: 'מחק'
    });

    if (result.isConfirmed) {
        await saveNoteChange(null, 'delete', index);
    }
}

async function saveNoteChange(content, action, index = null) {
    const editor = document.getElementById('order-notes');
    const orderId = document.getElementById('edit-supplier-order-id').value;
    let fullText = editor.value;
    let notes = fullText.split(NOTE_SEPARATOR).map(n => n.trim()).filter(n => n);
    
    if (action === 'add') {
        notes.push(content);
    } else if (action === 'edit') {
        notes[index] = content;
    } else if (action === 'delete') {
        notes.splice(index, 1);
    }
    
    const updatedFullText = notes.join(NOTE_SEPARATOR);
    
    // Update local state and UI
    editor.value = updatedFullText;
    renderOrderNotes(updatedFullText);
    
    // Save to DB only if we have an orderId (existing order)
    if (orderId) {
        try {
            const { error } = await supabaseClient
                .from('supplier_orders')
                .update({ notes: updatedFullText })
                .eq('order_id', orderId);
                
            if (error) throw error;
        } catch (e) {
            console.error(e);
            showAlert('שגיאה בשמירת הערות', 'error');
        }
    }
}

function getPriceBySize(product, size) {
    if (!product || !product.size_prices || !Array.isArray(product.size_prices) || !size) return null;
    
    const s = size.toString().trim();
    // 1. Exact or normalized slash match
    let entry = product.size_prices.find(sp => {
        const spSize = (sp.size || '').toString().trim();
        return spSize === s || spSize.replace(/[-\s]/g, '/') === s.replace(/[-\s]/g, '/');
    });
    
    if (entry) return parseFloat(entry.price);
    
    // 2. Partial Match (e.g. "35" in "35/50")
    entry = product.size_prices.find(sp => {
        const spSize = (sp.size || '').toString().trim();
        return (s.length > 1 && spSize.includes(s)) || (spSize.length > 1 && s.includes(spSize));
    });
    
    if (entry) return parseFloat(entry.price);
    return null;
}

function getPullHandlePrice(product, size, color) {
    if (!product) return null;
    
    // Try Dynamic Price First
    const dynamicPrice = getPriceBySize(product, size);
    if (dynamicPrice !== null) return dynamicPrice;

    // Fallback to Hardcoded Logic
    const name = (typeof product === 'string') ? product : (product.product_name || '').toString();
    const isPullHandle = name.includes('ידית') && name.includes('משיכה');
    if (!isPullHandle) return null;
    
    // Prices are now the same for Stainless Steel (נירוסטה) and Black (שחור)
    const isDouble = name.includes('כפול') || name.includes('כפולה');
    const s = (size || '').toString().replace(/[-\s]/g, '/').trim();
    
    // Detailed mapping for robustness
    if (!isDouble) {
        if (s.includes('35/50') || s.includes('35/50')) return 70;
        if (s.includes('50/70') || s.includes('50/70')) return 83;
        if (s.includes('70/100') || s.includes('70/100')) return 105;
        if (s.includes('90/120') || s.includes('90/120')) return 120;
        
        // Number-only fallbacks
        if (s.startsWith('35') || s.endsWith('50')) return 70;
        if (s.startsWith('50') || s.endsWith('70')) return 83;
        if (s.startsWith('70') || s.endsWith('100')) return 105;
        if (s.startsWith('90') || s.endsWith('120')) return 120;
    } else {
        if (s.includes('35/50') || s.includes('35/50')) return 121;
        if (s.includes('50/70') || s.includes('50/70')) return 154;
        if (s.includes('70/100') || s.includes('70/100')) return 187;
        if (s.includes('90/120') || s.includes('90/120')) return 220;

        // Number-only fallbacks
        if (s.startsWith('35') || s.endsWith('50')) return 121;
        if (s.startsWith('50') || s.endsWith('70')) return 154;
        if (s.startsWith('70') || s.endsWith('100')) return 187;
        if (s.startsWith('90') || s.endsWith('120')) return 220;
    }
    return null;
}

function updateOrderItem(index, field, value) {
    const item = currentOrderItems[index];
    if (field === 'color' && value === '__OTHER__') {
        const custom = prompt('הזן צבע חדש:');
        if (custom && custom.trim()) {
            item[field] = custom.trim();
        }
    } else {
        item[field] = value;
    }

    // Only pre-fill ILS catalog price on local ILS supplier orders when no purchase price is entered yet
    const prod = products.find(p => (item.product_id && p.product_id == item.product_id) || (!item.product_id && p.product_name === item.description));
    if (modalCurrency === 'ILS' && !(parseFloat(item.unit_price) > 0) && prod && prod.product_name && prod.product_name.includes('ידית משיכה')) {
        if (field === 'size' || field === 'color' || field === 'product_id') {
            const newPrice = getPullHandlePrice(prod, item.size, item.color);
            if (newPrice !== null) {
                item.unit_price = newPrice;
            }
        }
    }

    renderSupplierOrderItems(); // Re-render to update totals
}

async function saveSupplierOrder(event) {
    event.preventDefault();
    
    const orderId = document.getElementById('edit-supplier-order-id').value;
    const author = localStorage.getItem('crm_username') || 'Unknown';
    
    // Prepare Notes: History + New Note
    let finalNotes = document.getElementById('order-notes').value;
    const newNoteInput = document.getElementById('new-order-note-input');
    const newNoteContent = newNoteInput ? newNoteInput.value.trim() : '';

    if (newNoteContent) {
        const now = new Date();
        const timestamp = now.toLocaleDateString('he-IL') + ', ' + now.toLocaleTimeString('he-IL', {hour: '2-digit', minute:'2-digit'});
        const userName = sessionStorage.getItem('userName') || 'שחר'; 
        const header = `[${timestamp}] | ${userName}:`;
        const newNoteEntry = `${header}\n${newNoteContent}`;
        
        if (finalNotes) {
            finalNotes = finalNotes + NOTE_SEPARATOR + newNoteEntry;
        } else {
            finalNotes = newNoteEntry;
        }
    }

    const totalAmount = parseFloat(document.getElementById('supplier-order-subtotal').textContent.replace(/[^\d.-]/g, ''));

    const orderData = {
        supplier_id: document.getElementById('order-supplier-select').value,
        order_status: document.getElementById('order-status').value,
        expected_date: document.getElementById('order-expected-date').value ? new Date(document.getElementById('order-expected-date').value).toISOString() : null,
        created_at: document.getElementById('order-creation-date').value ? new Date(document.getElementById('order-creation-date').value).toISOString() : new Date().toISOString(),
        notes: finalNotes,
        down_payment: parseFloat(document.getElementById('order-down-payment').value) || 0,
        is_paid: document.getElementById('order-is-paid').checked,
        down_payment_date: document.getElementById('order-down-payment-date').value ? new Date(document.getElementById('order-down-payment-date').value).toISOString() : null,
        full_payment_date: document.getElementById('order-full-payment-date').value ? new Date(document.getElementById('order-full-payment-date').value).toISOString() : null,
        total_amount: totalAmount,
        currency: modalCurrency // Store current currency with the order
    };
    
    try {
        let savedOrderId = orderId;
        let wasInventoryUpdated = false;

        if (orderId) {
            const { data: existingOrder } = await supabaseClient
                .from('supplier_orders')
                .select('inventory_updated')
                .eq('order_id', orderId)
                .single();
            wasInventoryUpdated = Boolean(existingOrder?.inventory_updated);
        }
        
        const performSave = async (data) => {
            if (orderId) {
                return await supabaseClient.from('supplier_orders').update(data).eq('order_id', orderId);
            } else {
                data.created_by = author;
                return await supabaseClient.from('supplier_orders').insert(data).select().single();
            }
        };

        let result = await performSave(orderData);

        // Fallback for missing columns
        if (result.error && (result.status === 400 || result.error.code === '42703')) {
            console.warn('Supplier Order save failed with new columns, attempting fallback...', result.error);
            const extraDataPayload = {
                currency: orderData.currency,
                is_paid: orderData.is_paid,
                down_payment_date: orderData.down_payment_date,
                full_payment_date: orderData.full_payment_date
            };
            
            const safeOrderData = { ...orderData };
            delete safeOrderData.currency;
            delete safeOrderData.is_paid;
            delete safeOrderData.down_payment_date;
            delete safeOrderData.full_payment_date;
            
            // Append to notes for persistence
            safeOrderData.notes = (orderData.notes || '') + '|||METADATA|||' + JSON.stringify(extraDataPayload);
            
            result = await performSave(safeOrderData);
        }

        if (result.error) throw result.error;

        const supplierSelect = document.getElementById('order-supplier-select');
        const supplierName = supplierSelect ? supplierSelect.options[supplierSelect.selectedIndex]?.text : 'ספק';
        const descriptiveName = `הזמנת רכש - ${supplierName} (#${savedOrderId.slice(0, 6).toUpperCase()})`;

        if (orderId) {
            savedOrderId = orderId;
            logAction('update', 'supplier_order', orderId, descriptiveName, `עדכון ${descriptiveName} - סטטוס: ${orderData.order_status}`);
        } else {
            savedOrderId = result.data.order_id;
            logAction('create', 'supplier_order', savedOrderId, descriptiveName, `יצירת הזמנה חדשה בסכום ₪${orderData.total_amount.toFixed(0)}`);
        }

        await refreshAllUI();

        if (orderId) {
            // Delete existing items for clean replace
            await supabaseClient.from('supplier_order_items').delete().eq('order_id', orderId);
        }
        
        // Insert Items
        if (currentOrderItems.length > 0) {
            const itemsToInsert = currentOrderItems.map(item => {
                let dbDescription = item.description;
                const details = [];
                if (item.color && item.color.trim()) details.push(item.color.trim());
                if (item.size && item.size.trim()) details.push(item.size.trim());
                
                if (details.length > 0) {
                    dbDescription = `${item.description} (${details.join(', ')})`;
                }

                const qtyPerCarton = parseFloat(item.quantity) || 0;
                const cartons = parseFloat(item.cartons || 1);
                const totalUnits = qtyPerCarton * cartons;

                // Add breakdown to description as a persistent fallback
                let finalDesc = dbDescription;
                if (cartons > 1) {
                    finalDesc = `${dbDescription} [${cartons} x ${qtyPerCarton}]`;
                }

                const itemObj = {
                    order_id: savedOrderId,
                    description: finalDesc,
                    sku: item.sku,
                    quantity: totalUnits, // Store total units in the standard quantity column for correct DB totals
                    unit_price: parseFloat(item.unit_price)
                };

                // Add extra columns if schema supports them
                if (window.hasCartonsColumn) {
                    itemObj.cartons = cartons;
                    itemObj.qty_per_carton = qtyPerCarton;
                }
                
                return itemObj;
            });
            
            const { error: itemsError } = await supabaseClient.from('supplier_order_items').insert(itemsToInsert);
            if (itemsError) throw itemsError;
        }
        
        showAlert('הזמנה נשמרה בהצלחה', 'success');
        
        // Automated Stock Update: If status is "התקבל" and not already synced, increment stock once
        if (orderData.order_status === 'התקבל' && !wasInventoryUpdated) {
            const receiptDate = orderData.expected_date ? new Date(orderData.expected_date).toLocaleDateString('he-IL') : new Date().toLocaleDateString('he-IL');
            let syncedAny = false;
            for (const item of currentOrderItems) {
                const baseDesc = (item.description || '').split(' (')[0].trim();
                const product = products.find(p =>
                    (item.product_id && p.product_id === item.product_id) ||
                    (item.sku && item.sku.trim() && p.sku === item.sku.trim()) ||
                    (baseDesc && p.product_name === baseDesc)
                );
                if (product) {
                    const variation = (item.color || item.size) ? `${item.color || ''} ${item.size || ''}`.trim() : 'כללי';
                    const qty = (parseFloat(item.quantity) || 0) * (parseFloat(item.cartons) || 1);
                    await updateInventoryStock(product.product_id, variation, qty, 'purchase', savedOrderId, `הזמנה שהתקבלה ב-${receiptDate}, מאת ${supplierName}`);
                    syncedAny = true;
                }
            }
            if (syncedAny) {
                await supabaseClient.from('supplier_orders').update({ inventory_updated: true }).eq('order_id', savedOrderId);
            }
        }

        closeSupplierOrderModal();
        loadSupplierOrders();
        if (typeof loadInventory === 'function' && inventoryData && inventoryData.length > 0) {
            loadInventory();
        }
        
    } catch (e) {
        console.error(e);
        showAlert('שגיאה בשמירת הזמנה', 'error');
    }
}

async function deleteSupplier(supplierId) {
    const result = await Swal.fire({
        title: 'האם אתה בטוח?',
        text: "לא תוכל לשחזר את הספק הזה!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'כן, מחק!',
        cancelButtonText: 'ביטול'
    });

    if (result.isConfirmed) {
        try {
            // Get name before delete
            const { data: supplier } = await supabaseClient.from('suppliers').select('name').eq('supplier_id', supplierId).single();

            const { error } = await supabaseClient
                .from('suppliers')
                .delete()
                .eq('supplier_id', supplierId);
            
            if (error) throw error;
            
            logAction('delete', 'supplier', supplierId, supplier?.name || 'ספק', 'מחיקת ספק', supplier, null);

            showAlert('הספק נמחק בהצלחה', 'success');
            await refreshAllUI();
        } catch (e) {
            console.error(e);
            showAlert('שגיאה במחיקת הספק: ' + e.message, 'error');
        }
    }
}

async function deleteSupplierOrder(orderId) {
    const result = await Swal.fire({
        title: 'האם אתה בטוח?',
        text: "לא תוכל לשחזר את ההזמנה הזו!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'כן, מחק!',
        cancelButtonText: 'ביטול'
    });
    if (result.isConfirmed) {
        try {
            // Fetch order details before deleting for better logging
            const { data: order } = await supabaseClient
                .from('supplier_orders')
                .select('*, suppliers(name)')
                .eq('order_id', orderId)
                .single();

            const { error } = await supabaseClient
                .from('supplier_orders')
                .delete()
                .eq('order_id', orderId);
            
            if (error) throw error;
            
            const supplierName = order?.suppliers?.name || 'לא ידוע';
            const orderAmount = order?.total_amount ? `₪${order.total_amount.toFixed(0)}` : '';
            const description = `מחיקת הזמנת רכש של ${supplierName} ${orderAmount}`;
            const descriptiveName = `הזמנת רכש - ${supplierName}`;
            
            logAction('delete', 'supplier_order', orderId, descriptiveName, description, order, null);
            
            showAlert('ההזמנה נמחקה בהצלחה', 'success');
            await refreshAllUI();
        } catch (e) {
            console.error(e);
            showAlert('שגיאה במחיקת ההזמנה: ' + e.message, 'error');
        }
    }
}



async function exportSupplierOrderHTML() {
    const orderId = document.getElementById('edit-supplier-order-id').value;
    
    // GATHER DATA
    const notesContainer = document.getElementById('order-notes-history');
    let notesHtml = '';
    if (notesContainer) {
        const noteBlocks = notesContainer.querySelectorAll('div[id^="note-block-"]');
        noteBlocks.forEach(block => {
             const time = block.querySelector('small')?.innerText || '';
             const text = block.querySelector('div:not([style*="position: absolute"])')?.innerText || '';
             if (text) {
                 notesHtml += `
                    <div class="note-item">
                        <div class="note-meta">${time}</div>
                        <div class="note-body">${text}</div>
                    </div>`;
             }
        });
        if (!notesHtml && notesContainer.innerText.trim()) {
            notesHtml = `<div class="note-body">${notesContainer.innerText}</div>`;
        }
    }

    const itemsTbody = document.getElementById('supplier-order-items-tbody');
    let displayOrderId = orderId ? orderId.slice(0, 6).toUpperCase() : '';
    let creationDate = new Date().toLocaleDateString('he-IL');

    try {
        const { data } = await supabaseClient
            .from('supplier_orders')
            .select('order_number, created_at')
            .eq('order_id', orderId)
            .single();
        if (data) {
            if (data.order_number) displayOrderId = data.order_number;
            if (data.created_at) creationDate = new Date(data.created_at).toLocaleDateString('he-IL');
        }
    } catch (e) { console.error(e); }

    const supplierName = document.getElementById('view-order-supplier').textContent;
    const orderDate = document.getElementById('view-order-date').textContent;
    const orderStatus = document.getElementById('view-order-status').textContent;
    
    const itemsRows = Array.from(itemsTbody.querySelectorAll('tr')).map(tr => {
       const cells = tr.querySelectorAll('td');
       return {
           desc: cells[0]?.innerText || '',
           color: cells[1]?.innerText || '',
           sku: cells[2]?.innerText || '',
           qty: cells[3]?.innerText || '',
           price: cells[4]?.innerText || '',
           total: cells[5]?.innerText || ''
       };
    });

    const currencySym = modalCurrencySymbol || '₪';
    let totalForeign = 0;
    itemsRows.forEach(item => {
        totalForeign += parseFloat(item.total?.replace(/[^\d.-]/g, '')) || 0;
    });
    
    // Exact same logic as renderSupplierOrderItems
    const dpInput = document.getElementById('order-down-payment');
    const isPaid = document.getElementById('order-is-paid')?.checked;
    const downPayment = parseFloat(dpInput?.value) || 0;
    const finalTotal = isPaid ? 0 : (totalForeign - downPayment);
    const dpRate = window.modalDownPaymentRate || modalExchangeRate || 1;
    const fpRate = window.modalFullPaymentRate || modalExchangeRate || 1;
    const todayRate = window.modalTodayRate || modalExchangeRate || 1;
    const remRate = isPaid ? fpRate : todayRate;
    const displayRemainder = isPaid ? (totalForeign - downPayment) : finalTotal;
    
    let totalILS = 0;
    if (modalCurrency !== 'ILS') {
        totalILS = (downPayment * dpRate) + (displayRemainder * remRate);
    } else {
        totalILS = totalForeign;
    }

    // GENERATE HTML
    const htmlContent = `
<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>הזמנת רכש #${displayOrderId}</title>
    <style>
        :root {
            --primary: #2563eb;
            --primary-dark: #1e40af;
            --secondary: #64748b;
            --success: #166534;
            --warning: #92400e;
            --bg-light: #f8fafc;
            --border: #e2e8f0;
            --text-main: #1f2937;
        }

        * { box-sizing: border-box; }

        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            margin: 0;
            padding: 40px;
            background-color: #f1f5f9;
            color: var(--text-main);
            line-height: 1.5;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        .container {
            max-width: 850px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        }

        @media print {
            body { padding: 0; background: white; }
            .no-print { display: none !important; }
            .container { 
                box-shadow: none !important; 
                border: none !important; 
                width: 100% !important; 
                max-width: none !important; 
                padding: 20px 0; 
                margin: 0;
            }
            @page {
                margin: 15mm;
            }
            .total-box {
                break-inside: avoid;
            }
            .notes-section {
                break-inside: avoid;
            }
        }

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            border-bottom: 4px solid var(--primary);
            padding-bottom: 20px;
        }

        .header-title h1 {
            font-size: 32px;
            font-weight: 800;
            color: var(--primary-dark);
            margin: 0;
        }

        .header-title p {
            margin: 2px 0 0;
            color: var(--secondary);
            font-weight: 500;
            font-size: 14px;
        }

        .order-badge {
            background-color: var(--primary-dark);
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            font-size: 20px;
            font-weight: 800;
        }

        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 30px;
        }

        .info-card {
            background: var(--bg-light);
            border: 1px solid var(--border);
            border-radius: 12px;
            padding: 20px;
        }

        .card-header {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-bottom: 12px;
            padding-bottom: 8px;
            border-bottom: 2px solid var(--primary);
        }

        .card-header h3 {
            margin: 0;
            font-size: 16px;
            font-weight: 700;
            color: var(--primary-dark);
        }

        .info-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .info-table td { padding: 5px 0; }
        .label { color: var(--secondary); font-weight: 600; width: 45%; }
        .value { font-weight: 700; text-align: left; }

        .status-pill {
            display: inline-block;
            padding: 3px 12px;
            border-radius: 20px;
            font-size: 11px;
            font-weight: 800;
        }

        .table-container {
            margin-bottom: 30px;
            border: 1px solid var(--border);
            border-top: none;
        }

        table.items-table {
            width: 100%;
            border-collapse: collapse;
        }

        .items-table th {
            background-color: var(--primary-dark);
            color: white;
            padding: 12px 10px;
            text-align: right;
            font-weight: 700;
            font-size: 13px;
        }

        .items-table td {
            padding: 12px 10px;
            border-bottom: 1px solid var(--border);
            font-size: 13px;
        }

        .items-table tr:nth-child(even) { background-color: #f9fafb; }

        .total-box {
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            background-color: var(--primary-dark);
            color: white;
            padding: 25px;
            border-radius: 12px;
            margin-bottom: 30px;
            width: 300px;
            margin-right: auto;
        }

        .total-row { display: flex; justify-content: space-between; width: 100%; align-items: center; margin-bottom: 10px; }
        .total-label { font-size: 14px; opacity: 0.9; }
        .total-value { font-size: 24px; font-weight: 800; }
        .ils-total { border-top: 1px solid rgba(255,255,255,0.2); padding-top: 10px; width: 100%; }
        .ils-value { font-size: 18px; font-weight: 700; display: block; margin-top: 2px; }

        .notes-section {
            background-color: #fffbeb;
            border: 1px solid #fef3c7;
            border-radius: 12px;
            padding: 20px;
        }

        .notes-section h3 { margin: 0 0 15px; color: #92400e; font-size: 16px; border-bottom: 1px solid rgba(146,64,14,0.1); padding-bottom: 8px; }
        .note-item { margin-bottom: 15px; }
        .note-meta { font-size: 11px; color: #b45309; font-weight: 700; margin-bottom: 3px; }
        .note-body { font-size: 13px; color: #78350f; white-space: pre-wrap; font-weight: 400; }

        .footer {
            text-align: center;
            margin-top: 40px;
            color: var(--secondary);
            font-size: 11px;
            border-top: 1px solid var(--border);
            padding-top: 20px;
        }

        .no-print-actions {
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1000;
            display: flex;
            gap: 10px;
        }

        .btn-print {
            background: var(--primary);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 6px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .digit-fix { word-spacing: 1px; }
    </style>
</head>
<body>
    <div class="no-print-actions no-print">
        <button class="btn-print" onclick="window.print()">🖨️ הדפס / שמור PDF</button>
        <button class="btn-print" style="background:#64748b" onclick="window.close()">${APP_ICONS.X} סגור</button>
    </div>

    <div class="container">
        <div class="header">
            <div class="header-title">
                <h1>הזמנת רכש</h1>
                <p>אנפי אלומיניום • מערכת ניהול עסקאות</p>
            </div>
            <div class="order-badge">#${displayOrderId}</div>
        </div>

        <div class="info-grid">
            <div class="info-card">
                <div class="card-header">
                    <span>${APP_ICONS.LOCATION}</span>
                    <h3>פרטי ספק</h3>
                </div>
                <div style="font-size: 18px; font-weight: 700; color: #111827;" dir="auto">${supplierName}</div>
            </div>
            
            <div class="info-card">
                <div class="card-header">
                    <span>${APP_ICONS.NOTE}</span>
                    <h3>פרטי הזמנה</h3>
                </div>
                <table class="info-table">
                    <tr>
                        <td class="label">תאריך ביצוע:</td>
                        <td class="value" dir="ltr">${creationDate}</td>
                    </tr>
                    <tr>
                        <td class="label">תאריך צפי:</td>
                        <td class="value" dir="ltr">${orderDate || '-'}</td>
                    </tr>
                    <tr>
                        <td class="label">סטטוס:</td>
                        <td class="value">
                            <span class="status-pill" style="background:${orderStatus === 'התקבל' ? '#dcfce7' : orderStatus === 'נשלח' ? '#fef3c7' : '#e0e7ff'}; color:${orderStatus === 'התקבל' ? '#166534' : orderStatus === 'נשלח' ? '#92400e' : '#3730a3'};">
                                ${orderStatus}
                            </span>
                        </td>
                    </tr>
                </table>
            </div>
        </div>

        <div class="table-container">
            <table class="items-table">
                <thead>
                    <tr>
                        <th style="width: 40%">מוצר</th>
                        <th style="text-align: center; width: 12%">צבע</th>
                        <th style="text-align: center; width: 15%">מק"ט</th>
                        <th style="text-align: center; width: 8%">כמות</th>
                        <th style="text-align: center; width: 12%">מחיר יחידה (₪)</th>
                        <th style="text-align: center; width: 13%">סה"כ</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsRows.map(item => `
                        <tr>
                            <td class="digit-fix" style="font-weight: 600;" dir="auto">${item.desc}</td>
                            <td style="text-align: center;">${item.color}</td>
                            <td style="text-align: center; font-family: monospace;">${item.sku}</td>
                            <td style="text-align: center; font-weight: 700;">${item.qty}</td>
                            <td style="text-align: center;">${item.price}</td>
                            <td style="text-align: center; font-weight: 700; color: var(--primary-dark);">${item.total}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>

        <div class="total-box">
            <div class="total-row">
                <span class="total-label">סה"כ לתשלום:</span>
                <span class="total-value" dir="ltr">${currencySym}${totalForeign.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
            </div>
            ${modalCurrency !== 'ILS' ? `
                <div class="ils-total">
                    <div class="total-row" style="margin-bottom: 2px;">
                        <span style="font-size: 13px;">שווי בשקלים:</span>
                        <span style="font-size: 16px; font-weight: 700;">₪${totalILS.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div style="font-size: 11px; opacity: 0.8; text-align: left;">
                        ${downPayment > 0 ? `שער מקדמה: ${dpRate.toFixed(3)} | שער יתרה: ${remRate.toFixed(3)}` : `שער יציג: ${remRate.toFixed(3)}`}
                    </div>
                </div>
            ` : ''}
        </div>

        ${notesHtml ? `
            <div class="notes-section">
                <h3>הערות והיסטוריה</h3>
                ${notesHtml}
            </div>
        ` : ''}

        <div class="footer">
            מסמך זה הופק באופן אוטומטי ממערכת ניהול עסקאות CRM • ${new Date().toLocaleDateString('he-IL')} • ${new Date().toLocaleTimeString('he-IL', {hour: '2-digit', minute: '2-digit'})}
        </div>
    </div>
    
    <script>
        // SMART digit spacing - avoids spaces before punctuation
        document.querySelectorAll('.digit-fix').forEach(el => {
            let html = el.innerHTML;
            // Space between digits and Hebrew letters ONLY
            html = html.replace(/(\\d+)([א-ת])/g, '$1 $2');
            html = html.replace(/([א-ת])(\\d+)/g, '$1 $2');
            // Remove space before colon if any existed
            html = html.replace(/\\s+:/g, ':');
            el.innerHTML = html;
        });
    </script>
</body>
</html>`;

    const win = window.open("", "_blank");
    win.document.write(htmlContent);
    win.document.close();
}

// Keep a placeholder or remove the old function to avoid errors if called
async function exportSupplierOrderPDF() {
    exportSupplierOrderHTML();
}

// ============================================
// Mention Autocomplete System
// ============================================

let mentionSuggestionsContainer = null;
let currentMentionTextarea = null;
let mentionDebounceTimer = null;
let mentionCursorPosition = 0;

function setupMentionAutocomplete(textareaId) {
    const textarea = document.getElementById(textareaId);
    if (!textarea) return;

    textarea.addEventListener('input', handleMentionInput);
    textarea.addEventListener('click', () => hideMentionSuggestions());
    textarea.addEventListener('blur', () => setTimeout(hideMentionSuggestions, 200)); // Delay to allow click
}

function handleMentionInput(e) {
    const textarea = e.target;
    currentMentionTextarea = textarea;
    const value = textarea.value;
    const cursor = textarea.selectionStart;
    mentionCursorPosition = cursor;

    // Look for @ symbol before cursor
    // We want the last @ that is not followed by a space (unless it's part of the search query?)
    // Simple logic: Look backwards from cursor to find @
    const textBeforeCursor = value.substring(0, cursor);
    const lastAt = textBeforeCursor.lastIndexOf('@');
    
    if (lastAt !== -1) {
        // Check if @ is at start or preceded by space
        const charBeforeAt = lastAt > 0 ? textBeforeCursor[lastAt - 1] : ' ';
        if (/\s/.test(charBeforeAt)) {
            const query = textBeforeCursor.substring(lastAt + 1);
            // Verify query doesn't contain newlines
            if (!query.includes('\n')) {
                 // Trigger search
                 if (mentionDebounceTimer) clearTimeout(mentionDebounceTimer);
                 mentionDebounceTimer = setTimeout(() => searchMentions(query), 300);
                 return;
            }
        }
    }
    
    hideMentionSuggestions();
}

async function searchMentions(query) {
    if (!currentMentionTextarea) return;

    // Prepare container
    if (!mentionSuggestionsContainer) {
        mentionSuggestionsContainer = document.createElement('div');
        mentionSuggestionsContainer.className = 'mention-suggestions';
        document.body.appendChild(mentionSuggestionsContainer);
    }

    // Determine position (Approximation: bottom of textarea)
    const rect = currentMentionTextarea.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Position below the textarea
    mentionSuggestionsContainer.style.top = (rect.bottom + scrollTop) + 'px';
    mentionSuggestionsContainer.style.left = rect.left + 'px';
    mentionSuggestionsContainer.style.width = rect.width + 'px';
    
    // Fetch Data
    try {
        const qLower = query.toLowerCase();
        
        // 1. Search Deals (matching either Deal ID or Customer Name)
        const { data: dealsData } = await supabaseClient
            .from('deals')
            .select('deal_id, deal_status, created_at, customers!inner(business_name)')
            .or(`deal_id.ilike.%${query}%,customers.business_name.ilike.%${query}%`)
            .order('created_at', { ascending: false })
            .limit(5);
            
        // 2. Search Supplier Orders (matching order number or supplier name)
        const { data: ordersData } = await supabaseClient
            .from('supplier_orders')
            .select('order_id, order_number, created_at, suppliers!inner(supplier_name)')
            .or(`order_number.ilike.%${query}%,suppliers.supplier_name.ilike.%${query}%`)
            .order('created_at', { ascending: false })
            .limit(5);

        // 3. Search Suppliers directly
        const { data: suppliersData } = await supabaseClient
            .from('suppliers')
            .select('supplier_id, supplier_name, category')
            .ilike('supplier_name', `%${query}%`)
            .order('supplier_name')
            .limit(5);

        // 4. Search Contacts
        let contactsData = [];
        try {
            const { data, error } = await supabaseClient
                .from('contacts')
                .select('contact_id, contact_name, role, customer_id, customers(business_name)')
                .ilike('contact_name', `%${query}%`)
                .limit(5);
            if (!error) contactsData = data;
        } catch (contactError) {
            console.error('Error searching contacts:', contactError);
        }

        renderMentionSuggestions(dealsData || [], ordersData || [], suppliersData || [], contactsData || [], query);
        
    } catch (e) {
        console.error('Mention search error:', e);
    }
}

function renderMentionSuggestions(deals, orders, suppliers, contacts, query) {
    if (!mentionSuggestionsContainer) return;
    
    const contactsList = Array.isArray(contacts) ? contacts : [];
    const suppliersList = Array.isArray(suppliers) ? suppliers : [];

    if (deals.length === 0 && orders.length === 0 && suppliersList.length === 0 && contactsList.length === 0) {
        hideMentionSuggestions();
        return;
    }
    
    let html = '';
    
    // Suppliers Section (High Priority based on User Feedback)
    suppliersList.forEach(s => {
        html += `
            <div class="mention-item" onclick="insertMention('Supplier', '${s.supplier_id}', '${s.supplier_name}')">
                <div class="mention-main">${fixBiDi(s.supplier_name)} <span class="mention-type" style="background: #fdf2f8; color: #9d174d;">ספק</span></div>
                <div class="mention-sub">${s.category || 'ספק רשום'}</div>
            </div>
        `;
    });

    deals.forEach(deal => {
        const dateObj = new Date(deal.created_at);
        const dealDay = String(dateObj.getDate()).padStart(2, '0');
        const dealMonth = String(dateObj.getMonth() + 1).padStart(2, '0');
        const dealYear = dateObj.getFullYear();
        const businessName = deal.customers?.business_name || 'לקוח';
        const dealDisplayName = `הצעת מחיר עבור ${businessName} ${dealDay}${dealMonth}${dealYear}`;
        
        html += `
            <div class="mention-item" onclick="insertMention('Deal', '${deal.deal_id}', '${dealDisplayName}')">
                <div class="mention-main"><span class="sensitive-data">${businessName}</span> <span class="mention-type deal">עסקה</span></div>
                <div class="mention-sub" style="font-size: 0.8rem; color: #64748b;"><span class="sensitive-data">${dealDisplayName}</span></div>
            </div>
        `;
    });
    
    orders.forEach(order => {
        const orderNum = order.order_number || order.order_id.slice(0,8);
        html += `
            <div class="mention-item" onclick="insertMention('Order', '${order.order_id}', 'הזמנה: ${order.suppliers?.supplier_name || 'ללא שם'}')">
                <div class="mention-main">${fixBiDi(order.suppliers?.supplier_name || 'ספק')} <span class="mention-type order">רכש</span></div>
                <div class="mention-sub">#${orderNum}</div>
            </div>
        `;
    });

    contactsList.forEach(contact => {
        let customerName = '';
        if (contact.customers) {
            if (Array.isArray(contact.customers) && contact.customers.length > 0) {
                 customerName = contact.customers[0].business_name;
            } else if (contact.customers.business_name) {
                  customerName = contact.customers.business_name;
            }
        }
        const role = contact.role ? `(${contact.role})` : '';
        html += `
            <div class="mention-item" onclick="insertMention('Contact', '${contact.contact_id}', '${contact.contact_name}')">
                <div class="mention-main"><span class="sensitive-data">${contact.contact_name} ${role}</span> <span class="mention-type contact" style="background: #d1fae5; color: #065f46;">איש קשר</span></div>
                <div class="mention-sub">${customerName ? `<span class="sensitive-data">${customerName}</span>` : ''}</div>
            </div>
        `;
    });
    
    mentionSuggestionsContainer.innerHTML = html;
    mentionSuggestionsContainer.style.display = 'block';
}

function insertMention(type, id, label) {
    if (!currentMentionTextarea) return;
    
    const value = currentMentionTextarea.value;
    const textBefore = value.substring(0, mentionCursorPosition);
    const lastAt = textBefore.lastIndexOf('@');
    const textAfter = value.substring(mentionCursorPosition);
    
    // Construct mentions tag: @[Type:ID|Label]
    const tag = `@[${type}:${id}|${label}] `;
    
    currentMentionTextarea.value = value.substring(0, lastAt) + tag + textAfter;
    
    hideMentionSuggestions();
    currentMentionTextarea.focus();
}

function hideMentionSuggestions() {
    if (mentionSuggestionsContainer) {
        mentionSuggestionsContainer.style.display = 'none';
    }
}

function insertNamedLink(textareaId) {
    const textarea = document.getElementById(textareaId);
    if (!textarea) return;

    // Get selected text if any
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end).trim();

    let label = selectedText || '';
    let url = selectedText.startsWith('http') ? selectedText : '';
    let isEdit = false;

    // Check if it's already a markdown link [Label](URL)
    const mdLinkMatch = selectedText.match(/^\[(.*?)\]\s*\((.*?)\)$/);
    if (mdLinkMatch) {
        label = mdLinkMatch[1];
        url = mdLinkMatch[2];
        isEdit = true;
    }

    // Populate modal
    document.getElementById('md-link-target-textarea').value = textareaId;
    document.getElementById('md-link-label').value = label;
    document.getElementById('md-link-url').value = url;
    
    // Update title
    const modalTitle = document.getElementById('markdown-link-modal-title');
    if (modalTitle) {
        modalTitle.innerHTML = isEdit ? `${APP_ICONS.EDIT} עריכת קישור` : `🔗 הוספת קישור לטקסט`;
    }
    
    // Open modal
    document.getElementById('markdown-link-modal').classList.add('active');
    document.getElementById('md-link-label').focus();
    if (isEdit) {
        document.getElementById('md-link-label').select();
    }
}

function closeMarkdownLinkModal() {
    document.getElementById('markdown-link-modal').classList.remove('active');
}

function confirmMarkdownLink() {
    const textareaId = document.getElementById('md-link-target-textarea').value;
    const textarea = document.getElementById(textareaId);
    const label = document.getElementById('md-link-label').value;
    const url = document.getElementById('md-link-url').value;
    
    if (!textarea || !url) {
        if (!url) showAlert('יש להזין כתובת קישור', 'warning');
        return;
    }

    const markdownLink = `[${label || url}](${url})`;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    
    textarea.value = text.substring(0, start) + markdownLink + text.substring(end);
    
    closeMarkdownLinkModal();
    textarea.dispatchEvent(new Event('input'));
    textarea.focus();
}

function formatActivityText(text) {
    if (!text) return '';
    
    // 1. Handle Bold first: **text** -> <strong>text</strong> (outside the combined regex)
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // 2. Combined regex to handle all link types in one pass to avoid double-processing.
    // Groups:
    // 1: Existing tags (a, span, mark) - to be ignored
    // 2,3: Markdown Links [Label](URL) - Handles nested one-level parentheses and multi-line candidates
    // 4,5,6: Mentions @[Type:ID|Label]
    // 7,8,9: New Mentions [Label|Type:ID@]
    // 10: Raw URLs https://...
    // 11: Phone numbers (Israeli & General)
    
    const mdUrlPattern = '(https?:\\/\\/[^\\s)]+(?:\\([^\\s)]*\\)[^\\s)]*)*)';
    const combinedRegex = new RegExp(
        '(<(?:a|span|mark)\\b[^>]*>.*?<\\/(?:a|span|mark)>)|' +
        '(?:\\[([^\\]]+)\\]\\s*\\(\\s*' + mdUrlPattern + '\\s*\\))|' +
        '(?:@\\[(Deal|Order|Contact|Supplier):([^\\|]+)\\|([^\\]]+)\\])|' +
        '(?:\\[([^\\|]+)\\|(Deal|Order|Contact|Supplier):([^@]+)@\\])|' +
        '(https?:\\/\\/[^\\s<"\']+\\b)|' +
        '(\\b(?:\\+972|0)(?:[23489]|5\\d|7[1-9])(?:[-\\s.]?\\d){7,8}\\b)',
        'gi'
    );

    return text.replace(combinedRegex, (match, anchor, mdLabel, mdUrl, m1Type, m1Id, m1Label, m2Label, m2Type, m2Id, rawUrl, phone) => {
        // If it's an existing anchor tag or highlighted span, return it as is
        if (anchor) return anchor;

        // If it's a Markdown link [Label](URL)
        if (mdLabel && mdUrl) {
            // Clean up the URL from internal whitespace if any (captured between label and url)
            const cleanMdUrl = mdUrl.trim().replace(/\s/g, '');
            return `<a href="${cleanMdUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--primary-color); text-decoration: underline; font-weight: 600;">${mdLabel}</a>`;
        }

        // Helper to generate Mention HTML
        const getMentionHtml = (type, id, label) => {
            let onclick = '';
            let color = '';
            let isSensitive = false;
            if (type === 'Deal') {
                onclick = `viewDealDetails('${id}')`;
                color = '#1e40af';
                isSensitive = true;
            } else if (type === 'Order') {
                onclick = `viewSupplierOrder('${id}')`;
                color = '#9d174d';
            } else if (type === 'Contact') {
                onclick = `viewContactDetails('${id}')`;
                color = '#065f46';
                isSensitive = true;
            } else if (type === 'Supplier') {
                onclick = `viewSupplier('${id}')`;
                color = '#9d174d';
            }
            const displayLabel = isSensitive ? `<span class="sensitive-data">${label}</span>` : label;
            return `<a href="javascript:void(0)" onclick="${onclick}" style="color: ${color}; font-weight: 500; text-decoration: underline; background: #f1f5f9; padding: 0 4px; border-radius: 4px;">${displayLabel}</a>`;
        };

        // If it's a Mention @[Type:ID|Label]
        if (m1Type && m1Id && m1Label) {
            return getMentionHtml(m1Type, m1Id, m1Label);
        }

        // If it's a New Mention [Label|Type:ID@]
        if (m2Label && m2Type && m2Id) {
            return getMentionHtml(m2Type, m2Id, m2Label);
        }

        // If it's a Raw URL
        if (rawUrl) {
            // Trim trailing punctuation from raw URLs (don't swallow closing parenthesis of a sentence)
            let cleanUrl = rawUrl;
            let trailing = '';
            const matchTrailing = cleanUrl.match(/[.,!?;:)]+$/);
            if (matchTrailing) {
                trailing = matchTrailing[0];
                cleanUrl = cleanUrl.substring(0, cleanUrl.length - trailing.length);
            }
            return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--primary-color); text-decoration: underline;">${cleanUrl}</a>${trailing}`;
        }

        // If it's a Phone Number
        if (phone) {
            const cleanPhone = phone.replace(/[^\d+]/g, '');
            return `<a href="tel:${cleanPhone}" style="color: var(--primary-color); text-decoration: underline; font-weight: 500;">${phone}</a>`;
        }

        return match;
    });
}


// Helper for Autocomplete Links
function viewSupplierOrder(orderId) {
    if (typeof openSupplierOrderModal === 'function') {
        openSupplierOrderModal(orderId, true);
    } else {
        console.error('openSupplierOrderModal not found');
    }
}

function viewSupplier(supplierId) {
    if (typeof viewSupplierDetails === 'function') {
        viewSupplierDetails(supplierId);
    } else {
        console.error('viewSupplierDetails not found');
    }
}

// ============================================
// Quick Navigation Logic
// ============================================

const NAV_SECTIONS = [
    { id: 'deals', name: 'עסקה חדשה', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>' },
    { id: 'thisweek', name: 'השבוע', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>' },
    { id: 'history', name: 'עסקאות', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M12 7v5l4 2"></path></svg>' },
    { id: 'activities', name: 'פעילויות', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>' },
    { id: 'customers', name: 'לקוחות', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>' },
    { id: 'contacts', name: 'אנשי קשר', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>' },
    { id: 'suppliers', name: 'ספקים', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>' },
    { id: 'supplier-orders', name: 'הזמנות רכש', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>' },
    { id: 'products', name: 'מוצרים', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path></svg>' },
    { id: 'inventory', name: 'ניהול מלאי', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>' },
    { id: 'auditlog', name: 'פעולות', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect></svg>' },
    { id: 'reports', name: 'דוחות', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>' },
    { id: 'notes', name: 'פתקים ורשימות', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>' },
    { id: 'search', name: 'חיפוש', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' },
    { id: 'settings', name: 'הגדרות', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2 2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>' },
];

// Color Management Logic
async function loadOrderColors() {
    try {
        const { data, error } = await supabaseClient
            .from('product_colors')
            .select('*')
            .eq('active', true)
            .order('color_name');
        
        if (error) throw error;
        
        // Only use defaults if DB is truly empty after success
        if (!data || data.length === 0) {
             console.log('No colors found in DB, showing defaults');
             orderColors = [
                { color_id: 'def1', color_name: 'שחור', color_code: '#000000' },
                { color_id: 'def2', color_name: 'לבן', color_code: '#ffffff' },
                { color_id: 'def3', color_name: 'ברונזה', color_code: '#CD7F32' },
                { color_id: 'def4', color_name: 'כסף', color_code: '#C0C0C0' }
             ];
        } else {
            orderColors = data;
        }
        
        renderOrderColors();
    } catch (e) {
        console.error('Error loading colors:', e);
        // On 401 or other error, fallback to defaults so UI still works
        orderColors = [
            { color_id: 'err1', color_name: 'שחור', color_code: '#000000' },
            { color_id: 'err2', color_name: 'לבן', color_code: '#ffffff' },
            { color_id: 'err3', color_name: 'ברונזה', color_code: '#CD7F32' },
            { color_id: 'err4', color_name: 'כסף', color_code: '#C0C0C0' }
        ];
        renderOrderColors();
    }
}

function renderOrderColors() {
    const container = document.getElementById('colors-list-container');
    if (!container) return;
    
    if (orderColors.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-tertiary); padding: 1rem;">אין צבעים מוגדרים במערכת.</p>';
        return;
    }
    
    let html = `
        <div class="table-responsive" style="border: none;">
        <table class="items-table" style="width: 100%; min-width: 100%; font-size: 0.9rem;">
            <thead>
                <tr>
                    <th style="padding: 12px;">שם הצבע</th>
                    <th style="padding: 12px; text-align: center;">דוגמה</th>
                    <th style="padding: 12px; text-align: center;">פעולות</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    orderColors.forEach(c => {
        html += `
            <tr>
                <td style="padding: 8px 12px; font-weight: 600;">${c.color_name}</td>
                <td style="padding: 8px 12px; text-align: center;">
                    <div style="width: 20px; height: 20px; border-radius: 50%; background: ${c.color_code || '#ddd'}; border: 1px solid #e2e8f0; margin: 0 auto; box-shadow: 0 2px 4px rgba(0,0,0,0.1);"></div>
                </td>
                <td style="padding: 8px 12px; text-align: center;">
                    <div style="display: flex; gap: 0.5rem; justify-content: center;">
                        <button class="btn btn-secondary btn-icon" onclick="editOrderColor('${c.color_id}')" style="width:28px; height:28px;" title="ערוך">${APP_ICONS.EDIT}</button>
                        <button class="btn btn-secondary btn-icon" onclick="deleteOrderColor('${c.color_id}')" style="width:28px; height:28px; color: #ef4444;" title="מחק">${APP_ICONS.TRASH}</button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table></div>';
    container.innerHTML = html;
}

async function addOrderColor() {
    const { value: formValues } = await Swal.fire({
        title: 'הוספת צבע חדש',
        html: `
            <div style="text-align: right; font-family: 'Heebo', sans-serif;">
                <label class="form-label">שם הצבע</label>
                <input id="swal-color-name" class="swal2-input" placeholder="למשל: ברונזה עתיק" style="width: 80%; margin: 10px auto;">
                <label class="form-label">קוד צבע (HEX)</label>
                <div style="display: flex; align-items: center; gap: 10px; margin: 10px auto; width: 80%;">
                    <input type="color" id="swal-color-picker" style="height: 45px; width: 45px; border: none; padding: 0;">
                    <input id="swal-color-code" class="swal2-input" placeholder="#ffffff" style="flex: 1; margin: 0;">
                </div>
            </div>
        `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'שמור',
        cancelButtonText: 'ביטול',
        didOpen: () => {
            const picker = document.getElementById('swal-color-picker');
            const codeInput = document.getElementById('swal-color-code');
            picker.oninput = (e) => codeInput.value = e.target.value;
            codeInput.oninput = (e) => picker.value = e.target.value;
        },
        preConfirm: () => {
            const name = document.getElementById('swal-color-name').value;
            const code = document.getElementById('swal-color-code').value;
            if (!name) {
                Swal.showValidationMessage('יש להזין שם צבע');
                return false;
            }
            return { color_name: name, color_code: code || '#cccccc' };
        }
    });

    if (formValues) {
        try {
            const { error } = await supabaseClient
                .from('product_colors')
                .insert([formValues]);
            
            if (error) throw error;
            showAlert('הצבע נוסף בהצלחה', 'success');
            await loadOrderColors();
        } catch (e) {
            console.error(e);
            showAlert('שגיאה בשמירת הצבע', 'error');
        }
    }
}

async function editOrderColor(colorId) {
    const color = orderColors.find(c => c.color_id === colorId);
    if (!color) return;

    const { value: formValues } = await Swal.fire({
        title: 'עריכת צבע',
        html: `
            <div style="text-align: right; font-family: 'Heebo', sans-serif;">
                <label class="form-label">שם הצבע</label>
                <input id="swal-color-name" class="swal2-input" value="${color.color_name}" style="width: 80%; margin: 10px auto;">
                <label class="form-label">קוד צבע (HEX)</label>
                <div style="display: flex; align-items: center; gap: 10px; margin: 10px auto; width: 80%;">
                    <input type="color" id="swal-color-picker" value="${color.color_code || '#cccccc'}" style="height: 45px; width: 45px; border: none; padding: 0;">
                    <input id="swal-color-code" class="swal2-input" value="${color.color_code || '#cccccc'}" style="flex: 1; margin: 0;">
                </div>
            </div>
        `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'עדכן',
        cancelButtonText: 'ביטול',
        didOpen: () => {
            const picker = document.getElementById('swal-color-picker');
            const codeInput = document.getElementById('swal-color-code');
            picker.oninput = (e) => codeInput.value = e.target.value;
            codeInput.oninput = (e) => picker.value = e.target.value;
        },
        preConfirm: () => {
            const name = document.getElementById('swal-color-name').value;
            const code = document.getElementById('swal-color-code').value;
            if (!name) {
                Swal.showValidationMessage('יש להזין שם צבע');
                return false;
            }
            return { color_name: name, color_code: code || '#cccccc' };
        }
    });

    if (formValues) {
        try {
            const { error } = await supabaseClient
                .from('product_colors')
                .update(formValues)
                .eq('color_id', colorId);
            
            if (error) throw error;
            showAlert('הצבע עודכן בהצלחה', 'success');
            await loadOrderColors();
        } catch (e) {
            console.error(e);
            showAlert('שגיאה בעדכון הצבע', 'error');
        }
    }
}

async function deleteOrderColor(colorId) {
    const confirmed = await showConfirmation('מחיקת צבע', 'האם אתה בטוח שברצונך למחוק צבע זה?');
    if (confirmed) {
        try {
            const { error } = await supabaseClient
                .from('product_colors')
                .update({ active: false })
                .eq('color_id', colorId);
            
            if (error) throw error;
            showAlert('הצבע נמחק בהצלחה', 'success');
            await loadOrderColors();
        } catch (e) {
            console.error(e);
            showAlert('שגיאה במחיקת הצבע', 'error');
        }
    }
}

// System Settings Management
let systemSettings = {
    logo_url: "",
    customer_types: ["חנות", "קבלן", "מחסן", "מפעל", "אחר"],
    supplier_categories: ["אלומיניום", "פרזול", "זכוכית", "אחר"],
    deal_statuses: ["חדש", "ממתין", "זכייה", "הפסד", "טיוטה"],
    lead_sources: ["המלצה", "אתר", "תערוכה", "פרסום", "לקוח חוזר", "אחר"],
    product_categories: ["פרופילים", "אביזרים", "רשתות", "גלגלים", "ידיות", "מנעולים", "אחר"]
};

async function loadSystemSettings() {
    try {
        const { data, error } = await supabaseClient
            .from('system_settings')
            .select('*');
        
        if (error) {
            console.warn('System settings table not found or error, using defaults');
        } else if (data && data.length > 0) {
            data.forEach(s => {
                systemSettings[s.setting_key] = s.setting_value;
            });
        }
        
        renderAllSystemSettings();
        populateAllDynamicDropdowns();
        loadNotificationSettings(); // Add this
        loadBlurSensitiveMode(); // Initialize blur sensitive mode status
    } catch (e) {
        console.error('Error loading settings:', e);
    }
}

function renderAllSystemSettings() {
    const mappings = [
        { key: 'customer_types', containerId: 'customer-types-list-container' },
        { key: 'supplier_categories', containerId: 'supplier-categories-list-container' },
        { key: 'deal_statuses', containerId: 'deal-statuses-list-container' },
        { key: 'lead_sources', containerId: 'lead-sources-list-container' },
        { key: 'product_categories', containerId: 'product-categories-list-container' },
        { key: 'system_users', containerId: 'system-users-list-container' }
    ];
    
    mappings.forEach(m => {
        const container = document.getElementById(m.containerId);
        if (container) {
            renderGenericSettingList(m.key, container);
        }
    });
}

function renderGenericSettingList(key, container) {
    let list = systemSettings[key] || [];
    
    // Default users if empty and it's system_users
    if (key === 'system_users' && list.length === 0) {
        list = ['שחר', 'עופר', 'רקפת'];
        systemSettings[key] = list;
        saveSystemSettings(key);
    }

    if (list.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-tertiary); padding: 1rem;">אין נתונים.</p>';
        return;
    }
    
    let html = `
        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
    `;
    
    list.forEach((item, index) => {
        html += `
            <div style="background: #f1f5f9; padding: 0.4rem 0.8rem; border-radius: 20px; display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; border: 1px solid #e2e8f0; transition: all 0.2s;">
                <span style="font-weight: 500; color: var(--text-primary);">${item}</span>
                <button onclick="deleteSystemSetting('${key}', ${index})" style="background: none; border: none; color: #94a3b8; cursor: pointer; padding: 0; display: flex; align-items: center; font-size: 1.1rem; border-radius: 50%; width: 18px; height: 18px; justify-content: center; hover: background: #e2e8f0;">${APP_ICONS.X}</button>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

async function addSystemSetting(key) {
    const labels = {
        'customer_types': 'סוג לקוח',
        'supplier_categories': 'קטגוריית ספק',
        'deal_statuses': 'סטטוס עסקה',
        'lead_sources': 'מקור הגעה',
        'product_categories': 'קטגוריית מוצר',
        'system_users': 'משתמש'
    };
    
    const { value: newValue } = await Swal.fire({
        title: `הוספת ${labels[key]} חדש`,
        input: 'text',
        inputPlaceholder: 'הכנס שם...',
        showCancelButton: true,
        confirmButtonText: 'הוסף',
        cancelButtonText: 'ביטול',
        inputValidator: (value) => {
            if (!value) return 'יש להזין ערך';
            if (systemSettings[key] && systemSettings[key].includes(value)) return 'ערך זה כבר קיים';
        }
    });
    
    if (newValue) {
        if (!systemSettings[key]) systemSettings[key] = [];
        systemSettings[key].push(newValue);
        await saveSystemSettings(key);
    }
}

async function deleteSystemSetting(key, index) {
    const confirmed = await showConfirmation('מחיקת הגדרה', 'האם אתה בטוח שברצונך למחוק הגדרה זו?');
    if (confirmed) {
        systemSettings[key].splice(index, 1);
        await saveSystemSettings(key);
    }
}

async function saveSystemSettings(key) {
    try {
        const { error } = await supabaseClient
            .from('system_settings')
            .upsert({ 
                setting_key: key, 
                setting_value: systemSettings[key],
                updated_at: new Date()
            }, { onConflict: 'setting_key' });
        
        if (error) throw error;
        
        logAction('update', 'setting', key, key, `עדכון הגדרות מערכת: ${key}`);
        
        renderAllSystemSettings();
        populateAllDynamicDropdowns();
        showAlert('ההגדרות עודכנו בהצלחה', 'success');
    } catch (e) {
        console.error(e);
        showAlert('שגיאה בשמירת ההגדרות', 'error');
    }
}

function populateAllDynamicDropdowns() {
    // 1. Customer Types Select
    const custTypeSelect = document.getElementById('new-customer-type');
    if (custTypeSelect) {
        const currentVal = custTypeSelect.value;
        let html = '<option value="">-- בחר סוג --</option>';
        (systemSettings.customer_types || []).forEach(type => {
            html += `<option value="${type}" ${type === currentVal ? 'selected' : ''}>${type}</option>`;
        });
        custTypeSelect.innerHTML = html;
    }
    
    // 2. Supplier Category Select/Input
    // Converting the search/filter selects too
    const supplierCatSelect = document.getElementById('filter-supplier-category');
    if (supplierCatSelect) {
        const currentVal = supplierCatSelect.value;
        let html = '<option value="">כל הקטגוריות</option>';
        (systemSettings.supplier_categories || []).forEach(cat => {
            html += `<option value="${cat}" ${cat === currentVal ? 'selected' : ''}>${cat}</option>`;
        });
        supplierCatSelect.innerHTML = html;
    }

    // 3. Lead Sources Select
    const leadSourceSelect = document.getElementById('new-source');
    if (leadSourceSelect) {
        const currentVal = leadSourceSelect.value;
        let html = '<option value="">-- בחר מקור --</option>';
        (systemSettings.lead_sources || []).forEach(src => {
            html += `<option value="${src}" ${src === currentVal ? 'selected' : ''}>${src}</option>`;
        });
        leadSourceSelect.innerHTML = html;
    }

    // 4. Product Categories Select
    const productCatSelect = document.getElementById('product-category');
    if (productCatSelect) {
        const currentVal = productCatSelect.value;
        let html = '<option value="">-- בחר קטגוריה --</option>';
        (systemSettings.product_categories || []).forEach(cat => {
            html += `<option value="${cat}" ${cat === currentVal ? 'selected' : ''}>${cat}</option>`;
        });
        productCatSelect.innerHTML = html;
    }

    // 5. Supplier Categories (in modal)
    const supplierModalCatSelect = document.getElementById('supplier-category');
    if (supplierModalCatSelect) {
        const currentVal = supplierModalCatSelect.value;
        let html = '<option value="">-- בחר קטגוריה --</option>';
        (systemSettings.supplier_categories || []).forEach(cat => {
            html += `<option value="${cat}" ${cat === currentVal ? 'selected' : ''}>${cat}</option>`;
        });
        supplierModalCatSelect.innerHTML = html;
    }

    // 6. Header User Select
    const headerUserSelect = document.getElementById('header-user-select');
    if (headerUserSelect) {
        const users = systemSettings.system_users || ['שחר', 'עופר', 'רקפת'];
        const currentUser = localStorage.getItem('crm_username');
        
        let html = '';
        users.forEach(user => {
            html += `<option value="${user}" ${user === currentUser ? 'selected' : ''}>${user}</option>`;
        });
        headerUserSelect.innerHTML = html;
        
        // If no user selected in localStorage, pick the first one
        if (!currentUser && users.length > 0) {
            handleUserChange(users[0]);
        }
    }
}

function handleUserChange(username) {
    if (!username) return;
    localStorage.setItem('crm_username', username);
    console.log('Current user changed to:', username);
    syncHeaderUser();
}

function syncHeaderUser() {
    const headerUserSelect = document.getElementById('header-user-select');
    if (headerUserSelect) {
        const currentUser = localStorage.getItem('crm_username');
        if (currentUser) {
            const options = Array.from(headerUserSelect.options);
            const exists = options.some(opt => opt.value === currentUser);
            
            if (!exists) {
                // If not in list, add it temporarily so the dropdown reflects truth
                const newOpt = document.createElement('option');
                newOpt.value = currentUser;
                newOpt.textContent = currentUser;
                newOpt.selected = true;
                headerUserSelect.appendChild(newOpt);
            } else {
                headerUserSelect.value = currentUser;
            }
        }
    }
}

function initQuickNav() {
    renderQuickNav();
}

function renderQuickNav() {
    const container = document.getElementById('quick-nav-buttons');
    if (!container) return;
    
    // Default preferences
    const defaultPrefs = ['deals', 'customers', 'thisweek'];
    let prefs = defaultPrefs;
    
    try {
        const saved = localStorage.getItem('quick_nav_prefs');
        if (saved) prefs = JSON.parse(saved);
        // Validate prefs exist in current sections
        prefs = prefs.filter(id => NAV_SECTIONS.some(s => s.id === id));
        if (prefs.length < 3) {
             // Fill missing with defaults if invalid
             const uniqueDefaults = defaultPrefs.filter(d => !prefs.includes(d));
             prefs = [...prefs, ...uniqueDefaults].slice(0, 3);
        }
    } catch(e) {
        console.error('Error loading nav prefs', e);
        prefs = defaultPrefs;
    }
    
    let html = '';
    prefs.forEach(prefId => {
        const section = NAV_SECTIONS.find(s => s.id === prefId);
        if (section) {
            html += `
                <button type="button" class="btn btn-secondary" onclick="quickNavigate('${section.id}')" style="justify-content: center; padding: 0.75rem; font-weight: 600; border-radius: 12px; box-shadow: var(--shadow-sm); transition: all 0.2s; display: flex; align-items: center; gap: 8px;">
                    <span style="display: flex; align-items: center; color: var(--primary-color);">${section.icon}</span>
                    <span>${section.name}</span>
                </button>
            `;
        }
    });
    
    container.innerHTML = html;
}

function quickNavigate(sectionId) {
    const navSelect = document.getElementById('main-navigation');
    if (navSelect) {
        navSelect.value = sectionId;
        navSelect.dispatchEvent(new Event('change'));
    }
}

async function configureQuickNav() {
    // Current prefs
    let prefs = ['deals', 'customers', 'thisweek']; // fallback
    try {
        const saved = localStorage.getItem('quick_nav_prefs');
        if (saved) prefs = JSON.parse(saved);
    } catch(e) {}
    
    // Build Options HTML
    const buildOptions = (selectedId) => {
        const icons = {
            'deals': APP_ICONS.PLUS, 'thisweek': APP_ICONS.CALENDAR, 'history': APP_ICONS.BRIEFCASE, 'activities': APP_ICONS.CHECK_CIRCLE,
            'customers': APP_ICONS.CONTACT, 'contacts': APP_ICONS.CONTACT, 'suppliers': APP_ICONS.PACKAGE, 'supplier-orders': APP_ICONS.NOTE,
            'products': APP_ICONS.PACKAGE, 'auditlog': APP_ICONS.NOTE, 'reports': APP_ICONS.BRIEFCASE, 'search': APP_ICONS.SEARCH, 'settings': APP_ICONS.SETTINGS
        };
        return NAV_SECTIONS.map(s => `
            <option value="${s.id}" ${s.id === selectedId ? 'selected' : ''}>${icons[s.id] || ''} ${s.name}</option>
        `).join('');
    };
    
    const { value: formValues } = await Swal.fire({
        title: '<div style="font-size: 1.5rem; font-weight: 700; background: linear-gradient(135deg, #2563eb, #1e40af); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">הגדרת ניווט מהיר</div>',
        html: `
            <div style="text-align: right; font-family: 'Heebo', sans-serif;">
                <p style="color: #64748b; font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.5;">
                    בחר את 3 הפעולות השימושיות ביותר עבורך שיופיעו בראש הדף לגישה מיידית.
                </p>
                
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <div style="background: #f8fafc; padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; transition: all 0.2s;">
                         <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #334155; font-size: 0.9rem;">
                            <span style="background: #e0e7ff; color: #3730a3; padding: 2px 8px; border-radius: 4px; margin-left: 8px; font-size: 0.8rem;">1</span>
                            כפתור ראשון (ימין)
                         </label>
                         <select id="swal-nav-1" style="width: 100%; padding: 0.6rem; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; background-color: #fff; cursor: pointer; outline: none;">
                            ${buildOptions(prefs[0] || 'deals')}
                         </select>
                    </div>

                    <div style="background: #f8fafc; padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; transition: all 0.2s;">
                         <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #334155; font-size: 0.9rem;">
                            <span style="background: #e0e7ff; color: #3730a3; padding: 2px 8px; border-radius: 4px; margin-left: 8px; font-size: 0.8rem;">2</span>
                            כפתור שני (אמצע)
                         </label>
                         <select id="swal-nav-2" style="width: 100%; padding: 0.6rem; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; background-color: #fff; cursor: pointer; outline: none;">
                            ${buildOptions(prefs[1] || 'customers')}
                         </select>
                    </div>

                    <div style="background: #f8fafc; padding: 1rem; border-radius: 12px; border: 1px solid #e2e8f0; transition: all 0.2s;">
                         <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #334155; font-size: 0.9rem;">
                            <span style="background: #e0e7ff; color: #3730a3; padding: 2px 8px; border-radius: 4px; margin-left: 8px; font-size: 0.8rem;">3</span>
                            כפתור שלישי (שמאל)
                         </label>
                         <select id="swal-nav-3" style="width: 100%; padding: 0.6rem; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; background-color: #fff; cursor: pointer; outline: none;">
                            ${buildOptions(prefs[2] || 'thisweek')}
                         </select>
                    </div>
                </div>
            </div>
        `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'שמור שינויים',
        cancelButtonText: 'ביטול',
        confirmButtonColor: '#2563eb',
        cancelButtonColor: '#64748b',
        customClass: {
            popup: 'rounded-xl shadow-2xl',
            confirmButton: 'px-5 py-2.5 rounded-lg btn font-medium',
            cancelButton: 'px-5 py-2.5 rounded-lg btn font-medium'
        },
        width: '450px',
        preConfirm: () => {
            return [
                document.getElementById('swal-nav-1').value,
                document.getElementById('swal-nav-2').value,
                document.getElementById('swal-nav-3').value
            ];
        }
    });

    if (formValues) {
        localStorage.setItem('quick_nav_prefs', JSON.stringify(formValues));
        renderQuickNav();
        showAlert('ההגדרות נשמרו בהצלחה', 'success');
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initQuickNav);

// ============================================
// Modal ESC management and Dirty Form check
// ============================================

// Watch for input changes in any modal
document.addEventListener('input', (e) => {
    const modal = e.target.closest('.modal');
    if (modal) {
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
            modal.dataset.isDirty = 'true';
        }
    }
});


// ============================================
// Resource Links Management
// ============================================

async function openLinkModal(entityId, entityType, linkId = null) {
    const modal = document.getElementById('link-modal');
    const form = document.getElementById('link-form');
    const title = document.getElementById('link-modal-title');
    
    // Reset form
    form.reset();
    document.getElementById('link-id').value = linkId || '';
    document.getElementById('link-entity-id').value = entityId;
    document.getElementById('link-entity-type').value = entityType;
    
    if (linkId) {
        title.innerHTML = `${APP_ICONS.EDIT} עריכת קישור`;
        // Fetch specific link data
        try {
            const { data, error } = await supabaseClient
                .from('resource_links')
                .select('*')
                .eq('link_id', linkId)
                .single();
            
            if (error) throw error;
            
            document.getElementById('link-name').value = data.link_name;
            document.getElementById('link-url').value = data.url;
        } catch (error) {
            console.error('Error fetching link:', error);
            showAlert('שגיאה בטעינת הקישור', 'error');
            return;
        }
    } else {
        title.innerHTML = '🔗 הוספת קישור';
    }
    
    modal.classList.add('active');
}

function closeLinkModal() {
    document.getElementById('link-modal').classList.remove('active');
}

async function handleLinkSubmit(event) {
    event.preventDefault();
    
    const linkId = document.getElementById('link-id').value;
    const entityId = document.getElementById('link-entity-id').value;
    const entityType = document.getElementById('link-entity-type').value;
    const linkName = document.getElementById('link-name').value;
    const url = document.getElementById('link-url').value;
    
    const linkData = {
        entity_id: entityId,
        entity_type: entityType,
        link_name: linkName,
        url: url
    };
    
    try {
        let error;
        if (linkId) {
            const { error: updateError } = await supabaseClient
                .from('resource_links')
                .update(linkData)
                .eq('link_id', linkId);
            error = updateError;
        } else {
            const { error: insertError } = await supabaseClient
                .from('resource_links')
                .insert([linkData]);
            error = insertError;
        }
        
        if (error) throw error;
        
        showAlert('הקישור נשמר בהצלחה', 'success');
        closeLinkModal();
        
        // Refresh the links list in the current view
        loadResourceLinks(entityId, entityType);
        
    } catch (error) {
        console.error('Error saving link:', error);
        showAlert('שגיאה בשמירת הקישור: ' + error.message, 'error');
    }
}

async function deleteResourceLink(linkId, entityId, entityType) {
    if (!confirm('האם אתה בטוח שברצונך למחוק קישור זה?')) return;
    
    try {
        const { error } = await supabaseClient
            .from('resource_links')
            .delete()
            .eq('link_id', linkId);
            
        if (error) throw error;
        
        showAlert('הקישור נמחק', 'success');
        loadResourceLinks(entityId, entityType);
    } catch (error) {
        console.error('Error deleting link:', error);
        showAlert('שגיאה במחיקת הקישור', 'error');
    }
}

async function loadResourceLinks(entityId, entityType) {
    const container = document.getElementById(`resource-links-container-${entityId}`);
    if (!container) return;
    
    try {
        const { data: links, error } = await supabaseClient
            .from('resource_links')
            .select('*')
            .eq('entity_id', entityId)
            .eq('entity_type', entityType)
            .order('created_at', { ascending: true });
            
        if (error) throw error;
        
        renderResourceLinks(links, container, entityId, entityType);
    } catch (error) {
        console.error('Error loading links:', error);
        container.innerHTML = '<p style="color: var(--error-color);">שגיאה בטעינת קישורים</p>';
    }
}

function renderResourceLinks(links, container, entityId, entityType) {
    if (!links || links.length === 0) {
        container.innerHTML = '<p style="color: var(--text-tertiary); font-size: 0.9rem;">אין קישורים עדיין</p>';
        return;
    }
    
    container.innerHTML = `
        <div class="links-grid">
            ${links.map(link => `
                <div class="link-card">
                    <div class="link-info">
                        <a href="${link.url}" target="_blank" class="link-name" title="${link.link_name}">${link.link_name}</a>
                        <div class="link-url-text">${link.url}</div>
                    </div>
                    <div class="link-actions">
                        <button class="link-action-btn" onclick="openLinkModal('${entityId}', '${entityType}', '${link.link_id}')" title="ערוך">${APP_ICONS.EDIT}</button>
                        <button class="link-action-btn delete" onclick="deleteResourceLink('${link.link_id}', '${entityId}', '${entityType}')" title="מחק">${APP_ICONS.TRASH}</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Manage ESC key and modal states
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const activeModals = Array.from(document.querySelectorAll('.modal.active'));
        if (activeModals.length === 0) return;
        
        // Get the top-most active modal (last in DOM typically)
        const activeModal = activeModals[activeModals.length - 1];
        
        // Check if we should ignore ESC for this modal (e.g., login modal)
        if (activeModal.id === 'login-modal') return;
        
        // Special case for confirmation modal - just close it
        if (activeModal.id === 'confirmation-modal') {
            if (typeof closeConfirmationModal === 'function') closeConfirmationModal();
            else activeModal.classList.remove('active');
            return;
        }

        const modalsWithDirtyCheck = [
            'customer-modal',
            'deal-modal',
            'product-modal', 
            'supplier-modal',
            'supplier-order-modal',
            'edit-activity-modal',
            'new-activity-modal',
            'contact-modal',
            'customer-details-modal',
            'contact-details-modal',
            'link-modal'
        ];

        const closeActiveModalById = (modalId) => {
            const closeFns = {
                'customer-modal': typeof closeCustomerModal === 'function' ? closeCustomerModal : null,
                'customer-details-modal': typeof closeCustomerDetailsModal === 'function' ? closeCustomerDetailsModal : null,
                'contact-modal': typeof closeContactModal === 'function' ? closeContactModal : null,
                'contact-details-modal': typeof closeContactDetailsModal === 'function' ? closeContactDetailsModal : null,
                'product-modal': typeof closeProductModal === 'function' ? closeProductModal : null,
                'image-modal': typeof closeImageModal === 'function' ? closeImageModal : null,
                'edit-activity-modal': typeof closeEditActivityModal === 'function' ? closeEditActivityModal : null,
                'new-activity-modal': typeof closeNewActivityModal === 'function' ? closeNewActivityModal : null,
                'deal-modal': typeof closeDealModal === 'function' ? closeDealModal : null,
                'view-activity-modal': typeof closeViewActivityModal === 'function' ? closeViewActivityModal : null,
                'confirmation-modal': typeof closeConfirmationModal === 'function' ? closeConfirmationModal : null,
                'supplier-modal': typeof closeSupplierModal === 'function' ? closeSupplierModal : null,
                'supplier-details-modal': typeof closeSupplierDetailsModal === 'function' ? closeSupplierDetailsModal : null,
                'supplier-order-modal': typeof closeSupplierOrderModal === 'function' ? closeSupplierOrderModal : null,
                'link-modal': typeof closeLinkModal === 'function' ? closeLinkModal : null,
                'markdown-link-modal': typeof closeMarkdownLinkModal === 'function' ? closeMarkdownLinkModal : null,
                'note-modal': typeof closeNoteModal === 'function' ? closeNoteModal : null
            };

            const modalElement = document.getElementById(modalId);
            if (modalElement) modalElement.dataset.isDirty = 'false';

            if (closeFns[modalId]) {
                closeFns[modalId]();
            } else {
                if (modalElement) modalElement.classList.remove('active');
            }
        };

        const isDirty = activeModal.dataset.isDirty === 'true';

        if (modalsWithDirtyCheck.includes(activeModal.id) && isDirty) {
            showConfirmModal(
                'סגירת חלון',
                'ביצעת שינויים בחלון זה. האם אתה בטוח שברצונך לסגור אותו מבלי לשמור?',
                () => {
                    activeModal.dataset.isDirty = 'false';
                    closeActiveModalById(activeModal.id);
                }
            );
        } else {
            closeActiveModalById(activeModal.id);
        }
    }
});

// Observer to reset dirty flag when any modal is opened or closed
const modalObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            // Reset the dirty flag on any class change (open/close)
            mutation.target.dataset.isDirty = 'false';
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.modal').forEach(modal => {
        modalObserver.observe(modal, { attributes: true });
    });
});
// Logo Management Functions
function loadCustomLogo() {
    // Priority: 1. DB (systemSettings), 2. localStorage (migration), 3. placeholder
    let logoUrl = systemSettings.logo_url;
    
    if (!logoUrl) {
        logoUrl = localStorage.getItem('custom_logo_url');
    }
    
    const headerLogoContainer = document.getElementById('header-logo');
    
    if (!headerLogoContainer) return;
    
    if (logoUrl) {
        // Replace placeholder div with img
        const img = document.createElement('img');
        img.src = logoUrl;
        img.alt = 'Logo';
        img.style.cssText = 'height: 42px; width: auto;';
        img.onerror = () => {
            // If custom logo fails, show placeholder
            headerLogoContainer.innerHTML = 'לוגו';
            headerLogoContainer.style.cssText = 'height: 42px; width: 120px; background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #64748b; font-size: 0.9rem;';
        };
        
        // Replace content
        headerLogoContainer.innerHTML = '';
        headerLogoContainer.appendChild(img);
        headerLogoContainer.style.cssText = '';
    } else {
        // Default placeholder
        headerLogoContainer.innerHTML = 'לוגו';
        headerLogoContainer.style.cssText = 'height: 42px; width: 120px; background: linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #64748b; font-size: 0.9rem;';
    }
    
    // Load into settings if on settings tab
    const settingsInput = document.getElementById('settings-logo-url');
    if (settingsInput) {
        settingsInput.value = logoUrl || '';
        updateLogoPreview();
    }
}

function updateLogoPreview() {
    const input = document.getElementById('settings-logo-url');
    const preview = document.getElementById('logo-preview');
    const placeholder = document.getElementById('logo-placeholder');
    
    if (!input || !preview || !placeholder) return;
    
    const url = input.value.trim();
    
    if (url) {
        preview.src = url;
        preview.style.display = 'block';
        placeholder.style.display = 'none';
        
        preview.onerror = () => {
            preview.style.display = 'none';
            placeholder.style.display = 'flex';
        };
    } else {
        preview.style.display = 'none';
        placeholder.style.display = 'flex';
    }
}

async function saveLogoSettings() {
    const input = document.getElementById('settings-logo-url');
    if (!input) return;
    
    const url = input.value.trim();
    
    // Save to local state first
    systemSettings.logo_url = url;
    
    // Save to Supabase DB via the existing system settings function
    await saveSystemSettings('logo_url');
    
    // Also update localStorage for backward compatibility/redundancy if desired
    if (url) {
        localStorage.setItem('custom_logo_url', url);
    } else {
        localStorage.removeItem('custom_logo_url');
    }
    
    loadCustomLogo();
}


function fixBiDi(text) {
    if (!text) return '';
    // Force LTR for dimensions in brackets and use dir="auto" for automatic English/Hebrew alignment
    return `<bdi dir="auto">${text.replace(/\[([^\]]+)\]/g, '<span dir="ltr">[$1]</span>')}</bdi>`;
}

/**
 * Custom Premium Date Picker
 * Provides a high-end calendar selection UI
 */
class CustomDatePicker {
    constructor(inputElement) {
        this.input = inputElement;
        this.wrapper = inputElement.closest('.date-input-wrapper');
        this.currentDate = new Date();
        this.selectedDate = this.input.value ? new Date(this.input.value) : null;
        this.viewDate = this.selectedDate || new Date();
        this.viewMode = 'days'; // 'days', 'months', 'years'
        
        this.init();
    }

    init() {
        // Prevent native picker if possible
        this.input.setAttribute('readonly', true);
        this.input.style.cursor = 'pointer';
        
        // Create container
        this.container = document.createElement('div');
        this.container.className = 'datepicker-container';
        this.wrapper.appendChild(this.container);
        
        // Event listeners
        this.input.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });
        
        document.addEventListener('click', (e) => {
            if (!this.wrapper.contains(e.target)) {
                this.close();
            }
        });
        
        this.render();
    }

    toggle() {
        // Close all other datepickers first
        document.querySelectorAll('.datepicker-container.active').forEach(dp => {
            if (dp !== this.container) dp.classList.remove('active');
        });
        this.container.classList.toggle('active');
        if (this.container.classList.contains('active')) {
            this.viewDate = this.selectedDate || new Date();
            this.viewMode = 'days';
            this.render();
        }
    }

    close() {
        this.container.classList.remove('active');
    }

    render() {
        this.container.innerHTML = '';
        
        const header = document.createElement('div');
        header.className = 'datepicker-header';
        
        const nextMonthBtn = document.createElement('button');
        nextMonthBtn.type = 'button';
        nextMonthBtn.className = 'datepicker-nav-btn nav-next';
        nextMonthBtn.title = "חודש הבא";
        nextMonthBtn.onclick = (e) => { e.stopPropagation(); this.navigate(1); };
        
        const title = document.createElement('div');
        title.className = 'datepicker-header-title';
        title.textContent = this.getHeaderTitle();
        title.onclick = (e) => { e.stopPropagation(); this.toggleViewMode(); };
        
        const prevMonthBtn = document.createElement('button');
        prevMonthBtn.type = 'button';
        prevMonthBtn.className = 'datepicker-nav-btn nav-prev';
        prevMonthBtn.title = "חודש קודם";
        prevMonthBtn.onclick = (e) => { e.stopPropagation(); this.navigate(-1); };
        
        header.appendChild(prevMonthBtn); // Right side in RTL (Icon >)
        header.appendChild(title);
        header.appendChild(nextMonthBtn); // Left side in RTL (Icon <)
        
        this.container.appendChild(header);
        
        const body = document.createElement('div');
        body.className = 'datepicker-body';
        
        if (this.viewMode === 'days') {
            this.renderCalendar(body);
        } else if (this.viewMode === 'months') {
            this.renderMonthSelector(body);
        } else if (this.viewMode === 'years') {
            this.renderYearSelector(body);
        }
        
        this.container.appendChild(body);
        
        const footer = document.createElement('div');
        footer.className = 'datepicker-footer';
        
        const todayBtn = document.createElement('button');
        todayBtn.type = 'button';
        todayBtn.className = 'btn btn-secondary btn-sm';
        todayBtn.textContent = 'היום';
        todayBtn.onclick = (e) => { e.stopPropagation(); this.selectToday(); };
        
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn btn-danger btn-sm';
        clearBtn.textContent = 'ניקוי';
        clearBtn.onclick = (e) => { e.stopPropagation(); this.clear(); };
        
        footer.appendChild(clearBtn);
        footer.appendChild(todayBtn);
        this.container.appendChild(footer);
    }

    getHeaderTitle() {
        const months = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
        if (this.viewMode === 'days') {
            return `${months[this.viewDate.getMonth()]} ${this.viewDate.getFullYear()}`;
        } else if (this.viewMode === 'months') {
            return `${this.viewDate.getFullYear()}`;
        } else {
            const startYear = Math.floor(this.viewDate.getFullYear() / 12) * 12;
            return `${startYear} - ${startYear + 11}`;
        }
    }

    navigate(direction) {
        if (this.viewMode === 'days') {
            this.viewDate.setMonth(this.viewDate.getMonth() + direction);
        } else if (this.viewMode === 'months') {
            this.viewDate.setFullYear(this.viewDate.getFullYear() + direction);
        } else {
            this.viewDate.setFullYear(this.viewDate.getFullYear() + (direction * 12));
        }
        this.render();
    }

    toggleViewMode() {
        if (this.viewMode === 'days') this.viewMode = 'months';
        else if (this.viewMode === 'months') this.viewMode = 'years';
        else this.viewMode = 'days';
        this.render();
    }

    renderCalendar(container) {
        const grid = document.createElement('div');
        grid.className = 'datepicker-calendar';
        
        const days = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'];
        days.forEach(day => {
            const dayName = document.createElement('div');
            dayName.className = 'datepicker-day-name';
            dayName.textContent = day;
            grid.appendChild(dayName);
        });
        
        const year = this.viewDate.getFullYear();
        const month = this.viewDate.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const prevMonthDays = new Date(year, month, 0).getDate();
        
        // Prev month days
        for (let i = firstDay - 1; i >= 0; i--) {
            const dayElement = document.createElement('div');
            dayElement.className = 'datepicker-day not-current-month';
            dayElement.textContent = prevMonthDays - i;
            grid.appendChild(dayElement);
        }
        
        // Current month days
        const today = new Date();
        for (let i = 1; i <= daysInMonth; i++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'datepicker-day';
            dayElement.textContent = i;
            
            if (year === today.getFullYear() && month === today.getMonth() && i === today.getDate()) {
                dayElement.classList.add('today');
            }
            
            if (this.selectedDate && year === this.selectedDate.getFullYear() && month === this.selectedDate.getMonth() && i === this.selectedDate.getDate()) {
                dayElement.classList.add('selected');
            }
            
            dayElement.onclick = (e) => {
                e.stopPropagation();
                this.selectDate(new Date(year, month, i));
            };
            
            grid.appendChild(dayElement);
        }
        
        // Next month days
        const totalCells = 42;
        const remainingCells = totalCells - (firstDay + daysInMonth);
        for (let i = 1; i <= remainingCells; i++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'datepicker-day not-current-month';
            dayElement.textContent = i;
            grid.appendChild(dayElement);
        }
        
        container.appendChild(grid);
    }

    renderMonthSelector(container) {
        const selector = document.createElement('div');
        selector.className = 'datepicker-view-selector';
        const months = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
        
        months.forEach((month, index) => {
            const item = document.createElement('div');
            item.className = 'datepicker-item';
            if (this.viewDate.getMonth() === index) item.classList.add('selected');
            item.textContent = month;
            item.onclick = (e) => {
                e.stopPropagation();
                this.viewDate.setMonth(index);
                this.viewMode = 'days';
                this.render();
            };
            selector.appendChild(item);
        });
        container.appendChild(selector);
    }

    renderYearSelector(container) {
        const selector = document.createElement('div');
        selector.className = 'datepicker-view-selector';
        const startYear = Math.floor(this.viewDate.getFullYear() / 12) * 12;
        
        for (let i = 0; i < 12; i++) {
            const year = startYear + i;
            const item = document.createElement('div');
            item.className = 'datepicker-item';
            if (this.viewDate.getFullYear() === year) item.classList.add('selected');
            item.textContent = year;
            item.onclick = (e) => {
                e.stopPropagation();
                this.viewDate.setFullYear(year);
                this.viewMode = 'months';
                this.render();
            };
            selector.appendChild(item);
        }
        container.appendChild(selector);
    }

    selectDate(date) {
        this.selectedDate = date;
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        this.input.value = `${yyyy}-${mm}-${dd}`;
        
        // Trigger change event for Supabase listeners
        this.input.dispatchEvent(new Event('change'));
        this.close();
    }

    selectToday() {
        this.selectDate(new Date());
    }

    clear() {
        this.selectedDate = null;
        this.input.value = '';
        this.input.dispatchEvent(new Event('change'));
        this.close();
    }
}

/**
 * Custom Premium Time Picker
 * Provides a high-end time selection UI
 */
class CustomTimePicker {
    constructor(inputElement) {
        this.input = inputElement;
        this.wrapper = inputElement.closest('.time-input-wrapper');
        this.init();
    }

    init() {
        if (!this.wrapper) return;
        this.input.setAttribute('readonly', true);
        this.input.style.cursor = 'pointer';
        
        this.container = document.createElement('div');
        this.container.className = 'timepicker-container';
        this.wrapper.appendChild(this.container);
        
        this.input.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });
        
        document.addEventListener('click', (e) => {
            if (!this.wrapper.contains(e.target)) {
                this.close();
            }
        });
        
        this.render();
    }

    toggle() {
        document.querySelectorAll('.timepicker-container.active, .datepicker-container.active').forEach(dp => {
            if (dp !== this.container) dp.classList.remove('active');
        });
        this.container.classList.toggle('active');
        if (this.container.classList.contains('active')) {
            this.render();
            setTimeout(() => this.scrollToSelected(), 10);
        }
    }

    close() {
        this.container.classList.remove('active');
    }

    render() {
        this.container.innerHTML = '';
        
        const header = document.createElement('div');
        header.className = 'timepicker-header';
        header.textContent = 'בחירת שעה';
        this.container.appendChild(header);
        
        const body = document.createElement('div');
        body.className = 'timepicker-body';
        
        let value = this.input.value || "12:00";
        if (!value.includes(':')) value = "12:00";
        const [selHH, selMM] = value.split(':');
        
        // Hours Column
        const hourCol = document.createElement('div');
        hourCol.className = 'timepicker-column hour-column';
        for (let i = 0; i < 24; i++) {
            const hh = String(i).padStart(2, '0');
            const item = document.createElement('div');
            item.className = 'timepicker-item' + (hh === selHH ? ' selected' : '');
            item.textContent = hh;
            item.onclick = (e) => {
                e.stopPropagation();
                this.updateTime(hh, selMM);
            };
            hourCol.appendChild(item);
        }
        
        const divider = document.createElement('div');
        divider.className = 'timepicker-divider';
        divider.textContent = ':';
        
        // Minutes Column
        const minCol = document.createElement('div');
        minCol.className = 'timepicker-column minute-column';
        for (let i = 0; i < 60; i += 5) {
            const mm = String(i).padStart(2, '0');
            const item = document.createElement('div');
            item.className = 'timepicker-item' + (mm === selMM ? ' selected' : '');
            item.textContent = mm;
            item.onclick = (e) => {
                e.stopPropagation();
                this.updateTime(selHH, mm);
            };
            minCol.appendChild(item);
        }
        
        body.appendChild(hourCol);
        body.appendChild(divider);
        body.appendChild(minCol);
        this.container.appendChild(body);
        
        const footer = document.createElement('div');
        footer.className = 'timepicker-footer';
        
        const nowBtn = document.createElement('button');
        nowBtn.type = 'button';
        nowBtn.className = 'btn btn-secondary btn-sm';
        nowBtn.textContent = 'עכשיו';
        nowBtn.onclick = (e) => {
            e.stopPropagation();
            const now = new Date();
            this.updateTime(String(now.getHours()).padStart(2, '0'), String(Math.floor(now.getMinutes()/5)*5).padStart(2, '0'));
            this.close();
        };
        
        footer.appendChild(nowBtn);
        this.container.appendChild(footer);
    }

    updateTime(hh, mm) {
        const oldValue = this.input.value;
        this.input.value = `${hh}:${mm}`;
        if (oldValue !== this.input.value) {
            this.input.dispatchEvent(new Event('change'));
        }
        this.render();
    }

    scrollToSelected() {
        const hourCol = this.container.querySelector('.hour-column');
        const minCol = this.container.querySelector('.minute-column');
        if (!hourCol || !minCol) return;
        
        const selectedHour = hourCol.querySelector('.selected');
        const selectedMin = minCol.querySelector('.selected');
        
        if (selectedHour) {
            hourCol.scrollTop = selectedHour.offsetTop - hourCol.offsetTop - (hourCol.clientHeight / 2) + (selectedHour.clientHeight / 2);
        }
        if (selectedMin) {
            minCol.scrollTop = selectedMin.offsetTop - minCol.offsetTop - (minCol.clientHeight / 2) + (selectedMin.clientHeight / 2);
        }
    }
}

// Global initialization function
function initCustomPickers() {
    // Date pickers
    document.querySelectorAll('.date-input:not([data-datepicker-init])').forEach(input => {
        new CustomDatePicker(input);
        input.setAttribute('data-datepicker-init', 'true');
    });
    
    // Time pickers
    document.querySelectorAll('.time-input:not([data-timepicker-init])').forEach(input => {
        new CustomTimePicker(input);
        input.setAttribute('data-timepicker-init', 'true');
    });
}

// Intercept window functions to re-init
(function() {
    const originalViewDealDetails = window.viewDealDetails;
    if (originalViewDealDetails) {
        window.viewDealDetails = async function(dealId) {
            await originalViewDealDetails(dealId);
            initCustomPickers();
        };
    }

    const originalShowEditActivityModal = window.showEditActivityModal;
    if (originalShowEditActivityModal) {
        window.showEditActivityModal = function(activity) {
            originalShowEditActivityModal(activity);
            initCustomPickers();
        };
    }
    
    const originalShowNewActivityModal = window.showNewActivityModal;
    if (originalShowNewActivityModal) {
        window.showNewActivityModal = function(prefill) {
            originalShowNewActivityModal(prefill);
            initCustomPickers();
        };
    }
})();

function openImageModal(src) {
    const modal = document.getElementById('image-preview-modal');
    const img = document.getElementById('image-preview-img');
    if (modal && img) {
        img.src = src;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop scrolling
    }
}

function closeImageModal() {
    const modal = document.getElementById('image-preview-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }
}

// Initial run
document.addEventListener('DOMContentLoaded', initCustomPickers);
// Also run immediately if DOM already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initCustomPickers();
}

// ============================================
// Inventory Management Logic
// ============================================

let inventoryData = [];
let batchReleaseItems = [];
let currentInventorySort = { field: 'name', asc: true };

// Helper to resolve a supplier_order_item back to a catalog product + normalized variation
function resolveOrderItemForInventory(item, catalogList) {
    const cleanDesc = (item.description || '').replace(/\s\[[^\]]+\]$/, '').trim();
    const detailsMatch = cleanDesc.match(/(.*)\s\((.+)\)$/);
    const baseName = detailsMatch ? detailsMatch[1].trim() : cleanDesc;

    let variation = 'כללי';
    if (detailsMatch) {
        const parts = detailsMatch[2].split(',').map(s => s.trim()).filter(Boolean);
        if (parts.length > 0) variation = parts.join(' ');
    } else if (item.size) {
        variation = String(item.size).trim();
    }

    const product = (catalogList || products || []).find(p =>
        (item.sku && item.sku.trim() && p.sku === item.sku.trim()) ||
        (baseName && p.product_name === baseName)
    );

    return {
        product,
        variation: variation || 'כללי',
        quantity: parseFloat(item.quantity || 0)
    };
}

// One-click receive a "נשלח" (incoming) supplier order directly into live inventory
async function receiveSupplierOrderToInventory(orderId) {
    try {
        if (!Array.isArray(products) || products.length === 0) await loadProducts();

        const [{ data: order, error: orderErr }, { data: items, error: itemsErr }] = await Promise.all([
            supabaseClient
                .from('supplier_orders')
                .select('*, suppliers(supplier_name)')
                .eq('order_id', orderId)
                .single(),
            supabaseClient
                .from('supplier_order_items')
                .select('*')
                .eq('order_id', orderId)
        ]);

        if (orderErr) throw orderErr;
        if (itemsErr) throw itemsErr;

        if (order.inventory_updated) {
            Swal.fire('כבר נקלט', 'הזמנה זו כבר נקלטה בעבר למלאי.', 'info');
            return;
        }

        const resolved = (items || []).map(it => ({
            raw: it,
            ...resolveOrderItemForInventory(it, products)
        }));
        const matched = resolved.filter(r => r.product && r.quantity > 0);
        const unmatchedCount = resolved.length - matched.length;
        const supplierName = order.suppliers?.supplier_name || 'ספק';
        const orderLabel = order.order_number ? `#${order.order_number}` : `#${order.order_id.slice(0, 6).toUpperCase()}`;

        const previewLines = matched.slice(0, 8).map(r =>
            `• ${r.product.product_name}${r.variation !== 'כללי' ? ` (${r.variation})` : ''}: +${r.quantity.toLocaleString()}`
        ).join('\n');
        const extraNote = matched.length > 8 ? `\n...ועוד ${matched.length - 8} פריטים` : '';
        const unmatchedNote = unmatchedCount > 0 ? `\n\n⚠️ ${unmatchedCount} פריטים ללא התאמה לקטלוג ידולגו.` : '';

        const { isConfirmed } = await Swal.fire({
            title: `קליטת הזמנה ${orderLabel} למלאי`,
            html: `<div style="text-align:right; white-space:pre-line; font-size:0.95rem;">הזמנה מאת <strong>${supplierName}</strong> תעבור לסטטוס "התקבל" והכמויות הבאות יתווספו למלאי:\n\n${previewLines}${extraNote}${unmatchedNote}</div>`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'כן, קלוט למלאי',
            cancelButtonText: 'ביטול',
            confirmButtonColor: '#10b981'
        });

        if (!isConfirmed) return;

        Swal.fire({
            title: 'קולט הזמנה למלאי...',
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading()
        });

        const receiptDate = new Date().toLocaleDateString('he-IL');
        for (const entry of matched) {
            await updateInventoryStock(
                entry.product.product_id,
                entry.variation,
                entry.quantity,
                'purchase',
                order.order_id,
                `הזמנה ${orderLabel} שהתקבלה ב-${receiptDate}, מאת ${supplierName}`
            );
        }

        const { error: updateErr } = await supabaseClient
            .from('supplier_orders')
            .update({ order_status: 'התקבל', inventory_updated: true })
            .eq('order_id', order.order_id);

        if (updateErr) throw updateErr;

        logAction('update', 'supplier_order', order.order_id, `הזמנת רכש - ${supplierName} (${orderLabel})`, `נקלטה למלאי (${matched.length} פריטים)`);

        await Promise.all([
            loadSupplierOrders(),
            loadInventory()
        ]);

        Swal.fire('נקלט בהצלחה!', `הזמנה ${orderLabel} עברה לסטטוס "התקבל" ו-${matched.length} פריטים נוספו למלאי.`, 'success');
    } catch (e) {
        console.error('❌ Receive order to inventory failed:', e);
        Swal.fire('שגיאה בקליטת ההזמנה', e.message || 'אירעה שגיאה', 'error');
    }
}

async function loadInventory() {
    const container = document.getElementById('inventory-list-container');
    if (container) container.innerHTML = '<div class="spinner"></div>';

    try {
        // 1. Fetch products, current stock, monthly transactions, and open "נשלח" incoming orders in parallel
        const [productsRes, stockRes, transRes, incomingOrdersRes] = await Promise.all([
            supabaseClient.from('products').select('*').eq('active', true),
            supabaseClient.from('product_stock').select('*'),
            supabaseClient.from('inventory_transactions')
                .select('*')
                .gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
            supabaseClient.from('supplier_orders')
                .select('order_id, order_number, expected_date, suppliers(supplier_name), supplier_order_items(*)')
                .eq('order_status', 'נשלח')
        ]);

        if (productsRes.error) throw productsRes.error;
        if (stockRes.error) throw stockRes.error;
        
        if (transRes.error) {
            console.warn('⚠️ Inventory transactions table not found or inaccessible. Have you run the SQL?', transRes.error);
        }

        const allProducts = (productsRes.data || []).filter(product => {
            let showInInventory = true;
            if (product.show_in_inventory !== undefined && product.show_in_inventory !== null) {
                showInInventory = product.show_in_inventory;
            } else if (product.description && product.description.includes('[HIDE_IN_INVENTORY]')) {
                showInInventory = false;
            }
            return showInInventory;
        });
        const allStock = stockRes.data || [];
        const recentTransactionsCount = (transRes.data || []).length;

        // Build map of incoming stock per (product_id || variation_name) from "נשלח" supplier orders
        const incomingMap = new Map();
        const incomingOrders = (!incomingOrdersRes.error && Array.isArray(incomingOrdersRes.data)) ? incomingOrdersRes.data : [];
        incomingOrders.forEach(order => {
            const supplierName = order.suppliers?.supplier_name || 'ספק';
            const orderLabel = order.order_number ? `#${order.order_number}` : `#${String(order.order_id || '').slice(0, 6).toUpperCase()}`;
            const etaStr = order.expected_date ? new Date(order.expected_date).toLocaleDateString('he-IL') : '';
            (order.supplier_order_items || []).forEach(item => {
                const resolved = resolveOrderItemForInventory(item, allProducts);
                if (!resolved.product || !(resolved.quantity > 0)) return;
                const key = `${resolved.product.product_id}|||${resolved.variation}`;
                if (!incomingMap.has(key)) {
                    incomingMap.set(key, { qty: 0, details: [] });
                }
                const entry = incomingMap.get(key);
                entry.qty = Math.round((entry.qty + resolved.quantity) * 100) / 100;
                entry.details.push(`${orderLabel} (${supplierName}${etaStr ? `, צפי ${etaStr}` : ''}): +${resolved.quantity}`);
            });
        });

        // 2. Map stock + incoming orders to products
        inventoryData = allProducts.flatMap(product => {
            const productStock = allStock.filter(s => s.product_id === product.product_id);
            const seenVariations = new Set();
            const rows = [];

            if (productStock.length === 0) {
                const key = `${product.product_id}|||כללי`;
                const inc = incomingMap.get(key);
                seenVariations.add('כללי');
                rows.push({
                    ...product,
                    variation_name: 'כללי',
                    stock_quantity: 0,
                    incoming_quantity: inc ? inc.qty : 0,
                    incoming_details: inc ? inc.details : [],
                    stock_id: null,
                    is_new: true
                });
            } else {
                productStock.forEach(s => {
                    const key = `${product.product_id}|||${s.variation_name}`;
                    const inc = incomingMap.get(key);
                    seenVariations.add(s.variation_name);
                    rows.push({
                        ...product,
                        variation_name: s.variation_name,
                        stock_quantity: parseFloat(s.stock_quantity || 0),
                        incoming_quantity: inc ? inc.qty : 0,
                        incoming_details: inc ? inc.details : [],
                        stock_id: s.stock_id,
                        updated_at: s.updated_at,
                        is_new: false
                    });
                });
            }

            // Include incoming variations that don't have a product_stock row yet
            incomingMap.forEach((inc, key) => {
                const [pid, variationName] = key.split('|||');
                if (pid === product.product_id && !seenVariations.has(variationName)) {
                    rows.push({
                        ...product,
                        variation_name: variationName,
                        stock_quantity: 0,
                        incoming_quantity: inc.qty,
                        incoming_details: inc.details,
                        stock_id: null,
                        is_new: true
                    });
                }
            });

            return rows;
        });

        // 3. Update summary cards
        updateInventorySummary(inventoryData, recentTransactionsCount);
        
        // Populate category filter if empty
        const invCatFilter = document.getElementById('filter-inventory-category');
        if (invCatFilter && invCatFilter.options.length <= 1) {
            const categories = [...new Set(allProducts.map(p => p.category).filter(Boolean))].sort();
            categories.forEach(cat => {
                const opt = document.createElement('option');
                opt.value = cat;
                opt.textContent = cat;
                invCatFilter.appendChild(opt);
            });
        }

        // 4. Display
        filterInventory();

        // 5. Load History
        loadAllInventoryHistory();

    } catch (error) {
        console.error('❌ Error loading inventory:', error);
        if (container) container.innerHTML = '<div class="alert alert-error">שגיאה בטעינת נתוני מלאי. וודא שטבלאות המלאי קיימות במסד הנתונים.</div>';
    }
}

function filterInventoryByIncoming() {
    const statusSelect = document.getElementById('filter-inventory-status');
    if (statusSelect) {
        statusSelect.value = statusSelect.value === 'incoming' ? '' : 'incoming';
        filterInventory();
    }
}

function updateInventorySummary(data, transactionsCount) {
    const totalItems = data.reduce((sum, item) => sum + (item.stock_quantity > 0 ? 1 : 0), 0);
    const incomingItems = data.filter(item => (item.incoming_quantity || 0) > 0).length;
    const lowStockItems = data.filter(item => item.stock_quantity > 0 && item.stock_quantity < 5).length;

    const totalEl = document.getElementById('inv-total-items');
    const incomingEl = document.getElementById('inv-incoming-items');
    const lowEl = document.getElementById('inv-low-stock');
    const transEl = document.getElementById('inv-monthly-transactions');

    if (totalEl) totalEl.textContent = totalItems;
    if (incomingEl) incomingEl.textContent = incomingItems;
    if (lowEl) lowEl.textContent = lowStockItems;
    if (transEl) transEl.textContent = transactionsCount;
}

function handleSortSelectChange() {
    const val = document.getElementById('filter-inventory-sort')?.value || 'name-asc';
    const parts = val.split('-');
    const field = parts[0];
    const asc = parts[1] === 'asc';
    
    currentInventorySort = { field, asc };
    filterInventory();
}

function toggleInventorySort(field) {
    if (currentInventorySort.field === field) {
        currentInventorySort.asc = !currentInventorySort.asc;
    } else {
        currentInventorySort.field = field;
        currentInventorySort.asc = true;
    }
    
    // Sync dropdown select
    const select = document.getElementById('filter-inventory-sort');
    if (select) {
        select.value = `${currentInventorySort.field}-${currentInventorySort.asc ? 'asc' : 'desc'}`;
    }
    
    filterInventory();
}

function filterInventory() {
    const searchTerm = document.getElementById('filter-inventory-search')?.value.toLowerCase() || '';
    const category = document.getElementById('filter-inventory-category')?.value || '';
    const status = document.getElementById('filter-inventory-status')?.value || '';

    const filtered = inventoryData.filter(item => {
        const matchesSearch = !searchTerm || 
            item.product_name.toLowerCase().includes(searchTerm) || 
            (item.sku && item.sku.toLowerCase().includes(searchTerm)) ||
            item.variation_name.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !category || item.category === category;
        
        let matchesStatus = true;
        if (status === 'instock') matchesStatus = item.stock_quantity > 0;
        else if (status === 'incoming') matchesStatus = (item.incoming_quantity || 0) > 0;
        else if (status === 'lowstock') matchesStatus = item.stock_quantity > 0 && item.stock_quantity < 5;
        else if (status === 'outofstock') matchesStatus = item.stock_quantity <= 0;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    // Apply Sorting
    const sortBy = currentInventorySort.field;
    const asc = currentInventorySort.asc;
    
    filtered.sort((a, b) => {
        let result = 0;
        if (sortBy === 'name') {
            result = (a.product_name || '').localeCompare(b.product_name || '', 'he');
        } else if (sortBy === 'qty') {
            result = a.stock_quantity - b.stock_quantity;
        } else if (sortBy === 'date') {
            const dateA = a.updated_at ? new Date(a.updated_at) : new Date(0);
            const dateB = b.updated_at ? new Date(b.updated_at) : new Date(0);
            result = dateA - dateB;
        } else if (sortBy === 'category') {
            const catA = a.category || 'אחר';
            const catB = b.category || 'אחר';
            result = catA.localeCompare(catB, 'he');
        } else if (sortBy === 'variation') {
            result = (a.variation_name || '').localeCompare(b.variation_name || '', 'he');
        }
        return asc ? result : -result;
    });

    displayInventoryList(filtered);
}

function displayInventoryList(data) {
    const container = document.getElementById('inventory-list-container');
    if (!container) return;

    if (data.length === 0) {
        container.innerHTML = '<div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">לא נמצאו מוצרים תואמים לסינון</div>';
        return;
    }

    const getSortArrow = (field) => {
        if (currentInventorySort.field !== field) return '';
        return currentInventorySort.asc ? ' ↑' : ' ↓';
    };

    let html = `
        <div class="table-responsive">
            <table class="items-table">
            <thead>
                <tr>
                    <th onclick="toggleInventorySort('name')" style="cursor: pointer; user-select: none;">מוצר${getSortArrow('name')}</th>
                    <th onclick="toggleInventorySort('category')" style="cursor: pointer; user-select: none;">קטגוריה${getSortArrow('category')}</th>
                    <th onclick="toggleInventorySort('variation')" style="cursor: pointer; user-select: none;">וריאציה${getSortArrow('variation')}</th>
                    <th onclick="toggleInventorySort('qty')" style="cursor: pointer; user-select: none;">כמות במלאי${getSortArrow('qty')}</th>
                    <th onclick="toggleInventorySort('date')" style="cursor: pointer; user-select: none;">עדכון אחרון${getSortArrow('date')}</th>
                    <th>פעולות</th>
                </tr>
            </thead>
            <tbody>
    `;

    data.forEach(item => {
        const stockStatusClass = item.stock_quantity <= 0 ? 'status-lost' : (item.stock_quantity < 5 ? 'status-pending' : 'status-won');
        const lastUpdate = item.updated_at ? new Date(item.updated_at).toLocaleDateString('he-IL', {day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit'}) : '-';
        
        html += `
            <tr>
                <td>
                    <div style="font-weight: 600;">${item.product_name}${item.variation_name !== 'כללי' ? ' - ' + item.variation_name : ''}</div>
                    <div style="font-size: 0.8rem; color: var(--text-tertiary);">מקט: ${item.sku || '-'}</div>
                </td>
                <td><span class="badge badge-secondary">${item.category || 'אחר'}</span></td>
                <td><span style="color: var(--text-secondary);">${item.variation_name}</span></td>
                <td>
                    <div style="display: flex; flex-direction: column; align-items: flex-start;">
                        <span class="badge ${stockStatusClass}" style="font-size: 1.1rem; padding: 0.5rem 1rem; min-width: 60px; text-align: center; font-variant-numeric: tabular-nums;">
                            ${item.stock_quantity.toLocaleString()} ${(item.category === 'מברשות') ? (item.stock_quantity === 1 ? "קרטון" : "קרטונים") : (item.unit || "יח'")}
                        </span>
                        ${item.incoming_quantity > 0 ? `
                        <span class="pl-incoming-pill" title="${(item.incoming_details || []).join(' | ').replace(/"/g, '&quot;')}">
                            +${item.incoming_quantity.toLocaleString()} בדרך
                        </span>` : ''}
                    </div>
                </td>
                <td style="font-size: 0.85rem; color: var(--text-tertiary);">${lastUpdate}</td>
                <td>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-secondary btn-sm" onclick="showInventoryAdjustmentModal('${item.product_id}', '${item.variation_name.replace(/'/g, "\\'")}', ${item.stock_quantity}, '${item.product_name.replace(/'/g, "\\'")}')" title="עדכון מלאי">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                        <button class="btn btn-secondary btn-sm" onclick="loadInventoryTransactions('${item.product_id}', '${item.variation_name.replace(/'/g, "\\'")}')" title="היסטוריית תנועות">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V10"></path><path d="M18 20V4"></path><path d="M6 20v-4"></path></svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
}

function showInventoryAdjustmentModal(productId, variation, currentQty, productName) {
    const modalId = 'inventory-adjustment-modal';
    document.getElementById('inv-adj-product-id').value = productId;
    document.getElementById('inv-adj-variation').value = variation;
    document.getElementById('inv-adj-product-name').textContent = productName;
    document.getElementById('inv-adj-variation-name').textContent = variation;
    document.getElementById('inv-adj-current-qty').value = currentQty;
    document.getElementById('inv-adj-amount').value = '';
    document.getElementById('inv-adj-notes').value = '';
    document.getElementById('inv-adj-type').value = 'adjustment';
    
    updateAdjustmentFields();
    
    document.getElementById(modalId).classList.add('active');
}

function updateAdjustmentFields() {
    const type = document.getElementById('inv-adj-type').value;
    const label = document.getElementById('inv-adj-qty-label');
    const hint = document.getElementById('inv-adj-hint');
    const amountInput = document.getElementById('inv-adj-amount');

    if (!label || !hint || !amountInput) return;

    if (type === 'adjustment') {
        label.textContent = 'כמות לשינוי (+/-)';
        hint.textContent = 'הזן מספר חיובי להוספה או שלילי להפחתה.';
        amountInput.placeholder = 'לדוגמה: 10 או -5';
    } else if (type === 'purchase') {
        label.textContent = 'כמות להוספה';
        hint.textContent = 'הזן את הכמות שנתקבלה במלאי.';
        amountInput.placeholder = 'לדוגמה: 20';
    } else if (type === 'sale') {
        label.textContent = 'כמות להפחתה';
        hint.textContent = 'הזן את הכמות שיצאה מהמלאי.';
        amountInput.placeholder = 'לדוגמה: 5';
    }
}

function closeInventoryAdjustmentModal() {
    document.getElementById('inventory-adjustment-modal').classList.remove('active');
}

async function saveInventoryAdjustment(event) {
    event.preventDefault();
    
    const productId = document.getElementById('inv-adj-product-id').value;
    const variation = document.getElementById('inv-adj-variation').value;
    const type = document.getElementById('inv-adj-type').value;
    let amount = parseFloat(document.getElementById('inv-adj-amount').value);
    const notes = document.getElementById('inv-adj-notes').value;
    
    if (isNaN(amount)) return;

    // Adjust amount based on type
    if (type === 'sale' && amount > 0) amount = -amount;
    
    const submitBtn = event.target.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'מעדכן...';
    }

    try {
        await updateInventoryStock(productId, variation, amount, type, null, notes);
        showAlert('המלאי עודכן בהצלחה', 'success');
        closeInventoryAdjustmentModal();
        loadInventory();
    } catch (error) {
        console.error('Adjustment error:', error);
        showAlert('שגיאה בעדכון המלאי', 'error');
    } finally {
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'בצע עדכון';
        }
    }
}

async function updateInventoryStock(productId, variation, amount, type, referenceId = null, notes = '') {
    const currentUser = document.getElementById('header-user-select')?.value || 'System';
    
    // 1. Get or create stock record
    const { data: stockRecords, error: fetchError } = await supabaseClient
        .from('product_stock')
        .select('*')
        .eq('product_id', productId)
        .eq('variation_name', variation);
    
    if (fetchError) throw fetchError;
    
    let currentStock = 0;
    let stockId = null;

    if (stockRecords && stockRecords.length > 0) {
        currentStock = parseFloat(stockRecords[0].stock_quantity || 0);
        stockId = stockRecords[0].stock_id;
    }

    const newStock = currentStock + amount;

    // 2. Update/Insert stock record
    if (stockId) {
        const { error: updateError } = await supabaseClient
            .from('product_stock')
            .update({ stock_quantity: newStock, updated_at: new Date().toISOString() })
            .eq('stock_id', stockId);
        if (updateError) throw updateError;
    } else {
        const { error: insertError } = await supabaseClient
            .from('product_stock')
            .insert({ 
                product_id: productId, 
                variation_name: variation, 
                stock_quantity: newStock 
            });
        if (insertError) throw insertError;
    }

    // 3. Log transaction
    const { error: logError } = await supabaseClient
        .from('inventory_transactions')
        .insert({
            product_id: productId,
            variation_name: variation,
            change_amount: amount,
            transaction_type: type,
            reference_id: referenceId,
            notes: notes,
            created_by: currentUser
        });
    
    if (logError) throw logError;
    
    // 4. Update main products table total quantity
    await syncProductTotalStock(productId);
}

async function syncProductTotalStock(productId) {
    const { data, error } = await supabaseClient
        .from('product_stock')
        .select('stock_quantity')
        .eq('product_id', productId);
    
    if (error) return;
    
    const total = (data || []).reduce((sum, s) => sum + parseFloat(s.stock_quantity || 0), 0);
    
    await supabaseClient
        .from('products')
        .update({ stock_quantity: total })
        .eq('product_id', productId);
}

async function loadInventoryTransactions(productId, variation) {
    const modal = document.getElementById('inventory-transactions-modal');
    const list = document.getElementById('inv-transactions-list');
    
    if (modal) modal.classList.add('active');
    if (list) list.innerHTML = '<div class="spinner"></div>';
    
    try {
        const { data, error } = await supabaseClient
            .from('inventory_transactions')
            .select('*')
            .eq('product_id', productId)
            .eq('variation_name', variation)
            .order('created_at', { ascending: false })
            .limit(50);
            
        if (error) throw error;
        
        if (!data || data.length === 0) {
            list.innerHTML = '<div class="text-center" style="padding: 2rem; color: var(--text-tertiary);">לא נמצאו תנועות עבור וריאציה זו</div>';
            return;
        }

        let html = `
            <div class="table-responsive">
                <table class="items-table" style="font-size: 0.9rem;">
                <thead>
                    <tr>
                        <th>תאריך</th>
                        <th>סוג</th>
                        <th>שינוי</th>
                        <th>מבצע</th>
                        <th>הערות</th>
                    </tr>
                </thead>
                <tbody>
        `;

        data.forEach(t => {
            const date = new Date(t.created_at).toLocaleString('he-IL');
            const typeLabels = {
                'adjustment': '🔧 תיקון',
                'purchase': '📥 רכש',
                'sale': '📤 מכירה',
                'release': '📤 יציאה מהמלאי'
            };
            const amountClass = t.change_amount > 0 ? 'color: var(--success-color); font-weight: 700;' : 'color: var(--error-color); font-weight: 700;';
            const amountPrefix = t.change_amount > 0 ? '+' : '';
            
            let notesText = t.notes || '-';
            let linkHtml = '';
            if (t.reference_id) {
                if (t.transaction_type === 'purchase') {
                    linkHtml = ` <a href="javascript:void(0)" onclick="event.stopPropagation(); viewSupplierOrder('${t.reference_id}')" class="deal-link" style="text-decoration: underline; margin-right: 5px; color: var(--primary-color);">(צפה בהזמנה)</a>`;
                } else if (t.transaction_type === 'sale') {
                    linkHtml = ` <a href="javascript:void(0)" onclick="event.stopPropagation(); viewDealDetails('${t.reference_id}')" class="deal-link" style="text-decoration: underline; margin-right: 5px; color: var(--primary-color);">(צפה בעסקה)</a>`;
                }
            }
            
            const escapedNotes = (t.notes || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
            const escapedVariation = (t.variation_name || '').replace(/'/g, "\\'");
            
            let notesHtml = `
                <span class="editable-note" 
                      style="cursor: pointer; display: inline-flex; align-items: center; gap: 4px; border-bottom: 1px dashed #94a3b8; transition: all 0.2s;"
                      onclick="editInventoryTransactionNote('${t.transaction_id}', '${escapedNotes}', '${t.product_id}', '${escapedVariation}')"
                      title="לחץ לעריכת ההערה"
                      onmouseover="this.style.color='var(--primary-color)'; this.style.borderBottomColor='var(--primary-color)';"
                      onmouseout="this.style.color=''; this.style.borderBottomColor='#94a3b8';">
                    <span>${notesText}</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.6;">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                        <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                    </svg>
                </span>${linkHtml}
            `;
            
            html += `
                <tr>
                    <td>${date}</td>
                    <td>${typeLabels[t.transaction_type] || t.transaction_type}</td>
                    <td style="${amountClass} direction: ltr; text-align: right;">${Math.abs(t.change_amount)}${amountPrefix}</td>
                    <td>${t.created_by || '-'}</td>
                    <td style="font-size: 0.8rem;">${notesHtml}</td>
                </tr>
            `;
        });

        html += '</tbody></table></div>';
        list.innerHTML = html;

    } catch (error) {
        console.error('Transactions fetch error:', error);
        list.innerHTML = '<div class="alert alert-error">שגיאה בטעינת היסטוריה</div>';
    }
}

function closeInventoryTransactionsModal() {
    document.getElementById('inventory-transactions-modal').classList.remove('active');
}

async function editInventoryTransactionNote(transactionId, currentNotes, productId, variation) {
    const { value: newNotes } = await Swal.fire({
        title: 'עריכת הערה לעדכון מלאי',
        input: 'textarea',
        inputValue: currentNotes,
        inputPlaceholder: 'הקלד הערה חדשה...',
        showCancelButton: true,
        confirmButtonText: 'שמור',
        cancelButtonText: 'ביטול',
        confirmButtonColor: '#10b981'
    });

    if (newNotes !== undefined) {
        try {
            const { error } = await supabaseClient
                .from('inventory_transactions')
                .update({ notes: newNotes })
                .eq('transaction_id', transactionId);

            if (error) throw error;

            showAlert('ההערה עודכנה בהצלחה', 'success');
            loadInventoryTransactions(productId, variation);
            loadAllInventoryHistory();
        } catch (error) {
            console.error('Error updating transaction note:', error);
            showAlert('שגיאה בעדכון ההערה: ' + error.message, 'error');
        }
    }
}

async function promptAddVariation(productId, productName) {
    const { value: variationName } = await Swal.fire({
        title: 'פיצול מלאי למידות/צבעים',
        text: `הוסף מידה/וריאציה חדשה למוצר: ${productName}`,
        input: 'text',
        inputPlaceholder: 'לדוגמה: 500מ"מ, 1000מ"מ, לבן...',
        showCancelButton: true,
        confirmButtonText: 'הוסף שורה חדשה',
        cancelButtonText: 'ביטול',
        confirmButtonColor: '#10b981'
    });

    if (variationName) {
        try {
            // Check if it already exists
            const alreadyExists = inventoryData.some(i => i.product_id === productId && i.variation_name === variationName);
            if (alreadyExists) {
                showAlert('וריאציה זו כבר קיימת עבור מוצר זה', 'warning');
                return;
            }

            // Create a 0-stock record to initialize the variation row
            await updateInventoryStock(productId, variationName, 0, 'adjustment', null, 'אתחול וריאציה (פיצול מלאי)');
            loadInventory();
            showAlert('נוספה שורה חדשה למלאי עבור: ' + variationName, 'success');
        } catch (error) {
            console.error('Error adding variation:', error);
            const msg = error.message || (error.error_description) || JSON.stringify(error);
            showAlert('שגיאה בהוספת וריאציה: ' + msg, 'error');
        }
    }
}

function exportInventory() {
    if (inventoryData.length === 0) return;
    
    const ws_data = [
        ['מוצר', 'מקט', 'קטגוריה', 'וריאציה', 'כמות במלאי', 'יחידה', 'עדכון אחרון']
    ];
    
    inventoryData.forEach(item => {
        ws_data.push([
            item.product_name,
            item.sku || '',
            item.category || '',
            item.variation_name,
            item.stock_quantity,
            item.category === 'מברשות' ? 'קרטון' : (item.unit || 'יח\''),
            item.updated_at ? new Date(item.updated_at).toLocaleDateString('he-IL') : ''
        ]);
    });
    
    const ws = XLSX.utils.aoa_to_sheet(ws_data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Inventory");
    XLSX.writeFile(wb, `inventory_export_${new Date().toISOString().split('T')[0]}.xlsx`);
}

function printInventoryBalances() {
    if (!inventoryData || inventoryData.length === 0) {
        if (typeof Swal !== 'undefined') {
            Swal.fire('אין נתונים', 'לא נמצאו נתוני מלאי להדפסה', 'warning');
        } else {
            alert('לא נמצאו נתוני מלאי להדפסה');
        }
        return;
    }

    const searchVal = document.getElementById('filter-inventory-search')?.value?.trim().toLowerCase();
    const catVal = document.getElementById('filter-inventory-category')?.value;
    const statusVal = document.getElementById('filter-inventory-status')?.value;

    let itemsToPrint = inventoryData.filter(item => {
        if (statusVal === 'instock') return item.stock_quantity > 0;
        if (statusVal === 'lowstock') return item.stock_quantity > 0 && item.stock_quantity < 5;
        if (statusVal === 'outofstock') return item.stock_quantity <= 0;
        return true; // Show all items (including stock = 0)
    });

    if (searchVal) {
        itemsToPrint = itemsToPrint.filter(item => 
            (item.product_name || '').toLowerCase().includes(searchVal) ||
            (item.sku || '').toLowerCase().includes(searchVal) ||
            (item.variation_name || '').toLowerCase().includes(searchVal)
        );
    }
    if (catVal) {
        itemsToPrint = itemsToPrint.filter(item => item.category === catVal);
    }

    if (itemsToPrint.length === 0) {
        // Fallback: if search/filter returned nothing, print all inventory items
        itemsToPrint = [...inventoryData];
    }

    if (itemsToPrint.length === 0) {
        if (typeof Swal !== 'undefined') {
            Swal.fire('אין נתונים', 'לא נמצאו פריטים להדפסה', 'info');
        } else {
            alert('לא נמצאו פריטים להדפסה');
        }
        return;
    }

    // Sort items: In-stock items (> 0) first, Out-of-stock items (<= 0) at the bottom.
    // Within each group, sort by Category, then Product Name, then Variation.
    itemsToPrint.sort((a, b) => {
        const isAvailableA = (a.stock_quantity || 0) > 0 ? 1 : 0;
        const isAvailableB = (b.stock_quantity || 0) > 0 ? 1 : 0;
        
        if (isAvailableA !== isAvailableB) {
            return isAvailableB - isAvailableA; // 1 before 0
        }

        const catA = a.category || 'אחר';
        const catB = b.category || 'אחר';
        const catCompare = catA.localeCompare(catB, 'he');
        if (catCompare !== 0) return catCompare;

        const nameCompare = (a.product_name || '').localeCompare(b.product_name || '', 'he');
        if (nameCompare !== 0) return nameCompare;

        return (a.variation_name || '').localeCompare(b.variation_name || '', 'he');
    });

    const currentDate = new Date().toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const currentTime = new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });

    const rowsHtml = itemsToPrint.map((item, idx) => {
        const qty = parseFloat(item.stock_quantity || 0);
        const unitText = item.category === 'מברשות' ? (qty === 1 ? 'קרטון' : 'קרטונים') : (item.unit || 'יח\'');
        const isOut = qty <= 0;
        const qtyDisplay = isOut 
            ? `<span style="color: #dc2626; font-weight: 700;">0 ${unitText}</span>` 
            : `${qty.toLocaleString()} ${unitText}`;
        const rowBg = isOut ? 'style="background-color: #fef2f2;"' : '';
        
        return `
            <tr ${rowBg}>
                <td style="text-align: center; color: #64748b; font-size: 10px;">${idx + 1}</td>
                <td style="font-weight: 600;">${item.product_name || '-'}</td>
                <td style="font-family: monospace; font-size: 11px;">${item.sku || '-'}</td>
                <td><span class="badge-cat">${item.category || 'אחר'}</span></td>
                <td>${item.variation_name || 'כללי'}</td>
                <td class="qty-cell">${qtyDisplay}</td>
            </tr>
        `;
    }).join('');

    const htmlContent = `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>דו״ח יתרות מלאי - אנפי אלומיניום</title>
    <style>
        @page {
            size: A4 portrait;
            margin: 8mm 10mm 8mm 10mm;
        }
        :root {
            --primary: #1e40af;
            --primary-light: #eff6ff;
            --border-color: #cbd5e1;
            --text-dark: #0f172a;
            --text-muted: #64748b;
        }
        * {
            box-sizing: border-box;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }
        body {
            font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            margin: 0;
            padding: 16px;
            color: var(--text-dark);
            background-color: #f8fafc;
            direction: rtl;
            font-size: 11.5px;
            line-height: 1.3;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: #ffffff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        .no-print-actions {
            position: fixed;
            top: 15px;
            left: 15px;
            z-index: 9999;
            display: flex;
            gap: 10px;
        }
        .btn-print {
            background: #2563eb;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-weight: 700;
            font-size: 13px;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.15);
        }
        .btn-close {
            background: #64748b;
            color: white;
            border: none;
            padding: 8px 16px;
            border-radius: 6px;
            font-weight: 700;
            font-size: 13px;
            cursor: pointer;
        }
        @media print {
            body {
                background: white;
                padding: 0;
            }
            .container {
                box-shadow: none;
                padding: 0;
                max-width: 100%;
            }
            .no-print {
                display: none !important;
            }
        }
        .report-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            border-bottom: 2px solid var(--primary);
            padding-bottom: 10px;
            margin-bottom: 12px;
        }
        .company-title {
            font-size: 20px;
            font-weight: 800;
            color: var(--primary);
            margin: 0 0 2px 0;
        }
        .report-subtitle {
            font-size: 13px;
            color: var(--text-muted);
            margin: 0;
            font-weight: 600;
        }
        .meta-info {
            text-align: left;
            font-size: 11px;
            color: var(--text-muted);
            line-height: 1.4;
        }
        .meta-info strong {
            color: var(--text-dark);
        }
        .summary-bar {
            display: flex;
            gap: 20px;
            background: var(--primary-light);
            border: 1px solid #bfdbfe;
            border-radius: 6px;
            padding: 6px 12px;
            margin-bottom: 12px;
            font-size: 11.5px;
            font-weight: 600;
        }
        .summary-item {
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .summary-item span.val {
            color: var(--primary);
            font-weight: 800;
            font-size: 13px;
        }
        table.inventory-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11px;
        }
        table.inventory-table th {
            background-color: var(--primary);
            color: #ffffff;
            padding: 6px 8px;
            text-align: right;
            font-weight: 700;
            font-size: 11px;
            border: 1px solid var(--primary);
        }
        table.inventory-table td {
            padding: 5px 8px;
            border-bottom: 1px solid var(--border-color);
            border-left: 1px solid #e2e8f0;
            border-right: 1px solid #e2e8f0;
            vertical-align: middle;
        }
        table.inventory-table tr:nth-child(even) td {
            background-color: #f8fafc;
        }
        .badge-cat {
            background: #e2e8f0;
            color: #334155;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: 600;
            display: inline-block;
        }
        .qty-cell {
            font-weight: 800;
            font-size: 11.5px;
            text-align: center;
            color: #0f172a;
        }
        .report-footer {
            margin-top: 16px;
            padding-top: 8px;
            border-top: 1px solid var(--border-color);
            display: flex;
            justify-content: space-between;
            font-size: 10px;
            color: var(--text-muted);
        }
    </style>
</head>
<body>
    <div class="no-print-actions no-print">
        <button class="btn-print" onclick="window.print()">🖨️ הדפס / שמור כ-PDF</button>
        <button class="btn-close" onclick="window.close()">❌ סגור</button>
    </div>

    <div class="container">
        <div class="report-header">
            <div>
                <h1 class="company-title">אנפי אלומיניום</h1>
                <p class="report-subtitle">דו״ח יתרות מלאי קיים</p>
            </div>
            <div class="meta-info">
                <div>תאריך הפקה: <strong>${currentDate}</strong> בשעה <strong>${currentTime}</strong></div>
            </div>
        </div>

        <table class="inventory-table">
            <thead>
                <tr>
                    <th style="width: 5%; text-align: center;">#</th>
                    <th style="width: 32%;">שם מוצר</th>
                    <th style="width: 15%;">מק״ט</th>
                    <th style="width: 18%;">קטגוריה</th>
                    <th style="width: 15%;">וריאציה</th>
                    <th style="width: 15%; text-align: center;">כמות במלאי</th>
                </tr>
            </thead>
            <tbody>
                ${rowsHtml}
            </tbody>
        </table>

        <div class="report-footer">
            <span>מערכת CRM - אנפי אלומיניום</span>
            <span>דוח יתרות מלאי מרוכז</span>
        </div>
    </div>
</body>
</html>`;

    const printWin = window.open('', '_blank');
    if (printWin) {
        printWin.document.write(htmlContent);
        printWin.document.close();
    } else {
        if (typeof Swal !== 'undefined') {
            Swal.fire('חוסם חלונות קופצים', 'אנא אפשר חלונות קופצים בדפדפן על מנת לצפות בדוח המודפס', 'warning');
        } else {
            alert('אנא אפשר חלונות קופצים בדפדפן על מנת לצפות בדוח המודפס');
        }
    }
}

async function retroactiveInventorySync() {
    try {
        const { isConfirmed } = await Swal.fire({
            title: 'סנכרון מלאי רטרואקטיבי',
            text: 'האם לעדכן את המלאי עבור כל הזמנות הרכש שכבר נמצאות בסטטוס "התקבל"? (זה ימלא את המלאי לפי כל מה שקנית בעבר)',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'כן, סנכרן הכל',
            cancelButtonText: 'ביטול',
            confirmButtonColor: '#10b981'
        });

        if (!isConfirmed) return;

        Swal.fire({ 
            title: 'מבצע סנכרון...', 
            allowOutsideClick: false, 
            didOpen: () => Swal.showLoading() 
        });

        const { data: orders, error: ordersError } = await supabaseClient
            .from('supplier_orders')
            .select('order_id, order_status, inventory_updated, expected_date, suppliers(supplier_name)')
            .eq('order_status', 'התקבל')
            .eq('inventory_updated', false);
        
        if (ordersError) throw ordersError;
        
        if (!orders || orders.length === 0) {
            Swal.fire('לא נמצאו הזמנות הממתינות לסנכרון', 'כל הזמנות הרכש "התקבל" כבר מעודכנות במלאי.', 'info');
            return;
        }

        let totalUpdated = 0;
        let itemsProcessed = 0;
        
        for (const order of orders) {
            const { data: items, error: itemsError } = await supabaseClient
                .from('supplier_order_items')
                .select('*')
                .eq('order_id', order.order_id);
            
            if (itemsError) continue;

            for (const item of items) {
                const resolved = resolveOrderItemForInventory(item, products);
                if (resolved.product && resolved.quantity > 0) {
                    const receiptDate = order.expected_date ? new Date(order.expected_date).toLocaleDateString('he-IL') : 'לא ידוע';
                    const supplierName = order.suppliers?.supplier_name || 'לא ידוע';
                    await updateInventoryStock(resolved.product.product_id, resolved.variation, resolved.quantity, 'purchase', order.order_id, `הזמנה שהתקבלה ב-${receiptDate}, מאת ${supplierName}`);
                    itemsProcessed++;
                }
            }
            
            await supabaseClient.from('supplier_orders').update({ inventory_updated: true }).eq('order_id', order.order_id);
            totalUpdated++;
        }
        
        await loadInventory();
        Swal.fire('סנכרון הושלם!', `עודכנו ${totalUpdated} הזמנות (${itemsProcessed} שורות מלאי).`, 'success');
        
    } catch (e) {
        console.error('❌ Sync failed:', e);
        Swal.fire('שגיאה בסנכרון', e.message, 'error');
    }
}



async function resetInventoryAndSyncDescriptions() {
    try {
        const { isConfirmed } = await Swal.fire({
            title: 'איפוס ועדכון תיאורי תנועות',
            text: 'פעולה זו תמחק את כל תנועות המלאי הקיימות ותייצר אותן מחדש עם התיאורים המפורטים (שם ספק ותאריך). האם להמשיך?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'כן, בצע איפוס וסנכרון',
            cancelButtonText: 'ביטול',
            confirmButtonColor: '#d33'
        });

        if (!isConfirmed) return;

        Swal.fire({ 
            title: 'מבצע איפוס וסנכרון...', 
            allowOutsideClick: false, 
            didOpen: () => Swal.showLoading() 
        });

        // 1. Delete all transactions
        const { error: delTransError } = await supabaseClient
            .from('inventory_transactions')
            .delete()
            .neq('product_id', '00000000-0000-0000-0000-000000000000'); // Delete all
        
        if (delTransError) throw delTransError;

        // 2. Reset all stock quantities to 0
        const { error: resetStockError } = await supabaseClient
            .from('product_stock')
            .update({ stock_quantity: 0 })
            .neq('product_id', '00000000-0000-0000-0000-000000000000'); // PostgREST requires a WHERE clause for update
        
        if (resetStockError) throw resetStockError;

        // 3. Mark all orders as NOT updated so they can be re-synced
        await supabaseClient.from('supplier_orders').update({ inventory_updated: false }).eq('order_status', 'התקבל').neq('order_id', '00000000-0000-0000-0000-000000000000');
        
        // 4. Mark all deals as NOT updated so they can be re-synced (if we had deal sync logic)
        await supabaseClient.from('deals').update({ inventory_updated: false }).eq('deal_status', 'זכייה').neq('deal_id', '00000000-0000-0000-0000-000000000000');

        // 5. Run the new sync logic
        await retroactiveInventorySync();
        
        // 6. Also sync deals (sales)
        const { data: deals, error: dealsError } = await supabaseClient
            .from('deals')
            .select('deal_id, deal_status, inventory_updated, created_at, customers(business_name)')
            .eq('deal_status', 'זכייה');
        
        if (!dealsError && deals) {
            for (const deal of deals) {
                const { data: items } = await supabaseClient.from('deal_items').select('*').eq('deal_id', deal.deal_id);
                if (items) {
                    for (const item of items) {
                        const product = products.find(p => p.product_id === item.product_id);
                        if (product) {
                            const variation = item.variation_name || 'כללי';
                            const saleDate = new Date(deal.created_at).toLocaleDateString('he-IL');
                            const customerName = deal.customers?.business_name || 'לקוח';
                            await updateInventoryStock(product.product_id, variation, -parseFloat(item.quantity || 0), 'sale', deal.deal_id, `מכירה בתאריך ${saleDate}, עבור ${customerName}`);
                        }
                    }
                }
                await supabaseClient.from('deals').update({ inventory_updated: true }).eq('deal_id', deal.deal_id);
            }
        }

        Swal.fire('הסנכרון הושלם!', 'כל תנועות המלאי עודכנו עם התיאורים החדשים.', 'success');
        await loadInventory();

    } catch (e) {
        console.error('❌ Reset & Sync failed:', e);
        Swal.fire('שגיאה בתהליך', e.message, 'error');
    }
}

// ============================================
// Inventory History Logic
// ============================================

let inventoryHistoryData = [];

async function loadAllInventoryHistory() {
    const container = document.getElementById('inventory-history-container');
    if (!container) return;
    
    if (!container.innerHTML || container.innerHTML.includes('spinner') || container.innerHTML.includes('alert')) {
        container.innerHTML = '<div class="spinner"></div>';
    }

    try {
        const typeFilter = document.getElementById('filter-inventory-history-type')?.value || '';
        const dateFilter = document.getElementById('filter-inventory-history-date')?.value || '';
        
        let query = supabaseClient
            .from('inventory_transactions')
            .select('*, products(product_name, sku, category)')
            .order('created_at', { ascending: false });
            
        if (typeFilter) {
            query = query.eq('transaction_type', typeFilter);
        }
        
        if (dateFilter) {
            const now = new Date();
            let startDate;
            if (dateFilter === 'today') {
                startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            } else if (dateFilter === 'week') {
                startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            } else if (dateFilter === 'month') {
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
            } else if (dateFilter === '3months') {
                startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
            }
            if (startDate) {
                query = query.gte('created_at', startDate.toISOString());
            }
        }
        
        query = query.limit(500);

        const { data, error } = await query;
        if (error) throw error;

        inventoryHistoryData = data || [];
        displayInventoryHistory();
    } catch (error) {
        console.error('Error loading inventory history:', error);
        container.innerHTML = '<div class="alert alert-error">שגיאה בטעינת היסטוריית תנועות המלאי</div>';
    }
}

function filterInventoryHistory() {
    displayInventoryHistory();
}

function displayInventoryHistory() {
    const container = document.getElementById('inventory-history-container');
    if (!container) return;

    const searchTerm = document.getElementById('filter-inventory-history-search')?.value.toLowerCase() || '';

    const filtered = inventoryHistoryData.filter(t => {
        const productName = t.products?.product_name || '';
        const sku = t.products?.sku || '';
        const variation = t.variation_name || '';
        const notes = t.notes || '';
        const createdBy = t.created_by || '';
        
        return !searchTerm || 
            productName.toLowerCase().includes(searchTerm) ||
            sku.toLowerCase().includes(searchTerm) ||
            variation.toLowerCase().includes(searchTerm) ||
            notes.toLowerCase().includes(searchTerm) ||
            createdBy.toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
        container.innerHTML = '<div class="text-center" style="padding: 3rem; color: var(--text-tertiary);">לא נמצאו תנועות מלאי תואמות לסינון</div>';
        return;
    }

    let html = `
        <div class="table-responsive">
            <table class="items-table" style="font-size: 0.9rem;">
            <thead>
                <tr>
                    <th>תאריך</th>
                    <th>מוצר</th>
                    <th>קטגוריה</th>
                    <th>וריאציה</th>
                    <th>סוג</th>
                    <th>כמות שינוי</th>
                    <th>מבצע</th>
                    <th>הערות</th>
                </tr>
            </thead>
            <tbody>
    `;

    filtered.forEach(t => {
        const date = new Date(t.created_at).toLocaleString('he-IL', {day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit'});
        const productName = t.products ? t.products.product_name : '<span style="color: var(--text-tertiary);">מוצר לא נמצא</span>';
        const sku = t.products?.sku ? `מקט: ${t.products.sku}` : '-';
        const category = t.products?.category || 'אחר';
        const unit = t.products?.unit || "יח'";
        const variation = t.variation_name || 'כללי';
        
        const typeLabels = {
            'adjustment': '🔧 תיקון',
            'purchase': '📥 רכש',
            'sale': '📤 מכירה',
            'release': '📤 יציאה מהמלאי'
        };
        
        const amountClass = t.change_amount > 0 ? 'color: var(--success-color); font-weight: 700;' : 'color: var(--error-color); font-weight: 700;';
        const amountPrefix = t.change_amount > 0 ? '+' : '';
        
        let notesText = t.notes || '-';
        let linkHtml = '';
        if (t.reference_id) {
            if (t.transaction_type === 'purchase') {
                linkHtml = ` <a href="javascript:void(0)" onclick="event.stopPropagation(); viewSupplierOrder('${t.reference_id}')" class="deal-link" style="text-decoration: underline; margin-right: 5px; color: var(--primary-color);">(צפה בהזמנה)</a>`;
            } else if (t.transaction_type === 'sale') {
                linkHtml = ` <a href="javascript:void(0)" onclick="event.stopPropagation(); viewDealDetails('${t.reference_id}')" class="deal-link" style="text-decoration: underline; margin-right: 5px; color: var(--primary-color);">(צפה בעסקה)</a>`;
            }
        }
        
        const escapedNotes = (t.notes || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
        
        let notesHtml = `
            <span class="editable-note" 
                  style="cursor: pointer; display: inline-flex; align-items: center; gap: 4px; border-bottom: 1px dashed #94a3b8; transition: all 0.2s;"
                  onclick="editInventoryTransactionNoteFromList('${t.transaction_id}', '${escapedNotes}')"
                  title="לחץ לעריכת ההערה"
                  onmouseover="this.style.color='var(--primary-color)'; this.style.borderBottomColor='var(--primary-color)';"
                  onmouseout="this.style.color=''; this.style.borderBottomColor='#94a3b8';">
                <span>${notesText}</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.6;">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
            </span>${linkHtml}
        `;

        html += `
            <tr>
                <td style="font-size: 0.85rem; color: var(--text-tertiary);">${date}</td>
                <td>
                    <div style="font-weight: 600;">${productName}</div>
                    <div style="font-size: 0.8rem; color: var(--text-tertiary);">${sku}</div>
                </td>
                <td><span class="badge badge-secondary">${category}</span></td>
                <td><span style="color: var(--text-secondary);">${variation}</span></td>
                <td>${typeLabels[t.transaction_type] || t.transaction_type}</td>
                <td style="${amountClass} direction: ltr; text-align: right;">${Math.abs(t.change_amount)}${amountPrefix} ${category === 'מברשות' ? (t.change_amount === 1 || t.change_amount === -1 ? 'קרטון' : 'קרטונים') : unit}</td>
                <td>${t.created_by || '-'}</td>
                <td style="font-size: 0.8rem;">${notesHtml}</td>
            </tr>
        `;
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
}

async function editInventoryTransactionNoteFromList(transactionId, currentNotes) {
    const { value: newNotes } = await Swal.fire({
        title: 'עריכת הערה לעדכון מלאי',
        input: 'textarea',
        inputValue: currentNotes,
        inputPlaceholder: 'הקלד הערה חדשה...',
        showCancelButton: true,
        confirmButtonText: 'שמור',
        cancelButtonText: 'ביטול',
        confirmButtonColor: '#10b981'
    });

    if (newNotes !== undefined) {
        try {
            const { error } = await supabaseClient
                .from('inventory_transactions')
                .update({ notes: newNotes })
                .eq('transaction_id', transactionId);

            if (error) throw error;

            showAlert('ההערה עודכנה בהצלחה', 'success');
            loadAllInventoryHistory();
        } catch (error) {
            console.error('Error updating transaction note:', error);
            showAlert('שגיאה בעדכון ההערה: ' + error.message, 'error');
        }
    }
}

function exportInventoryHistory() {
    const searchTerm = document.getElementById('filter-inventory-history-search')?.value.toLowerCase() || '';
    
    const filtered = inventoryHistoryData.filter(t => {
        const productName = t.products?.product_name || '';
        const sku = t.products?.sku || '';
        const variation = t.variation_name || '';
        const notes = t.notes || '';
        const createdBy = t.created_by || '';
        
        return !searchTerm || 
            productName.toLowerCase().includes(searchTerm) ||
            sku.toLowerCase().includes(searchTerm) ||
            variation.toLowerCase().includes(searchTerm) ||
            notes.toLowerCase().includes(searchTerm) ||
            createdBy.toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
        showAlert('אין נתונים לייצוא', 'warning');
        return;
    }
    
    const ws_data = [
        ['תאריך', 'מוצר', 'מקט', 'קטגוריה', 'וריאציה', 'סוג תנועה', 'כמות שינוי', 'יחידה', 'מבצע', 'הערות']
    ];
    
    const typeLabels = {
        'adjustment': 'תיקון',
        'purchase': 'רכש',
        'sale': 'מכירה',
        'release': 'יציאה מהמלאי'
    };

    filtered.forEach(t => {
        const date = new Date(t.created_at).toLocaleString('he-IL');
        const productName = t.products ? t.products.product_name : 'מוצר לא נמצא';
        const sku = t.products?.sku || '';
        const category = t.products?.category || 'אחר';
        const unit = t.products?.unit || "יח'";
        const variation = t.variation_name || 'כללי';
        const type = typeLabels[t.transaction_type] || t.transaction_type;
        
        ws_data.push([
            date,
            productName,
            sku,
            category,
            variation,
            type,
            t.change_amount,
            category === 'מברשות' ? (t.change_amount === 1 || t.change_amount === -1 ? 'קרטון' : 'קרטונים') : unit,
            t.created_by || '',
            t.notes || ''
        ]);
    });
    
    const ws = XLSX.utils.aoa_to_sheet(ws_data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Inventory History");
    XLSX.writeFile(wb, `inventory_history_export_${new Date().toISOString().split('T')[0]}.xlsx`);
}



let batchReleaseProductSearchInitialized = false;

function setupBatchReleaseProductSearch() {
    const searchInput = document.getElementById('batch-release-product-search-input');
    const resultsContainer = document.getElementById('batch-release-product-search-results');
    const hiddenInput = document.getElementById('batch-release-product-select');
    
    if (!searchInput || !resultsContainer || !hiddenInput) return;
    
    let activeIndex = -1;
    let filteredItems = [];

    function renderResults() {
        resultsContainer.innerHTML = '';
        if (filteredItems.length === 0) {
            resultsContainer.innerHTML = '<div class="search-result-empty" style="padding: 10px; text-align: center; color: var(--text-tertiary);">לא נמצאו מוצרים תואמים</div>';
            return;
        }

        filteredItems.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'search-result-item';
            div.style.padding = '8px 12px';
            div.style.cursor = 'pointer';
            div.style.borderBottom = '1px solid var(--border-color)';
            
            if (index === activeIndex) {
                div.style.backgroundColor = 'var(--bg-tertiary)';
            }
            
            // Highlight matching search query
            const query = searchInput.value.trim().toLowerCase();
            let nameHTML = item.product_name || '';
            let variationHTML = item.variation_name || '';
            
            if (query) {
                const nameIdx = nameHTML.toLowerCase().indexOf(query);
                if (nameIdx !== -1) {
                    nameHTML = nameHTML.substring(0, nameIdx) + 
                               '<strong>' + nameHTML.substring(nameIdx, nameIdx + query.length) + '</strong>' + 
                               nameHTML.substring(nameIdx + query.length);
                }
                const varIdx = variationHTML.toLowerCase().indexOf(query);
                if (varIdx !== -1) {
                    variationHTML = variationHTML.substring(0, varIdx) + 
                                    '<strong>' + variationHTML.substring(varIdx, varIdx + query.length) + '</strong>' + 
                                    variationHTML.substring(varIdx + query.length);
                }
            }

            const stockText = `[מלאי נוכחי: ${item.stock_quantity}]`;
            const isOut = item.stock_quantity <= 0;
            
            div.innerHTML = `
                <div style="font-weight: 500; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                    <span>${nameHTML}</span>
                    <span style="font-size: 0.85rem; color: ${isOut ? 'var(--danger-color, #ef4444)' : 'var(--text-secondary)'}; font-weight: ${isOut ? 'bold' : 'normal'}; white-space: nowrap;">
                        ${stockText}
                    </span>
                </div>
                <div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 2px;">
                    וריאציה: ${variationHTML || 'כללי'}
                </div>
            `;
            
            div.onmousedown = (e) => {
                // Prevent input blur before click handler fires
                e.preventDefault();
            };
            
            div.onclick = () => {
                selectProduct(item);
            };
            
            resultsContainer.appendChild(div);
        });
    }

    function selectProduct(item) {
        hiddenInput.value = `${item.product_id}|${item.variation_name}`;
        searchInput.value = `${item.product_name} (${item.variation_name || 'כללי'})`;
        resultsContainer.classList.add('hidden');
        activeIndex = -1;
        
        // Auto-add product when selected
        addProductToBatchRelease();
    }

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        activeIndex = -1;
        
        if (query.length === 0) {
            // Show all or first 30 products
            filteredItems = [...inventoryData].sort((a, b) => {
                const nameA = (a.product_name || '').toLowerCase();
                const nameB = (b.product_name || '').toLowerCase();
                return nameA.localeCompare(nameB, 'he');
            }).slice(0, 30);
        } else {
            // Filter by name or variation
            filteredItems = inventoryData.filter(item => {
                return (item.product_name || '').toLowerCase().includes(query) || 
                       (item.variation_name || '').toLowerCase().includes(query);
            }).sort((a, b) => {
                const nameA = (a.product_name || '').toLowerCase();
                const nameB = (b.product_name || '').toLowerCase();
                return nameA.localeCompare(nameB, 'he');
            });
        }
        
        renderResults();
        resultsContainer.classList.remove('hidden');
    });

    searchInput.addEventListener('focus', () => {
        // Trigger input event to show list of products
        searchInput.dispatchEvent(new Event('input'));
    });

    searchInput.addEventListener('blur', () => {
        resultsContainer.classList.add('hidden');
    });

    searchInput.addEventListener('keydown', (e) => {
        if (resultsContainer.classList.contains('hidden')) {
            if (e.key === 'ArrowDown') {
                resultsContainer.classList.remove('hidden');
                searchInput.dispatchEvent(new Event('input'));
                e.preventDefault();
            }
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (filteredItems.length > 0) {
                activeIndex = (activeIndex + 1) % filteredItems.length;
                renderResults();
                scrollActiveIntoView();
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (filteredItems.length > 0) {
                activeIndex = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
                renderResults();
                scrollActiveIntoView();
            }
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (activeIndex >= 0 && activeIndex < filteredItems.length) {
                selectProduct(filteredItems[activeIndex]);
            } else if (filteredItems.length > 0) {
                // Select the first item if none is active
                selectProduct(filteredItems[0]);
            }
        } else if (e.key === 'Escape') {
            resultsContainer.classList.add('hidden');
            activeIndex = -1;
        }
    });

    function scrollActiveIntoView() {
        const activeElem = resultsContainer.children[activeIndex];
        if (activeElem) {
            activeElem.scrollIntoView({ block: 'nearest' });
        }
    }
}

function showBatchReleaseModal() {
    batchReleaseItems = [];
    
    // Initialize search if not initialized yet
    if (!batchReleaseProductSearchInitialized) {
        setupBatchReleaseProductSearch();
        batchReleaseProductSearchInitialized = true;
    }
    
    // Clear search inputs
    const searchInput = document.getElementById('batch-release-product-search-input');
    if (searchInput) searchInput.value = '';
    
    const hiddenSelect = document.getElementById('batch-release-product-select');
    if (hiddenSelect) hiddenSelect.value = '';
    
    const searchResults = document.getElementById('batch-release-product-search-results');
    if (searchResults) {
        searchResults.innerHTML = '';
        searchResults.classList.add('hidden');
    }
    
    // Clear items table and notes
    const tbody = document.getElementById('batch-release-items-body');
    if (tbody) tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--text-tertiary);">לא נוספו מוצרים לרשימה</td></tr>';
    
    const notesInput = document.getElementById('batch-release-general-notes');
    if (notesInput) notesInput.value = '';
    
    // Open the modal
    const modal = document.getElementById('batch-release-modal');
    if (modal) modal.classList.add('active');
    
    // Focus search input on open
    setTimeout(() => {
        if (searchInput) searchInput.focus();
    }, 100);
}

function closeBatchReleaseModal() {
    const modal = document.getElementById('batch-release-modal');
    if (modal) modal.classList.remove('active');
}

function addProductToBatchRelease() {
    const select = document.getElementById('batch-release-product-select');
    if (!select || !select.value) {
        Swal.fire('שים לב', 'נא לבחור מוצר מהרשימה', 'warning');
        return;
    }
    
    const [productId, variation] = select.value.split('|');
    
    // Check if already in the list
    const alreadyExists = batchReleaseItems.some(item => item.product_id === productId && item.variation_name === variation);
    if (alreadyExists) {
        Swal.fire('שים לב', 'מוצר זה כבר התווסף לרשימת היציאה', 'warning');
        
        // Reset select & input
        select.value = '';
        const searchInput = document.getElementById('batch-release-product-search-input');
        if (searchInput) searchInput.value = '';
        return;
    }
    
    // Find the item in global inventoryData
    const item = inventoryData.find(i => i.product_id === productId && i.variation_name === variation);
    if (item) {
        batchReleaseItems.push({
            product_id: item.product_id,
            product_name: item.product_name,
            variation_name: item.variation_name,
            stock_quantity: item.stock_quantity,
            qty: 1
        });
        
        renderBatchReleaseItems(true); // Focus the newly added input
        
        select.value = ''; // Reset select
        const searchInput = document.getElementById('batch-release-product-search-input');
        if (searchInput) searchInput.value = '';
    }
}

function removeProductFromBatchRelease(index) {
    batchReleaseItems.splice(index, 1);
    renderBatchReleaseItems();
}

function renderBatchReleaseItems(focusLast = false) {
    const tbody = document.getElementById('batch-release-items-body');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    if (batchReleaseItems.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--text-tertiary);">לא נוספו מוצרים לרשימה</td></tr>';
        return;
    }
    
    batchReleaseItems.forEach((item, index) => {
        const tr = document.createElement('tr');
        
        const isNegativeStockPotential = item.stock_quantity - (item.qty || 1) < 0;
        const stockStyle = item.stock_quantity <= 0 ? 'color: var(--danger-color, #ef4444); font-weight: 600;' : '';
        const inputStyle = isNegativeStockPotential 
            ? 'border-color: #f59e0b; background-color: #fffbeb;' 
            : '';
        const warningTooltip = isNegativeStockPotential 
            ? '<span class="stock-warning-badge" style="color: #d97706; font-size: 0.75rem; display: block; margin-top: 4px;">⚠️ חריגה מהמלאי הזמין</span>' 
            : '';

        tr.innerHTML = `
            <td><strong style="color: var(--primary-color);">${item.product_name}</strong></td>
            <td><span class="badge" style="background: var(--bg-tertiary); color: var(--text-secondary);">${item.variation_name}</span></td>
            <td><span style="${stockStyle}">${item.stock_quantity}</span></td>
            <td>
                <input type="number" class="form-input batch-release-qty-input" data-index="${index}" min="0.01" step="0.01" required value="${item.qty || 1}" style="padding: 0.25rem 0.5rem; height: auto; max-width: 100px; ${inputStyle}">
                ${warningTooltip}
            </td>
            <td>
                <button type="button" class="btn btn-danger btn-sm" onclick="removeProductFromBatchRelease(${index})" title="הסר מהרשימה" style="padding: 0.2rem 0.4rem; display: flex; align-items: center; justify-content: center;">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Add event listeners to input elements to update the array in real-time
    const qtyInputs = tbody.querySelectorAll('.batch-release-qty-input');
    qtyInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const idx = parseInt(input.getAttribute('data-index'));
            const val = parseFloat(input.value);
            if (!isNaN(val) && val > 0) {
                batchReleaseItems[idx].qty = val;
                
                // Real-time warning feedback
                const isNeg = batchReleaseItems[idx].stock_quantity - val < 0;
                if (isNeg) {
                    input.style.borderColor = '#f59e0b';
                    input.style.backgroundColor = '#fffbeb';
                    let warningSpan = input.parentNode.querySelector('.stock-warning-badge');
                    if (!warningSpan) {
                        warningSpan = document.createElement('span');
                        warningSpan.className = 'stock-warning-badge';
                        warningSpan.style.color = '#d97706';
                        warningSpan.style.fontSize = '0.75rem';
                        warningSpan.style.display = 'block';
                        warningSpan.style.marginTop = '4px';
                        warningSpan.textContent = '⚠️ חריגה מהמלאי הזמין';
                        input.parentNode.appendChild(warningSpan);
                    }
                } else {
                    input.style.borderColor = '';
                    input.style.backgroundColor = '';
                    const warningSpan = input.parentNode.querySelector('.stock-warning-badge');
                    if (warningSpan) warningSpan.remove();
                }
            } else {
                input.style.borderColor = 'red';
            }
        });

        // Keydown listener to handle Enter key (focuses back to search input)
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const searchInput = document.getElementById('batch-release-product-search-input');
                if (searchInput) {
                    searchInput.focus();
                    searchInput.select();
                }
            }
        });
    });

    // Auto-focus last input if specified
    if (focusLast && batchReleaseItems.length > 0) {
        const lastInput = tbody.querySelector(`.batch-release-qty-input[data-index="${batchReleaseItems.length - 1}"]`);
        if (lastInput) {
            setTimeout(() => {
                lastInput.focus();
                lastInput.select();
            }, 50);
        }
    }
}

async function saveBatchRelease() {
    if (batchReleaseItems.length === 0) {
        Swal.fire('שים לב', 'נא להוסיף לפחות מוצר אחד לרשימה', 'warning');
        return;
    }
    
    const qtyInputs = document.querySelectorAll('.batch-release-qty-input');
    const itemsToSave = [];
    let isValid = true;
    
    qtyInputs.forEach(input => {
        const index = parseInt(input.getAttribute('data-index'));
        const qty = parseFloat(input.value);
        
        if (isNaN(qty) || qty <= 0) {
            isValid = false;
            input.style.borderColor = 'red';
        } else {
            input.style.borderColor = '';
            const item = batchReleaseItems[index];
            itemsToSave.push({
                ...item,
                qtyToRelease: qty
            });
        }
    });
    
    if (!isValid) {
        Swal.fire('שגיאה', 'נא לוודא שכל כמויות ההפחתה שהוזנו הן מספרים חיוביים תקינים', 'error');
        return;
    }
    
    const generalNotes = document.getElementById('batch-release-general-notes')?.value || 'יציאה מרוכזת מהמלאי';
    
    // Check for potential negative stocks
    let negativeStockCount = 0;
    itemsToSave.forEach(item => {
        if (item.stock_quantity - item.qtyToRelease < 0) {
            negativeStockCount++;
        }
    });

    let warningText = `האם לרשום יציאה מהמלאי עבור ${itemsToSave.length} מוצרים?`;
    if (negativeStockCount > 0) {
        warningText += `\n\n⚠️ שים לב: עבור ${negativeStockCount} מוצרים, כמות היציאה גדולה מהמלאי הקים והמלאי שלהם יהפוך לשלילי!`;
    }
    
    // Show confirmation dialogue
    const { isConfirmed } = await Swal.fire({
        title: 'אישור יציאה מהמלאי',
        text: warningText,
        icon: negativeStockCount > 0 ? 'warning' : 'question',
        showCancelButton: true,
        confirmButtonText: 'כן, בצע יציאה',
        cancelButtonText: 'ביטול'
    });
    
    if (!isConfirmed) return;
    
    Swal.fire({
        title: 'מעדכן מלאי...',
        allowOutsideClick: false,
        didOpen: () => Swal.showLoading()
    });
    
    try {
        // Execute release for each item in parallel
        await Promise.all(itemsToSave.map(async item => {
            // Subtract the quantity (negative amount)
            await updateInventoryStock(
                item.product_id,
                item.variation_name,
                -item.qtyToRelease,
                'release',
                null,
                generalNotes
            );
        }));
        
        Swal.fire('הפעולה הושלמה!', 'המוצרים הופחתו מהמלאי בהצלחה.', 'success');
        closeBatchReleaseModal();
        await loadInventory();
        
    } catch (e) {
        console.error('❌ Batch release failed:', e);
        Swal.fire('שגיאה בעדכון המלאי', e.message || 'אירעה שגיאה במהלך הפחתת המוצרים', 'error');
    }
}

// ==========================================================================
// Notes & Lists Module JS Logic
// ==========================================================================

let currentSelectedNoteColor = '#fff9c4';
let isSyncingNotes = false;

async function loadNotes() {
    let dbNotes = [];
    let dbSuccess = false;
    try {
        const { data, error } = await supabaseClient
            .from('notes')
            .select('*')
            .order('is_pinned', { ascending: false })
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        dbNotes = data || [];
        dbSuccess = true;
        console.log('✅ Notes loaded successfully from Supabase:', dbNotes.length);
    } catch (e) {
        console.error('⚠️ Failed to load notes from Supabase:', e);
    }
    
    // Load local notes
    let localNotes = [];
    try {
        const localNotesData = localStorage.getItem('crm_notes');
        localNotes = localNotesData ? JSON.parse(localNotesData) : [];
    } catch (localErr) {
        console.error('❌ Failed to load notes from localStorage:', localErr);
    }
    
    if (dbSuccess) {
        // Merge dbNotes with any local-only notes so user doesn't lose visibility
        const localOnlyNotes = localNotes.filter(n => String(n.note_id).startsWith('local-'));
        const dbIds = new Set(dbNotes.map(n => n.note_id));
        const unsyncedNotes = localOnlyNotes.filter(n => !dbIds.has(n.note_id));
        
        notes = [...dbNotes, ...unsyncedNotes];
        
        // Trigger background sync once without recursive reload loops
        if (unsyncedNotes.length > 0 && !isSyncingNotes) {
            syncLocalNotes();
        }
    } else {
        // If DB failed, our notes are all local notes
        notes = localNotes;
    }
    
    // Sort: pinned first, then by date descending
    notes.sort((a, b) => {
        if (a.is_pinned && !b.is_pinned) return -1;
        if (!a.is_pinned && b.is_pinned) return 1;
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });
}

async function syncLocalNotes() {
    if (isSyncingNotes) return;
    isSyncingNotes = true;
    
    try {
        let localNotes = [];
        try {
            const localNotesData = localStorage.getItem('crm_notes');
            localNotes = localNotesData ? JSON.parse(localNotesData) : [];
        } catch (e) {
            return;
        }
        
        const localOnlyNotes = localNotes.filter(n => String(n.note_id).startsWith('local-'));
        if (localOnlyNotes.length === 0) return;
        
        console.log(`🔄 Found ${localOnlyNotes.length} local-only notes. Attempting to sync to Supabase...`);
        
        let syncSuccessCount = 0;
        let remainingLocalNotes = [...localNotes];
        
        for (const note of localOnlyNotes) {
            const noteDataForDb = {
                title: note.title,
                content: note.content,
                is_list: note.is_list,
                items: note.items,
                color: note.color,
                is_pinned: note.is_pinned,
                customer_id: note.customer_id,
                deal_id: note.deal_id,
                created_at: note.created_at || new Date().toISOString(),
                updated_at: note.updated_at || new Date().toISOString()
            };
            
            try {
                const { error } = await supabaseClient
                    .from('notes')
                    .insert([noteDataForDb]);
                
                if (!error) {
                    syncSuccessCount++;
                    // Remove this note from local storage tracking
                    remainingLocalNotes = remainingLocalNotes.filter(n => n.note_id !== note.note_id);
                } else {
                    console.error(`❌ Failed to sync note "${note.title}":`, error.message);
                    // If error is RLS or unauthorized, don't keep hammering Supabase
                    if (error.code === '42501' || error.message?.includes('row-level security') || error.code === 'PGRST301') {
                        break;
                    }
                }
            } catch (err) {
                console.error(`❌ Failed to sync note "${note.title}":`, err);
                break;
            }
        }
        
        if (syncSuccessCount > 0) {
            try {
                localStorage.setItem('crm_notes', JSON.stringify(remainingLocalNotes));
                console.log(`✅ Successfully synced ${syncSuccessCount} notes to Supabase!`);
                showAlert(`סונכרנו בהצלחה ${syncSuccessCount} פתקים מקומיים לענן!`, 'success');
                
                // Refresh list from DB and update UI directly without recursive displayNotes() loop
                const { data: refreshedDbNotes } = await supabaseClient
                    .from('notes')
                    .select('*')
                    .order('is_pinned', { ascending: false })
                    .order('created_at', { ascending: false });
                    
                if (refreshedDbNotes) {
                    const unsyncedNotes = remainingLocalNotes.filter(n => String(n.note_id).startsWith('local-'));
                    notes = [...refreshedDbNotes, ...unsyncedNotes];
                    notes.sort((a, b) => {
                        if (a.is_pinned && !b.is_pinned) return -1;
                        if (!a.is_pinned && b.is_pinned) return 1;
                        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
                    });
                    filterNotes();
                }
            } catch (e) {
                console.error('Failed to update localStorage after sync:', e);
            }
        }
    } finally {
        isSyncingNotes = false;
    }
}

async function displayNotes() {
    const grid = document.getElementById('notes-grid');
    if (!grid) return;
    
    grid.innerHTML = '<div class="spinner"></div>';
    
    await loadNotes();
    filterNotes();
}

function filterNotes() {
    const grid = document.getElementById('notes-grid');
    if (!grid) return;
    
    const searchQuery = document.getElementById('note-search-input')?.value.toLowerCase() || '';
    const filterType = document.getElementById('note-filter-type')?.value || 'all';
    
    let filteredNotes = notes.filter(note => {
        const title = (note.title || '').toLowerCase();
        const content = (note.content || '').toLowerCase();
        const itemsText = note.is_list && Array.isArray(note.items) 
            ? note.items.map(item => (item.text || '').toLowerCase()).join(' ')
            : '';
        
        const matchesSearch = !searchQuery || 
            title.includes(searchQuery) || 
            content.includes(searchQuery) ||
            itemsText.includes(searchQuery);
            
        let matchesType = true;
        if (filterType === 'pinned') {
            matchesType = note.is_pinned === true;
        } else if (filterType === 'notes') {
            matchesType = note.is_list !== true;
        } else if (filterType === 'checklists') {
            matchesType = note.is_list === true;
        }
        
        return matchesSearch && matchesType;
    });
    
    if (filteredNotes.length === 0) {
        grid.innerHTML = '<div class="text-center" style="grid-column: 1 / -1; padding: 3rem; color: var(--text-tertiary);"><p style="font-size: 1.2rem;">אין פתקים או רשימות להצגה</p></div>';
        return;
    }
    
    grid.innerHTML = filteredNotes.map(note => {
        const isPinned = note.is_pinned === true;
        const createdDate = note.created_at ? new Date(note.created_at).toLocaleDateString('he-IL') : '';
        
        // Find linked customer & deal if any
        let relationBadgeHtml = '';
        if (note.customer_id) {
            const customer = customers.find(c => c.customer_id === note.customer_id);
            if (customer) {
                relationBadgeHtml += `
                    <div class="note-card-relation-badge" title="לקוח: ${customer.business_name}">
                        👤 ${customer.business_name}
                    </div>
                `;
            }
        }
        if (note.deal_id) {
            // Find deal and link its customer name
            const deal = (typeof deals !== 'undefined' ? deals : []).find(d => d.deal_id === note.deal_id);
            const customerName = deal ? (customers.find(c => c.customer_id === deal.customer_id)?.business_name || 'עסקה') : 'עסקה';
            relationBadgeHtml += `
                <div class="note-card-relation-badge" title="עסקה: ${customerName}">
                    💼 ${customerName}
                </div>
            `;
        }
        
        // Render content based on note type (text or list)
        let bodyHtml = '';
        if (note.is_list) {
            const items = Array.isArray(note.items) ? note.items : [];
            bodyHtml = `
                <ul class="note-card-list-items">
                    ${items.map((item, idx) => `
                        <li class="note-card-list-item ${item.completed ? 'completed' : ''}" onclick="toggleNoteListItem('${note.note_id}', ${idx}, event)">
                            <input type="checkbox" ${item.completed ? 'checked' : ''} onclick="event.stopPropagation(); toggleNoteListItem('${note.note_id}', ${idx}, event)">
                            <span>${escapeHtml(item.text)}</span>
                        </li>
                    `).join('')}
                </ul>
            `;
        } else {
            bodyHtml = `
                <div class="note-card-body">${escapeHtml(note.content || '')}</div>
            `;
        }
        
        // Use post-it colors with subtle borders
        const borderStyle = note.color === '#ffffff' ? 'border: 1px solid var(--border-color);' : `border-color: rgba(0,0,0,0.08);`;
        
        return `
            <div class="note-card" style="background: ${note.color || '#fff9c4'}; ${borderStyle}">
                <div class="note-card-pinned-badge" onclick="togglePinNote('${note.note_id}', event)" title="${isPinned ? 'בטל נעיצה' : 'נעץ בראש הדף'}">
                    <span style="opacity: ${isPinned ? '1' : '0.25'}">📌</span>
                </div>
                <div>
                    <div class="note-card-title" title="${escapeHtml(note.title)}">${escapeHtml(note.title)}</div>
                    ${bodyHtml}
                </div>
                <div>
                    <div style="display: flex; gap: 0.25rem; flex-wrap: wrap; margin-bottom: 0.5rem;">
                        ${relationBadgeHtml}
                    </div>
                    <div class="note-card-footer">
                        <span>📅 ${createdDate}</span>
                        <div class="note-card-actions">
                            <button class="note-card-btn" onclick="openNoteModal('${note.note_id}')" title="ערוך פתק">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path></svg>
                            </button>
                            <button class="note-card-btn delete" onclick="deleteNote('${note.note_id}')" title="מחק פתק">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function escapeHtml(text) {
    if (!text) return '';
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

async function openNoteModal(noteId = null) {
    const modal = document.getElementById('note-modal');
    const form = document.getElementById('note-form');
    if (!modal || !form) return;
    
    form.reset();
    
    // Clear dynamic list items
    document.getElementById('note-modal-items-list').innerHTML = '';
    
    // Populate customer/deal selects
    await populateNoteModalSelectors();
    
    if (noteId) {
        // Edit mode
        const note = notes.find(n => n.note_id === noteId);
        if (!note) return;
        
        document.getElementById('note-modal-title-text').innerText = 'עריכת פתק';
        document.getElementById('note-id-input').value = note.note_id;
        document.getElementById('note-title-input').value = note.title || '';
        document.getElementById('note-content-input').value = note.content || '';
        document.getElementById('note-pinned-input').checked = note.is_pinned === true;
        document.getElementById('note-customer-input').value = note.customer_id || '';
        document.getElementById('note-deal-input').value = note.deal_id || '';
        
        // Select type radio
        const typeRadio = form.querySelector(`input[name="note-type"][value="${note.is_list ? 'list' : 'text'}"]`);
        if (typeRadio) {
            typeRadio.checked = true;
        }
        
        // Handle color selection
        selectNoteColor(note.color || '#fff9c4');
        
        // Handle list items if checklist
        if (note.is_list && Array.isArray(note.items)) {
            note.items.forEach(item => addNoteModalItem(item.text, item.completed));
        }
    } else {
        // Create mode
        document.getElementById('note-modal-title-text').innerText = 'פתק חדש';
        document.getElementById('note-id-input').value = '';
        form.querySelector('input[name="note-type"][value="text"]').checked = true;
        document.getElementById('note-pinned-input').checked = false;
        
        // Default color yellow
        selectNoteColor('#fff9c4');
        
        // Add 2 default empty rows for checklist mode
        addNoteModalItem('', false);
        addNoteModalItem('', false);
    }
    
    toggleNoteTypeFields();
    modal.classList.add('active');
}

function closeNoteModal() {
    const modal = document.getElementById('note-modal');
    if (modal) modal.classList.remove('active');
    if (window.returnToCustomerId) {
        const customerId = window.returnToCustomerId;
        window.returnToCustomerId = null;
        viewCustomerDetails(customerId);
        return true;
    }
    return false;
}

function toggleNoteTypeFields() {
    const noteType = document.querySelector('input[name="note-type"]:checked')?.value || 'text';
    const textFields = document.getElementById('note-text-fields-container');
    const listFields = document.getElementById('note-list-fields-container');
    
    if (noteType === 'list') {
        textFields.style.display = 'none';
        listFields.style.display = 'block';
    } else {
        textFields.style.display = 'block';
        listFields.style.display = 'none';
    }
}

function selectNoteColor(color, element = null) {
    currentSelectedNoteColor = color;
    
    // Update active class on color picker dots
    const container = document.getElementById('note-color-picker-container');
    if (!container) return;
    
    container.querySelectorAll('.color-dot').forEach(dot => {
        dot.classList.remove('active');
        if (dot.getAttribute('data-color') === color) {
            dot.classList.add('active');
        }
    });
}

function addNoteModalItem(text = '', completed = false) {
    const listContainer = document.getElementById('note-modal-items-list');
    if (!listContainer) return;
    
    const row = document.createElement('div');
    row.className = 'note-modal-item-row';
    row.style.display = 'flex';
    row.style.gap = '0.5rem';
    row.style.alignItems = 'center';
    row.style.marginBottom = '0.4rem';
    
    row.innerHTML = `
        <input type="checkbox" class="note-modal-item-completed" ${completed ? 'checked' : ''} style="width: 18px; height: 18px; cursor: pointer;">
        <input type="text" class="form-input note-modal-item-text" placeholder="הכנס משימה..." value="${escapeHtml(text)}" style="flex: 1; padding: 0.4rem 0.6rem;">
        <button type="button" class="btn btn-secondary btn-icon" onclick="removeNoteModalItem(this)" style="padding: 0.3rem 0.5rem; color: var(--danger-color); border: 1px solid var(--border-color); border-radius: 6px; display: flex; align-items: center; justify-content: center;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
    `;
    
    listContainer.appendChild(row);
}

function removeNoteModalItem(button) {
    const row = button.closest('.note-modal-item-row');
    if (row) row.remove();
}

async function populateNoteModalSelectors() {
    const customerSelect = document.getElementById('note-customer-input');
    const dealSelect = document.getElementById('note-deal-input');
    
    if (customerSelect) {
        customerSelect.innerHTML = '<option value="">בחר לקוח...</option>';
        customers.forEach(c => {
            customerSelect.innerHTML += `<option value="${c.customer_id}">${escapeHtml(c.business_name)}</option>`;
        });
    }
    
    if (dealSelect) {
        dealSelect.innerHTML = '<option value="">בחר עסקה...</option>';
        try {
            const { data: dbDeals, error } = await supabaseClient
                .from('deals')
                .select('deal_id, customer_id, final_amount, created_at')
                .order('created_at', { ascending: false });
            
            const dealsList = dbDeals || [];
            dealsList.forEach(d => {
                const customer = customers.find(c => c.customer_id === d.customer_id);
                const customerName = customer ? customer.business_name : 'לקוח כלשהו';
                const dealDate = d.created_at ? new Date(d.created_at).toLocaleDateString('he-IL') : '';
                const amount = d.final_amount ? `(${d.final_amount} ₪)` : '';
                dealSelect.innerHTML += `<option value="${d.deal_id}">${escapeHtml(customerName)} - ${dealDate} ${amount}</option>`;
            });
        } catch (err) {
            console.error('Failed to load deals for selector:', err);
        }
    }
}

async function saveNoteForm(event) {
    event.preventDefault();
    
    const noteId = document.getElementById('note-id-input').value || null;
    const title = document.getElementById('note-title-input').value.trim();
    const noteType = document.querySelector('input[name="note-type"]:checked')?.value || 'text';
    const isList = noteType === 'list';
    const isPinned = document.getElementById('note-pinned-input').checked;
    const customerId = document.getElementById('note-customer-input').value || null;
    const dealId = document.getElementById('note-deal-input').value || null;
    
    if (!title) {
        showAlert('אנא הזן כותרת', 'warning');
        return;
    }
    
    let content = '';
    let items = [];
    
    if (isList) {
        const itemRows = document.querySelectorAll('.note-modal-item-row');
        itemRows.forEach(row => {
            const text = row.querySelector('.note-modal-item-text').value.trim();
            const completed = row.querySelector('.note-modal-item-completed').checked;
            if (text) {
                items.push({ text, completed });
            }
        });
    } else {
        content = document.getElementById('note-content-input').value;
    }
    
    const noteData = {
        title,
        content: isList ? null : content,
        is_list: isList,
        items: isList ? items : [],
        color: currentSelectedNoteColor,
        is_pinned: isPinned,
        customer_id: customerId,
        deal_id: dealId,
        updated_at: new Date().toISOString()
    };
    
    try {
        if (noteId && !noteId.startsWith('local-')) {
            // Update
            const { error } = await supabaseClient
                .from('notes')
                .update(noteData)
                .eq('note_id', noteId);
                
            if (error) throw error;
            showAlert('הפתק עודכן בהצלחה!', 'success');
        } else if (!noteId) {
            // Insert
            noteData.created_at = new Date().toISOString();
            const { error } = await supabaseClient
                .from('notes')
                .insert([noteData]);
                
            if (error) throw error;
            showAlert('הפתק נוסף בהצלחה!', 'success');
        } else {
            // Local update fallback directly
            throw new Error('Local only note update');
        }
    } catch (e) {
        console.warn('⚠️ Supabase save failed, saving to localStorage:', e);
        
        // Save in LocalStorage fallback
        try {
            const localNotesData = localStorage.getItem('crm_notes');
            let localNotes = localNotesData ? JSON.parse(localNotesData) : [];
            
            if (noteId) {
                // Update
                const idx = localNotes.findIndex(n => n.note_id === noteId);
                if (idx !== -1) {
                    localNotes[idx] = { ...localNotes[idx], ...noteData, note_id: noteId };
                }
            } else {
                // Insert new
                const newId = 'local-' + Math.random().toString(36).substr(2, 9);
                const newNote = {
                    ...noteData,
                    note_id: newId,
                    created_at: new Date().toISOString()
                };
                localNotes.push(newNote);
            }
            
            localStorage.setItem('crm_notes', JSON.stringify(localNotes));
            showAlert('⚠️ הפתק נשמר מקומית בלבד! הפתק לא יופיע במחשבים אחרים. יש להריץ את שורת ה-SQL ב-Supabase כדי לאפשר סנכרון לענן.', 'warning');
        } catch (localErr) {
            console.error('❌ Failed to save to localStorage:', localErr);
            showAlert('שגיאה בשמירת הפתק', 'error');
            return;
        }
    }
    
    const returnedToCustomer = closeNoteModal();
    displayNotes();
    if (!returnedToCustomer) {
        refreshOpenCustomerHistory();
    }
}

async function deleteNote(noteId) {
    const result = await Swal.fire({
        title: 'מחיקת פתק?',
        text: 'האם אתה בטוח שברצונך למחוק פתק זה לצמיתות?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'כן, מחק',
        cancelButtonText: 'ביטול',
        reverseButtons: true
    });
    
    if (!result.isConfirmed) return;
    
    try {
        if (!noteId.startsWith('local-')) {
            const { error } = await supabaseClient
                .from('notes')
                .delete()
                .eq('note_id', noteId);
                
            if (error) throw error;
        } else {
            throw new Error('Local only note delete');
        }
        showAlert('הפתק נמחק בהצלחה', 'success');
    } catch (e) {
        console.warn('⚠️ Supabase delete failed/skipped, deleting from localStorage:', e);
        try {
            const localNotesData = localStorage.getItem('crm_notes');
            let localNotes = localNotesData ? JSON.parse(localNotesData) : [];
            localNotes = localNotes.filter(n => n.note_id !== noteId);
            localStorage.setItem('crm_notes', JSON.stringify(localNotes));
            showAlert('הפתק נמחק בהצלחה', 'success');
        } catch (localErr) {
            console.error('❌ Failed to delete from localStorage:', localErr);
            showAlert('שגיאה במחיקת הפתק', 'error');
        }
    }
    
    displayNotes();
    refreshOpenCustomerHistory();
}

async function togglePinNote(noteId, event) {
    if (event) {
        event.stopPropagation();
    }
    
    const note = notes.find(n => n.note_id === noteId);
    if (!note) return;
    
    const newPinnedState = !note.is_pinned;
    
    try {
        if (!noteId.startsWith('local-')) {
            const { error } = await supabaseClient
                .from('notes')
                .update({ is_pinned: newPinnedState })
                .eq('note_id', noteId);
                
            if (error) throw error;
        } else {
            throw new Error('Local only note pin toggle');
        }
    } catch (e) {
        console.warn('⚠️ Supabase pin toggle failed, updating localStorage:', e);
        try {
            const localNotesData = localStorage.getItem('crm_notes');
            let localNotes = localNotesData ? JSON.parse(localNotesData) : [];
            const idx = localNotes.findIndex(n => n.note_id === noteId);
            if (idx !== -1) {
                localNotes[idx].is_pinned = newPinnedState;
                localStorage.setItem('crm_notes', JSON.stringify(localNotes));
            }
        } catch (localErr) {
            console.error('❌ Failed to update pin status in localStorage:', localErr);
        }
    }
    
    displayNotes();
}

async function toggleNoteListItem(noteId, itemIndex, event) {
    if (event) {
        event.stopPropagation();
    }
    
    const note = notes.find(n => n.note_id === noteId);
    if (!note || !note.is_list || !Array.isArray(note.items) || !note.items[itemIndex]) return;
    
    note.items[itemIndex].completed = !note.items[itemIndex].completed;
    
    try {
        if (!noteId.startsWith('local-')) {
            const { error } = await supabaseClient
                .from('notes')
                .update({ items: note.items })
                .eq('note_id', noteId);
                
            if (error) throw error;
        } else {
            throw new Error('Local only note list item toggle');
        }
    } catch (e) {
        console.warn('⚠️ Supabase list item toggle failed, updating localStorage:', e);
        try {
            const localNotesData = localStorage.getItem('crm_notes');
            let localNotes = localNotesData ? JSON.parse(localNotesData) : [];
            const idx = localNotes.findIndex(n => n.note_id === noteId);
            if (idx !== -1) {
                localNotes[idx].items = note.items;
                localStorage.setItem('crm_notes', JSON.stringify(localNotes));
            }
        } catch (localErr) {
            console.error('❌ Failed to update list item in localStorage:', localErr);
        }
    }
    
    displayNotes();
}

