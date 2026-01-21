// Conferences data is now loaded from data.js
// const conferences = [...]; 

let favorites = JSON.parse(localStorage.getItem('conference_favorites')) || [];
let searchQuery = '';

// Dynamic Font Size Scaling for Widget Mode
function setupDynamicFontSize() {
    const container = document.querySelector('.container');
    if (!container) return;

    // Base reference: 400px width = 16px base font
    const BASE_WIDTH = 400;
    const BASE_FONT_SIZE = 16;
    const MIN_FONT_SIZE = 10;
    const MAX_FONT_SIZE = 24;
    const THRESHOLD = 0.5; // Only update if change is > 0.5px

    let currentFontSize = BASE_FONT_SIZE;
    let debounceTimer = null;
    let lastWidth = 0;
    let lastHeight = 0;
    let updateCount = 0;
    const MAX_UPDATES_PER_SECOND = 10; // Prevent runaway updates

    function updateFontSize() {
        // Rate limiting to prevent infinite loops
        updateCount++;
        if (updateCount > MAX_UPDATES_PER_SECOND) {
            return;
        }

        const containerWidth = container.offsetWidth;
        const containerHeight = container.offsetHeight;

        // Skip if size hasn't changed significantly (prevents feedback loop)
        if (Math.abs(containerWidth - lastWidth) < 5 && Math.abs(containerHeight - lastHeight) < 5) {
            return;
        }
        lastWidth = containerWidth;
        lastHeight = containerHeight;

        // Calculate scale based on smaller dimension for better fit
        const widthScale = containerWidth / BASE_WIDTH;
        const heightScale = containerHeight / 600; // base height reference
        const scale = Math.min(widthScale, heightScale);

        // Calculate new font size with limits
        let newFontSize = BASE_FONT_SIZE * scale;
        newFontSize = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, newFontSize));

        // Only apply if change exceeds threshold (prevents jitter)
        if (Math.abs(newFontSize - currentFontSize) > THRESHOLD) {
            currentFontSize = newFontSize;
            document.documentElement.style.fontSize = `${newFontSize.toFixed(1)}px`;
        }
    }

    // Debounced update function
    function debouncedUpdate() {
        if (debounceTimer) {
            cancelAnimationFrame(debounceTimer);
        }
        debounceTimer = requestAnimationFrame(() => {
            updateFontSize();
            debounceTimer = null;
        });
    }

    // Reset update counter every second
    setInterval(() => {
        updateCount = 0;
    }, 1000);

    // Use ResizeObserver for efficient size tracking with error handling
    let resizeObserver = null;
    try {
        resizeObserver = new ResizeObserver((entries) => {
            debouncedUpdate();
        });
        resizeObserver.observe(container);
    } catch (e) {
        console.warn('ResizeObserver failed:', e);
        // Fallback to window resize
        window.addEventListener('resize', debouncedUpdate);
    }

    // Initial update
    lastWidth = container.offsetWidth;
    lastHeight = container.offsetHeight;
    updateFontSize();

    // Cleanup on page unload to prevent memory leaks
    window.addEventListener('beforeunload', () => {
        if (resizeObserver) {
            resizeObserver.disconnect();
        }
    });
}

// Setup Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase();
            updateMonitor();
        });
    }

    // Initialize dynamic font sizing
    setupDynamicFontSize();
});

function toggleFavorite(confName) {
    if (favorites.includes(confName)) {
        favorites = favorites.filter(f => f !== confName);
    } else {
        favorites.push(confName);
    }
    localStorage.setItem('conference_favorites', JSON.stringify(favorites));
    updateMonitor();
}

function getTimeRemaining(endtime) {
    const total = Date.parse(endtime) - Date.parse(new Date());
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));

    return {
        total,
        days,
        hours,
        minutes,
        seconds
    };
}

