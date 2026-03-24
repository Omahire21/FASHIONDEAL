/**
 * Premium Skeleton Loader for Deal Cards
 * Matches the exact geometry of DealCard.js
 */
export const SkeletonCard = () => `
    <div class="glass-card overflow-hidden relative flex flex-col h-full opacity-60">
        <!-- Badge Skeleton -->
        <div class="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
            <div class="w-16 h-5 rounded-lg shimmer"></div>
            <div class="w-12 h-4 rounded-full shimmer"></div>
        </div>

        <!-- Image Skeleton -->
        <div class="relative h-72 bg-gray-50 overflow-hidden">
            <div class="w-full h-full shimmer"></div>
        </div>

        <!-- Content Skeleton -->
        <div class="p-5 flex-grow flex flex-col gap-3">
            <div class="flex justify-between items-start">
                <div class="w-20 h-3 rounded shimmer"></div>
            </div>
            
            <div class="space-y-2">
                <div class="w-full h-5 rounded shimmer"></div>
                <div class="w-3/4 h-5 rounded shimmer"></div>
            </div>
            
            <div class="mt-auto flex items-center justify-between gap-3 pt-4">
                <div class="flex flex-col gap-2">
                    <div class="w-16 h-6 rounded shimmer"></div>
                    <div class="w-10 h-3 rounded shimmer"></div>
                </div>
                <div class="w-24 h-10 rounded-xl shimmer"></div>
            </div>
        </div>
    </div>
`;
