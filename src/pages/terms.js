import { BackButton } from '../components/BackButton.js';

export const template = () => `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-10 md:py-20 flex flex-col items-center">
        <!-- Header Section -->
        <div class="mb-12 text-center">
            <h1 class="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tight relative inline-block">
                Terms & <span class="text-accent">Conditions</span>
                <div class="absolute -bottom-2 left-0 w-full h-1 bg-accent"></div>
            </h1>
        </div>
        
        <!-- Content Card -->
        <div class="w-full max-w-4xl bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div class="space-y-10 text-gray-600 leading-relaxed font-medium">
                <p class="text-lg font-bold text-gray-900">
                    By using FashionDeal, you agree to the following terms:
                </p>

                <ul class="space-y-4 list-disc list-inside">
                    <li>We curate and display deals from various third-party platforms.</li>
                    <li>Prices, availability, and offers are subject to change on the respective platforms.</li>
                    <li>We do not guarantee product availability, pricing accuracy, or seller reliability.</li>
                    <li>Any purchase made is solely between you and the respective platform.</li>
                    <li>We are not responsible for delivery, returns, or product quality.</li>
                </ul>

                <section class="p-6 bg-gray-50 rounded-2xl border border-gray-100">
                    <p class="italic">
                        We reserve the right to modify content or discontinue services at any time without notice. Use of this website indicates acceptance of these terms.
                    </p>
                </section>
            </div>
        </div>
    </div>
`;

export const init = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
