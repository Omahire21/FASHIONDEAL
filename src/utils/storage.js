import { AuthService, DealService } from './firebase.js';

const DEALS_KEY = 'fashion_deals';
const WISHLIST_KEY = 'fashion_wishlist';
const SETTINGS_KEY = 'fashion_settings';

export const Storage = {
    getDeals: () => {
        try {
            const deals = JSON.parse(localStorage.getItem(DEALS_KEY) || '[]');
            return Array.isArray(deals) ? deals : [];
        } catch (e) {
            console.error('Storage error:', e);
            return [];
        }
    },
    saveDeals: (deals) => {
        try {
            localStorage.setItem(DEALS_KEY, JSON.stringify(deals || []));
            localStorage.setItem('fashion_data_version', 'v2.7');
            return true;
        } catch (e) {
            console.error('Save error:', e);
            return false;
        }
    },
    getWishlist: () => {
        try {
            const raw = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]').map(String);
            const deals = Storage.getDeals();
            if (deals.length > 0) {
                const activeIds = deals.map(d => String(d.id));
                const validList = raw.filter(id => activeIds.includes(id));
                if (validList.length !== raw.length) {
                    localStorage.setItem(WISHLIST_KEY, JSON.stringify(validList));
                    return validList;
                }
            }
            return raw;
        } catch (e) {
            return [];
        }
    },
    ensureLatestData: (initialDeals) => {
        const deals = Storage.getDeals();
        // Only seed from initialDeals if local storage is completely empty
        // (Cloud sync via listenToDeals will handle updates)
        if (deals.length === 0) {
            Storage.saveDeals(initialDeals);
        }
    },
    toggleWishlist: (id) => {
        id = String(id);
        let list = Storage.getWishlist().map(String);
        const exists = list.includes(id);
        if (exists) {
            list = list.filter(item => item !== id);
        } else {
            list.push(id);
        }
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
        
        // Cloud Sync
        const user = JSON.parse(localStorage.getItem('fashion_user'));
        if (user) {
            AuthService.syncWishlist(user.uid, list);
        }
        
        // Update popularity count in deals
        const deals = Storage.getDeals();
        const index = deals.findIndex(d => String(d.id) === id);
        if (index !== -1) {
            deals[index].popularity = (deals[index].popularity || 0) + (exists ? -1 : 1);
            Storage.saveDeals(deals);
        }
        
        // Notify the app that wishlist changed
        window.dispatchEvent(new Event('wishlist-updated'));
        
        return !exists;
    },
    syncWithCloud: async () => {
        const user = JSON.parse(localStorage.getItem('fashion_user'));
        
        // Sync Wishlist
        if (user) {
            const cloudWishlist = await AuthService.getUserWishlist(user.uid);
            if (cloudWishlist && cloudWishlist.length > 0) {
                localStorage.setItem(WISHLIST_KEY, JSON.stringify(cloudWishlist));
                window.dispatchEvent(new Event('wishlist-updated'));
            }
        }

        // Sync Deals (Always fetch latest from cloud regardless of login)
        await Storage.syncDealsWithCloud();
    },
    syncDealsWithCloud: async () => {
        try {
            const cloudDeals = await DealService.getAllDeals();
            if (cloudDeals && cloudDeals.length > 0) {
                // Cloud has data — update local storage
                localStorage.setItem(DEALS_KEY, JSON.stringify(cloudDeals));
                localStorage.setItem('fashion_data_version', 'v3.0');
            }
            // If cloud is empty, don't wipe local storage — let main.js handle seeding
        } catch (e) {
            console.error("Cloud Sync Error:", e);
        }
    },
    trackClick: (id) => {
        const deals = Storage.getDeals();
        const index = deals.findIndex(d => d.id === id);
        if (index !== -1) {
            deals[index].clicks = (deals[index].clicks || 0) + 1;
            Storage.saveDeals(deals);
        }
    }
};
