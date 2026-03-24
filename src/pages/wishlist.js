import { Storage } from '../utils/storage.js';
import { initialDeals } from '../data/deals.js';
import { DealCard } from '../components/DealCard.js';
import { BackButton } from '../components/BackButton.js';

export const template = () => {
    const wishlistIds = Storage.getWishlist();
    const deals = Storage.getDeals();
    const wishlistedDeals = deals.filter(d => wishlistIds.includes(String(d.id)));

    return `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-6 pt-4 md:py-8">
        <div class="mb-6 md:mb-8">
            <h1 class="text-3xl md:text-4xl font-[1000] text-gray-900 leading-none tracking-tighter uppercase italic mb-4">
                MY <span class="text-accent underline underline-offset-8 decoration-4 decoration-black">WISHLIST</span>
            </h1>
            <p class="text-gray-400 text-[10px] md:text-xs font-black uppercase tracking-[0.3em]">Items you've saved for later</p>
        </div>

        ${wishlistedDeals.length > 0 ? `
            <div id="wishlist-grid" class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                ${wishlistedDeals.map(DealCard).join('')}
            </div>
        ` : `
            <div class="py-12 md:py-20 flex flex-col items-center text-center">
                <div class="w-16 h-16 md:w-24 md:h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8 shadow-inner">
                    <svg class="w-8 h-8 md:w-10 md:h-10 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                </div>
                <h3 class="text-xl font-black text-gray-300 uppercase tracking-widest mb-4">Your wishlist is empty</h3>
                <p class="text-[9px] text-gray-400 uppercase tracking-[0.2em] max-w-xs mb-10 leading-relaxed italic">Save your favorite fashion deals to access them quickly anytime.</p>
                <a href="/" class="px-12 py-5 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-2l hover:bg-accent transition-all active:scale-95">
                    Explore Arrivals
                </a>
            </div>
        `}
    </div>
    `;
};

export const init = () => {
    Storage.ensureLatestData(initialDeals);
    
    // Add listener for wishlist updates
    window.addEventListener('wishlist-updated', () => {
        const appContent = document.getElementById('app-content');
        if (appContent && window.location.pathname === '/wishlist.html') {
             appContent.innerHTML = template();
             init();
        }
    });

    // Re-run scroll reveal
    import('../router.js').then(m => m.initScrollReveal());
};