function createCardHTML(evt, isFav) {
    const t = getTimeRemaining(evt.deadline);
    const urgentColor = t.days < 14 ? 'var(--accent-urgent)' : 'var(--text-primary)';
    const starClass = isFav ? 'active' : '';
    const starIcon = isFav ? '★' : '☆';

    const linkHTML = evt.link ? `<a href="${evt.link}" target="_self" class="card-link" onclick="event.stopPropagation();">${evt.name}</a>` : evt.name;

    const accRateHTML = evt.acceptance_rates ? `<div class="acceptance-rate">Acceptance: ${evt.acceptance_rates}</div>` : '';

    return `
    <div class="card">
        <div class="card-info">
            <div class="card-title">${linkHTML}</div>
            <div class="card-desc">${evt.type}</div>
            ${accRateHTML}
        </div>
        <div class="card-location-group">
            <div class="card-location">${evt.location}</div>
            <div class="card-landmark">${evt.landmark}</div>
        </div>
        <div class="card-meta">
            <div class="card-countdown" style="color: ${urgentColor}">
                ${t.days}d ${t.hours}h
            </div>
            <div class="card-date">${new Date(evt.deadline).toLocaleDateString()}</div>
        </div>
        <button class="fav-btn ${starClass}" onclick="toggleFavorite('${evt.name}')">${starIcon}</button>
    </div>
    `;
}

