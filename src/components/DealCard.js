import { Storage } from '../utils/storage.js';
import { showToast } from '../utils/notifications.js';
import { getSafeImageUrl } from '../utils/imageUtils.js';
import { requireAuth } from '../utils/authGuard.js';

export const DealCard = (deal) => {
    const wishlist = Storage.getWishlist();
    // Ensure ID comparison is type-safe by converting to string, as IDs from storage might be strings
    const isWishlisted = wishlist.map(String).includes(String(deal.id));
    
    const tagsHtml = deal.tags ? deal.tags.map(tag => `
        <span class="text-[7px] md:text-[9px] font-black px-1 md:px-2 py-0.5 rounded-sm bg-white/90 text-primary-dark shadow-sm uppercase tracking-tighter border border-gray-100/50">
            ${tag}
        </span>
    `).join('') : '';

    const displayImg = getSafeImageUrl(deal.image, 600);

    // Automatic Logic based on actual data
    const discount = Math.round(((deal.originalPrice - deal.discountedPrice) / deal.originalPrice) * 100) || 0;
    const isTrending = (deal.clicks || 0) > 15 || (deal.popularity || 0) > 4;
    const isElite = discount >= 75;
    const isPriceDrop = (deal.originalPrice - deal.discountedPrice) >= 1000 || discount >= 40;
    const isFlash = deal.new || deal.isNew || (deal.id % 7 === 0);
    
    const trendingBadge = isTrending ? `
        <div class="absolute bottom-2 left-2 z-10 flex items-center gap-1 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-md shadow-lg border border-orange-100 animate-pulse">
            <span class="text-[9px] font-black text-orange-600 uppercase tracking-tighter flex items-center gap-1">
                <span class="text-xs">🔥</span> Trending
            </span>
        </div>
    ` : '';

    const eliteBadge = isElite ? `
        <span class="bg-black text-white text-[7px] md:text-[9px] font-black px-1.5 md:px-2 py-0.5 md:py-1 rounded-sm md:rounded-md shadow-lg uppercase tracking-widest text-center border border-white/20">💎 <span class="hidden sm:inline">Elite Save</span><span class="sm:hidden">Elite</span></span>
    ` : '';

    const priceDropHtml = isPriceDrop ? `
        <div class="mb-2 flex items-center gap-1.5 transform hover:scale-105 transition-transform">
            <span class="text-[9px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-md border border-green-100 italic flex items-center gap-1.5 shadow-sm">
                <span class="relative flex h-2 w-2">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Price Dropped! ₹${deal.originalPrice} → ₹${deal.discountedPrice}
            </span>
        </div>
    ` : '';

    return `
        <div class="glass-card overflow-hidden group cursor-pointer relative flex flex-col h-full transform-gpu">
            <!-- Badges -->
            <div class="absolute top-2 left-2 md:top-3 md:left-3 z-10 flex flex-col gap-1 md:gap-1.5 max-w-[85%]">
                <span class="bg-gradient-to-br from-accent to-[#fb7185] text-white text-[8px] md:text-[10px] font-black px-2 md:px-3 py-0.5 md:py-1.5 rounded-sm md:rounded-lg shadow-xl uppercase tracking-tighter">
                    ${discount}% OFF
                </span>
                ${isFlash ? `<span class="bg-gray-900 text-white text-[7px] md:text-[9px] font-black px-1.5 md:px-2 py-0.5 md:py-1 rounded-sm md:rounded-md shadow-lg uppercase tracking-widest text-center flex items-center gap-0.5">⚡ <span class="hidden sm:inline">Flash Deal</span><span class="sm:hidden">Flash</span></span>` : ''}
                ${eliteBadge}
                ${tagsHtml}
            </div>

            <!-- Wishlist Button -->
            <button 
                class="absolute top-3 right-3 z-20 w-10 h-10 bg-white/90 hover:bg-white border border-white/50 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90 group/heart wishlist-btn" 
                data-id="${deal.id}"
            >
                <svg class="w-5 h-5 ${isWishlisted ? 'text-accent fill-current scale-110' : 'text-gray-400 group-hover/heart:text-accent'} transition-all duration-300" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
            </button>

            <!-- Image -->
            <div class="relative h-48 md:h-72 overflow-hidden bg-white">
                <img 
                    src="${displayImg}" 
                    alt="${deal.name}" 
                    style="image-rendering: high-quality;"
                    class="w-full h-full object-contain transition-transform duration-700 ease-in-out animate-image-reveal shadow-inner"
                    loading="lazy"
                    draggable="false"
                    referrerpolicy="no-referrer"
                    onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=70';"
                >
                <!-- Image Protection Overlay -->
                <div class="absolute inset-0 z-10 bg-transparent select-none cursor-pointer"></div>
                <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                ${trendingBadge}
            </div>

            <!-- Content -->
            <div class="p-3 md:p-5 flex-grow flex flex-col">
                <div class="flex justify-between items-start mb-1">
                    <h3 class="text-[9px] md:text-[10px] text-accent uppercase font-black tracking-widest">${deal.category}</h3>
                    ${deal.new ? '<span class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" title="New Deal"></span>' : ''}
                </div>
                <h2 class="text-base font-bold text-gray-800 leading-snug line-clamp-2 mb-2 product-name">
                    ${deal.name}
                </h2>
                
                ${priceDropHtml}
                
                <div class="mt-auto flex items-center justify-between gap-3">
                    <div class="flex flex-col min-w-0">
                        <span class="text-base md:text-xl font-black text-gray-900 tracking-tight truncate">₹${deal.discountedPrice}</span>
                        <span class="text-[10px] md:text-xs text-gray-400 line-through truncate">₹${deal.originalPrice}</span>
                    </div>
                    <a 
                        href="/product.html?id=${deal.id}" 
                        class="px-3 py-2 md:px-5 md:py-2.5 bg-gray-900 text-white text-[8px] md:text-[10px] font-black rounded-lg md:rounded-xl hover:shadow-xl active:scale-95 transition-all text-center uppercase tracking-wider md:tracking-widest view-deal-btn flex-shrink-0 whitespace-nowrap"
                        data-id="${deal.id}"
                    >
                        View Deal
                    </a>
                </div>
            </div>
        </div>
    `;
};

