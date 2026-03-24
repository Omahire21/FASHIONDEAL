import { BackButton } from '../components/BackButton.js';

export const template = () => `
    ${BackButton('/')}
    <div class="container mx-auto px-4 md:px-12 py-10 md:py-20 flex flex-col items-center">
        <!-- Header Section -->
        <div class="mb-12 text-center">
            <h1 class="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tight relative inline-block">
                Privacy <span class="text-accent">Policy</span>
                <div class="absolute -bottom-2 left-0 w-full h-1 bg-accent"></div>
            </h1>
        </div>
        
        <!-- Content Card -->
        <div class="w-full max-w-4xl bg-white border border-gray-100 rounded-[2.5rem] p-8 md:p-16 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
            <div class="space-y-10 text-gray-600 leading-relaxed font-medium">
                <p>
                    At Fashion Deal Finder, accessible from fashiondealfinder.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Fashion Deal Finder and how we use it.
                </p>

                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">Information We Collect</h2>
                    <p>
                        We do not collect any personal information unless you explicitly provide it (e.g., via contact forms). We use local storage purely to save your wishlist preferences and theme settings on your own device.
                    </p>
                </section>

                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">Cookies & Web Beacons</h2>
                    <p>
                        Like any other website, Fashion Deal Finder uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users' experience by customizing our web page content based on visitors' browser type and/or other information.
                    </p>
                </section>

                <section>
                    <h2 class="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">Third Party Privacy Policies</h2>
                    <p>
                        Fashion Deal Finder's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options.
                    </p>
                </section>
            </div>
        </div>
    </div>
`;

export const init = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