function updateMonitor() {
    const now = new Date();

    // Sort conferences by date
    let sorted = conferences.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    let upcoming = sorted.filter(c => new Date(c.deadline) > now);

    // Filter by Search
    if (searchQuery) {
        upcoming = upcoming.filter(c =>
            c.name.toLowerCase().includes(searchQuery) ||
            c.desc.toLowerCase().includes(searchQuery) ||
            c.location.toLowerCase().includes(searchQuery)
        );
    }

    if (upcoming.length === 0) {
        document.getElementById('hero').innerHTML = '<div class="hero-card"><h2>No Upcoming Deadlines Found</h2></div>';
        document.getElementById('favorites-section').classList.add('hidden');
        document.getElementById('grid').innerHTML = '';
        return;
    }

    // Hero: The most urgent FAVOURITE if available, else just the most urgent overall
    // Logic: 
    // 1. Find urgent favored event
    // 2. If none, find urgent event
    let heroEvent = upcoming.find(c => favorites.includes(c.name));
    if (!heroEvent) {
        heroEvent = upcoming[0];
    }

    // Split into Favs and Others
    // Note: Use 'upcoming' filtered list.
    // Favs list should exclude the Hero event to avoid dupes? 
    // Usually Hero is also in the list, but typically we might want to separate it.
    // Let's keep it simple: Hero is just a highlight. Lists show all (or exclude hero).
    // Let's exclude Hero from the lists to avoid redundancy.
    const nonHero = upcoming.filter(c => c !== heroEvent);

    const favsList = nonHero.filter(c => favorites.includes(c.name));
    const othersList = nonHero.filter(c => !favorites.includes(c.name));

    // Render Hero
    const heroTime = getTimeRemaining(heroEvent.deadline);
    const heroFavClass = favorites.includes(heroEvent.name) ? 'active' : '';
    const heroFavIcon = favorites.includes(heroEvent.name) ? '★' : '☆';

    const heroLinkHTML = heroEvent.link ?
        `<a href="${heroEvent.link}" target="_self" class="hero-link-btn">Visit Website &rarr;</a>` : '';

    const heroAccHTML = heroEvent.acceptance_rates ?
        `<div class="hero-acceptance">Acceptance: ${heroEvent.acceptance_rates}</div>` : '';

    const heroHTML = `
        <div class="hero-card">
            <div class="hero-info">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="hero-tag">Urgent &bull; ${heroEvent.type}</span>
                    <button class="fav-btn ${heroFavClass}" onclick="toggleFavorite('${heroEvent.name}')" style="font-size:1.5rem;">${heroFavIcon}</button>
                </div>
                <div class="hero-title">${heroEvent.name}</div>
                <div class="hero-meta">
                    <span>${heroEvent.desc}</span>
                    <div class="hero-location">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a5.48 5.48 0 0 0-5.48 5.48c0 3.5 5.48 10.52 5.48 10.52s5.48-7.02 5.48-10.52A5.48 5.48 0 0 0 8 0z" /></svg>
                        ${heroEvent.location}
                    </div>
                </div>
                ${heroAccHTML}
                ${heroLinkHTML}
            </div>
            <div class="hero-timer">
                <div class="timer-unit">
                    <span class="timer-val" id="hero-days">${heroTime.days}</span>
                    <span class="timer-label">Days</span>
                </div>
                <div class="timer-unit">
                    <span class="timer-val">:</span>
                </div>
                <div class="timer-unit">
                    <span class="timer-val" id="hero-hours">${String(heroTime.hours).padStart(2, '0')}</span>
                    <span class="timer-label">Hours</span>
                </div>
                <div class="timer-unit">
                    <span class="timer-val">:</span>
                </div>
                <div class="timer-unit">
                    <span class="timer-val" id="hero-minutes">${String(heroTime.minutes).padStart(2, '0')}</span>
                    <span class="timer-label">Minutes</span>
                </div>
                <div class="timer-unit">
                    <span class="timer-val">:</span>
                </div>
                <div class="timer-unit">
                    <span class="timer-val" id="hero-seconds">${String(heroTime.seconds).padStart(2, '0')}</span>
                    <span class="timer-label">Seconds</span>
                </div>
            </div>
        </div>
    `;

    const heroEl = document.getElementById('hero');
    // For smoother updates during search, we might just replace innerHTML always if structure matches roughly
    // Or check name
    if (!heroEl.querySelector('.hero-title') || heroEl.querySelector('.hero-title').innerText !== heroEvent.name) {
        heroEl.innerHTML = heroHTML;
    } else {
        // Update numbers
        const d = document.getElementById('hero-days'); if (d) d.innerText = heroTime.days;
        const h = document.getElementById('hero-hours'); if (h) h.innerText = String(heroTime.hours).padStart(2, '0');
        const m = document.getElementById('hero-minutes'); if (m) m.innerText = String(heroTime.minutes).padStart(2, '0');
        const s = document.getElementById('hero-seconds'); if (s) s.innerText = String(heroTime.seconds).padStart(2, '0');
        // Check favorite status of hero just in case it toggled
        const btn = heroEl.querySelector('.fav-btn');
        if (btn) {
            btn.className = `fav-btn ${heroFavClass}`;
            btn.innerHTML = heroFavIcon;
        }
    }

    // Render Favorites Section
    const favSection = document.getElementById('favorites-section');
    const favGrid = document.getElementById('favorites-grid');
    if (favsList.length > 0) {
        favSection.classList.remove('hidden');
        favGrid.innerHTML = favsList.map(evt => createCardHTML(evt, true)).join('');
    } else {
        favSection.classList.add('hidden');
        favGrid.innerHTML = '';
    }

    // Render Everyone Else
    const gridEl = document.getElementById('grid');
    // If we have search query, we show what we found (already filtered).
    // If no search query, we show filtered list.

    // Naive re-render for search/fav toggle is fine for <300 items
    gridEl.innerHTML = othersList.map(evt => createCardHTML(evt, false)).join('');
}

function updateClock() {
    const now = new Date();
    const timeEl = document.getElementById('current-time');
    if (timeEl) timeEl.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Optimized timer update function (only updates numbers, not full DOM)
function updateTimersOnly() {
    // Update hero timer
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const heroName = heroTitle.textContent;
        const heroEvent = conferences.find(c => c.name === heroName);
        if (heroEvent) {
            const heroTime = getTimeRemaining(heroEvent.deadline);
            const d = document.getElementById('hero-days'); if (d) d.textContent = heroTime.days;
            const h = document.getElementById('hero-hours'); if (h) h.textContent = String(heroTime.hours).padStart(2, '0');
            const m = document.getElementById('hero-minutes'); if (m) m.textContent = String(heroTime.minutes).padStart(2, '0');
            const s = document.getElementById('hero-seconds'); if (s) s.textContent = String(heroTime.seconds).padStart(2, '0');
        }
    }

    // Update clock
    updateClock();
}

// Full update interval (every 60 seconds to catch new deadlines)
setInterval(() => {
    updateMonitor();
}, 60000);

// Fast timer update (every second, but only updates timer numbers)
setInterval(() => {
    updateTimersOnly();
}, 1000);

// Initial Load
updateMonitor();
updateClock();
