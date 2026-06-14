const menuToggle = document.getElementById('mobile-menu');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('is-active');
});

// Catalog Filtering and Search Logic
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('product-search');
const productCards = document.querySelectorAll('.product-card');

// Navbar Search Redirect Logic
const navSearchForm = document.getElementById('nav-search-form');
const navSearchInput = document.getElementById('nav-search-input');

if (navSearchForm && navSearchInput) {
    navSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = navSearchInput.value.trim();
        if (query) {
            // Check if we are already on the catalog page (either by path or by element existence)
            const isCatalogPage = window.location.pathname.toLowerCase().includes('/products/') || 
                                 !!document.getElementById('product-search');
            
            let targetPath = isCatalogPage ? 'index.html' : 'Products/index.html';

            // Adjust relative path for pages in subfolders (like Product-Details)
            if (!isCatalogPage && window.location.pathname.toLowerCase().includes('/product-details/')) {
                targetPath = '../' + targetPath;
            }
            
            window.location.href = `${targetPath}?search=${encodeURIComponent(query)}`;
        }
    });
}

// --- Product Details Logic ---

// 1. Handle Redirection from Product Cards
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('add-to-cart')) {
        const card = e.target.closest('.product-card');
        const name = card.querySelector('h4').textContent;
        const price = card.querySelector('.price').textContent;
        const img = card.querySelector('img').src;

        const isInProductsFolder = window.location.pathname.includes('/Products/');
        const basePath = isInProductsFolder ? '../product-details/' : 'product-details/';
        
        window.location.href = `${basePath}index.html?name=${encodeURIComponent(name)}&price=${encodeURIComponent(price)}&img=${encodeURIComponent(img)}`;
    }
});

if (filterButtons.length > 0 && searchInput && productCards.length > 0) {
    const filterProducts = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const activeBtn = document.querySelector('.filter-btn.active');
        const activeCategory = activeBtn ? activeBtn.dataset.category : 'all';

        productCards.forEach(card => {
            const productName = card.querySelector('h4').textContent.toLowerCase();
            const categories = card.dataset.category ? card.dataset.category.split(' ') : [];
            
            const matchesSearch = productName.includes(searchTerm);
            const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);

            card.style.display = matchesSearch && matchesCategory ? 'block' : 'none';
        });
    };

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts();
        });
    });

    // Check for URL parameters on load
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery) {
        searchInput.value = searchQuery;
        filterProducts();
    }

    searchInput.addEventListener('input', filterProducts);
}

// --- Product Database & Population ---
const productDatabase = {
    "Classic White Tee": {
        desc: "A premium heavy-weight cotton tee featuring a relaxed fit and reinforced neckline. Perfect for everyday minimalist styling.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["#FFFFFF", "#E5E5E5", "#000000"]
    },
    "Essential Hoodie": {
        desc: "Soft-touch fleece lining meets a structured, double-layered hood. Designed for maximum comfort without compromising on style.",
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["#000000", "#36454F", "#2F4F4F"]
    },
    "Raw Denim Jacket": {
        desc: "Crafted from 14oz rigid selvedge denim. This jacket is built to last and will develop a unique character with every wear.",
        sizes: ["M", "L", "XL"],
        colors: ["#000080", "#000000"]
    },
    "Signature Print Tee": {
        desc: "Statement minimalist piece featuring our high-density logo print on eco-friendly combed cotton.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["#FFFFFF", "#000000"]
    },
    "Cargo Shorts": {
        desc: "Technical multi-pocket shorts made from durable ripstop fabric. Water-resistant and ready for urban exploration.",
        sizes: ["30", "32", "34", "36"],
        colors: ["#556B2F", "#000000", "#C3B091"]
    },
    "Wool Beanie": {
        desc: "Fine merino wool blend that provides exceptional warmth while remaining breathable. Features a classic folded cuff.",
        sizes: ["One Size"],
        colors: ["#000000", "#808080", "#800000"]
    },
    "Slim Fit Chinos": {
        desc: "The perfect smart-casual balance. Modern tapered cut with added stretch for all-day mobility.",
        sizes: ["30", "32", "34", "36"],
        colors: ["#C3B091", "#000080", "#000000"]
    },
    "Monochrome Watch": {
        desc: "Sleek 40mm analog timepiece. Features a high-precision Japanese quartz movement and genuine leather strap.",
        sizes: ["40mm"],
        colors: ["#000000", "#C0C0C0"]
    }
};

// 2. Populate Details Page on Load
window.addEventListener('DOMContentLoaded', () => {
    const detailName = document.getElementById('detail-name');
    if (detailName) {
        const params = new URLSearchParams(window.location.search);
        const name = params.get('name');
        
        detailName.textContent = name || 'Product Details';
        document.getElementById('detail-price').textContent = params.get('price') || '';
        document.getElementById('detail-img').src = params.get('img') || '';

        const data = productDatabase[name];
        if (data) {
            // Populate Description
            document.getElementById('detail-desc').innerHTML = `<p>${data.desc}</p>`;

            // Populate Colors
            const colorContainer = document.getElementById('detail-colors');
            colorContainer.innerHTML = data.colors.map(color => 
                `<div class="color-dot" style="background-color: ${color}"></div>`
            ).join('');

            // Populate Sizes
            const sizeContainer = document.getElementById('detail-sizes');
            sizeContainer.innerHTML = data.sizes.map(size => 
                `<div class="size-chip">${size}</div>`
            ).join('');
        } else {
            // Fallback for products not in database
            document.getElementById('detail-desc').innerHTML = 
                `<p>Experience the perfect blend of comfort and modern aesthetics with Trendora's premium essentials.</p>`;
            document.getElementById('detail-colors').innerHTML = '<p style="font-size:0.8rem; color:#888;">Contact for colors</p>';
            document.getElementById('detail-sizes').innerHTML = '<p style="font-size:0.8rem; color:#888;">Standard Fit</p>';
        }
    }
});