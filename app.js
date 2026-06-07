// ==================== DATA ====================
const fishData = [
    {
        id: 1, name: "Tuna", type: "Laut", price: 120000, availability: "Banyak", origin: "Laut Flores",
        date: "2026-06-06", description: "Tuna adalah ikan laut yang termasuk dalam keluarga Scombridae. Dagingnya berwarna merah muda hingga merah tua dengan tekstur yang padat dan rasa yang kaya. Tuna merupakan salah satu ikan konsumsi paling populer di dunia, sering dijadikan sashimi, steak, atau diolah menjadi kaledos. Kandungan omega-3 yang tinggi membuatnya sangat baik untuk kesehatan jantung dan otak.",
        nutrition: { protein: "23g", omega3: "1.6g", vitaminD: "5.7mcg", kalori: "130kkal" },
        image: "🐟", color: "#1E40AF", stalls: [1, 3, 5, 7], priceChange: "up"
    },
    {
        id: 2, name: "Udang Windu", type: "Udang", price: 95000, availability: "Banyak", origin: "Perairan Sulawesi",
        date: "2026-06-06", description: "Udang Windu merupakan jenis udang yang paling banyak dibudidayakan di Indonesia. Udang ini memiliki cangkang berwarna belang hitam-putih saat hidup dan berubah merah cerah saat dimasak. Dagingnya tebal, manis, dan cocok untuk berbagai olahan seperti udang bakar, tumis, atau dimasak dengan saus.",
        nutrition: { protein: "20g", omega3: "0.5g", vitaminD: "2.0mcg", kalori: "85kkal" },
        image: "🦐", color: "#DC2626", stalls: [1, 2, 4, 6], priceChange: "down"
    },
    {
        id: 3, name: "Kerapu", type: "Laut", price: 180000, availability: "Sedang", origin: "Laut Banda",
        date: "2026-06-05", description: "Ikan Kerapu dikenal sebagai ikan premium dengan daging putih yang lembut, manis, dan tidak banyak duri. Kerapu sering disajikan sebagai ikan kukus, steam, atau fillet untuk hidangan restoran. Harganya relatif tinggi karena kualitas dagingnya yang superior dan proses penangkapannya yang lebih sulit.",
        nutrition: { protein: "19g", omega3: "0.3g", vitaminD: "3.2mcg", kalori: "92kkal" },
        image: "🐠", color: "#7C3AED", stalls: [2, 5, 7], priceChange: "same"
    },
    {
        id: 4, name: "Bandeng", type: "Tawar", price: 45000, availability: "Banyak", origin: "Tambak Makassar",
        date: "2026-06-06", description: "Bandeng adalah ikan tawar yang sangat populer di Indonesia, khususnya di Sulawesi Selatan. Ikan ini memiliki daging putih dengan rasa gurih khas, meskipun terkenal dengan banyak duri. Bandeng sering diolah menjadi bandeng presto, bandeng bakar, atau sup bandeng. Ikan ini juga menjadi bahan utama dalam pembuatan otak-otak.",
        nutrition: { protein: "20g", omega3: "0.8g", vitaminD: "2.5mcg", kalori: "100kkal" },
        image: "🐟", color: "#059669", stalls: [1, 2, 3, 4, 6], priceChange: "down"
    },
    {
        id: 5, name: "Cumi-Cumi", type: "Cumi-Gurita", price: 85000, availability: "Sedang", origin: "Laut Sulawesi",
        date: "2026-06-05", description: "Cumi-cumi adalah moluska laut yang sangat digemari, dengan daging kenyal dan rasa gurih yang khas. Cumi bisa diolah menjadi berbagai hidangan lezat seperti cumi goreng tepung, cumi saus tiram, atau sate cumi. Kandungan protein dan mineralnya menjadikan cumi sebagai pangan laut yang bergizi tinggi.",
        nutrition: { protein: "16g", omega3: "0.5g", vitaminD: "1.5mcg", kalori: "75kkal" },
        image: "🦑", color: "#D97706", stalls: [3, 4, 5, 7], priceChange: "up"
    },
    {
        id: 6, name: "Kepiting Bakau", type: "Kepiting", price: 150000, availability: "Sedikit", origin: "Hutan Mangrove",
        date: "2026-06-04", description: "Kepiting Bakau dikenal dengan dagingnya yang manis dan gurih, terutama pada kepiting betina yang memiliki telur. Kepiting ini hidup di habitat mangrove dan biasanya ditangkap menggunakan bubu. Olahan populer termasuk kepiting saus padang, kepiting asam manis, dan kepiting lada hitam yang sangat digemari pecinta makanan laut.",
        nutrition: { protein: "18g", omega3: "0.4g", vitaminD: "1.0mcg", kalori: "97kkal" },
        image: "🦀", color: "#B91C1C", stalls: [2, 6], priceChange: "up"
    },
    {
        id: 7, name: "Kakap", type: "Laut", price: 110000, availability: "Sedang", origin: "Laut Jawa",
        date: "2026-06-05", description: "Ikan Kakap memiliki daging putih bersih dengan tekstur yang padat dan rasa yang lembut. Cocok untuk dijadikan fillet, ikan bakar, atau sup. Kakap merah dan kakap putih adalah dua jenis yang paling populer di pasaran. Ikan ini juga sering dijadikan bahan utama dalam hidangan asam pedas yang menyegarkan.",
        nutrition: { protein: "20g", omega3: "0.3g", vitaminD: "3.8mcg", kalori: "96kkal" },
        image: "🐟", color: "#0369A1", stalls: [1, 3, 5], priceChange: "same"
    },
    {
        id: 8, name: "Tambak", type: "Tawar", price: 35000, availability: "Banyak", origin: "Tambak Pinrang",
        date: "2026-06-06", description: "Ikan Tambak atau mujair merupakan ikan tawar yang mudah ditemukan dan harganya terjangkau. Dagingnya lembut dan cocok untuk digoreng, dibakar, atau dijadikan sup. Ikan ini merupakan sumber protein yang ekonomis dan banyak dikonsumsi oleh masyarakat sehari-hari, terutama sebagai lauk pauk keluarga.",
        nutrition: { protein: "19g", omega3: "0.2g", vitaminD: "2.0mcg", kalori: "90kkal" },
        image: "🐟", color: "#4338CA", stalls: [2, 4, 6, 7], priceChange: "same"
    },
    {
        id: 9, name: "Tenggiri", type: "Laut", price: 95000, availability: "Banyak", origin: "Selat Makassar",
        date: "2026-06-06", description: "Tenggiri adalah ikan laut dengan daging putih yang padat dan rasa gurih yang khas. Ikan ini sering diolah menjadi empek-empek Palembang, siomay, atau digoreng. Tenggiri juga sering dijadikan ikan asin yang sangat populer. Kualitas dagingnya yang baik menjadikan tenggiri salah satu ikan laut yang paling diminati di pasar.",
        nutrition: { protein: "21g", omega3: "1.2g", vitaminD: "4.0mcg", kalori: "110kkal" },
        image: "🐟", color: "#0E7490", stalls: [1, 3, 4, 5], priceChange: "down"
    },
    {
        id: 10, name: "Gurita", type: "Cumi-Gurita", price: 130000, availability: "Sedikit", origin: "Laut Flores",
        date: "2026-06-04", description: "Gurita merupakan seafood premium dengan daging yang kenyal dan rasa gurih khas. Olahan gurita semakin populer di Indonesia, mulai dari gurita bakar, gurita saus padang, hingga gurita sebagai bahan sushi dan sashimi. Memasak gurita membutuhkan teknik khusus agar dagingnya tidak alot dan tetap empuk.",
        nutrition: { protein: "15g", omega3: "0.2g", vitaminD: "1.0mcg", kalori: "82kkal" },
        image: "🐙", color: "#7E22CE", stalls: [3, 7], priceChange: "up"
    },
    {
        id: 11, name: "Kerang Hijau", type: "Kerang-Keong", price: 40000, availability: "Sedang", origin: "Perairan Pantai",
        date: "2026-06-05", description: "Kerang Hijau adalah jenis kerang yang paling populer dan terjangkau di pasaran. Dagingnya yang manis dan gurih sangat cocok untuk diolah menjadi kerang saus tiram, kerang rebus, atau cah kerang. Kerang hijau juga merupakan sumber zat besi dan vitamin B12 yang sangat baik untuk menjaga kesehatan darah.",
        nutrition: { protein: "12g", omega3: "0.4g", vitaminD: "0.8mcg", kalori: "70kkal" },
        image: "🐚", color: "#15803D", stalls: [4, 5, 6], priceChange: "same"
    },
    {
        id: 12, name: "Baronang", type: "Laut", price: 75000, availability: "Sedang", origin: "Perairan Karang",
        date: "2026-06-05", description: "Ikan Baronang hidup di daerah terumbu karang dan dikenal dengan dagingnya yang putih bersih serta rasanya yang lembut dan manis. Ikan ini sering disajikan sebagai ikan bakar atau ikan kukus dengan bumbu sederhana karena rasa aslinya sudah sangat enak. Baronang juga cocok diolah menjadi sup ikan yang menyegarkan.",
        nutrition: { protein: "18g", omega3: "0.2g", vitaminD: "2.5mcg", kalori: "88kkal" },
        image: "🐟", color: "#0891B2", stalls: [2, 5, 7], priceChange: "down"
    },
    {
        id: 13, name: "Udang Galah", type: "Udang", price: 200000, availability: "Sedikit", origin: "Sungai & Tambak",
        date: "2026-06-04", description: "Udang Galah merupakan udang air tawar berukuran besar dengan daging yang tebal, manis, dan sangat gurih. Karena ukurannya yang besar dan kualitasnya yang premium, udang galah sering dijadikan hidangan spesial. Olahan populer termasuk udang galah bakar, butter garlic prawn, dan hidangan fine dining lainnya.",
        nutrition: { protein: "22g", omega3: "0.6g", vitaminD: "2.5mcg", kalori: "95kkal" },
        image: "🦐", color: "#BE123C", stalls: [1, 6], priceChange: "up"
    },
    {
        id: 14, name: "Bawal", type: "Laut", price: 65000, availability: "Banyak", origin: "Laut Jawa",
        date: "2026-06-06", description: "Ikan Bawal memiliki tubuh pipih dan daging putih yang lembut dengan rasa gurih. Bawal hitam dan bawal putih adalah dua jenis yang umum di pasaran. Ikan ini sangat populer untuk dibakar, digoreng, atau dijadikan bahan sup. Harganya yang terjangkau menjadikan bawal sebagai pilihan sehari-hari banyak keluarga Indonesia.",
        nutrition: { protein: "17g", omega3: "0.3g", vitaminD: "2.0mcg", kalori: "85kkal" },
        image: "🐟", color: "#475569", stalls: [1, 2, 3, 4], priceChange: "same"
    },
    {
        id: 15, name: "Layur", type: "Laut", price: 70000, availability: "Sedang", origin: "Selat Makassar",
        date: "2026-06-05", description: "Ikan Layur memiliki tubuh panjang dan ramping dengan daging putih yang lembut. Ikan ini sangat populer di Sulawesi Selatan dan sering diolah menjadi layur bakar, layur goreng tepung, atau sup layur. Keunikan bentuknya yang mirip pita membuat layur mudah dikenali di pasar. Dagingnya yang lembut cocok untuk berbagai metode memasak.",
        nutrition: { protein: "18g", omega3: "0.4g", vitaminD: "1.8mcg", kalori: "82kkal" },
        image: "🐟", color: "#6D28D9", stalls: [3, 5, 6], priceChange: "up"
    },
    {
        id: 16, name: "Tiram", type: "Kerang-Keong", price: 55000, availability: "Sedang", origin: "Perairan Pantai",
        date: "2026-06-05", description: "Tiram adalah kerang premium yang dikenal sebagai afrodisiak alami. Daging tiram yang lembut dan kaya mineral ini bisa dinikmati mentah sebagai oyster, atau diolah menjadi tiram goreng, sup tiram, dan berbagai hidangan lainnya. Tiram segar memiliki rasa laut yang khas dan kaya akan seng, zat besi, dan vitamin B12.",
        nutrition: { protein: "9g", omega3: "0.4g", vitaminD: "1.5mcg", kalori: "68kkal" },
        image: "🐚", color: "#374151", stalls: [4, 7], priceChange: "same"
    }
];

