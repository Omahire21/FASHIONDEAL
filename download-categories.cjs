const fs = require('fs');
const https = require('https');
const path = require('path');

const categories = [
    { name: "Dresses", url: "https://images.unsplash.com/photo-1559034750-cdab70a66b8e?q=80&w=1080&auto=format&fit=crop" },
    { name: "Kurtis", url: "https://images.unsplash.com/photo-1762777777819-4d9aa5529368?auto=format&fit=crop&q=80" },
    { name: "Makeup", url: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400&q=80" },
    { name: "Shoes", url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80" },
    { name: "Jewellery", url: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80" },
    { name: "Bags", url: "https://images.unsplash.com/photo-1559563458-527698bf5295?q=80&w=1080&auto=format&fit=crop" },
    { name: "Skincare", url: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80" },
    { name: "Watches", url: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80" },
    { name: "Sunglasses", url: "https://images.unsplash.com/photo-1761845687464-0df22001a80c?auto=format&fit=crop&q=80" },
    { name: "Perfumes", url: "https://images.unsplash.com/photo-1719175936556-dbd05e415913?auto=format&fit=crop&q=80" },
    { name: "Accessories", url: "https://images.unsplash.com/photo-1677478863154-55ecce8c7536?auto=format&fit=crop&q=80" }
];

const dir = path.join(__dirname, 'src', 'assets', 'categories');

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

console.log('--- Starting category images download ---');

categories.forEach(cat => {
    const filename = `${cat.name.toLowerCase()}.jpg`;
    const filePath = path.join(dir, filename);
    const file = fs.createWriteStream(filePath);

    https.get(cat.url, response => {
        response.pipe(file);
        file.on('finish', () => {
            file.close();
            console.log(`✅ Downloaded: ${filename}`);
        });
    }).on('error', err => {
        fs.unlink(filePath, () => {});
        console.error(`❌ Error downloading ${cat.name}:`, err.message);
    });
});
