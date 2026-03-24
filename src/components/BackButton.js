import { navigate } from '../router.js';

// Make navigate available globally for onclick handlers in templates
window.navigate = navigate;

export const BackButton = (targetUrl = null) => `
    <div class="container mx-auto px-6 md:px-12 pt-6 hidden md:block">
        <button onclick="${targetUrl ? `navigate('${targetUrl}')` : 'history.back()'}" class="inline-flex items-center gap-2 group">
            <div class="px-5 py-2 rounded-xl bg-white border border-gray-100 shadow-sm group-hover:bg-accent group-hover:text-white transition-all">
                <span class="text-[10px] font-black uppercase tracking-[0.2em]">Go Back</span>
            </div>
        </button>
    </div>
`;