const stallData = [
    {
        id: 1, name: "Lapak Segar Jaya", rating: 4.8, reviewCount: 124,
        location: "Blok A, Nomor 5", description: "Lapak Segar Jaya telah melayani pelanggan selama lebih dari 15 tahun. Dikenal dengan ikan-ikan segar berkualitas tinggi yang langsung didatangkan dari nelayan setempat setiap pagi. Pemilik lapak, Pak Hadi, selalu memastikan kualitas ikan yang dijual memenuhi standar kesegaran terbaik.",
        fish: [1, 2, 4, 7, 9, 13, 14],
        color: "#0A7C6A", lat: -5.14766, lng: 119.43280
    },
    {
        id: 2, name: "Ocean Fresh", rating: 4.6, reviewCount: 98,
        location: "Blok A, Nomor 12", description: "Ocean Fresh menyediakan beragam ikan laut dan tawar dengan harga kompetitif. Dengan sistem pendingin modern, kesegaran ikan selalu terjaga sepanjang hari. Lapak ini juga melayani pemesanan khusus untuk acara dan restoran dalam jumlah besar.",
        fish: [2, 3, 4, 6, 8, 12, 14],
        color: "#0284C7", lat: -5.14750, lng: 119.43320
    },
    {
        id: 3, name: "Nelayan Makmur", rating: 4.7, reviewCount: 112,
        location: "Blok B, Nomor 3", description: "Nelayan Makmur bekerja sama langsung dengan nelayan tradisional di sekitar Makassar. Ikan yang dijual selalu fresh dari tangkapan hari yang sama. Lapak ini juga menyediakan jasa bersih-bersih ikan bagi pembeli yang menginginkannya.",
        fish: [1, 5, 7, 9, 10, 14, 15],
        color: "#7C3AED", lat: -5.14735, lng: 119.43270
    },
    {
        id: 4, name: "Ikan Laut Sejahtera", rating: 4.5, reviewCount: 87,
        location: "Blok B, Nomor 8", description: "Spesialis ikan laut dan hasil laut lainnya. Menyediakan ikan-ikan kualitas restoran dengan harga pasar. Ikan Laut Sejahtera juga menerima pesanan khusus untuk ikan-ikan langka yang tidak selalu tersedia di pasar biasa.",
        fish: [2, 5, 8, 9, 11, 14, 16],
        color: "#D97706", lat: -5.14755, lng: 119.43340
    },
    {
        id: 5, name: "Segar Bahari", rating: 4.9, reviewCount: 156,
        location: "Blok C, Nomor 1", description: "Lapak dengan rating tertinggi di Pasar Ikan Nusantara. Segar Bahari terkenal dengan ikan-ikan premium dan pelayanan yang ramah. Setiap ikan yang dijual telah melalui seleksi ketat untuk memastikan kualitas terbaik. Lapak ini juga menyediakan pengiriman untuk area sekitar pasar.",
        fish: [1, 3, 5, 7, 9, 11, 12, 15],
        color: "#059669", lat: -5.14720, lng: 119.43310
    },
    {
        id: 6, name: "Tambak Utama", rating: 4.4, reviewCount: 76,
        location: "Blok C, Nomor 7", description: "Spesialis ikan tambak dan udang dari tambak-tambak lokal di Pinrang dan Pangkep. Ikan dan udang dijamin segar karena diangkut langsung dari tambak setiap pagi. Harga yang ditawarkan juga sangat kompetitif dibandingkan lapak lainnya.",
        fish: [2, 4, 6, 8, 11, 13, 15],
        color: "#B91C1C", lat: -5.14740, lng: 119.43350
    },
    {
        id: 7, name: "Laut Nusantara", rating: 4.6, reviewCount: 103,
        location: "Blok D, Nomor 2", description: "Laut Nusantara menyediakan ikan-ikan eksotis dan langka selain ikan-ikan umum. Juga menyediakan seafood siap masak untuk kemudahan pembeli. Pelayanan konsultasi pemilihan ikan juga tersedia bagi pembeli yang belum berpengalaman dalam memilih ikan berkualitas.",
        fish: [1, 3, 5, 8, 10, 12, 16],
        color: "#0E7490", lat: -5.14760, lng: 119.43290
    }
];

