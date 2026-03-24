import { Storage } from '../utils/storage.js';
import { AuthService } from '../utils/firebase.js';

export const initNavbar = (activePage = 'home') => {
    const root = document.getElementById('nav-root');
    if (!root) return;

    const user = JSON.parse(localStorage.getItem('fashion_user'));
    const wishlistCount = user ? Storage.getWishlist().length : 0;

    root.innerHTML = `
        <nav class="glass-nav py-3 md:py-4 px-2 md:px-12 flex justify-between items-center fixed left-0 right-0 top-0 z-50">
            <!-- Left: Logo (Balanced Width) -->
            <div class="flex items-center gap-1.5 md:gap-4 shrink-0 w-10 md:w-auto">
                <a href="/" class="flex items-center gap-1.5 group">
                    <div class="w-7 h-7 md:w-10 md:h-10 bg-accent rounded-lg md:rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform shadow-lg">
                        <span class="text-white font-black text-base md:text-xl italic">F</span>
                    </div>
                    <div class="hidden md:flex flex-col">
                        <span class="text-base md:text-xl font-black tracking-tighter text-gray-900 uppercase leading-none">
                            Fashion<span class="text-accent">Deal</span>
                        </span>
                        <span class="text-[6px] md:text-[8px] font-black tracking-[0.3em] text-[#FF4D7D] uppercase mt-0.5">For Her.</span>
                    </div>
                </a>
            </div>
            
            <!-- Center: All Device Navigation (Maximized for Mobile Visibility) -->
            <div class="flex items-center gap-4 md:gap-10 mx-auto md:mx-0 overflow-x-auto no-scrollbar">
                <a href="/" class="text-[11px] md:text-sm font-black md:font-bold uppercase tracking-widest ${activePage === 'home' ? 'text-accent' : 'text-gray-500 hover:text-accent'} transition-colors whitespace-nowrap">Home</a>
                <a href="/categories.html" class="text-[11px] md:text-sm font-black md:font-bold uppercase tracking-widest ${activePage === 'categories' ? 'text-accent' : 'text-gray-500 hover:text-accent'} transition-colors whitespace-nowrap">Explore</a>
                <a href="/best-deals.html" class="flex items-center gap-1 text-[10px] md:text-[10px] font-black uppercase tracking-widest p-1.5 md:p-2 pl-2.5 pr-1 md:px-5 rounded-lg md:rounded-xl border border-accent/20 hover:border-accent hover:bg-accent hover:text-white transition-all duration-300 shadow-sm bg-white whitespace-nowrap">
                    Best Deals 🔥
                </a>
            </div>

            <!-- Right: Wishlist, Profile & More Menu (Balanced Width) -->
            <div class="flex items-center gap-1.5 md:gap-6 shrink-0 justify-end w-[85px] md:w-auto">
                <!-- Wishlist -->
                <a href="/wishlist.html" id="nav-wishlist-link" class="relative group">
                    <svg class="w-5 h-5 md:w-6 md:h-6 ${activePage === 'wishlist' ? 'text-accent fill-current' : 'text-gray-400 group-hover:text-accent'} transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                    ${wishlistCount > 0 ? `<span id="nav-wishlist-badge" class="absolute -top-1 -right-0.5 bg-accent text-white text-[7px] md:text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center border border-white leading-none">${wishlistCount}</span>` : ''}
                </a>

                <!-- User Profile -->
                ${user ? `
                    <div class="flex items-center gap-1.5 md:gap-4 pl-1.5 md:pl-4 border-l border-gray-100">
                        <a href="/profile" class="block w-6 h-6 md:w-8 md:h-8 rounded-full border border-gray-200 overflow-hidden hover:scale-110 hover:shadow-lg transition-all">
                            <img src="${user.photoURL || 'https://ui-avatars.com/api/?name=' + user.displayName}" class="w-full h-full object-cover" referrerpolicy="no-referrer">
                        </a>
                        <!-- Logout visible on scroll/mobile too as text link if enough space -->
                        <button id="logout-btn" class="hidden sm:block text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-accent transition-colors">Logout</button>
                    </div>
                ` : `
                    <a href="/login" class="text-[8px] md:text-[10px] font-black uppercase tracking-widest p-1.5 md:p-2 px-3 md:px-4 rounded-lg md:rounded-xl bg-accent text-white hover:shadow-lg transition-all">Login</a>
                `}

                <!-- About/Legal Toggle -->
                <button id="mobile-menu-btn" class="md:hidden p-0.5 text-gray-900 focus:outline-none">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>
            </div>
        </nav>

        <!-- Mobile Menu Overlay (SECONDARY INFO ONLY) -->
        <div id="mobile-menu" class="fixed inset-0 z-[100] bg-white translate-x-full transition-transform duration-500 ease-in-out md:hidden flex flex-col pt-24 px-8 overflow-y-auto pb-10">
            <button id="mobile-menu-close" class="absolute top-6 right-6 p-2 text-gray-900">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>

            <div class="grid grid-cols-1 gap-12">
                <div class="flex flex-col gap-4">
                    <span class="text-3xl font-[1000] uppercase tracking-tighter text-accent leading-none">Company Info</span>
                    <div class="flex flex-col gap-3 mt-2">
                        <a href="/about" class="text-base font-black uppercase tracking-widest text-gray-500 hover:text-accent transition-colors">About Us</a>
                        <a href="/contact" class="text-base font-black uppercase tracking-widest text-gray-500 hover:text-accent transition-colors">Contact Us</a>
                    </div>
                </div>

                <div class="flex flex-col gap-4">
                    <span class="text-3xl font-[1000] uppercase tracking-tighter text-accent leading-none">Legal</span>
                    <div class="flex flex-col gap-3 mt-2">
                        <a href="/privacy-policy" class="text-base font-black uppercase tracking-widest text-gray-500 hover:text-accent transition-colors">Privacy Policy</a>
                        <a href="/affiliate-disclosure" class="text-base font-black uppercase tracking-widest text-gray-500 hover:text-accent transition-colors">Affiliate Disclosure</a>
                        <a href="/terms-conditions" class="text-base font-black uppercase tracking-widest text-gray-500 hover:text-accent transition-colors">Terms & Conditions</a>
                    </div>
                </div>

                <div class="flex flex-col gap-4">
                    <span class="text-3xl font-[1000] uppercase tracking-tighter text-accent leading-none">Support</span>
                    <a href="mailto:supportfashiondealfinder@gmail.com" class="text-[10px] font-bold text-gray-400 break-all select-all hover:text-accent transition-colors mt-2">${'supportfashiondealfinder@gmail.com'}</a>
                </div>
                
                ${user ? `<button id="mobile-logout-btn-overlay" class="text-xl font-black text-gray-900 text-left uppercase tracking-tighter hover:text-accent transition-colors pt-8 border-t border-gray-100 flex items-center justify-between">Logout <span class="text-base">➜</span></button>` : ''}
            </div>
        </div>

        <div class="h-14 md:h-20"></div> <!-- Spacer -->
    `;

    // Elements
    const menu = document.getElementById('mobile-menu');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('mobile-menu-close');
    const logoutBtnOverlay = document.getElementById('mobile-logout-btn-overlay');
    const body = document.body;

    const toggleMenu = (show) => {
        if (!menu) return;
        if (show) {
            menu.classList.remove('translate-x-full');
            body.style.overflow = 'hidden';
        } else {
            menu.classList.add('translate-x-full');
            body.style.overflow = '';
        }
    };

    menuBtn?.addEventListener('click', () => toggleMenu(true));
    closeBtn?.addEventListener('click', () => toggleMenu(false));
    
    // Close on any link click
    menu?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    // Global Logout Function
    const handleLogout = async () => {
        await AuthService.logout();
        toggleMenu(false);
        import('../router.js').then(m => m.navigate('/login'));
    };

    document.getElementById('logout-btn')?.addEventListener('click', handleLogout);
    logoutBtnOverlay?.addEventListener('click', handleLogout);

    // Wishlist Listener
    if (!window.wishlistNavListenerAdded) {
        window.addEventListener('wishlist-updated', () => {
            const link = document.getElementById('nav-wishlist-link');
            if (!link) return;
            const count = Storage.getWishlist().length;
            const badge = document.getElementById('nav-wishlist-badge');
            
            if (count > 0) {
                if (badge) {
                    badge.textContent = count;
                } else {
                    link.insertAdjacentHTML('beforeend', `<span id="nav-wishlist-badge" class="absolute -top-1 -right-0.5 bg-accent text-white text-[7px] md:text-[9px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center border border-white leading-none">${count}</span>`);
                }
            } else if (badge) {
                badge.remove();
            }
        });
        window.wishlistNavListenerAdded = true;
    }
};
