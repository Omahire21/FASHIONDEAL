import { BackButton } from '../components/BackButton.js';

export const template = () => `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-10 md:py-20 flex flex-col items-center">
        <!-- Header Section -->
        <div class="mb-12 text-center">
            <h1 class="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tight relative inline-block">
                Get In <span class="text-accent text-red-600">Touch</span>
                <div class="absolute -bottom-2 left-0 w-full h-1 bg-red-600"></div>
            </h1>
        </div>
        
        <!-- Content Card -->
        <div class="w-full max-w-4xl bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-20 shadow-[0_20px_50px_rgba(0,0,0,0.04)] text-center flex flex-col items-center">
            <!-- Mail Icon -->
            <div class="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mb-8 border border-red-100">
                <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
            </div>

            <h2 class="text-2xl font-black text-gray-900 uppercase tracking-widest mb-4">Contact Email</h2>
            
            <a href="mailto:supportfashiondealfinder@gmail.com" class="text-2xl md:text-3xl lg:text-4xl font-black text-red-600 hover:opacity-80 transition-opacity break-all">
                supportfashiondealfinder@gmail.com
            </a>

            <div class="mt-8 text-gray-400 font-bold max-w-md">
                <p>Have a question? Found a broken link? Or just want to say hi? We usually respond within 24-48 hours.</p>
            </div>

            <div class="mt-16 pt-8 border-t border-gray-50 w-full max-w-sm">
                <p class="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Business Hours</p>
                <p class="text-sm font-black text-gray-900 uppercase tracking-tighter italic">Monday - Friday: 9:00 AM - 6:00 PM IST</p>
            </div>
        </div>
    </div>
`;

export const init = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