const reviewData = [
    { id: 1, stallId: 5, user: "Rina Sari", rating: 5, freshness: 5, service: 5, price: 4, text: "Ikan paling segar di pasar ini! Setiap beli di Segar Bahari tidak pernah kecewa. Kesegaran ikan benar-benar terjaga dan pelayanannya sangat ramah. Pemiliknya juga membantu memilih ikan yang terbaik.", date: "2026-06-05" },
    { id: 2, stallId: 1, user: "Ahmad Fadli", rating: 5, freshness: 5, service: 4, price: 5, text: "Sudah langganan di Lapak Segar Jaya selama 5 tahun. Harga yang ditawarkan sangat bersaing dan ikan selalu dalam kondisi segar. Pelayanan konsultasi pemilihan ikan juga sangat membantu.", date: "2026-06-04" },
    { id: 3, stallId: 3, user: "Dewi Lestari", rating: 4, freshness: 4, service: 5, price: 4, text: "Nelayan Makmur pelayanannya luar biasa ramah. Mereka juga menyediakan jasa bersih ikan yang sangat membantu. Harga cukup terjangkau untuk kualitas ikan yang ditawarkan.", date: "2026-06-03" },
    { id: 4, stallId: 2, user: "Budi Santoso", rating: 4, freshness: 4, service: 4, price: 5, text: "Ocean Fresh punya sistem pendingin yang bagus jadi ikan tetap segar meski sudah siang. Harga kompetitif dan pilihan ikan lengkap. Cocok untuk yang beli ikan di jam-jam sudah agak siang.", date: "2026-06-02" },
    { id: 5, stallId: 6, user: "Siti Nurhaliza", rating: 4, freshness: 4, service: 4, price: 5, text: "Tambak Utama tempat terbaik beli ikan tambak dan udang. Harga langsung dari tambak jadi lebih murah. Udang windu-nya segar dan besar-besar. Pasti beli lagi di sini.", date: "2026-06-01" },
    { id: 6, stallId: 4, user: "Hendra Wijaya", rating: 4, freshness: 4, service: 4, price: 4, text: "Ikan Laut Sejahtera punya ikan-ikan yang jarang ditemukan di lapak lain. Cocok untuk yang cari ikan spesial. Kualitas ikan juga tidak mengecewakan.", date: "2026-05-31" },
    { id: 7, stallId: 7, user: "Maya Putri", rating: 5, freshness: 5, service: 5, price: 4, text: "Laut Nusantara punya pilihan ikan eksotis yang menarik. Gurita dan cumi di sini kualitas premium. Pelayanan konsultasi juga sangat membantu untuk yang baru pertama kali memasak seafood.", date: "2026-05-30" },
    { id: 8, stallId: 5, user: "Rizki Pratama", rating: 5, freshness: 5, service: 5, price: 4, text: "Selalu puas belanja di Segar Bahari. Ikan tuna dan kerapu di sini kualitas restoran. Pemiliknya sangat membantu dan jujur soal kesegaran ikan. Highly recommended!", date: "2026-05-29" }
];

