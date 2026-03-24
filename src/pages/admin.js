import { categories } from '../data/deals.js';
import { DealService } from '../utils/firebase.js';
import { Storage } from '../utils/storage.js';

export const template = () => {
    const categoryButtons = categories.map(c => `
        <button type="button" data-category="${c.name}" class="category-pill px-4 py-2.5 rounded-xl border-2 text-[10px] font-black uppercase tracking-widest transition-all bg-white text-gray-400 border-gray-100 italic opacity-60">
            ${c.name}
        </button>
    `).join('');

    return `
    <div id="admin-main-view" class="min-h-screen pt-24 pb-20 bg-[#fafafc]">
        <div class="container mx-auto px-4 md:px-12">
            <div class="flex items-center justify-between mb-12">
                <div>
                    <p class="text-accent text-[10px] font-black uppercase tracking-[0.34em] mb-2">Management Console</p>
                    <h1 class="text-4xl font-black text-gray-900 uppercase tracking-tighter italic">PRODUCT <span class="text-accent">DASHBOARD.</span></h1>
                </div>
            </div>

            <div class="flex flex-col lg:flex-row gap-10 items-start">
                <!-- Data Input Panel -->
                <div class="w-full lg:w-[460px] lg:sticky lg:top-24 flex-shrink-0">
                    <div class="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-[0_40px_100px_rgba(0,0,0,0.04)] border border-gray-50">
                        <div class="flex items-center justify-between mb-8">
                            <h2 id="form-title" class="text-2xl font-black text-gray-900 uppercase tracking-tighter italic">Add New Item</h2>
                            <button id="reset-form-btn" class="text-[9px] font-black uppercase tracking-widest text-gray-400 hover:text-accent">Reset</button>
                        </div>
                        
                        <input type="hidden" id="deal-id">
                        
                        <div class="space-y-6">
                            <div id="image-preview-container" class="hidden">
                                <div class="relative w-full aspect-square rounded-[2rem] overflow-hidden bg-gray-50 border-2 border-gray-100">
                                    <img id="image-preview" src="" class="w-full h-full object-cover">
                                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity gap-3">
                                        <button id="crop-btn-trigger" class="px-5 py-2.5 bg-white text-gray-900 rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg">Adjust</button>
                                        <button id="remove-image-btn" class="px-5 py-2.5 bg-red-500 text-white rounded-xl font-black text-[9px] uppercase tracking-widest shadow-lg">Remove</button>
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-4">
                                <label class="block text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Basic Information</label>
                                <input type="text" id="deal-name" placeholder="Product Name..." class="w-full px-6 py-4 rounded-2xl bg-gray-50 font-bold text-sm text-gray-900 focus:bg-white focus:ring-2 ring-accent/10 outline-none transition-all">
                                
                                <div class="grid grid-cols-2 gap-4">
                                    <input type="number" id="deal-original-price" placeholder="MRP ₹" class="w-full px-6 py-4 rounded-2xl bg-gray-50 font-bold text-sm outline-none focus:bg-white">
                                    <input type="number" id="deal-discounted-price" placeholder="Deal ₹" class="w-full px-6 py-4 rounded-2xl bg-gray-50 font-bold text-sm outline-none focus:bg-white">
                                </div>

                                <div>
                                    <label class="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-3 ml-1">Select Category</label>
                                    <div id="category-pills" class="flex flex-wrap gap-2 mb-2">${categoryButtons}</div>
                                    <input type="hidden" id="deal-category">
                                </div>

                                <div>
                                    <label class="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Product Media</label>
                                    <div class="flex gap-2">
                                        <input type="text" id="deal-image" class="flex-1 px-5 py-3.5 rounded-xl bg-gray-50 font-bold text-[11px] outline-none focus:bg-white" placeholder="Paste Image Link or Upload ->">
                                        <label for="deal-image-file" class="w-14 bg-gray-100 rounded-xl cursor-pointer flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                                        </label>
                                        <input type="file" id="deal-image-file" class="hidden" accept="image/*">
                                    </div>
                                </div>

                                <div>
                                    <label class="block text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2 ml-1">Affiliate Destination</label>
                                    <input type="text" id="deal-url" class="w-full px-5 py-3.5 rounded-xl bg-gray-50 font-bold text-[11px] outline-none focus:bg-white" placeholder="Paste amzn.to affiliate link...">
                                </div>
                            </div>
                            
                            <div class="flex gap-3 pt-4">
                                <button id="save-deal" class="flex-[2] py-5 bg-gray-900 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-[0.25em] shadow-xl hover:bg-accent transition-all">Publish Now</button>
                                <button id="cancel-edit" class="hidden flex-1 py-5 bg-gray-100 text-gray-400 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest">Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Live Grid Panel -->
                <div class="flex-1 w-full min-w-0">
                    <div class="bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.02)] border border-gray-50">
                        <div class="flex items-center justify-between mb-10 pb-6 border-b border-gray-100">
                            <h2 class="text-2xl font-black text-gray-900 uppercase tracking-tighter italic">Live Inventory</h2>
                            <div class="flex items-center gap-6">
                                <div id="stats-counter" class="text-[10px] font-black text-gray-300 italic">Syncing...</div>
                                <button id="bulk-delete-btn" class="text-[10px] font-black text-red-400 uppercase tracking-widest hover:text-red-600 transition-colors">Clear All Inventory</button>
                            </div>
                        </div>
                        <div id="product-grid" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Minimal Adjust Modal -->
    <div id="crop-modal" class="hidden fixed inset-0 z-[150] bg-gray-900/98 backdrop-blur-3xl flex items-center justify-center p-6">
        <div class="max-w-xl w-full bg-white rounded-[2.5rem] overflow-hidden shadow-2xl">
            <div class="relative bg-black h-[450px] flex items-center justify-center">
                <img id="crop-image-target" src="" crossorigin="anonymous" class="block max-w-full max-h-full">
            </div>
            <div class="p-6 flex gap-4 bg-white border-t border-gray-100">
                <button id="apply-crop" class="flex-1 py-4 bg-accent text-white rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95 transition-all">Apply Adjustment</button>
                <button id="cancel-modal" class="flex-1 py-4 bg-gray-50 text-gray-400 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 transition-all">Cancel</button>
            </div>
        </div>
    </div>
    `;
};

