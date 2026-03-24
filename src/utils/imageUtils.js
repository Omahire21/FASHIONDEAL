export const getSafeImageUrl = (url, width = 800) => {
    if (!url) return 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80';
    
    // If it's a data URL (uploaded image), return as is
    if (url.startsWith('data:')) return url;
    
    // Ensure HTTPS
    let safeUrl = url.replace(/^http:\/\//, 'https://');

    // If it's an Unsplash URL, ensure quality/width
    if (safeUrl.includes('unsplash.com') && !safeUrl.includes('w=')) {
        safeUrl = `${safeUrl}${safeUrl.includes('?') ? '&' : '?'}w=${width}&q=80`;
    }
    
    return safeUrl;
};
