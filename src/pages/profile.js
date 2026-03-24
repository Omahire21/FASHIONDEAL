import { BackButton } from '../components/BackButton.js';
import { AuthService } from '../utils/firebase.js';
import { Storage } from '../utils/storage.js';
import { DealCard } from '../components/DealCard.js';

export const template = () => {
    const user = JSON.parse(localStorage.getItem('fashion_user')) || { displayName: 'Fashionista', email: 'love@fashion.com', memberSince: new Date().toISOString() };
    
    // Format memberSince correctly (e.g., February 2025)
    const date = new Date(user.memberSince || new Date());
    const memberSinceStr = date.toLocaleString('default', { month: 'long', year: 'numeric' });

    // Get wishlisted deals
    const wishlistIds = Storage.getWishlist();
    const deals = Storage.getDeals();
    const wishlistedDeals = deals.filter(d => wishlistIds.includes(String(d.id)));

    return `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-8 pt-4 md:py-12 bg-white">
        <div class="max-w-2xl mx-auto">
            <div class="bg-white rounded-[3rem] p-8 md:p-14 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] relative overflow-hidden border border-gray-50">
                <!-- Decorative background -->
                <div class="absolute -top-20 -right-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl"></div>
                <div class="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>

                <div class="relative flex flex-col items-center text-center">
                    <div class="w-24 h-24 md:w-32 md:h-32 rounded-[2.5rem] bg-gradient-to-br from-accent to-purple-500 p-1 mb-6 shadow-2xl">
                        <div class="w-full h-full rounded-[2.3rem] overflow-hidden bg-white">
                            <img src="${user.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user.displayName}" class="w-full h-full object-cover" referrerpolicy="no-referrer">
                        </div>
                    </div>

                    <h1 class="text-3xl md:text-5xl font-[1000] text-gray-900 uppercase tracking-tighter mb-2 italic">
                        ${user.displayName}
                    </h1>
                    <p class="text-gray-400 text-xs font-black uppercase tracking-[0.2em] mb-10">${user.email}</p>

                    <div class="w-full grid grid-cols-2 gap-4 mb-10">
                        <div class="p-8 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col items-center">
                            <span class="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Member Since</span>
                            <span class="text-sm md:text-lg font-black text-gray-900 uppercase">${memberSinceStr}</span>
                        </div>
                        <div class="p-8 bg-gray-50 rounded-[2rem] border border-gray-100 flex flex-col items-center">
                            <span class="block text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">Account Level</span>
                            <span class="text-sm md:text-lg font-black text-accent uppercase italic">Premium</span>
                        </div>
                    </div>

                    ${user.uid?.startsWith('guest_') || user.email === 'guest@fashion.com' ? '' : `
                    <button id="profile-logout-btn" class="w-full py-6 bg-gray-900 text-white rounded-[1.8rem] font-black text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-accent hover:-translate-y-1 transition-all active:scale-95">
                        SIGN OUT
                    </button>
                    `}
                </div>

                <!-- Wishlist Section -->
                <div class="mt-16 w-full animate-fade-up" style="animation-delay: 0.1s">
                    <div class="flex items-center justify-between mb-8 w-full border-t border-gray-100 pt-10">
                        <div class="text-left">
                            <h2 class="text-3xl md:text-4xl font-[1000] text-gray-900 uppercase tracking-tighter italic leading-none">
                                MANAGE<br><span class="text-accent">WISHLIST</span>
                            </h2>
                        </div>
                        <a href="/wishlist.html" class="text-[9px] font-black text-gray-400 hover:text-accent uppercase tracking-widest transition-colors flex items-center gap-2">
                            VIEW ALL <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </a>
                    </div>
                    
                    ${wishlistedDeals.length > 0 ? `
                        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                            ${wishlistedDeals.slice(0, 4).map(DealCard).join('')}
                        </div>
                    ` : `
                        <div class="py-12 flex flex-col items-center text-center bg-gray-50 rounded-[2.5rem] mt-4">
                            <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                                <svg class="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                </svg>
                            </div>
                            <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">No items saved yet</p>
                            <a href="/categories.html" class="inline-flex px-8 py-3 bg-gray-900 text-white rounded-xl text-[9px] uppercase font-black tracking-[0.2em] shadow-lg hover:bg-accent transition-all active:scale-95">Explore Fashion</a>
                        </div>
                    `}
                </div>
            </div>
        </div>
    </div>
    `;
};

export const init = () => {
    document.getElementById('profile-logout-btn')?.addEventListener('click', async () => {
        await AuthService.logout();
        import('../router.js').then(m => m.navigate('/login'));
    });
};
