import { Storage } from '../utils/storage.js';
import { DealCard } from '../components/DealCard.js';
import { SkeletonCard } from '../components/SkeletonCard.js';
import { initialDeals, categories } from '../data/deals.js';
import { getSafeImageUrl } from '../utils/imageUtils.js';
import { requireAuth } from '../utils/authGuard.js';

export const template = () => {
    let deals = Storage.getDeals();
    
    // Safety check: if storage is empty, fallback to initialDeals for instant render
    if (!deals || !Array.isArray(deals) || deals.length === 0) {
        deals = initialDeals;
        // Optionally seed it for next time
        setTimeout(() => Storage.saveDeals(initialDeals), 100);
    }

    const dotd = deals.find(d => d.dealOfTheDay) || deals[0] || initialDeals[0];
    const heroImg = getSafeImageUrl(dotd?.image || '', 1000);

    const categoriesHtml = (categories || []).map(cat => `
        <a href="/categories.html?category=${encodeURIComponent(cat.name)}" class="flex flex-col items-center group">
            <div class="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-[2rem] bg-white p-0.5 md:p-1 shadow-lg group-hover:shadow-accent/20 transition-all duration-500 overflow-hidden">
                <img src="${cat.image}" 
                     alt="${cat.name}" 
                      class="w-full h-full object-cover rounded-xl md:rounded-[1.8rem] animate-image-reveal" 
                      referrerpolicy="no-referrer"
                      onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&q=70';">
            </div>
            <span class="mt-2 md:mt-4 text-[8px] md:text-xs font-black uppercase tracking-widest md:tracking-[0.2em] text-gray-500 group-hover:text-accent transition-colors text-center leading-tight">${cat.name}</span>
        </a>
    `).join('');

    // Pre-calculate sections safely
    const safeDeals = Array.isArray(deals) ? deals : initialDeals;
    const trending = [...safeDeals].sort((a,b) => (b.clicks || 0) - (a.clicks || 0)).slice(0, 4);
    const mostSaved = [...safeDeals].sort((a,b) => (b.popularity || 0) - (a.popularity || 0)).slice(0, 4);
    const under999 = [...safeDeals].filter(d => (d.discountedPrice || 0) < 1000).sort((a,b) => (b.discountPercentage || 0) - (a.discountPercentage || 0)).slice(0, 4);
    const stealDeals = [...safeDeals].filter(d => (d.discountPercentage || 0) >= 70).sort((a,b) => (b.discountPercentage || 0) - (a.discountPercentage || 0)).slice(0, 4);
    const latest = [...safeDeals].filter(d => d.isNew || d.new).slice(0, 8);

    return `
    <div class="container mx-auto px-4 md:px-12 pb-4 pt-0 md:pt-4 lg:pt-10">
        
        <!-- Trust / Verification Bar -->
        <div class="grid grid-cols-3 md:flex justify-between items-center bg-white/40 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2.5rem] p-3 md:p-8 mb-8 md:mb-16 gap-2 md:gap-12 border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.02)] animate-fade-up">
            <div class="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-4 group">
                <div class="w-8 h-8 md:w-12 md:h-12 bg-[#00D094]/10 rounded-xl md:rounded-2xl flex items-center justify-center text-[#00D094] group-hover:bg-[#00D094] group-hover:text-white transition-all duration-500 shadow-sm flex-shrink-0">
                    <svg class="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <div class="flex flex-col min-w-0">
                    <p class="text-[7px] md:text-sm font-black uppercase tracking-widest text-gray-900 leading-tight truncate">Verified</p>
                    <p class="hidden md:block text-[8px] md:text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Manually Checked</p>
                </div>
            </div>
            
            <div class="hidden md:block w-px h-10 bg-gray-100"></div>

            <div class="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-4 group">
                <div class="w-8 h-8 md:w-12 md:h-12 bg-accent/10 rounded-xl md:rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-sm flex-shrink-0">
                    <svg class="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div class="flex flex-col min-w-0">
                    <p class="text-[7px] md:text-sm font-black uppercase tracking-widest text-gray-900 leading-tight truncate">Updated</p>
                    <p class="hidden md:block text-[8px] md:text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Fresh Everyday</p>
                </div>
            </div>

            <div class="hidden md:block w-px h-10 bg-gray-100"></div>

            <div class="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-2 md:gap-4 group">
                <div class="w-8 h-8 md:w-12 md:h-12 bg-[#4F46E5]/10 rounded-xl md:rounded-2xl flex items-center justify-center text-[#4F46E5] group-hover:bg-[#4F46E5] group-hover:text-white transition-all duration-500 shadow-sm flex-shrink-0">
                    <svg class="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                </div>
                <div class="flex flex-col min-w-0">
                    <p class="text-[7px] md:text-sm font-black uppercase tracking-widest text-gray-900 leading-tight truncate">Best Price</p>
                    <p class="hidden md:block text-[8px] md:text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Price Guarantee</p>
                </div>
            </div>
        </div>

        <!-- Hero / Deal of the Day -->
        <section id="hero-section" class="mb-12 md:mb-16 -mx-[12px] md:mx-0 p-0 rounded-[3rem]">
            ${dotd ? `
                <div class="hero-card bg-white rounded-2xl md:rounded-[2.5rem] border border-gray-100 flex flex-row items-stretch min-h-[290px] sm:min-h-[400px] lg:h-[520px] overflow-hidden group cursor-pointer transition-all duration-700">                    
                    <div class="w-[48%] p-4 sm:p-8 md:p-14 flex flex-col justify-center bg-white relative z-10 pr-4 md:pr-2 transform-gpu">
                        <div class="mb-3 md:mb-6 animate-fade-up" style="animation-delay:0.4s">
                            <span class="bg-[#FF4D7D] text-white py-1 md:py-1.5 px-3 md:px-4 rounded-md md:rounded-lg text-[8px] md:text-[10px] font-black uppercase tracking-widest shadow-xl">
                                Deal of the Day
                            </span>
                        </div>
                        <h1 class="text-[2.1rem] sm:text-5xl md:text-7xl font-[1000] text-gray-900 leading-[0.75] md:leading-[0.85] mb-4 md:mb-6 tracking-[calc(-0.1em)] uppercase animate-fade-up" style="animation-delay:0.6s">
                            WOMEN'S <br> 
                            <span class="text-accent">STYLE</span> <br> 
                            SALE.
                        </h1>
                        <p class="text-gray-400 text-[8px] sm:text-sm md:text-base font-bold mb-5 md:mb-10 max-w-md leading-tight md:leading-relaxed uppercase tracking-tighter animate-fade-up" style="animation-delay:0.8s">
                            Exclusive designer wear curated for the modern woman. Up to 80% off.
                        </p>
                        
                        <div class="flex items-center gap-4 md:gap-10 animate-fade-up" style="animation-delay:1s">
                            <div class="flex flex-col">
                                <span class="text-[9px] md:text-xl font-bold text-gray-200 line-through md:mb-1">₹${dotd.originalPrice}</span>
                                <span class="text-2xl md:text-6xl font-[1000] text-accent tracking-tighter">₹${dotd.discountedPrice}</span>
                            </div>
                            <a href="${dotd.url || '#'}" target="_blank" rel="noopener noreferrer" class="bg-gray-900 text-white px-4 md:px-10 py-2.5 md:py-5 rounded-lg md:rounded-2xl font-black text-[8px] md:text-xs uppercase tracking-widest md:tracking-[0.2em] shadow-2xl hover:bg-gray-800 active:bg-gray-700 transition-all duration-500 group-hover:scale-105 active:scale-95 flex items-center justify-center">
                                Claim Deal
                            </a>
                        </div>
                    </div>
                    <!-- Hero Image Area -->
                    <div class="${dotd?.name?.includes('ANNI DESIGNER') ? 'w-[52%] pt-0 px-0 pb-0' : 'w-[50%] pt-2 md:pt-6 px-0 md:px-6'} relative bg-white/20 overflow-hidden flex items-end justify-center">
                        <img 
                            src="${heroImg}" 
                            alt="${dotd.name}" 
                            class="w-full h-full ${dotd?.name?.includes('ANNI DESIGNER') ? 'object-cover md:object-contain' : 'object-contain'} origin-bottom opacity-0 animate-kenburns" 
                            style="image-rendering: high-quality;" 
                            referrerpolicy="no-referrer" 
                            onload="this.style.opacity='1'"
                            onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1445205170230-053b830c6050?w=800&q=80'; this.style.opacity='1';"
                        >
                        <div class="absolute inset-0 bg-gradient-to-l from-transparent to-white/5 pointer-events-none"></div>
                    </div>
                </div>
            ` : ''}
        </section>

        <!-- Most Saved / Wishlisted Highlights -->
        <section class="mb-12 reveal -mx-4 md:mx-0 bg-white/30 backdrop-blur-xl p-4 md:p-10 rounded-[2.5rem] border border-white/50 shadow-2xl">
            <div class="flex items-center justify-between mb-8">
                <div class="flex items-center gap-4">
                    <div class="h-10 w-10 bg-accent/20 rounded-full flex items-center justify-center">
                        <svg class="w-6 h-6 text-accent animate-heart-beat fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    </div>
                    <h2 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">Most Saved Deals</h2>
                </div>
            </div>
            <div id="most-saved" class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-8">
                ${mostSaved.map(DealCard).join('')}
            </div>
        </section>

        <!-- Categories (Grid) -->
        <section class="mb-12 reveal -mx-[12px] md:mx-0">
            <div class="flex items-center gap-4 mb-8 px-[12px] md:px-0">
                <div class="h-8 w-1.5 bg-accent rounded-full"></div>
                <h2 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">Shop Categories</h2>
            </div>
            <div id="categories-container" class="grid grid-cols-3 md:flex gap-3 md:gap-4 md:overflow-x-auto pb-6 px-[12px] md:px-0 hide-scrollbar scroll-smooth">
                ${categoriesHtml}
            </div>
        </section>

        <!-- Best Under 999 -->
        <section class="mb-12 reveal -mx-[12px] md:mx-0">
            <div class="flex items-center justify-between mb-8 px-[12px] md:px-0">
                <div class="flex items-center gap-2 md:gap-4 flex-wrap">
                    <div class="flex items-center gap-2 md:gap-4">
                        <div class="h-6 md:h-8 w-1 md:w-1.5 bg-green-500 rounded-full"></div>
                        <h2 class="text-xl md:text-3xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-gray-900 decoration-1 underline-offset-[8px]">Best Deals Under</h2>
                    </div>
                    <span class="bg-gray-900 text-white text-[10px] md:text-[12px] font-black px-3 md:px-4 py-1 rounded-full uppercase italic tracking-widest">₹999</span>
                </div>
                <a href="/categories.html?search=999" class="text-xs font-black text-accent uppercase tracking-widest hover:underline">Explore All</a>
            </div>
            <div id="under-999-deals" class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-8 px-[12px] md:px-0">
                ${under999.map(DealCard).join('')}
            </div>
        </section>

        <!-- Steal Deals (70%+ Off) -->
        <section class="mb-12 reveal -mx-[12px] md:mx-0 bg-accent/5 p-4 md:p-10 rounded-[2.5rem] border border-accent/10">
            <div class="flex items-center justify-between mb-8 px-[12px] md:px-0">
                <div class="flex items-center gap-4">
                    <div class="h-8 w-1.5 bg-orange-500 rounded-full"></div>
                    <h2 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">🔥 Steal Deals</h2>
                    <span class="bg-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-wider animate-bounce">70%+ OFF</span>
                </div>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-8 px-[12px] md:px-0">
                ${stealDeals.map(DealCard).join('')}
            </div>
        </section>

        <!-- Trending Now -->
        <section class="mb-12 reveal -mx-[12px] md:mx-0">
            <div class="flex items-center justify-between mb-8 px-[12px] md:px-0">
                <div class="flex items-center gap-4">
                    <div class="h-8 w-1.5 bg-purple-500 rounded-full"></div>
                    <h2 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">Trending Now</h2>
                </div>
                <a href="/categories.html" class="text-xs font-black text-accent uppercase tracking-widest hover:underline">See All</a>
            </div>
            <div id="trending-deals" class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-8 px-[12px] md:px-0">
                ${trending.map(DealCard).join('')}
            </div>
        </section>

        <!-- Latest Feed -->
        <section class="mb-12 reveal -mx-[12px] md:mx-0">
            <div class="flex items-center gap-4 mb-8 px-[12px] md:px-0">
                <div class="h-8 w-1.5 bg-gray-900 rounded-full"></div>
                <h2 class="text-2xl md:text-3xl font-black text-gray-900 tracking-tight uppercase">New Drops</h2>
            </div>
            <div id="latest-feed" class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-6 px-[12px] md:px-0">
                ${latest.map(DealCard).join('')}
            </div>
        </section>
    </div>
    `;
};

