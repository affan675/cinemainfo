/**
 * CinemaInfo - Preloader & Custom Cursor Features
 * Enhances UX with loading overlay and custom cursor dot.
 * Integrates seamlessly with existing OMDb search functionality.
 */

// --- Preloader Controls ---
function showPreloader() {
    const preloader = document.getElementById('global-preloader');
    if (preloader) preloader.classList.add('active');
}

function hidePreloader() {
    const preloader = document.getElementById('global-preloader');
    if (preloader) preloader.classList.remove('active');
}

// --- Custom Cursor Implementation ---
function initCustomCursor() {
    // Create cursor element if not already present
    let cursor = document.getElementById('custom-cursor');
    if (!cursor) {
        cursor = document.createElement('div');
        cursor.id = 'custom-cursor';
        document.body.appendChild(cursor);
    }

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Add hover effects to interactive elements
    function attachHoverEffects(elements) {
        elements.forEach(el => {
            if (!el.dataset.cursorAttached) {
                el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
                el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
                el.dataset.cursorAttached = 'true';
            }
        });
    }

    // Initial scan for interactive elements
    const interactiveSelectors = 'a, button, .movie-row, input, .interactive-el, [data-cursor]';
    const initialElements = document.querySelectorAll(interactiveSelectors);
    attachHoverEffects(initialElements);

    // Watch for dynamically added elements (movie rows, etc.)
    const observer = new MutationObserver(() => {
        const newElements = document.querySelectorAll(interactiveSelectors);
        attachHoverEffects(newElements);
    });
    observer.observe(document.body, { childList: true, subtree: true });
}

// --- Wrap Existing Fetch Functions to Show/Hide Preloader ---
function wrapFetchWithPreloader() {
    // Wrap searchMovies function if it exists
    if (typeof window.searchMovies === 'function') {
        const originalSearch = window.searchMovies;
        window.searchMovies = async function(query) {
            showPreloader();
            try {
                await originalSearch(query);
            } catch (error) {
                console.error('Search error:', error);
            } finally {
                hidePreloader();
            }
        };
    } else {
        // If function not yet defined, wait for it
        window.addEventListener('load', () => {
            if (typeof window.searchMovies === 'function') {
                const originalSearch = window.searchMovies;
                window.searchMovies = async function(query) {
                    showPreloader();
                    try {
                        await originalSearch(query);
                    } finally {
                        hidePreloader();
                    }
                };
            }
        });
    }

    // Wrap fetchMovieDetails function
    if (typeof window.fetchMovieDetails === 'function') {
        const originalDetails = window.fetchMovieDetails;
        window.fetchMovieDetails = async function(imdbID) {
            showPreloader();
            try {
                await originalDetails(imdbID);
            } catch (error) {
                hidePreloader();
                throw error;
            }
            // Preloader stays visible during navigation; hides on next page load or back/forward
        };
    } else {
        window.addEventListener('load', () => {
            if (typeof window.fetchMovieDetails === 'function') {
                const originalDetails = window.fetchMovieDetails;
                window.fetchMovieDetails = async function(imdbID) {
                    showPreloader();
                    try {
                        await originalDetails(imdbID);
                    } catch (error) {
                        hidePreloader();
                        throw error;
                    }
                };
            }
        });
    }
}

// Ensure preloader hides when navigating back/forward (page restore)
window.addEventListener('pageshow', (event) => {
    if (event.persisted) hidePreloader();
});

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    wrapFetchWithPreloader();
});