// ==================== STATE ====================
let favorites = { fish: JSON.parse(localStorage.getItem('fm_fav_fish') || '[]'), stalls: JSON.parse(localStorage.getItem('fm_fav_stalls') || '[]') };
let currentPage = 'beranda';
let pageHistory = ['beranda'];
let selectedRating = 0;
let map = null;

// ==================== NAVIGATION ====================
function navigateTo(page, pushHistory = true) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${page}`).classList.add('active');

    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelectorAll(`.nav-link[data-page="${page}"]`).forEach(l => l.classList.add('active'));

    document.querySelectorAll('.mobile-nav-item').forEach(l => l.classList.remove('active'));
    document.querySelectorAll(`.mobile-nav-item[data-page="${page}"]`).forEach(l => l.classList.add('active'));

    if (pushHistory && currentPage !== page) {
        pageHistory.push(page);
    }
    currentPage = page;

    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu
    document.getElementById('navMenu').classList.remove('active');

    // Initialize map when navigating to peta
    if (page === 'peta') {
        setTimeout(initMap, 300);
    }

    // Refresh favorites page
    if (page === 'favorit') {
        renderFavorites();
    }

    // Refresh reviews
    if (page === 'review') {
        populateReviewDropdowns();
        renderReviews();
    }
}

function goBack() {
    pageHistory.pop();
    const prev = pageHistory[pageHistory.length - 1] || 'beranda';
    navigateTo(prev, false);
}

// Navigation event listeners
document.querySelectorAll('.nav-link, .mobile-nav-item').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(link.dataset.page);
    });
});

// Mobile menu toggle
document.getElementById('navToggle').addEventListener('click', () => {
    document.getElementById('navMenu').classList.toggle('active');
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ==================== SEARCH ====================
const searchOverlay = document.getElementById('searchOverlay');
const globalSearchInput = document.getElementById('globalSearch');

document.getElementById('searchToggleBtn').addEventListener('click', () => {
    searchOverlay.classList.add('active');
    setTimeout(() => globalSearchInput.focus(), 300);
});

document.getElementById('searchClose').addEventListener('click', () => {
    searchOverlay.classList.remove('active');
});

globalSearchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    const suggestions = document.getElementById('searchSuggestions');
    if (!q) {
        suggestions.innerHTML = '<p class="search-hint">Populer: Tuna, Udang, Kerapu, Bandeng, Cumi</p>';
        return;
    }

    const fishResults = fishData.filter(f => f.name.toLowerCase().includes(q) || f.type.toLowerCase().includes(q));
    const stallResults = stallData.filter(s => s.name.toLowerCase().includes(q));

    let html = '';
    fishResults.slice(0, 5).forEach(f => {
        html += `<div class="search-result-item" onclick="closeSearchAndGoFish(${f.id})">
            <i class="fas fa-fish"></i>
            <div class="result-info"><h4>${f.name}</h4><p>${f.type} - Rp ${formatPrice(f.price)}/kg</p></div>
        </div>`;
    });
    stallResults.slice(0, 3).forEach(s => {
        html += `<div class="search-result-item" onclick="closeSearchAndGoStall(${s.id})">
            <i class="fas fa-store"></i>
            <div class="result-info"><h4>${s.name}</h4><p>${s.location} - Rating ${s.rating}</p></div>
        </div>`;
    });

    if (!html) html = '<p class="search-hint">Tidak ada hasil ditemukan</p>';
    suggestions.innerHTML = html;
});

function closeSearchAndGoFish(id) {
    searchOverlay.classList.remove('active');
    showFishDetail(id);
}

function closeSearchAndGoStall(id) {
    searchOverlay.classList.remove('active');
    showStallDetail(id);
}

function searchFromHero() {
    const q = document.getElementById('heroSearch').value.trim();
    if (q) {
        navigateTo('info-ikan');
        document.getElementById('fishSearch').value = q;
        filterFish();
    }
}

function quickSearch(term) {
    navigateTo('info-ikan');
    document.getElementById('fishSearch').value = term;
    filterFish();
}

// ==================== FORMATTING ====================
function formatPrice(price) {
    return new Intl.NumberFormat('id-ID').format(price);
}

function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= Math.round(rating) ? '<i class="fas fa-star"></i>' : (i - 0.5 <= rating ? '<i class="fas fa-star-half-alt"></i>' : '<i class="far fa-star"></i>');
    }
    return stars;
}

function getAvailBadge(avail) {
    const cls = avail.toLowerCase();
    return `<span class="availability-badge ${cls}"><i class="fas fa-circle" style="font-size:0.5rem"></i> ${avail}</span>`;
}

function getFishCardImg(fish) {
    const gradients = {
        'Laut': 'linear-gradient(135deg, #0A7C6A, #0EA88E)',
        'Tawar': 'linear-gradient(135deg, #475569, #94A3B8)',
        'Udang': 'linear-gradient(135deg, #DC2626, #F87171)',
        'Cumi-Gurita': 'linear-gradient(135deg, #D97706, #FCD34D)',
        'Kerang-Keong': 'linear-gradient(135deg, #15803D, #4ADE80)',
        'Kepiting': 'linear-gradient(135deg, #B91C1C, #FCA5A5)'
    };
    return gradients[fish.type] || 'linear-gradient(135deg, #6366F1, #818CF8)';
}

// ==================== RENDER FISH CARD ====================
function createFishCard(fish) {
    const isFav = favorites.fish.includes(fish.id);
    return `
        <div class="fish-card" onclick="showFishDetail(${fish.id})">
            <div class="fish-card-img" style="background:${getFishCardImg(fish)}">
                <span style="font-size:4rem;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.2))">${fish.image}</span>
                <span class="fish-card-badge badge-${fish.availability.toLowerCase()}">${fish.availability}</span>
                <button class="fish-card-fav ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleFishFav(${fish.id})">
                    <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="fish-card-body">
                <div class="fish-card-name">${fish.name}</div>
                <div class="fish-card-type">${fish.type} - ${fish.origin}</div>
                <div class="fish-card-price">Rp ${formatPrice(fish.price)}/kg</div>
                <div class="fish-card-meta">
                    <span><i class="fas fa-store"></i> ${fish.stalls.length} lapak</span>
                    <span><i class="fas fa-calendar"></i> ${fish.date}</span>
                </div>
            </div>
        </div>`;
}

// ==================== RENDER STALL CARD ====================
function createStallCard(stall) {
    const isFav = favorites.stalls.includes(stall.id);
    const fishNames = stall.fish.slice(0, 4).map(id => fishData.find(f => f.id === id)?.name).filter(Boolean);
    return `
        <div class="stall-card" onclick="showStallDetail(${stall.id})">
            <div class="stall-card-header" style="background:linear-gradient(135deg, ${stall.color}, ${stall.color}dd)">
                <i class="fas fa-store"></i>
                <button class="stall-card-fav ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleStallFav(${stall.id})">
                    <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="stall-card-body">
                <div class="stall-card-name">${stall.name}</div>
                <div class="stall-card-location"><i class="fas fa-map-marker-alt"></i> ${stall.location}</div>
                <div class="stall-card-rating">
                    <span class="stars">${renderStars(stall.rating)}</span>
                    <span class="rating-text">${stall.rating}</span>
                    <span class="review-count">(${stall.reviewCount})</span>
                </div>
                <div class="stall-card-tags">
                    ${fishNames.map(n => `<span>${n}</span>`).join('')}
                    ${stall.fish.length > 4 ? `<span>+${stall.fish.length - 4} lainnya</span>` : ''}
                </div>
            </div>
        </div>`;
}

// ==================== FAVORITES ====================
function toggleFishFav(id) {
    const idx = favorites.fish.indexOf(id);
    if (idx > -1) {
        favorites.fish.splice(idx, 1);
        showToast('Ikan dihapus dari favorit', 'warning');
    } else {
        favorites.fish.push(id);
        showToast('Ikan ditambahkan ke favorit!', 'success');
    }
    localStorage.setItem('fm_fav_fish', JSON.stringify(favorites.fish));
    refreshCurrentView();
}

function toggleStallFav(id) {
    const idx = favorites.stalls.indexOf(id);
    if (idx > -1) {
        favorites.stalls.splice(idx, 1);
        showToast('Lapak dihapus dari favorit', 'warning');
    } else {
        favorites.stalls.push(id);
        showToast('Lapak ditambahkan ke favorit!', 'success');
    }
    localStorage.setItem('fm_fav_stalls', JSON.stringify(favorites.stalls));
    refreshCurrentView();
}

function refreshCurrentView() {
    if (currentPage === 'beranda') renderBeranda();
    if (currentPage === 'info-ikan') filterFish();
    if (currentPage === 'lapak') filterStalls();
    if (currentPage === 'favorit') renderFavorites();
}

// ==================== BERANDA ====================
function renderBeranda() {
    // New fish carousel
    const sortedByDate = [...fishData].sort((a, b) => new Date(b.date) - new Date(a.date));
    document.getElementById('newFishCarousel').innerHTML = sortedByDate.map(f => createFishCard(f)).join('');

    // Price table
    const priceBody = document.getElementById('priceTableBody');
    priceBody.innerHTML = fishData.map(f => {
        let changeIcon = '', changeClass = 'same', changeText = '-';
        if (f.priceChange === 'up') { changeIcon = '<i class="fas fa-arrow-up"></i>'; changeClass = 'up'; changeText = '+5.2%'; }
        else if (f.priceChange === 'down') { changeIcon = '<i class="fas fa-arrow-down"></i>'; changeClass = 'down'; changeText = '-3.1%'; }
        else { changeText = 'Stabil'; }
        return `<tr onclick="showFishDetail(${f.id})" style="cursor:pointer">
            <td><strong>${f.name}</strong></td>
            <td class="price-cell">Rp ${formatPrice(f.price)}</td>
            <td>${getAvailBadge(f.availability)}</td>
            <td><span class="price-change ${changeClass}">${changeIcon} ${changeText}</span></td>
        </tr>`;
    }).join('');

    // Recommended stalls
    const topStalls = [...stallData].sort((a, b) => b.rating - a.rating).slice(0, 3);
    document.getElementById('recommendedStalls').innerHTML = topStalls.map(s => createStallCard(s)).join('');

    // Recommended fish
    const recommendedFish = fishData.filter(f => f.availability === 'Banyak').slice(0, 4);
    document.getElementById('recommendedFish').innerHTML = recommendedFish.map(f => createFishCard(f)).join('');

    // Education
    document.getElementById('eduGrid').innerHTML = `
        <div class="edu-card">
            <div class="edu-img" style="background: linear-gradient(135deg, #667eea, #764ba2)"><i class="fas fa-check-circle"></i></div>
            <div class="edu-content"><span class="edu-tag">Tips</span><h3>Cara Memilih Ikan Segar</h3><p>Perhatikan mata ikan yang cerah, insang merah terang, daging kenyal, dan bau laut alami.</p></div>
        </div>
        <div class="edu-card">
            <div class="edu-img" style="background: linear-gradient(135deg, #f093fb, #f5576c)"><i class="fas fa-heartbeat"></i></div>
            <div class="edu-content"><span class="edu-tag">Kesehatan</span><h3>Manfaat Ikan untuk Kesehatan</h3><p>Sumber protein tinggi, omega-3, dan vitamin D untuk jantung dan otak yang sehat.</p></div>
        </div>
        <div class="edu-card">
            <div class="edu-img" style="background: linear-gradient(135deg, #4facfe, #00f2fe)"><i class="fas fa-snowflake"></i></div>
            <div class="edu-content"><span class="edu-tag">Penyimpanan</span><h3>Cara Menyimpan Ikan</h3><p>Simpan di kulkas suhu 0-4°C, konsumsi 1-2 hari. Untuk jangka panjang, simpan di freezer.</p></div>
        </div>`;

    // Stats animation
    animateStats();
}

function animateStats() {
    animateNumber('statFish', fishData.length);
    animateNumber('statStalls', stallData.length);
    animateNumber('statReviews', reviewData.length);
}

function animateNumber(id, target) {
    const el = document.getElementById(id);
    let current = 0;
    const increment = Math.ceil(target / 30);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = current;
    }, 30);
}

// ==================== FISH LIST & FILTER ====================
function filterFish() {
    const search = document.getElementById('fishSearch').value.toLowerCase().trim();
    const type = document.getElementById('filterType').value;
    const avail = document.getElementById('filterAvailability').value;
    const price = document.getElementById('filterPrice').value;
    const sort = document.getElementById('filterSort').value;

    let filtered = [...fishData];

    if (search) filtered = filtered.filter(f => f.name.toLowerCase().includes(search) || f.origin.toLowerCase().includes(search));
    if (type) filtered = filtered.filter(f => f.type === type);
    if (avail) filtered = filtered.filter(f => f.availability === avail);
    if (price) {
        const [min, max] = price.split('-').map(Number);
        filtered = filtered.filter(f => f.price >= min && f.price <= max);
    }

    // Sort
    switch (sort) {
        case 'name-asc': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
        case 'name-desc': filtered.sort((a, b) => b.name.localeCompare(a.name)); break;
        case 'price-asc': filtered.sort((a, b) => a.price - b.price); break;
        case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
        case 'date-desc': filtered.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
    }

    // Filter tags
    renderFilterTags(search, type, avail, price);

    const grid = document.getElementById('fishGrid');
    const noResults = document.getElementById('noFishResults');
    if (filtered.length) {
        grid.innerHTML = filtered.map(f => createFishCard(f)).join('');
        grid.style.display = '';
        noResults.style.display = 'none';
    } else {
        grid.style.display = 'none';
        noResults.style.display = '';
    }
}

function renderFilterTags(search, type, avail, price) {
    const tags = document.getElementById('filterTags');
    let html = '';
    if (search) html += `<span class="filter-tag">"${search}" <button onclick="clearFilter('search')">&times;</button></span>`;
    if (type) html += `<span class="filter-tag">${type} <button onclick="clearFilter('type')">&times;</button></span>`;
    if (avail) html += `<span class="filter-tag">${avail} <button onclick="clearFilter('avail')">&times;</button></span>`;
    if (price) html += `<span class="filter-tag">Harga <button onclick="clearFilter('price')">&times;</button></span>`;
    tags.innerHTML = html;
}

function clearFilter(which) {
    if (which === 'search') document.getElementById('fishSearch').value = '';
    if (which === 'type') document.getElementById('filterType').value = '';
    if (which === 'avail') document.getElementById('filterAvailability').value = '';
    if (which === 'price') document.getElementById('filterPrice').value = '';
    filterFish();
}

// Fish filter event listeners
document.getElementById('fishSearch').addEventListener('input', filterFish);
document.getElementById('filterType').addEventListener('change', filterFish);
document.getElementById('filterAvailability').addEventListener('change', filterFish);
document.getElementById('filterPrice').addEventListener('change', filterFish);
document.getElementById('filterSort').addEventListener('change', filterFish);

// ==================== FISH DETAIL ====================
function showFishDetail(id) {
    const fish = fishData.find(f => f.id === id);
    if (!fish) return;

    const sellingStalls = stallData.filter(s => s.stalls ? false : s.fish.includes(id));
    // Fix: use fish.stalls array which contains stall IDs
    const stalls = stallData.filter(s => fish.stalls.includes(s.id));

    const detail = document.getElementById('fishDetail');
    detail.innerHTML = `
        <div class="detail-image" style="background:${getFishCardImg(fish)}">
            <span style="font-size:8rem;filter:drop-shadow(0 4px 16px rgba(0,0,0,0.2))">${fish.image}</span>
        </div>
        <div class="detail-info">
            <div class="badge-row">
                ${getAvailBadge(fish.availability)}
                <span class="availability-badge banyak" style="background:rgba(10,124,106,0.1);color:var(--primary)">${fish.type}</span>
            </div>
            <h1>${fish.name}</h1>
            <p class="detail-type">Asal: ${fish.origin}</p>
            <div class="detail-price">Rp ${formatPrice(fish.price)}/kg</div>
            <div class="detail-meta-grid">
                <div class="detail-meta-item">
                    <div class="meta-label">Ketersediaan</div>
                    <div class="meta-value">${fish.availability}</div>
                </div>
                <div class="detail-meta-item">
                    <div class="meta-label">Tanggal Masuk</div>
                    <div class="meta-value">${fish.date}</div>
                </div>
                <div class="detail-meta-item">
                    <div class="meta-label">Jumlah Lapak</div>
                    <div class="meta-value">${stalls.length} lapak</div>
                </div>
                <div class="detail-meta-item">
                    <div class="meta-label">Tren Harga</div>
                    <div class="meta-value" style="color:${fish.priceChange === 'up' ? 'var(--danger)' : fish.priceChange === 'down' ? 'var(--success)' : 'var(--text-light)'}">
                        <i class="fas fa-arrow-${fish.priceChange === 'up' ? 'up' : fish.priceChange === 'down' ? 'down' : 'right'}"></i>
                        ${fish.priceChange === 'up' ? 'Naik' : fish.priceChange === 'down' ? 'Turun' : 'Stabil'}
                    </div>
                </div>
            </div>
            <div class="detail-actions">
                <button class="btn btn-primary" onclick="openCompare(${fish.id})"><i class="fas fa-balance-scale"></i> Bandingkan Harga</button>
                <button class="btn btn-outline" onclick="toggleFishFav(${fish.id})">
                    <i class="${favorites.fish.includes(fish.id) ? 'fas' : 'far'} fa-heart"></i> ${favorites.fish.includes(fish.id) ? 'Hapus Favorit' : 'Tambah Favorit'}
                </button>
            </div>
        </div>
        <div class="detail-description" style="grid-column:1/-1">
            <h3>Deskripsi</h3>
            <p>${fish.description}</p>
        </div>
        <div class="detail-description" style="grid-column:1/-1">
            <h3>Kandungan Gizi (per 100g)</h3>
            <div class="nutrition-grid">
                <div class="nutrition-item"><div class="nut-value">${fish.nutrition.protein}</div><div class="nut-label">Protein</div></div>
                <div class="nutrition-item"><div class="nut-value">${fish.nutrition.omega3}</div><div class="nut-label">Omega-3</div></div>
                <div class="nutrition-item"><div class="nut-value">${fish.nutrition.vitaminD}</div><div class="nut-label">Vitamin D</div></div>
                <div class="nutrition-item"><div class="nut-value">${fish.nutrition.kalori}</div><div class="nut-label">Kalori</div></div>
            </div>
        </div>
        <div class="detail-description" style="grid-column:1/-1">
            <h3>Lapak yang Menjual ${fish.name}</h3>
            <div class="stalls-grid">
                ${stalls.map(s => createStallCard(s)).join('')}
            </div>
        </div>`;

    navigateTo('detail-ikan');
}

// ==================== STALL LIST & FILTER ====================
function filterStalls() {
    const search = document.getElementById('stallSearch').value.toLowerCase().trim();
    const sort = document.getElementById('stallSort').value;

    let filtered = [...stallData];
    if (search) filtered = filtered.filter(s => s.name.toLowerCase().includes(search) || s.location.toLowerCase().includes(search));

    if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sort === 'name-asc') filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'name-desc') filtered.sort((a, b) => b.name.localeCompare(a.name));

    const grid = document.getElementById('stallsGrid');
    const noResults = document.getElementById('noStallResults');
    if (filtered.length) {
        grid.innerHTML = filtered.map(s => createStallCard(s)).join('');
        grid.style.display = '';
        noResults.style.display = 'none';
    } else {
        grid.style.display = 'none';
        noResults.style.display = '';
    }
}

document.getElementById('stallSearch').addEventListener('input', filterStalls);
document.getElementById('stallSort').addEventListener('change', filterStalls);

// ==================== STALL DETAIL ====================
function showStallDetail(id) {
    const stall = stallData.find(s => s.id === id);
    if (!stall) return;

    const fishes = fishData.filter(f => f.stalls.includes(stall.id));
    const stallReviews = reviewData.filter(r => r.stallId === stall.id);

    const detail = document.getElementById('stallDetail');
    detail.innerHTML = `
        <div class="stall-detail-header" style="background:linear-gradient(135deg, ${stall.color}, ${stall.color}cc)">
            <i class="fas fa-store" style="color:rgba(255,255,255,0.7)"></i>
        </div>
        <div class="stall-detail-info">
            <h1>${stall.name}</h1>
            <div class="stall-card-rating" style="margin:0.75rem 0">
                <span class="stars">${renderStars(stall.rating)}</span>
                <span class="rating-text">${stall.rating}</span>
                <span class="review-count">(${stall.reviewCount} review)</span>
            </div>
            <div class="stall-detail-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${stall.location}</span>
                <span><i class="fas fa-fish"></i> ${fishes.length} jenis ikan</span>
            </div>
            <p style="margin-top:1rem;line-height:1.8;color:var(--text-light)">${stall.description}</p>
            <div class="detail-actions" style="margin-top:1.5rem">
                <button class="btn btn-primary" onclick="navigateTo('peta')"><i class="fas fa-map-marked-alt"></i> Lihat di Peta</button>
                <button class="btn btn-outline" onclick="toggleStallFav(${stall.id})">
                    <i class="${favorites.stalls.includes(stall.id) ? 'fas' : 'far'} fa-heart"></i> ${favorites.stalls.includes(stall.id) ? 'Hapus Favorit' : 'Tambah Favorit'}
                </button>
            </div>
        </div>
        <div class="stall-fish-list">
            <h3>Ikan yang Dijual</h3>
            <div class="fish-grid">
                ${fishes.map(f => createFishCard(f)).join('')}
            </div>
        </div>`;

    navigateTo('detail-lapak');
}

// ==================== MAP ====================
function initMap() {
    if (map) {
        map.invalidateSize();
        return;
    }

    map = L.map('marketMap').setView([-5.14750, 119.43310], 17);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Add markers
    stallData.forEach(stall => {
        const icon = L.divIcon({
            className: 'custom-marker',
            html: stall.id,
            iconSize: [32, 32],
            iconAnchor: [16, 16]
        });

        const marker = L.marker([stall.lat, stall.lng], { icon }).addTo(map);
        marker.bindPopup(`
            <strong style="font-size:1rem">${stall.name}</strong><br>
            <span style="color:#64748B">${stall.location}</span><br>
            <span style="color:#F59E0B">${'★'.repeat(Math.round(stall.rating))}</span> ${stall.rating}
        `);

        marker.on('click', () => {
            document.querySelectorAll('.map-stall-item').forEach(i => i.classList.remove('active'));
            const el = document.querySelector(`.map-stall-item[data-id="${stall.id}"]`);
            if (el) el.classList.add('active');
        });
    });

    renderMapStallList();
}

function renderMapStallList() {
    const list = document.getElementById('mapStallList');
    list.innerHTML = stallData.map(s => `
        <div class="map-stall-item" data-id="${s.id}" onclick="focusStall(${s.id})">
            <div class="map-stall-icon" style="background:${s.color}">${s.id}</div>
            <div class="map-stall-info">
                <h4>${s.name}</h4>
                <p>${s.location} - ${s.rating} ★</p>
            </div>
        </div>
    `).join('');
}

function focusStall(id) {
    const stall = stallData.find(s => s.id === id);
    if (!stall || !map) return;

    map.setView([stall.lat, stall.lng], 18, { animate: true });

    document.querySelectorAll('.map-stall-item').forEach(i => i.classList.remove('active'));
    document.querySelector(`.map-stall-item[data-id="${id}"]`)?.classList.add('active');
}

document.getElementById('mapStallSearch').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.map-stall-item').forEach(item => {
        const name = item.querySelector('h4').textContent.toLowerCase();
        item.style.display = name.includes(q) ? '' : 'none';
    });
});

// ==================== REVIEWS ====================
function populateReviewDropdowns() {
    const stallSelect = document.getElementById('reviewStall');
    const filterSelect = document.getElementById('reviewFilterStall');
    const options = '<option value="">Pilih Lapak</option>' + stallData.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    stallSelect.innerHTML = options;
    filterSelect.innerHTML = '<option value="">Semua Lapak</option>' + stallData.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
}

function renderReviews() {
    const filter = document.getElementById('reviewFilterStall').value;
    let filtered = [...reviewData];
    if (filter) filtered = filtered.filter(r => r.stallId === parseInt(filter));
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    document.getElementById('reviewsList').innerHTML = filtered.map(r => {
        const stall = stallData.find(s => s.id === r.stallId);
        return `
            <div class="review-card">
                <div class="review-header">
                    <div class="review-user">
                        <div class="review-avatar">${r.user.charAt(0)}</div>
                        <div class="review-user-info">
                            <h4>${r.user}</h4>
                            <span class="review-date">${r.date}</span>
                        </div>
                    </div>
                    <span class="review-stall-name">${stall?.name || ''}</span>
                </div>
                <div class="review-body">${r.text}</div>
                <div class="review-scores">
                    <div class="review-score-item"><i class="fas fa-star"></i> Rating: <span>${r.rating}/5</span></div>
                    <div class="review-score-item"><i class="fas fa-snowflake"></i> Kesegaran: <span>${r.freshness}/5</span></div>
                    <div class="review-score-item"><i class="fas fa-concierge-bell"></i> Pelayanan: <span>${r.service}/5</span></div>
                    <div class="review-score-item"><i class="fas fa-tag"></i> Harga: <span>${r.price}/5</span></div>
                </div>
            </div>`;
    }).join('');
}

document.getElementById('reviewFilterStall').addEventListener('change', renderReviews);

// Star rating
document.querySelectorAll('#starRating i').forEach(star => {
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.dataset.rating);
        document.querySelectorAll('#starRating i').forEach((s, i) => {
            s.className = i < selectedRating ? 'fas fa-star active' : 'far fa-star';
        });
    });
    star.addEventListener('mouseenter', () => {
        const rating = parseInt(star.dataset.rating);
        document.querySelectorAll('#starRating i').forEach((s, i) => {
            s.className = i < rating ? 'fas fa-star active' : 'far fa-star';
        });
    });
});

document.getElementById('starRating').addEventListener('mouseleave', () => {
    document.querySelectorAll('#starRating i').forEach((s, i) => {
        s.className = i < selectedRating ? 'fas fa-star active' : 'far fa-star';
    });
});

function submitReview(e) {
    e.preventDefault();
    const stallId = parseInt(document.getElementById('reviewStall').value);
    const text = document.getElementById('reviewText').value.trim();
    const freshness = parseInt(document.getElementById('reviewFreshness').value);
    const service = parseInt(document.getElementById('reviewService').value);
    const price = parseInt(document.getElementById('reviewPrice').value);

    if (!stallId || !selectedRating || !text) {
        showToast('Harap lengkapi semua field!', 'error');
        return;
    }

    const newReview = {
        id: reviewData.length + 1,
        stallId,
        user: 'Pengguna',
        rating: selectedRating,
        freshness,
        service,
        price,
        text,
        date: new Date().toISOString().split('T')[0]
    };

    reviewData.push(newReview);
    renderReviews();
    e.target.reset();
    selectedRating = 0;
    document.querySelectorAll('#starRating i').forEach(s => s.className = 'far fa-star');
    showToast('Review berhasil dikirim!', 'success');
}

// ==================== FAVORITES PAGE ====================
function switchFavTab(tab) {
    document.querySelectorAll('.fav-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.fav-tab[data-tab="${tab}"]`).classList.add('active');
    document.getElementById('favFishContent').style.display = tab === 'fish' ? '' : 'none';
    document.getElementById('favStallContent').style.display = tab === 'stall' ? '' : 'none';
}

