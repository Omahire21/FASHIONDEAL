import { BackButton } from '../components/BackButton.js';

export const template = () => `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-10 md:py-20 flex flex-col items-center">
        <!-- Header Section -->
        <div class="mb-12 text-center">
            <h1 class="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tight relative inline-block">
                About <span class="text-accent">Us</span>
                <div class="absolute -bottom-2 left-0 w-full h-1 bg-accent"></div>
            </h1>
        </div>
        
        <!-- Content Card -->
        <div class="w-full max-w-4xl bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div class="space-y-10 text-gray-600 leading-relaxed font-medium">
                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">Our Mission</h2>
                    <p>
                        Welcome to <span class="text-accent font-black">FashionDeal</span>, your premium destination for curated fashion findings. We believe that looking premium shouldn't always come with a premium price tag. Our mission is to bridge the gap between high-end fashion trends and budget-friendly discovery.
                    </p>
                </section>

                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">What We Do</h2>
                    <p>
                        Every hour, our team of curation experts scours the internet's most trusted platforms—including Amazon, Myntra, Nykaa, and more—to find exclusive deals, price drops, and hidden gems that you might otherwise miss. We don't just find products; we find <span class="text-gray-900 font-bold italic underline decoration-accent/30 decoration-4">Opportunities</span> for you to elevate your wardrobe for less.
                    </p>
                </section>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    <div class="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <h3 class="font-black text-gray-900 uppercase text-xs tracking-widest mb-2">Expert Curation</h3>
                        <p class="text-[11px] font-bold">Every deal on our platform is hand-picked. We focus on quality, trend-relevance, and genuine discount value.</p>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                        <h3 class="font-black text-gray-900 uppercase text-xs tracking-widest mb-2">Real-time Updates</h3>
                        <p class="text-[11px] font-bold">Fashion moves fast, and so do we. Our feed updates constantly so you never miss a limited-time offer.</p>
                    </div>
                </div>

                <div class="pt-8 border-t border-gray-100 text-center">
                    <p class="text-sm font-bold text-gray-400">
                        Thank you for choosing FashionDeal as your curated fashion partner.
                    </p>
                </div>
            </div>
        </div>
    </div>
`;

export const init = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
