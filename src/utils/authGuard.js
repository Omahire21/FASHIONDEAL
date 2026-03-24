import { showToast } from './notifications.js';

/**
 * Checks if the user is logged in.
 * If not, redirects to the login page and returns false.
 * @returns {boolean} - True if authenticated, false otherwise.
 */
export const requireAuth = () => {
    const user = localStorage.getItem('fashion_user');
    
    if (!user) {
        // Show a helpful toast before redirecting
        if (typeof showToast === 'function') {
            showToast('Please Login to access Exclusive Deals ⚡');
        } else {
            alert('Please Login to access Exclusive Deals ⚡');
        }

        // Store the target URL to redirect back after login (optional, but good UX)
        sessionStorage.setItem('fashion_auth_redirect', window.location.pathname + window.location.search);

        // Use the router's navigate if available, otherwise window.location
        import('../router.js').then(m => {
            m.navigate('/login');
        }).catch(() => {
            window.location.href = '/login';
        });

        return false;
    }

    return true;
};

/**
 * Checks if user is authenticated without redirecting.
 * @returns {boolean}
 */
export const isAuthenticated = () => {
    return !!localStorage.getItem('fashion_user');
};
