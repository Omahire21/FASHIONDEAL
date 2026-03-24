import { categories, initialDeals } from '../data/deals.js';
import { Storage } from '../utils/storage.js';
import { DealCard } from '../components/DealCard.js';
import { BackButton } from '../components/BackButton.js';
import { AuthService } from '../utils/firebase.js';

let filters = { search: '', category: '', minDiscount: 0, maxPrice: 10000, sort: 'newest' };

export const template = () => {
    const params = new URLSearchParams(window.location.search);
    const urlSearch = params.get('search') || '';
    const backUrl = '/';

    return `
    ${BackButton(backUrl)}
    <div class="container mx-auto px-4 md:px-12 py-4 md:py-8 min-h-screen">
        <div class="flex flex-col lg:flex-row gap-8 lg:gap-12">
            <!-- Sidebar Container (Responsive: Nav-Bar on Mobile, Sidebar on Desktop) -->
            <aside id="filter-sidebar" class="w-full lg:w-72 flex-shrink-0 hidden sticky lg:top-24 top-[60px] z-40">
                <!-- Mobile Navbar Toggle Bar (5-Column Grid, No scroll) -->
                <div class="lg:hidden grid grid-cols-5 gap-1.5 p-2 bg-white/95 backdrop-blur-md border-b border-gray-100 mb-4 sticky top-[60px] z-50">
                    <button id="search-trigger" class="mobile-filter-trigger flex flex-col items-center justify-center p-2 bg-gray-50 rounded-xl transition-all active:scale-95 border border-gray-100" data-target="search-block">
                        <span class="text-xs mb-0.5">🔍</span>
                        <span class="text-[7.5px] font-[1000] uppercase tracking-tighter text-gray-400">Search</span>
                    </button>
                    <button id="price-trigger" class="mobile-filter-trigger flex flex-col items-center justify-center p-2 bg-gray-50 rounded-xl transition-all active:scale-95 border border-gray-100" data-target="price-block">
                        <span class="text-xs mb-0.5">💰</span>
                        <span class="text-[7.5px] font-[1000] uppercase tracking-tighter text-gray-400">Budget</span>
                    </button>
                    <button id="discount-trigger" class="mobile-filter-trigger flex flex-col items-center justify-center p-2 bg-gray-50 rounded-xl transition-all active:scale-95 border border-gray-100" data-target="discount-block">
                        <span class="text-xs mb-0.5">🎁</span>
                        <span class="text-[7.5px] font-[1000] uppercase tracking-tighter text-gray-400">Discount</span>
                    </button>
                    <button id="sort-trigger" class="mobile-filter-trigger flex flex-col items-center justify-center p-2 bg-gray-50 rounded-xl transition-all active:scale-95 border border-gray-100" data-target="sort-block">
                        <span class="text-xs mb-0.5">⚡</span>
                        <span class="text-[7.5px] font-[1000] uppercase tracking-tighter text-gray-400">Sort</span>
                    </button>
                    <button id="mobile-clear-filters" class="flex flex-col items-center justify-center p-2 bg-gray-50 rounded-xl transition-all active:scale-95 border border-gray-100">
                        <svg class="w-4 h-4 mb-0.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                        <span class="text-[7.5px] font-[1000] uppercase tracking-tighter text-gray-400">Reset</span>
                    </button>
                </div>

                <div class="lg:space-y-8 relative">
                    <!-- Search Block -->
                    <div id="search-block" class="filter-block lg:block hidden absolute lg:relative top-full left-0 right-0 bg-white p-3 lg:p-0 rounded-b-2xl shadow-xl lg:shadow-none border lg:border-none border-gray-100 z-50">
                        <div class="relative">
                            <input type="text" id="search-input" placeholder="Search..." 
                                class="w-full pl-10 pr-4 py-3 bg-gray-50 border-2 border-transparent rounded-xl focus:bg-white focus:border-accent outline-none transition-all font-bold text-xs shadow-sm"
                                value="${urlSearch}">
                            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                    </div>

                    <!-- Price Range Block -->
                    <div id="price-block" class="filter-block lg:block hidden absolute lg:relative top-full left-0 right-0 bg-white p-4 lg:p-0 rounded-b-2xl shadow-xl lg:shadow-none border lg:border-none border-gray-100 z-50">
                        <div class="space-y-3">
                            <h3 class="lg:block hidden text-xs font-black uppercase tracking-[0.2em] italic mb-4">Max Budget</h3>
                            <div class="grid grid-cols-2 gap-2">
                                ${[1000, 3000, 5000, 10000].map(val => `
                                    <button class="price-preset-btn py-2.5 rounded-lg border border-gray-100 bg-gray-50 text-[9px] font-black uppercase tracking-widest hover:border-accent hover:text-accent transition-all" data-value="${val}">
                                        Under ₹${val/1000}K
                                    </button>
                                `).join('')}
                            </div>
                            <div class="pt-2">
                                <input type="range" id="price-slider" min="0" max="10000" step="100" value="10000" class="w-full accent-accent">
                                <div class="flex justify-between mt-2 text-[8px] font-black text-gray-400 uppercase tracking-widest italic">
                                    <span>₹0</span>
                                    <span id="price-value" class="text-accent">₹10000</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Discount Filter Block -->
                    <div id="discount-block" class="filter-block lg:block hidden absolute lg:relative top-full left-0 right-0 bg-white p-4 lg:p-0 rounded-b-2xl shadow-xl lg:shadow-none border lg:border-none border-gray-100 z-50">
                        <div class="grid grid-cols-2 gap-2">
                            ${[30, 50, 70, 80].map(val => `
                                <button data-value="${val}" class="filter-discount py-2.5 rounded-lg border border-gray-100 bg-gray-50 text-[9px] font-black uppercase tracking-widest hover:border-accent hover:text-accent transition-all">
                                    ${val}%+ Off
                                </button>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Sort Block -->
                    <div id="sort-block" class="filter-block lg:block hidden absolute lg:relative top-full left-0 right-0 bg-white p-4 lg:p-0 rounded-b-2xl shadow-xl lg:shadow-none border lg:border-none border-gray-100 z-50">
                        <div class="grid grid-cols-1 gap-1">
                            <button class="sort-preset-btn py-3 px-4 rounded-lg bg-gray-50 text-[9px] font-black uppercase tracking-widest text-left hover:text-accent transition-all" data-value="newest">Newest First</button>
                            <button class="sort-preset-btn py-3 px-4 rounded-lg bg-gray-50 text-[9px] font-black uppercase tracking-widest text-left hover:text-accent transition-all" data-value="discount">Biggest Savings</button>
                            <button class="sort-preset-btn py-3 px-4 rounded-lg bg-gray-50 text-[9px] font-black uppercase tracking-widest text-left hover:text-accent transition-all" data-value="low-high">Price: Low to High</button>
                            <button class="sort-preset-btn py-3 px-4 rounded-lg bg-gray-50 text-[9px] font-black uppercase tracking-widest text-left hover:text-accent transition-all" data-value="high-low">Price: High to Low</button>
                        </div>
                        <select id="sort-order" class="hidden lg:block w-full bg-white border-2 border-white rounded-xl py-3 px-4 text-[10px] font-black uppercase tracking-widest outline-none focus:border-accent shadow-sm mt-4">
                            <option value="newest">Newest First</option>
                            <option value="discount">Biggest Savings</option>
                            <option value="low-high">Price: Low to High</option>
                            <option value="high-low">Price: High to Low</option>
                        </select>
                    </div>

                    <button id="clear-filters" class="lg:flex hidden w-full py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-accent transition-colors items-center justify-center gap-2 group">
                       <svg class="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                       Reset All Filters
                    </button>
                </div>
            </aside>

            <section class="flex-grow">
                <div id="page-header" class="mb-12"></div>
                <div id="deals-grid"></div>
                <div id="empty-state" class="hidden py-40 flex flex-col items-center text-center">
                    <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                        <svg class="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <h3 class="text-xl font-black text-gray-400 uppercase tracking-widest">No matching items found</h3>
                    <p class="text-[10px] text-gray-400 mt-2 uppercase tracking-wide">Try exploring a different category</p>
                </div>
            </section>
        </div>
    </div>
    `;
};

export const init = () => {
    Storage.ensureLatestData(initialDeals);
    
    // Core URL State Synchronization
    const params = new URLSearchParams(window.location.search);
    filters.category = params.get('category') || '';
    filters.search = (params.get('search') || '').toLowerCase();
    
    // Trigger initial render
    applyFilters();

    // Listeners for UI
    const searchInput = document.getElementById('search-input');
    const priceSlider = document.getElementById('price-slider');
    const priceValue = document.getElementById('price-value');
    
    searchInput?.addEventListener('input', (e) => { 
        filters.search = e.target.value.toLowerCase(); 
        applyFilters(); 
    });

    priceSlider?.addEventListener('input', (e) => {
        filters.maxPrice = parseInt(e.target.value);
        if (priceValue) priceValue.textContent = `₹${filters.maxPrice}`;
        applyFilters();
    });

    // Mobile Preset Price Listeners
    document.querySelectorAll('.price-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = parseInt(btn.dataset.value);
            filters.maxPrice = val;
            if (priceSlider) priceSlider.value = val;
            if (priceValue) priceValue.textContent = `₹${val}`;
            applyFilters();
            
            // Auto close on mobile
            if (window.innerWidth < 1024) {
                setTimeout(() => {
                    document.querySelectorAll('.filter-block').forEach(b => b.classList.add('hidden'));
                }, 200);
            }
        });
    });

    // Mobile Preset Sort Listeners
    document.querySelectorAll('.sort-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = btn.dataset.value;
            filters.sort = val;
            const sortOrder = document.getElementById('sort-order');
            if (sortOrder) sortOrder.value = val;
            applyFilters();

            // Auto close on mobile
            if (window.innerWidth < 1024) {
                setTimeout(() => {
                    document.querySelectorAll('.filter-block').forEach(b => b.classList.add('hidden'));
                }, 200);
            }
        });
    });

    // Discount Filter Click Listener
    document.querySelectorAll('.filter-discount').forEach(btn => {
        btn.addEventListener('click', () => {
            const val = parseInt(btn.dataset.value);
            filters.minDiscount = filters.minDiscount === val ? 0 : val;
            applyFilters();

            // Auto close on mobile
            if (window.innerWidth < 1024) {
                setTimeout(() => {
                    document.querySelectorAll('.filter-block').forEach(b => b.classList.add('hidden'));
                }, 200);
            }
        });
    });

    document.getElementById('sort-order')?.addEventListener('change', (e) => { 
        filters.sort = e.target.value; 
        applyFilters(); 
    });

    document.getElementById('clear-filters')?.addEventListener('click', () => {
        // RESET only filters, keep category
        filters = { ...filters, search: '', minDiscount: 0, maxPrice: 10000, sort: 'newest' };
        if (searchInput) searchInput.value = '';
        if (priceSlider) priceSlider.value = 10000;
        if (priceValue) priceValue.textContent = '₹10000';
        applyFilters();
    });

    document.getElementById('mobile-clear-filters')?.addEventListener('click', () => {
        filters = { ...filters, search: '', minDiscount: 0, maxPrice: 10000, sort: 'newest' };
        if (searchInput) searchInput.value = '';
        if (priceSlider) priceSlider.value = 10000;
        if (priceValue) priceValue.textContent = '₹10000';
        
        // Clear UI button states
        document.querySelectorAll('.price-preset-btn, .sort-preset-btn, .filter-discount').forEach(btn => {
            btn.classList.remove('bg-accent', 'text-white', 'border-accent');
        });

        applyFilters();
    });

    // Mobile Filter Dropdown Logic
    document.querySelectorAll('.mobile-filter-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const targetId = btn.dataset.target;
            const target = document.getElementById(targetId);
            const isVisible = !target.classList.contains('hidden');

            // Hide all other blocks
            document.querySelectorAll('.filter-block').forEach(block => {
                if (window.innerWidth < 1024) block.classList.add('hidden');
            });

            // Toggle current
            if (!isVisible) {
                target.classList.remove('hidden');
            }
        });
    });

    // Close mobile dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth < 1024 && !e.target.closest('.filter-block') && !e.target.closest('.mobile-filter-trigger')) {
            document.querySelectorAll('.filter-block').forEach(block => block.classList.add('hidden'));
        }
    });

    window.addEventListener('deals-updated', () => { applyFilters(); });
};

function applyFilters() {
    const deals = Storage.getDeals();
    
    const parsePrice = (v) => Number(String(v || '').replace(/[^\d.]/g, '')) || 0;
    const getDisc = (d) => {
        if (d.discountPercentage) return parseInt(String(d.discountPercentage).replace('%','')) || 0;
        const old = parsePrice(d.originalPrice);
        const curr = parsePrice(d.discountedPrice);
        return old ? Math.round(((old - curr) / old) * 100) : 0;
    };

    const grid = document.getElementById('deals-grid');
    const header = document.getElementById('page-header');
    const empty = document.getElementById('empty-state');
    const sidebar = document.getElementById('filter-sidebar');

    if (!grid || !header || !sidebar) return;

    // Update Discount Button UI
    document.querySelectorAll('.filter-discount').forEach(btn => {
        const val = parseInt(btn.dataset.value);
        if (val === filters.minDiscount) {
            btn.className = "filter-discount py-2.5 rounded-lg border-2 border-accent bg-accent text-white text-[9px] font-black uppercase tracking-widest transition-all shadow-md";
        } else {
            btn.className = "filter-discount py-2.5 rounded-lg border border-gray-100 bg-gray-100 text-gray-900 text-[9px] font-black uppercase tracking-widest transition-all hover:border-gray-300";
        }
    });

    // Update Price Preset UI
    document.querySelectorAll('.price-preset-btn').forEach(btn => {
        const val = parseInt(btn.dataset.value);
        if (val === filters.maxPrice) {
            btn.className = "price-preset-btn py-2.5 rounded-lg border-2 border-accent bg-accent text-white text-[9px] font-black uppercase tracking-widest transition-all shadow-md";
        } else {
            btn.className = "price-preset-btn py-2.5 rounded-lg border border-gray-100 bg-gray-100 text-gray-900 text-[9px] font-black uppercase tracking-widest transition-all hover:border-gray-300";
        }
    });

    // Update Sort Preset UI
    document.querySelectorAll('.sort-preset-btn').forEach(btn => {
        const val = btn.dataset.value;
        if (val === filters.sort) {
            btn.className = "sort-preset-btn py-3 px-4 rounded-lg border-2 border-accent bg-accent text-white text-[9px] font-black uppercase tracking-widest text-left transition-all shadow-md";
        } else {
            btn.className = "sort-preset-btn py-3 px-4 rounded-lg border border-transparent bg-gray-50 text-gray-900 text-[9px] font-black uppercase tracking-widest text-left transition-all hover:text-accent";
        }
    });

    if (filters.category || (filters.search && filters.search !== '')) {
        sidebar.classList.remove('hidden');

        const filtered = deals.filter(deal => {
            let matchesSearch = true;
            if (filters.search) {
                if (filters.search.length < 2) {
                    matchesSearch = false; // Require 2 letters
                } else {
                    // Only match name or brand, NOT category
                    matchesSearch = deal.name.toLowerCase().includes(filters.search) || 
                                    (deal.brand && deal.brand.toLowerCase().includes(filters.search));
                }
            }
            const matchesCategory = !filters.category || deal.category === filters.category;
            const matchesDiscount = getDisc(deal) >= filters.minDiscount;
            const matchesPrice = parsePrice(deal.discountedPrice) <= filters.maxPrice;
            return matchesSearch && matchesCategory && matchesDiscount && matchesPrice;
        });

        switch (filters.sort) {
            case 'low-high': filtered.sort((a,b) => parsePrice(a.discountedPrice) - parsePrice(b.discountedPrice)); break;
            case 'high-low': filtered.sort((a,b) => parsePrice(b.discountedPrice) - parsePrice(a.discountedPrice)); break;
            case 'discount': filtered.sort((a,b) => getDisc(b) - getDisc(a)); break;
            default: filtered.sort((a,b) => b.id - a.id);
        }

        const catData = filters.category ? categories.find(c => c.name === filters.category) : null;
        header.innerHTML = `
            <div class="relative h-48 md:h-64 rounded-[2.5rem] overflow-hidden mb-12 group shadow-2xl">
                <img src="${catData?.image || 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800'}" 
                     class="w-full h-full object-cover animate-kenburns" referrerpolicy="no-referrer">
                <div class="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/40 to-transparent flex flex-col justify-center px-12">
                    <h1 class="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter italic leading-none">
                        ${filters.category || 'Results'} <span class="text-accent underline decoration-4 underline-offset-4 decoration-accent/10">Collection</span>
                    </h1>
                </div>
            </div>
        `;
        
        if (filtered.length === 0) {
            grid.innerHTML = '';
            empty?.classList.remove('hidden');
        } else {
            empty?.classList.add('hidden');
            grid.className = "grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-10 w-full";
            grid.innerHTML = filtered.map(DealCard).join('');
        }
    } else {
        // Default view: Discover Gallery
        sidebar.classList.add('hidden');
        header.innerHTML = `
            <div class="mb-8 md:mb-12">
                <h1 class="text-3xl md:text-5xl font-[1000] text-gray-900 uppercase tracking-tighter mb-2 italic">
                    DISCOVER <span class="text-accent underline decoration-4 underline-offset-[6px] decoration-gray-900">GALLERY</span>
                </h1>
                <p class="text-gray-400 text-[9px] font-black uppercase tracking-[0.34em]">Explore Curated Collections</p>
            </div>
        `;
        const categoryCards = categories.map(cat => {
            const catCount = deals.filter(d => d.category === cat.name).length;
            return `
                <a href="/categories.html?category=${encodeURIComponent(cat.name)}" class="relative aspect-[4/5] rounded-2xl md:rounded-[3rem] overflow-hidden group shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                    <img src="${cat.image}" class="w-full h-full object-cover animate-kenburns" referrerpolicy="no-referrer">
                    <div class="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/10 to-transparent flex flex-col justify-end p-3 md:p-10">
                        <span class="text-accent text-[7px] md:text-[10px] font-black uppercase tracking-widest mb-1 md:mb-2 shadow-sm">${catCount} Items</span>
                        <h3 class="text-xs md:text-3xl font-black text-white uppercase tracking-tighter leading-none italic">${cat.name}</h3>
                    </div>
                </a>
            `;
        }).join('');

        grid.innerHTML = categoryCards;
        grid.className = "grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8 w-full";
        empty?.classList.add('hidden');
    }
}
