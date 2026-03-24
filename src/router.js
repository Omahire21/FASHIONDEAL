import { Storage } from './utils/storage.js';

// Scroll-reveal observer
export const initScrollReveal = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Add a small delay for staggered entry effect
                setTimeout(() => {
                    entry.target.classList.add('visible');
                    // Optimization: Once animated, we don't need to track it anymore
                    observer.unobserve(entry.target);
                }, i * 100);
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px' // Start reveal slightly before it enters center view
    });
    
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
};

export const navigate = (url, push = true) => {
    const currentUrl = window.location.href;
    const targetUrl = new URL(url, window.location.origin).href;

    // Avoid re-rendering if navigating to the same URL
    if (currentUrl === targetUrl) return;

    if (push) history.pushState(null, '', url);
    handleRoute();
};

const routes = {
    '/': 'home',
    '/index.html': 'home',
    '/categories.html': 'categories',
    '/product.html': 'product',
    '/wishlist.html': 'wishlist',
    '/admin.html': 'admin',
    '/login': 'login',
    '/profile': 'profile',
    '/privacy-policy': 'privacy',
    '/affiliate-disclosure': 'affiliate',
    '/terms-conditions': 'terms',
    '/about': 'about',
    '/contact': 'contact',
    '/best-deals.html': 'bestDeals',
    '/deals': 'bestDeals',
    '/profile.html': 'profile',
    '/login.html': 'login'
};

const handleRoute = async () => {
    const path = window.location.pathname;
    let page = routes[path] || 'home';

    // Advanced Auth Guard: Define public and restricted access
    const user = JSON.parse(localStorage.getItem('fashion_user'));
    const publicPages = ['home', 'categories', 'product', 'privacy', 'affiliate', 'terms', 'about', 'contact', 'login', 'bestDeals'];
    const restrictedPages = ['profile', 'wishlist', 'admin'];
    
    const isLoginPage = page === 'login';

    if (!user && restrictedPages.includes(page)) {
        // Not logged in and on a restricted page -> Send to login
        window.history.replaceState(null, '', '/login');
        page = 'login';
    } else if (user && isLoginPage) {
        // Logged in but on login page -> Send to home
        window.history.replaceState(null, '', '/');
        page = 'home';
    }

    const appContent = document.getElementById('app-content');
    if (!appContent) return;

    try {
        // Re-render Navbar to update active state and profile picture
        const { initNavbar } = await import('./components/Navbar.js');
        initNavbar(page);

        // Fade out current content with exit animation
        appContent.classList.add('page-exit');
        await new Promise(r => setTimeout(r, 280));

        // Load and inject new page
        const module = await import(`./pages/${page}.js`);
        appContent.innerHTML = module.template();

        // Animate page in
        appContent.classList.remove('page-exit');
        appContent.classList.remove('page-enter');
        void appContent.offsetWidth; // Force reflow
        appContent.classList.add('page-enter');

        // Hide Nav and Footer
        const nav = document.getElementById('nav-root');
        const footer = document.getElementById('footer-root');
        if (nav) nav.style.display = page === 'login' ? 'none' : 'block';
        if (footer) footer.style.display = page === 'home' ? 'block' : 'none';

        // Run page logic
        if (module.init) module.init();

        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Init scroll-reveal
        initScrollReveal();
    } catch (error) {
        console.error('Routing error:', error);
        
        // Handle chunk loading failures (e.g. after a Vercel redeployment)
        if (error.message && (error.message.includes('fetch dynamically imported module') || error.message.includes('import'))) {
            window.location.reload();
            return;
        }

        appContent.innerHTML = `<div class="p-20 text-center"><h1>Error loading page</h1><button onclick="location.href='/'">Go Home</button></div>`;
    }
};

// Intercept all local links
window.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (link &&
        link.href.startsWith(window.location.origin) &&
        !link.hasAttribute('data-external') &&
        !link.href.includes('#')
    ) {
        e.preventDefault();
        navigate(link.href);
    }
});

// Handle back/forward buttons
window.addEventListener('popstate', handleRoute);

export const initRouter = () => {
    handleRoute();
};
