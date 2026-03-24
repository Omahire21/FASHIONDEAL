import { AuthService } from '../utils/firebase.js';

export const template = () => {
    const isReturning = localStorage.getItem('fashion_has_visited') === 'true';
    const ctaText = isReturning ? 'Sign In' : 'Get Started';

    return `
    <div class="min-h-screen flex items-center justify-center relative overflow-hidden font-['Outfit',_sans-serif] bg-gray-100">
        <!-- Background Layer -->
        <div class="absolute inset-0 z-0 bg-gray-900">
            <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2000&q=100" 
                 class="w-full h-full object-cover opacity-90 animate-kenburns"
                 style="object-position: 50% 20%;"
                 referrerpolicy="no-referrer"
                 onerror="this.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=2000&q=70'">
            <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20"></div>
        </div>

        <!-- Glass Container -->
        <div class="relative z-10 w-full max-w-[460px] mx-4">
            <div class="bg-white/10 backdrop-blur-[40px] border border-white/20 rounded-[3.5rem] p-10 md:p-14 shadow-[0_50px_100px_rgba(0,0,0,0.6)] text-center">
                
                <!-- Logo area -->
                <div class="mb-10 flex flex-col items-center">
                    <div class="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(255,77,125,0.5)] cursor-pointer">
                        <span class="text-white font-[1000] text-3xl italic">F</span>
                    </div>
                </div>

                <!-- Main Branding Headline -->
                <div class="mb-12 space-y-4">
                    <h1 class="text-4xl md:text-5xl font-[1000] text-white uppercase tracking-tighter leading-none italic">
                        Fashion <span class="text-transparent bg-clip-text bg-gradient-to-r from-accent to-rose-300">Deal.</span>
                    </h1>
                    <p class="text-gray-300 text-[10px] font-bold uppercase tracking-[0.25em] max-w-[280px] mx-auto leading-relaxed">
                        CURATED EXCLUSIVELY FOR YOU
                    </p>
                </div>

                <!-- Auth Action -->
                <div class="space-y-10">
                    <button id="google-login" class="w-full h-18 py-5 bg-white hover:bg-gray-100 flex items-center justify-center gap-4 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-500 hover:-translate-y-1 active:scale-95 group overflow-hidden relative">
                        <div class="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        <svg class="w-6 h-6 relative z-10" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                        <span class="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em] relative z-10">LOG IN WITH GOOGLE</span>
                    </button>

                    <!-- Compelling Exclusive Benefits -->
                    <div class="grid grid-cols-2 gap-4 pt-10 border-t border-white/20">
                        <div class="text-center group/item cursor-default">
                            <p class="text-white text-3xl font-black leading-none italic group-hover:text-accent transition-colors">95%+</p>
                            <p class="text-[8px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2 group-hover:text-white transition-colors">FLASH DROPS</p>
                        </div>
                        <div class="text-center border-l border-white/20 group/item cursor-default pl-4">
                            <div class="flex items-center justify-center gap-1.5 mb-1 text-white">
                                <p class="text-3xl font-black leading-none italic group-hover:text-accent transition-colors">PRIVATE</p>
                                <span class="text-base animate-pulse">🔒</span>
                            </div>
                            <p class="text-[8px] text-accent font-black uppercase tracking-[0.25em] group-hover:text-white transition-colors">SECRET VAULT</p>
                        </div>
                    </div>
                </div>

                <p class="text-[8px] text-white/30 font-bold uppercase tracking-[0.2em] mt-10 italic">
                    Because you deserve the absolute best.
                </p>
            </div>
        </div>

        <style>
            }
        </style>
    </div>
    `;
};

export const init = () => {
    document.getElementById('google-login')?.addEventListener('click', async () => {
        try {
            await AuthService.loginWithGoogle();
            window.location.href = '/';
        } catch (error) {
            console.error('Logout Error:', error);
            alert('Something went wrong. Please try again.');
        }
    });
};