export const init = () => {
    // --- ADMIN AUTH GATE ---
    const adminSession = localStorage.getItem('admin_authenticated');
    if (adminSession !== 'true') {
        const appContent = document.getElementById('app-content');
        appContent.innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-white px-4">
                <div class="max-w-md w-full bg-white rounded-[3rem] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-gray-50">
                    <div class="text-center mb-10">
                        <div class="w-20 h-20 bg-accent/5 rounded-[2rem] flex items-center justify-center mx-auto mb-6 rotate-3">
                            <svg class="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                        </div>
                        <h2 class="text-3xl font-[1000] text-gray-900 uppercase tracking-tighter italic">ADMIN <span class="text-accent underline underline-offset-4 decoration-2">GATEWAY.</span></h2>
                        <p class="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mt-3">Authorized Personnel Only</p>
                    </div>
                    <div class="space-y-4">
                        <input type="text" id="admin-user" placeholder="USERNAME" class="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-2xl font-black text-[11px] uppercase tracking-widest focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all">
                        <input type="password" id="admin-pass" placeholder="PASSWORD" class="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-2xl font-black text-[11px] uppercase tracking-widest focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all">
                        <button id="admin-login-btn" class="w-full py-6 bg-gray-900 text-white rounded-2xl font-[1000] text-[11px] uppercase tracking-[0.3em] hover:bg-black transition-all active:scale-95 shadow-2xl">
                            UNLOCK DASHBOARD
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('admin-user')?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') document.getElementById('admin-pass')?.focus();
        });

        document.getElementById('admin-pass')?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') document.getElementById('admin-login-btn')?.click();
        });

        document.getElementById('admin-login-btn')?.addEventListener('click', () => {
            const user = document.getElementById('admin-user').value;
            const pass = document.getElementById('admin-pass').value;
            
            if (user === 'adminusername' && pass === 'pass') {
                localStorage.setItem('admin_authenticated', 'true');
                location.reload();
            } else {
                alert('Invalid Credentials');
            }
        });
        return;
    }

    // --- DASHBOARD LOGIC ---
    const previewContainer = document.getElementById('image-preview-container');
    const previewImage = document.getElementById('image-preview');
    const productGrid = document.getElementById('product-grid');
    const saveBtn = document.getElementById('save-deal');
    const statsCounter = document.getElementById('stats-counter');
    const formTitle = document.getElementById('form-title');
    const cancelEditBtn = document.getElementById('cancel-edit');
    const cropModal = document.getElementById('crop-modal');
    const cropImageTarget = document.getElementById('crop-image-target');
    let cropper = null;

    const fields = {
        name: () => document.getElementById('deal-name'),
        oPrice: () => document.getElementById('deal-original-price'),
        dPrice: () => document.getElementById('deal-discounted-price'),
        img: () => document.getElementById('deal-image'),
        url: () => document.getElementById('deal-url'),
        cat: () => document.getElementById('deal-category'),
        id: () => document.getElementById('deal-id')
    };

    const nanoCompress = (base64) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = base64;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const MAX_SIZE = 800;
                let w = img.width, h = img.height;
                if (w > MAX_SIZE) { h = Math.round((h * MAX_SIZE) / w); w = MAX_SIZE; }
                canvas.width = w; canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL('image/jpeg', 0.8));
            };
            img.onerror = () => resolve(base64);
        });
    };

    const updatePreview = (src) => {
        if (src && previewImage && previewContainer) {
            previewImage.src = src; previewContainer.classList.remove('hidden');
        } else if (previewContainer) {
            previewContainer.classList.add('hidden');
        }
    };

    const updatePills = (cat) => {
        document.querySelectorAll('.category-pill').forEach(p => {
            const active = p.dataset.category === cat;
            p.className = `category-pill px-4 py-2.5 rounded-xl border-2 text-[10px] font-black uppercase tracking-widest transition-all ${active ? 'bg-accent text-white border-accent' : 'bg-white text-gray-400 border-gray-100 italic opacity-60'}`;
        });
    };

    const resetForm = () => {
        formTitle.textContent = 'Add New Item';
        cancelEditBtn?.classList.add('hidden');
        Object.values(fields).forEach(f => { if (f()) f().value = ''; });
        updatePreview(''); updatePills('');
    };

    document.getElementById('reset-form-btn')?.addEventListener('click', resetForm);
    cancelEditBtn?.addEventListener('click', resetForm);

    document.getElementById('remove-image-btn')?.addEventListener('click', () => {
        fields.img().value = '';
        const fileInput = document.getElementById('deal-image-file');
        if (fileInput) fileInput.value = '';
        updatePreview('');
    });

    const editProduct = (d) => {
        formTitle.textContent = 'Update Product';
        cancelEditBtn?.classList.remove('hidden');
        fields.id().value = d.id;
        fields.name().value = d.name;
        fields.oPrice().value = d.originalPrice;
        fields.dPrice().value = d.discountedPrice;
        fields.url().value = d.url || '';
        fields.cat().value = d.category;
        fields.img().value = d.image;
        updatePreview(d.image); updatePills(d.category);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    DealService.listenToDeals((deals) => {
        if (!productGrid) return;
        if (Storage && typeof Storage.saveDeals === 'function') {
            Storage.saveDeals(deals);
        }
        statsCounter.textContent = `${deals.length} Active Records`;
        productGrid.innerHTML = deals.map(d => `
            <div class="bg-white rounded-[2.5rem] p-6 border border-gray-50 hover:shadow-2xl transition-all group relative overflow-hidden">
                <div class="aspect-square rounded-[2rem] overflow-hidden mb-5 bg-gray-50 border border-gray-100">
                    <img src="${d.image}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <button class="w-12 h-12 rounded-2xl bg-white text-gray-900 flex items-center justify-center edit-btn shadow-xl active:scale-90" data-id="${d.id}">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                        </button>
                        <button class="w-12 h-12 rounded-2xl bg-white text-red-500 flex items-center justify-center delete-btn shadow-xl active:scale-90" data-id="${d.id}">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>
                <div class="space-y-2">
                    <div class="flex justify-between items-center">
                        <p class="text-[9px] font-black text-accent uppercase tracking-[0.2em] italic">${d.category}</p>
                        <span class="text-[9px] font-black text-gray-300 italic">ID: ...${String(d.id).slice(-4)}</span>
                    </div>
                    <h3 class="font-black text-gray-900 text-[12px] truncate uppercase tracking-tight">${d.name}</h3>
                    <div class="flex justify-between items-center pt-2">
                        <span class="text-base font-black italic text-gray-900">₹${d.discountedPrice}</span> 
                        <span class="text-[9px] font-black px-2 py-1 rounded-md bg-green-50 text-green-600 uppercase tracking-tighter">${Math.round(((d.originalPrice-d.discountedPrice)/d.originalPrice)*100 || 0)}% OFF</span>
                    </div>
                </div>
            </div>
        `).join('');

        productGrid.querySelectorAll('.edit-btn').forEach(b => b.onclick = () => {
            const d = deals.find(x => String(x.id) === String(b.dataset.id)); 
            if (d) editProduct(d);
        });
        productGrid.querySelectorAll('.delete-btn').forEach(b => b.onclick = () => {
            if (confirm('Permanently delete this item?')) DealService.deleteDeal(b.dataset.id);
        });
    });

    document.getElementById('bulk-delete-btn')?.addEventListener('click', async () => {
        if (confirm('CRITICAL: This will PERMANENTLY delete ALL deals from the database. Are you sure?')) {
            try {
                const btn = document.getElementById('bulk-delete-btn');
                btn.disabled = true; btn.textContent = 'PURGING...';
                await DealService.clearAllDeals();
                localStorage.removeItem('fashion_deals');
                alert('Database Purged Successfully!');
            } catch (err) { alert('Purge Error: ' + err.message); }
            finally { 
                const btn = document.getElementById('bulk-delete-btn');
                btn.disabled = false; btn.textContent = 'Clear All Inventory'; 
            }
        }
    });

    document.getElementById('category-pills')?.addEventListener('click', (e) => {
        const p = e.target.closest('.category-pill'); if (!p) return;
        const c = p.dataset.category; fields.cat().value = c; updatePills(c);
    });

    document.getElementById('deal-image-file')?.addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader(); r.onload = async (ev) => {
            const comp = await nanoCompress(ev.target.result);
            fields.img().value = comp; updatePreview(comp);
        }; r.readAsDataURL(f);
    });

    document.getElementById('crop-btn-trigger')?.addEventListener('click', () => {
        const src = fields.img().value; if (!src) return;
        cropModal?.classList.remove('hidden'); if (cropper) cropper.destroy();
        setTimeout(() => {
            cropper = new Cropper(cropImageTarget, { aspectRatio: 1, viewMode: 1, dragMode: 'move', checkCrossOrigin: true });
            cropper.replace(src);
        }, 100);
    });

    const closeCrop = () => { cropModal?.classList.add('hidden'); if (cropper) { cropper.destroy(); cropper = null; } };
    document.getElementById('apply-crop')?.addEventListener('click', async () => {
        const canvas = cropper?.getCroppedCanvas({ width: 600, height: 600 });
        if (canvas) { const d = canvas.toDataURL('image/jpeg', 0.8); fields.img().value = d; updatePreview(d); }
        closeCrop();
    });

    document.getElementById('cancel-modal')?.addEventListener('click', closeCrop);

    saveBtn?.addEventListener('click', async () => {
        const name = fields.name().value, oPr = parseFloat(fields.oPrice().value), dPr = parseFloat(fields.dPrice().value);
        const img = fields.img().value, url = fields.url().value, cat = fields.cat().value, exId = fields.id().value;

        if (!name || isNaN(oPr) || isNaN(dPr) || !img || !url || !cat) return alert('Please fill all required fields.');

        try {
            saveBtn.disabled = true; saveBtn.textContent = 'PUBLISHING...';
            const finalImg = img.startsWith('data:image') ? await nanoCompress(img) : img;
            const data = {
                id: exId || Date.now().toString(), name, originalPrice: oPr, discountedPrice: dPr,
                image: finalImg, url, category: cat, new: !exId,
                createdAt: exId ? null : new Date().toISOString()
            };
            await DealService.saveDeal(data);
            resetForm();
            alert('Inventory Updated Successfully!');
        } catch (err) { alert('Update Error: ' + err.message); }
        finally { saveBtn.disabled = false; saveBtn.textContent = 'PUBLISH NOW'; }
    });
};
