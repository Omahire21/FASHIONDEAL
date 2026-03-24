import { Storage } from '../utils/storage.js';
import { initialDeals } from '../data/deals.js';
import { DealCard } from '../components/DealCard.js';
import { BackButton } from '../components/BackButton.js';
import { getSafeImageUrl } from '../utils/imageUtils.js';

export const template = () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const deals = Storage.getDeals();
    
    // Safely find the deal with loose comparison for ID mismatch (String vs Number)
    const deal = deals.find(d => d.id.toString() == id);

    if (deals.length === 0) {
        return `
        ${BackButton('/categories.html')}
        <div class="container mx-auto px-4 md:px-12 py-8 pt-4 md:py-12 flex flex-col lg:flex-row gap-16">
            <div class="lg:w-1/2 aspect-square rounded-[2.5rem] shimmer"></div>
            <div class="lg:w-1/2 flex flex-col gap-6">
                <div class="w-1/3 h-8 shimmer rounded-xl"></div>
                <div class="w-full h-16 shimmer rounded-2xl"></div>
                <div class="w-1/2 h-20 shimmer rounded-2xl"></div>
                <div class="w-full h-32 shimmer rounded-2xl"></div>
            </div>
        </div>
        `;
    }

    if (!deal) {
        return `<div class="p-20 text-center"><h1>Product not found</h1><a href="/" class="text-accent font-black uppercase tracking-widest mt-4 inline-block">Go Home</a></div>`;
    }

    const displayImg = getSafeImageUrl(deal.image, 1000);
    const wishlist = Storage.getWishlist();
    const isWishlisted = wishlist.map(String).includes(String(deal.id));

    const relatedDeals = deals
        .filter(d => d.category === deal.category && d.id.toString() !== deal.id.toString())
        .slice(0, 4);

    return `
    ${BackButton()}
    <div class="container mx-auto px-4 md:px-12 py-8 pt-4 md:py-12">
        <div class="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
            <div class="w-full lg:w-[42%] flex justify-center">
                <div class="bg-white rounded-[2.5rem] p-4 sm:p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.08)] border border-gray-100/50 transition-all duration-500 hover:scale-[1.01] animate-fade-up w-full">
                    <div class="aspect-[3/4] w-full mx-auto relative rounded-[2.2rem] overflow-hidden bg-white mb-6 border border-gray-100 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] flex items-center justify-center group">
                        <img 
                            src="${displayImg}" 
                            alt="${deal.name}" 
                            class="w-full h-full object-contain transition-transform duration-1000 hover:scale-110"
                        >
                        <button class="absolute top-4 right-4 z-20 w-11 h-11 bg-white/90 rounded-full flex items-center justify-center shadow-lg wishlist-btn" data-id="${deal.id}">
                            <svg class="w-5 h-5 ${isWishlisted ? 'text-accent fill-current scale-110' : 'text-gray-400'}" viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </svg>
                        </button>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-[#FFF0F4] border border-[#FFE0E8] p-5 rounded-[2rem] flex flex-col shadow-sm">
                            <span class="text-[9px] font-black text-[#FF4D7D] uppercase tracking-widest block mb-1">Price Drop</span>
                            <span class="text-xl sm:text-2xl font-[1000] text-gray-900 tracking-tighter italic">₹${deal.originalPrice - deal.discountedPrice} Saved</span>
                        </div>
                        <div class="bg-[#F0F2FF] border border-[#E0E4FF] p-5 rounded-[2rem] flex flex-col shadow-sm">
                            <span class="text-[9px] font-black text-[#5C6BC0] uppercase tracking-widest block mb-1">Discount</span>
                            <span class="text-xl sm:text-2xl font-[1000] text-gray-900 tracking-tighter italic">${Math.round(((deal.originalPrice-deal.discountedPrice)/deal.originalPrice)*100)}% OFF</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="w-full lg:w-[58%]">
                <nav class="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8 opacity-60">
                    <a href="/" class="hover:text-accent transition-colors">Home</a>
                    <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <a href="/categories.html?category=${encodeURIComponent(deal.category)}" class="hover:text-accent transition-colors">${deal.category}</a>
                </nav>

                <h1 class="text-3xl md:text-5xl font-[1000] text-[#1A1F2C] tracking-tighter uppercase mb-6 animate-fade-up line-clamp-2">
                    ${deal.name}
                </h1>

                <div class="mb-10">
                    <div class="flex items-center gap-3 mb-2">
                        <span class="text-gray-500 text-[11px] font-black uppercase tracking-[0.2em] opacity-80">MRP</span>
                        <span class="text-gray-400 text-xl font-bold line-through">₹${deal.originalPrice}</span>
                    </div>
                    <span class="text-6xl md:text-8xl font-[1000] text-[#FF4D71] tracking-tighter italic block leading-[0.85]">₹${deal.discountedPrice}</span>
                </div>

                <a href="${deal.url || '#'}" target="_blank" class="w-full lg:max-w-md block bg-[#1A1F2C] text-white py-6 rounded-[1.2rem] font-black text-center uppercase tracking-[0.3em] shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-xs">
                    Claim This Deal
                </a>
            </div>
        </div>

        ${relatedDeals.length > 0 ? `
            <section class="mt-24">
                <div class="flex items-center gap-4 mb-12">
                    <div class="h-10 w-2 bg-accent rounded-full"></div>
                    <h2 class="text-3xl font-black text-gray-900 uppercase tracking-tighter italic">Recommended</h2>
                </div>
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    ${relatedDeals.map(DealCard).join('')}
                </div>
            </section>
        ` : ''}
    </div>
    `;
};

export const init = () => {
    Storage.ensureLatestData(initialDeals);
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) Storage.trackClick(id);
};