export const init = () => {
    Storage.ensureLatestData(initialDeals);

    // Use AbortController so old listener is removed before adding new one
    if (window._homeDealsController) {
        window._homeDealsController.abort();
    }
    window._homeDealsController = new AbortController();

    // Make the hero section clickable
    const heroBtn = document.querySelector('#hero-section .hero-card');
    if (heroBtn) {
        heroBtn.addEventListener('click', (e) => {
            // Already handled by link's own listener if link was clicked
            // BUT we want to PROTECT the link too!
            const isClaimBtn = e.target.closest('a');
            
            if (!requireAuth()) {
                e.preventDefault();
                e.stopPropagation();
                return;
            }

            if (isClaimBtn) return; // Let it follow the link if auth is OK
            
            const deals = Storage.getDeals();
            const dotd = deals.find(d => d.dealOfTheDay) || deals[0];
            if (dotd) {
                Storage.trackClick(dotd.id);
                import('../router.js').then(m => m.navigate(`/product.html?id=${dotd.id}`));
            }
        });
    }

    // Listen for real-time deals update -- don't rewrite OR refresh the whole homepage 
    // simply let the DealCard + Navbar handle their own UI state updates locally.
    window.addEventListener('deals-updated', async () => {
        // No full innerHTML rewrite here anymore to prevent image flickering/stuttering on scroll.
    }, { signal: window._homeDealsController.signal });
};