// Global listener for card interactions
document.addEventListener('click', (e) => {
    const wishlistBtn = e.target.closest('.wishlist-btn');
    if (wishlistBtn) {
        if (!requireAuth()) return; // Protection: Guest cannot add wishlist

        const id = wishlistBtn.dataset.id;
        const added = Storage.toggleWishlist(id);
        const svg = wishlistBtn.querySelector('svg');
        
        if (added) {
            svg.classList.add('text-accent', 'fill-current', 'scale-110', 'animate-heart-beat');
            svg.classList.remove('text-gray-400', 'group-hover/heart:text-accent');
            if (typeof showToast === 'function') showToast('Added to Wishlist');
        } else {
            svg.classList.remove('text-accent', 'fill-current', 'scale-110', 'animate-heart-beat');
            svg.classList.add('text-gray-400', 'group-hover/heart:text-accent');
            if (typeof showToast === 'function') showToast('Removed from Wishlist');
        }
    }

    const viewBtn = e.target.closest('.view-deal-btn');
    if (viewBtn) {
        if (!requireAuth()) return; // Protection: Guest cannot view details

        const id = viewBtn.dataset.id;
        Storage.trackClick(id);
    }

    // Entire card is clickable for easier navigation
    const card = e.target.closest('.glass-card');
    if (card && !e.target.closest('.wishlist-btn') && !e.target.closest('.view-deal-btn')) {
        const id = card.querySelector('.view-deal-btn')?.dataset.id;
        if (id) {
            if (!requireAuth()) return; // Protection: Guest cannot view details
            
            e.preventDefault();
            Storage.trackClick(id);
            import('../router.js').then(m => m.navigate(`/product.html?id=${id}`));
        }
    }
});