function renderFavorites() {
    const favFishes = fishData.filter(f => favorites.fish.includes(f.id));
    const favStalls = stallData.filter(s => favorites.stalls.includes(s.id));

    const fishGrid = document.getElementById('favFishGrid');
    const noFavFish = document.getElementById('noFavFish');
    if (favFishes.length) {
        fishGrid.innerHTML = favFishes.map(f => createFishCard(f)).join('');
        fishGrid.style.display = '';
        noFavFish.style.display = 'none';
    } else {
        fishGrid.style.display = 'none';
        noFavFish.style.display = '';
    }

    const stallGrid = document.getElementById('favStallGrid');
    const noFavStall = document.getElementById('noFavStall');
    if (favStalls.length) {
        stallGrid.innerHTML = favStalls.map(s => createStallCard(s)).join('');
        stallGrid.style.display = '';
        noFavStall.style.display = 'none';
    } else {
        stallGrid.style.display = 'none';
        noFavStall.style.display = '';
    }
}

// ==================== COMPARE PRICES ====================
function openCompare(fishId) {
    const fish = fishData.find(f => f.id === fishId);
    if (!fish) return;

    const stalls = stallData.filter(s => fish.stalls.includes(s.id));
    const prices = stalls.map(s => ({ ...s, fishPrice: fish.price }));
    const minPrice = Math.min(...prices.map(p => p.fishPrice));

    document.getElementById('compareContent').innerHTML = `
        <h3 style="margin-bottom:1rem">${fish.image} Harga ${fish.name} di Berbagai Lapak</h3>
        ${prices.map(p => `
            <div class="compare-item ${p.fishPrice === minPrice ? 'compare-best' : ''}" onclick="showStallDetail(${p.id})" style="cursor:pointer">
                <div>
                    <div class="compare-stall">${p.name}</div>
                    <div style="font-size:0.8rem;color:var(--text-lighter)">${p.location} - ${p.rating} ★</div>
                    ${p.fishPrice === minPrice ? '<div style="font-size:0.75rem;color:var(--success);font-weight:600;margin-top:0.25rem">Harga Terbaik!</div>' : ''}
                </div>
                <div class="compare-price">Rp ${formatPrice(p.fishPrice)}/kg</div>
            </div>
        `).join('')}
    `;

    document.getElementById('compareModal').classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// Close modal on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
});

// ==================== TOAST ====================
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const icons = { success: 'fas fa-check-circle', error: 'fas fa-times-circle', warning: 'fas fa-exclamation-circle' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="${icons[type]}"></i><p>${message}</p>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    renderBeranda();
    filterFish();
    filterStalls();
    populateReviewDropdowns();
    renderReviews();
});
