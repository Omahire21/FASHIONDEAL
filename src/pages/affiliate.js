import { BackButton } from '../components/BackButton.js';

export const template = () => `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-10 md:py-20 flex flex-col items-center">
        <!-- Header Section -->
        <div class="mb-12 text-center">
            <h1 class="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tight relative inline-block">
                Affiliate <span class="text-accent">Disclosure</span>
                <div class="absolute -bottom-2 left-0 w-full h-1 bg-accent"></div>
            </h1>
        </div>
        
        <!-- Content Card -->
        <div class="w-full max-w-4xl bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div class="space-y-12 text-gray-600 leading-relaxed font-medium">
                <!-- FTC Note -->
                <div class="border-l-4 border-accent pl-6 py-2">
                    <p class="font-bold">
                        In compliance with the FTC guidelines, please assume the following about links and posts on this site:
                    </p>
                </div>

                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">Amazon Affiliate Status</h2>
                    <p>
                        Fashion Deal Finder is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.in or Amazon.com.
                    </p>
                </section>

                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">What Does This Mean?</h2>
                    <p>
                        When you click on a deal and make a purchase through our affiliate link, we may receive a small commission from the retailer. The price you pay is <span class="text-gray-900 font-black">exactly the same</span>—the retailer pays us from their own marketing budget as a "thank you" for sending them a customer.
                    </p>
                </section>

                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">Our Promise</h2>
                    <p>
                        We only feature products and deals that we believe are genuinely worth your attention. Our primary goal is helping girls and women discover the best fashion discounts, regardless of any affiliate relationship.
                    </p>
                </section>
            </div>
        </div>
    </div>
`;

export const init = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
