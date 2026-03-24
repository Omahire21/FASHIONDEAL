// Firebase configuration and initialization
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc, updateDoc, collection, getDocs, deleteDoc, query, orderBy, onSnapshot } from "firebase/firestore";
import { getStorage, ref, uploadString, getDownloadURL } from "firebase/storage";

// NOTE: You must replace these values with your own Firebase project config!
// Go to Firebase Console -> Project Settings -> General -> Your Apps -> Web App
const firebaseConfig = {
    apiKey: "AIzaSyBkKwmDUzV80Wr_9XQkExR_w0F__xH3T1o",
    authDomain: "fashiondeal-698e0.firebaseapp.com",
    projectId: "fashiondeal-698e0",
    storageBucket: "fashiondeal-698e0.firebasestorage.app",
    messagingSenderId: "152305382133",
    appId: "1:152305382133:web:65d2fb7db930a6b1590bbc"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export const AuthService = {
    loginWithGoogle: async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            
            // Initialize user data in Firestore if it's their first time
            const userRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(userRef);
            
            if (!docSnap.exists()) {
                const now = new Date().toISOString();
                await setDoc(userRef, {
                    uid: user.uid,
                    displayName: user.displayName,
                    email: user.email,
                    photoURL: user.photoURL,
                    wishlist: [],
                    memberSince: now,
                    lastLogin: now
                });
            } else {
                await updateDoc(userRef, {
                    lastLogin: new Date().toISOString()
                });
            }
            
            return user;
        } catch (error) {
            console.error("Login Error:", error);
            throw error;
        }
    },

    logout: async () => {
        try {
            await signOut(auth);
        } catch (e) {
            console.warn('Firebase signout skipped:', e);
        }
        localStorage.removeItem('fashion_user');
        window.location.href = '/login';
    },

    getCurrentUser: () => {
        return auth.currentUser || JSON.parse(localStorage.getItem('fashion_user'));
    },

    onAuthChange: (callback) => {
        onAuthStateChanged(auth, async (user) => {
            if (user) {
                const userRef = doc(db, "users", user.uid);
                const docSnap = await getDoc(userRef);
                const userData = docSnap.exists() ? docSnap.data() : {};
                
                const profile = {
                    uid: user.uid,
                    displayName: user.displayName,
                    email: user.email,
                    photoURL: user.photoURL,
                    memberSince: userData.memberSince || new Date().toISOString()
                };
                localStorage.setItem('fashion_user', JSON.stringify(profile));
                localStorage.setItem('fashion_has_visited', 'true');
            } else {
                localStorage.removeItem('fashion_user');
            }
            callback(user);
        });
    },

    // User Data Methods
    getUserWishlist: async (uid) => {
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        return docSnap.exists() ? docSnap.data().wishlist : [];
    },

    syncWishlist: async (uid, wishlist) => {
        const docRef = doc(db, "users", uid);
        await updateDoc(docRef, { wishlist: wishlist });
    }
};

export const DealService = {
    // Fetch all deals from Firestore
    getAllDeals: async () => {
        try {
            const q = query(collection(db, "deals"), orderBy("createdAt", "desc"));
            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        } catch (error) {
            console.error("Fetch Deals Error:", error);
            return [];
        }
    },

    // Real-time listener for deals
    listenToDeals: (callback) => {
        const q = query(collection(db, "deals"), orderBy("createdAt", "desc"));
        return onSnapshot(q, (snapshot) => {
            const deals = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            callback(deals);
        }, (error) => {
            console.error("Listen Deals Error:", error);
        });
    },

    // Save or update a deal in Firestore
    saveDeal: async (dealData) => {
        try {
            const dealId = dealData.id.toString();
            const dealRef = doc(db, "deals", dealId);
            
            // Clean up data for Firestore
            const cleanDeal = {
                ...dealData,
                createdAt: dealData.createdAt || new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            await setDoc(dealRef, cleanDeal, { merge: true });
            return true;
        } catch (error) {
            console.error("Save Deal Error:", error);
            throw error;
        }
    },

    // Delete a deal from Firestore
    deleteDeal: async (id) => {
        try {
            const dealRef = doc(db, "deals", id.toString());
            await deleteDoc(dealRef);
            return true;
        } catch (error) {
            console.error("Delete Deal Error:", error);
            throw error;
        }
    },

    // NEW: Clear all deals from Firestore
    clearAllDeals: async () => {
        try {
            const q = query(collection(db, "deals"));
            const querySnapshot = await getDocs(q);
            const promises = querySnapshot.docs.map(doc => deleteDoc(doc.ref));
            await Promise.all(promises);
            return true;
        } catch (error) {
            console.error("Clear All Deals Error:", error);
            throw error;
        }
    },

    // Upload image to Firebase Storage
    uploadImage: async (base64String, fileName) => {
        try {
            const storageRef = ref(storage, `products/${fileName}_${Date.now()}`);
            await uploadString(storageRef, base64String, 'data_url');
            return await getDownloadURL(storageRef);
        } catch (error) {
            console.error("Image Upload Error:", error);
            throw error;
        }
    }
};
