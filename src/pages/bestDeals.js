import { initialDeals } from '../data/deals.js';
import { Storage } from '../utils/storage.js';
import { DealCard } from '../components/DealCard.js';
import { BackButton } from '../components/BackButton.js';

export const template = () => {
    return `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-4 md:py-8 min-h-screen font-['Outfit',_sans-serif] bg-white">
        <!-- Hero Section -->
        <div id="page-header" class="mb-6 md:mb-16 hidden md:block">
            <div class="relative h-64 md:h-96 rounded-[3.5rem] overflow-hidden group shadow-[0_50px_100px_-20px_rgba(255,100,150,0.2)]">
                <div class="absolute inset-0 bg-gray-950"></div>
                <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=100" 
                     class="absolute inset-0 w-full h-full object-cover opacity-85 animate-kenburns"
                     style="object-position: 50% 20%;">
                <div class="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-950/40 to-transparent flex flex-col justify-center px-10 md:px-24">
                    <div class="flex items-center gap-3 mb-4">
                        <div class="w-1.5 h-1.5 rounded-full bg-accent animate-ping"></div>
                        <span class="text-accent text-[11px] font-black uppercase tracking-[0.5em] opacity-100">Highly Recommended</span>
                    </div>
                    <h1 class="text-5xl md:text-[7rem] font-[1000] text-white uppercase tracking-[calc(-0.08em)] italic leading-[0.85] animate-fade-up">
                        BEST <br> 
                        <span class="text-transparent bg-clip-text bg-gradient-to-r from-accent to-rose-400 decoration-[10px] decoration-white/5 underline-offset-[20px]">SAVINGS.</span>
                    </h1>
                </div>
            </div>
        </div>

        <div id="deals-container" class="space-y-24">
            <!-- Sections will be injected here -->
        </div>

        <div id="empty-state" class="hidden py-40 flex flex-col items-center text-center">
            <div class="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <svg class="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <h3 class="text-xl font-black text-gray-400 uppercase tracking-widest">No major deals right now</h3>
            <p class="text-[10px] text-gray-400 mt-2 uppercase tracking-wide">Check back soon for new price drops</p>
        </div>
    </div>
    `;
};

export const init = () => {
    Storage.ensureLatestData(initialDeals);
    renderDeals();
    window.addEventListener('deals-updated', renderDeals);
};

function renderDeals() {
    const deals = Storage.getDeals();
    const container = document.getElementById('deals-container');
    const empty = document.getElementById('empty-state');
    
    if (!container) return;

    const parsePrice = (p) => Number(String(p).replace(/[^\d.]/g, '')) || 0;
    const getDisc = (d) => {
        if (d.discountPercentage) return parseInt(String(d.discountPercentage).replace('%','')) || 0;
        const old = parsePrice(d.originalPrice);
        const curr = parsePrice(d.discountedPrice);
        return old ? Math.round(((old - curr) / old) * 100) : 0;
    };

    const under999 = deals.filter(d => parsePrice(d.discountedPrice) < 1000).sort((a,b) => getDisc(b) - getDisc(a));
    const highDisc = deals.filter(d => getDisc(d) >= 50).sort((a,b) => getDisc(b) - getDisc(a));

    if (under999.length === 0 && highDisc.length === 0) {
        container.innerHTML = '';
        empty?.classList.remove('hidden');
        return;
    }

    empty?.classList.add('hidden');
    container.innerHTML = `
        <!-- Section 1 -->
        <div class="space-y-10">
            <div class="flex items-center gap-6 border-b border-gray-100 pb-10">
                <div class="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-[1.5rem] flex items-center justify-center text-white text-3xl font-black italic shadow-lg shadow-green-100">₹</div>
                <div>
                    <h2 class="text-4xl md:text-5xl font-[1000] text-gray-900 tracking-tighter uppercase italic leading-none">The ₹999 Boutique</h2>
                    <p class="text-[10px] text-gray-400 font-bold uppercase tracking-[0.25em] mt-3">Premium style, budget-friendly price</p>
                </div>
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
                ${under999.map(DealCard).join('')}
            </div>
        </div>

        <!-- Section 2 -->
        <div class="space-y-10">
            <div class="flex items-center gap-6 border-b border-gray-100 pb-10">
                <div class="w-16 h-16 bg-gradient-to-br from-accent to-rose-600 rounded-[1.5rem] flex items-center justify-center text-white text-3xl font-black italic shadow-lg shadow-accent/20">%</div>
                <div>
                    <h2 class="text-4xl md:text-5xl font-[1000] text-gray-900 tracking-tighter uppercase italic leading-none">The 50%+ Vault</h2>
                    <p class="text-[10px] text-gray-400 font-bold uppercase tracking-[0.25em] mt-3">Maximum savings on top-tier curation</p>
                </div>
            </div>
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
                ${highDisc.map(DealCard).join('')}
            </div>
        </div>
    `;
}
