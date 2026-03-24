import './style.css';
import { Storage } from './utils/storage.js';
import { initRouter } from './router.js';
import { AuthService, DealService } from './utils/firebase.js';
import { initialDeals } from './data/deals.js';

// Global styles and initial state
document.addEventListener('DOMContentLoaded', () => {
    let routerInitialized = false;
    let firstSync = true;

    // 1. Auth Listener — Start router after auth resolves
    AuthService.onAuthChange((user) => {
        if (!routerInitialized) {
            routerInitialized = true;
            initRouter();
        }
        if (user) {
            Storage.syncWithCloud();
        }
    });

    // 2. Real-time Deal Sync
    DealService.listenToDeals(async (cloudDeals) => {
        try {
            if (cloudDeals && cloudDeals.length > 0) {
                // Cloud has deals — use them
                localStorage.setItem('fashion_deals', JSON.stringify(cloudDeals));
            }
            firstSync = false;

            // Re-render current page
            if (routerInitialized) {
                window.dispatchEvent(new CustomEvent('deals-updated'));
            }
        } catch (e) {
            console.error("Deal sync error:", e);
        }
    });

    // 3. Global Mobile Protection: Block Context Menu (Anti-Save)
    // We only block it on mobile screens (< 768px) to respect desktop users
    window.addEventListener('contextmenu', (e) => {
        if (window.innerWidth < 768) {
            // Specifically allow context menu for input/textarea if needed
            const tag = e.target.tagName.toLowerCase();
            const isInput = tag === 'input' || tag === 'textarea';
            // Also allow on product names if they need the native copy menu
            const isProductName = e.target.closest('.product-name');
            
            if (!isInput && !isProductName) {
                e.preventDefault();
                return false;
            }
        }
    }, { capture: true });
});

// Global Error Boundary
window.onerror = (msg, url, lineNo, columnNo, error) => {
    console.error('Global Error:', msg, error);
    if (msg.includes('import') || msg.includes('fetch')) {
        // Force refresh on asset failures (common on Vercel redeploys)
        window.location.reload();
    }
    return false;
};
