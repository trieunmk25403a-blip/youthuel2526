// =============================================
// DANH SÁCH 168 XÃ/PHƯỜNG
// =============================================
const WARD_LIST = [
    "Phường Sài Gòn","Phường Tân Định","Phường Bến Thành","Phường Cầu Ông Lãnh","Phường Bàn Cờ",
    "Phường Xuân Hòa","Phường Nhiêu Lộc","Phường Xóm Chiếu","Phường Khánh Hội","Phường Vĩnh Hội",
    "Phường Chợ Quán","Phường An Đông","Phường Chợ Lớn","Phường Bình Tây","Phường Bình Tiên",
    "Phường Bình Phú","Phường Phú Lâm","Phường Tân Thuận","Phường Phú Thuận","Phường Tân Mỹ",
    "Phường Tân Hưng","Phường Chánh Hưng","Phường Phú Định","Phường Bình Đông","Phường Diên Hồng",
    "Phường Vườn Lài","Phường Hòa Hưng","Phường Minh Phụng","Phường Bình Thới","Phường Hòa Bình",
    "Phường Phú Thọ","Phường Đông Hưng Thuận","Phường Trung Mỹ Tây","Phường Tân Thới Hiệp",
    "Phường Thới An","Phường An Phú Đông","Phường An Lạc","Phường Bình Tân","Phường Tân Tạo",
    "Phường Bình Trị Đông","Phường Bình Hưng Hòa","Phường Gia Định","Phường Bình Thạnh",
    "Phường Bình Lợi Trung","Phường Thạnh Mỹ Tây","Phường Bình Quới","Phường Hạnh Thông",
    "Phường An Nhơn","Phường Gò Vấp","Phường An Hội Đông","Phường Thông Tây Hội",
    "Phường An Hội Tây","Phường Đức Nhuận","Phường Cầu Kiệu","Phường Phú Nhuận",
    "Phường Tân Sơn Hòa","Phường Tân Sơn Nhất","Phường Tân Hòa","Phường Bảy Hiền",
    "Phường Tân Bình","Phường Tân Sơn","Phường Tây Thạnh","Phường Tân Sơn Nhì",
    "Phường Phú Thọ Hòa","Phường Tân Phú","Phường Phú Thạnh","Phường Hiệp Bình",
    "Phường Thủ Đức","Phường Tam Bình","Phường Linh Xuân","Phường Tăng Nhơn Phú",
    "Phường Long Bình","Phường Long Phước","Phường Long Trường","Phường Cát Lái",
    "Phường Bình Trưng","Phường Phước Long","Phường An Khánh","Phường Đông Hòa",
    "Phường Dĩ An","Phường Tân Đông Hiệp","Phường An Phú","Phường Bình Hòa",
    "Phường Lái Thiêu","Phường Thuận An","Phường Thuận Giao","Phường Thủ Dầu Một",
    "Phường Phú Lợi","Phường Chánh Hiệp","Phường Bình Dương","Phường Hòa Lợi",
    "Phường Phú An","Phường Tây Nam","Phường Long Nguyên","Phường Bến Cát",
    "Phường Chánh Phú Hòa","Phường Vĩnh Tân","Phường Bình Cơ","Phường Tân Uyên",
    "Phường Tân Hiệp","Phường Tân Khánh","Phường Vũng Tàu","Phường Tam Thắng",
    "Phường Rạch Dừa","Phường Phước Thắng","Phường Long Hương","Phường Bà Rịa",
    "Phường Tam Long","Phường Tân Hải","Phường Tân Phước","Phường Phú Mỹ",
    "Phường Tân Thành","Xã Vĩnh Lộc","Xã Tân Vĩnh Lộc","Xã Bình Lợi",
    "Xã Tân Nhựt","Xã Bình Chánh","Xã Hưng Long","Xã Bình Hưng","Xã Bình Khánh",
    "Xã An Thới Đông","Xã Cần Giờ","Xã Củ Chi","Xã Tân An Hội","Xã Thái Mỹ",
    "Xã An Nhơn Tây","Xã Nhuận Đức","Xã Phú Hòa Đông","Xã Bình Mỹ",
    "Xã Đông Thạnh","Xã Hóc Môn","Xã Xuân Thới Sơn","Xã Bà Điểm","Xã Nhà Bè",
    "Xã Hiệp Phước","Xã Thường Tân","Xã Bắc Tân Uyên","Xã Phú Giáo",
    "Xã Phước Hòa","Xã Phước Thành","Xã An Long","Xã Trừ Văn Thố","Xã Bàu Bàng",
    "Xã Long Hòa","Xã Thanh An","Xã Dầu Tiếng","Xã Minh Thạnh","Xã Châu Pha",
    "Xã Long Hải","Xã Long Điền","Xã Phước Hải","Xã Đất Đỏ","Xã Nghĩa Thành",
    "Xã Ngãi Giao","Xã Kim Long","Xã Châu Đức","Xã Bình Giã","Xã Xuân Sơn","Xã Hồ Tràm",
    "Xã Xuyên Mộc","Xã Hòa Hội","Xã Bàu Lâm","Đặc khu Côn Đảo",
    "Xã Bình Châu","Xã Hòa Hiệp","Xã Long Sơn","Xã Thạnh An","Phường Thới Hòa"
];

// =============================================
// GLOBAL DATA
// =============================================
let siteData = {};
let wardsData = [];
let featuredData = [];
let newsData = [];

// =============================================
// NAVBAR SCROLL
// =============================================
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// =============================================
fetch('hcm_168_wards.json')
    .then(r => r.json())
    .then(data => {
        window.geoData = data;
    }).catch(() => {});

// =============================================
// SEARCH
// =============================================
const heroInput = document.getElementById('hero-search-input');
const heroSugg = document.getElementById('hero-suggestions');

heroInput.addEventListener('input', function () {
    const q = this.value.toLowerCase().trim();
    heroSugg.innerHTML = '';
    if (!q) { heroSugg.classList.remove('active'); return; }
    const matches = WARD_LIST.filter(w => w.toLowerCase().includes(q)).slice(0, 10);
    if (matches.length > 0) {
        heroSugg.classList.add('active');
        matches.forEach(name => {
            const d = document.createElement('div');
            d.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${name}`;
            d.onclick = () => { window.location.href = 'hcm_map.html#' + toSlug(name); };
            heroSugg.appendChild(d);
        });
    } else { heroSugg.classList.remove('active'); }
});

document.addEventListener('click', e => {
    if (!e.target.closest('.hero-search')) heroSugg.classList.remove('active');
});

function doSearch() {
    const q = heroInput.value.trim();
    if (!q) return;
    const match = WARD_LIST.find(w => w.toLowerCase().includes(q.toLowerCase()));
    if (match) window.location.href = 'hcm_map.html#' + toSlug(match);
}

heroInput.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

// =============================================
// SLUG HELPER
// =============================================
function removeVietnameseTones(s) {
    s = s.replace(/đ/g, 'd').replace(/Đ/g, 'D');
    var result = '';
    var nfd = s.normalize('NFD');
    for (var i = 0; i < nfd.length; i++) {
        var ch = nfd[i];
        var code = ch.charCodeAt(0);
        if (code === 0x0323) { result += 'z'; }
        else if (code >= 0x0300 && code <= 0x036f) { }
        else { result += ch; }
    }
    return result;
}

function toSlug(name) {
    return removeVietnameseTones(name).toLowerCase().replace(/[^a-z0-9]/g, '') + 'tphcm';
}

// =============================================
// TOAST
// =============================================
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

// =============================================
// CAROUSEL
// =============================================
let carouselIdx = 0;

function slideCarousel(dir) {
    const track = document.getElementById('featured-track');
    const cards = track.querySelectorAll('.featured-card');
    if (cards.length === 0) return;
    const cardW = cards[0].offsetWidth + 24;
    const maxIdx = Math.max(0, cards.length - Math.floor(track.parentElement.offsetWidth / cardW));
    carouselIdx = Math.max(0, Math.min(maxIdx, carouselIdx + dir));
    track.style.transform = `translateX(-${carouselIdx * cardW}px)`;
}

function getPolygonCentroid(coords) {
    // Handle both Polygon and MultiPolygon
    var ring = coords;
    if (ring && ring[0] && Array.isArray(ring[0]) && Array.isArray(ring[0][0])) {
        ring = ring[0]; // first ring of polygon
    }
    if (!ring || ring.length === 0) return null;
    var sumLat = 0, sumLng = 0, count = 0;
    for (var i = 0; i < ring.length; i++) {
        if (Array.isArray(ring[i]) && ring[i].length >= 2) {
            sumLng += ring[i][0];
            sumLat += ring[i][1];
            count++;
        }
    }
    if (count === 0) return null;
    return [sumLat / count, sumLng / count];
}

function findWardFeature(wardName) {
    if (!window.geoData || !window.geoData.features) return null;
    return window.geoData.features.find(function(f) {
        return f.properties && f.properties.name === wardName;
    }) || null;
}

function renderFeatured(data) {
    const track = document.getElementById('featured-track');
    if (!data || data.length === 0) {
        const defaults = [
            "Phường Sài Gòn", 
            "Phường Bến Thành", 
            "Phường Cầu Ông Lãnh", 
            "Phường Xuân Hòa", 
            "Phường Nhiêu Lộc"
        ];
        
        const localImgs = [
            'phường sài gòn.jpg',
            'phư bến thành.JPG',
            'phường cầu ông lãnh.JPG',
            'phường xuân hòa.JPG',
            'phường nhiêu lộc.JPG'
        ];

        track.innerHTML = defaults.map((name, idx) => {
            return `
                <div class="featured-card" onclick="window.location.href='hcm_map.html#${toSlug(name)}'">
                    <img class="featured-card-img" src="${localImgs[idx]}" alt="${name}" onerror="this.style.display='none'">
                    <div class="featured-card-body">
                        <h4>${name}</h4>
                        <div class="fc-meta"><span>Xem chi tiết →</span></div>
                    </div>
                </div>
            `;
        }).join('');
        return;
    }
}

function driveToImg(url) {
    if (!url) return '';
    const m = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    return m ? 'https://lh3.googleusercontent.com/d/' + m[1] : url;
}

// =============================================
// NEWS
// =============================================
function renderNews(data) {
    const grid = document.getElementById('news-grid');
    if (!data || data.length === 0) {
        grid.innerHTML = '<p class="no-data-msg">Chưa có tin tức.</p>';
        return;
    }
    grid.innerHTML = data.map(item => {
        const imgHtml = item.anh
            ? `<img class="news-card-img" src="${driveToImg(item.anh)}" alt="${item.tieu_de}" onerror="this.style.display='none'">`
            : '';
        return `
            <div class="news-card" ${item.link ? `onclick="window.open('${item.link}','_blank')" style="cursor:pointer"` : ''}>
                ${imgHtml}
                <div class="news-card-body">
                    ${item.ngay ? `<div class="news-date">${item.ngay}</div>` : ''}
                    <h4>${item.tieu_de || ''}</h4>
                    <p>${item.mo_ta || ''}</p>
                </div>
            </div>
        `;
    }).join('');
}

// =============================================
// APPLY SITE SETTINGS
// =============================================
function applySiteData(d) {
    if (!d) return;
    if (d.tieu_de) document.getElementById('hero-title').innerHTML = d.tieu_de.replace(/\\n/g, '<br>');
    if (d.mo_ta_ngan) document.getElementById('hero-subtitle').textContent = d.mo_ta_ngan;
    if (d.dan_so_tong) document.getElementById('stat-pop-value').textContent = d.dan_so_tong;
    if (d.dien_tich_tong) document.getElementById('stat-area-value').textContent = d.dien_tich_tong;
    if (d.tru_so_chinh) document.getElementById('stat-hq-value').textContent = d.tru_so_chinh;
    if (d.gioi_thieu) document.getElementById('intro-body').innerHTML = '<p>' + d.gioi_thieu + '</p>';
    if (d.gioi_thieu_title) document.getElementById('intro-heading').textContent = d.gioi_thieu_title;
    if (d.banner_url) {
        var bi = document.getElementById('hero-bg-img');
        bi.src = d.banner_url;
        bi.style.opacity = '0.4';
    }
    if (d.overview_map_url) {
        document.getElementById('overview-map-img').src = d.overview_map_url;
    }
    document.getElementById('stat-pop').style.display = d.dan_so_tong ? '' : 'none';
    document.getElementById('stat-area').style.display = d.dien_tich_tong ? '' : 'none';
    document.getElementById('stat-hq').style.display = d.tru_so_chinh ? '' : 'none';
}

// =============================================
// LOAD DATA: localStorage (cache) -> Firebase (source)
// =============================================
function loadSavedData() {
    try {
        var saved = localStorage.getItem('homeData');
        if (saved) {
            var parsed = JSON.parse(saved);
            if (parsed.siteData) { siteData = parsed.siteData; applySiteData(siteData); }
            if (parsed.newsData && parsed.newsData.length > 0) { newsData = parsed.newsData; renderNews(newsData); }
        }
    } catch (e) {}
    renderFeatured([]);
    loadFromFirebase();
}

function loadFromFirebase() {
    try {
        if (typeof firebase === 'undefined' || !firebase.apps.length) return;
        var db = firebase.firestore();

        // Site config
        db.collection('siteConfig').doc('main').get().then(function(doc) {
            if (doc.exists) {
                var d = doc.data();
                // Apply ALL site data from Firebase (covers first-time visitors with no cache)
                applySiteData(d);
                // Cache to localStorage
                var s = JSON.parse(localStorage.getItem('homeData') || '{}');
                s.siteData = d;
                localStorage.setItem('homeData', JSON.stringify(s));
            }
        }).catch(function(){});

        // News
        db.collection('siteConfig').doc('news').get().then(function(doc) {
            if (doc.exists && doc.data().items) {
                newsData = doc.data().items;
                renderNews(newsData);
            }
        }).catch(function(){});

        // Featured wards from Firebase
        db.collection('wards').get().then(function(snap) {
            var all = [];
            snap.forEach(function(doc) { var d = doc.data(); d._slug = doc.id; all.push(d); });
            
            // Danh sách 5 phường cố định theo yêu cầu
            var fixedList = [
                "Phường Sài Gòn", 
                "Phường Bến Thành", 
                "Phường Cầu Ông Lãnh", 
                "Phường Xuân Hòa", 
                "Phường Nhiêu Lộc"
            ];
            
            var displayWards = fixedList.map(function(name) {
                var slug = toSlug(name);
                var fbData = all.find(w => w._slug === slug);
                if (fbData) {
                    fbData.name = name;
                    return fbData;
                }
                return { name: name, _slug: slug };
            });
            
            renderFeaturedFB(displayWards);
        }).catch(function(){});
    } catch (e) {}
}

function renderFeaturedFB(wards) {
    var track = document.getElementById('featured-track');
    // Ảnh local fallback cho 5 phường tiêu biểu
    var localImages = {
        'phuongsaigontphcm': 'phường sài gòn.jpg',
        'phuongbenthanhtphcm': 'phư bến thành.JPG',
        'phuongcauonglanhtphcm': 'phường cầu ông lãnh.JPG',
        'phuongxuanhoatphcm': 'phường xuân hòa.JPG',
        'phuongnhieuloctphcm': 'phường nhiêu lộc.JPG'
    };

    track.innerHTML = wards.map(function(w, idx) {
        var slug = w._slug || toSlug(w.name);
        
        var imgSrc = w.featuredImage ? driveToImg(w.featuredImage) : (localImages[slug] || '');
        
        var imgH = imgSrc 
            ? '<img class="featured-card-img" src="' + imgSrc + '" alt="' + w.name + '" onerror="this.style.display=\'none\'">'
            : '<div class="featured-card-map" style="height:180px;background:var(--primary-light);display:flex;align-items:center;justify-content:center;color:white;font-size:2rem;"><i class="fas fa-image"></i></div>';
        
        var meta = '';
        if (w.population) meta += '<span>Dân số: ' + w.population + '</span>';
        if (w.area) meta += '<span>Diện tích: ' + w.area + '</span>';
        
        return '<div class="featured-card" onclick="window.location.href=\'hcm_map.html#' + slug + '\'">' +
            imgH + '<div class="featured-card-body"><h4>' + (w.name || '') + '</h4>' +
            '<div class="fc-meta">' + (meta || '<span>Xem chi tiết →</span>') + '</div></div></div>';
    }).join('');
}

// =============================================
// ĐỔI ẢNH BẢN ĐỒ
// =============================================
function changeOverviewMap() {
    if (!isEditing) return;
    const url = prompt('Nhập link ảnh bản đồ mới:\n(Google Drive link hoặc URL trực tiếp)', '');
    if (!url) return;
    let imgUrl = driveToImg(url);
    
    document.getElementById('overview-map-img').src = imgUrl;
    showToast('🗺️ Đã đổi ảnh bản đồ! Nhấn "Lưu" để cập nhật.');
}

// =============================================
// ĐỔI ẢNH ĐỊA PHƯƠNG NỔI BẬT
// =============================================
function changeCardImage(slug, idx) {
    if (!isEditing) return;
    const url = prompt('Nhập link ảnh mới cho phường này:\n(Google Drive link hoặc URL trực tiếp)', '');
    if (!url) return;
    let imgUrl = driveToImg(url);
    
    if (!window.pendingWardImages) window.pendingWardImages = {};
    window.pendingWardImages[slug] = imgUrl;

    var cards = document.querySelectorAll('.featured-card');
    if (cards[idx]) {
        var card = cards[idx];
        var mapEl = card.querySelector('.featured-card-map');
        var imgEl = card.querySelector('.featured-card-img');
        if (mapEl) {
            var newImg = document.createElement('img');
            newImg.className = 'featured-card-img';
            newImg.src = imgUrl;
            newImg.alt = slug;
            mapEl.parentNode.replaceChild(newImg, mapEl);
        } else if (imgEl) {
            imgEl.src = imgUrl;
        }
    }
    showToast('🖼️ Đã đổi ảnh! Nhấn "Lưu" để cập nhật lên hệ thống.');
}
// =============================================
// INIT
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    // Init Firebase FIRST so loadFromFirebase can read data
    try {
        if (typeof firebase !== 'undefined' && !firebase.apps.length) {
            firebase.initializeApp({
                apiKey: "AIzaSyAtKb9xhGcgQI1tCJr9VulHsdzoeNvsC_4",
                authDomain: "cttnyouthuel2526.firebaseapp.com",
                projectId: "cttnyouthuel2526",
                storageBucket: "cttnyouthuel2526.firebasestorage.app",
                messagingSenderId: "1018178134599",
                appId: "1:1018178134599:web:d40715d06886c723350762"
            });
        }
    } catch (e) { console.log('Firebase early init:', e); }

    // Now load data (Firebase is ready, so loadFromFirebase will work)
    loadSavedData();
    initAdminSystem();
});

// =============================================
// FIREBASE + ADMIN SYSTEM
// =============================================
let firebaseApp, firebaseAuth;
let isAdmin = false;
let isEditing = false;
let editBackup = {};

function initAdminSystem() {
    try {
        if (!firebase.apps.length) {
            firebase.initializeApp({
                apiKey: "AIzaSyAtKb9xhGcgQI1tCJr9VulHsdzoeNvsC_4",
                authDomain: "cttnyouthuel2526.firebaseapp.com",
                projectId: "cttnyouthuel2526",
                storageBucket: "cttnyouthuel2526.firebasestorage.app",
                messagingSenderId: "1018178134599",
                appId: "1:1018178134599:web:d40715d06886c723350762"
            });
        }
        firebaseAuth = firebase.auth();
        firebaseAuth.onAuthStateChanged(user => {
            const fab = document.getElementById('admin-fab');
            if (user) {
                isAdmin = true;
                fab.style.display = 'flex';
                fab.innerHTML = '<i class="fas fa-pen"></i>';
                fab.title = 'Chỉnh sửa trang';
            } else {
                isAdmin = false;
                fab.style.display = 'none';
                if (isEditing) cancelEdits();
            }
        });
    } catch (e) {
        console.log('Firebase init skipped:', e);
    }

    document.getElementById('admin-fab').addEventListener('click', () => {
        if (isAdmin) { toggleEditMode(); }
        else {
            document.getElementById('admin-login-overlay').classList.add('active');
            document.getElementById('fab-login-user').focus();
        }
    });

    const passInput = document.getElementById('fab-login-pass');
    if (passInput) {
        passInput.addEventListener('keydown', e => { if (e.key === 'Enter') fabLogin(); });
    }
}

// =============================================
// LOGIN FROM FAB
// =============================================
function fabLogin() {
    const user = document.getElementById('fab-login-user').value.trim();
    const pass = document.getElementById('fab-login-pass').value.trim();
    const errorEl = document.getElementById('fab-login-error');
    if (user === 'admin' && pass === 'admin') {
        errorEl.textContent = '';
        firebaseAuth.signInAnonymously().then(() => {
            document.getElementById('admin-login-overlay').classList.remove('active');
            showToast('✅ Đăng nhập admin thành công!');
        }).catch(() => {
            isAdmin = true;
            document.getElementById('admin-login-overlay').classList.remove('active');
            showToast('✅ Đăng nhập admin (offline)!');
        });
    } else {
        errorEl.textContent = '❌ Sai tài khoản hoặc mật khẩu!';
    }
}

// =============================================
// EDIT MODE
// =============================================
function toggleEditMode() { isEditing ? cancelEdits() : startEditing(); }

function startEditing() {
    isEditing = true;
    editBackup = {};
    document.querySelectorAll('[data-editable]').forEach(el => {
        editBackup[el.getAttribute('data-editable')] = el.innerHTML;
        el.contentEditable = 'true';
        el.classList.add('editing');
    });
    document.getElementById('hero').classList.add('edit-mode');
    document.body.classList.add('edit-mode');
    editBackup._bannerSrc = document.getElementById('hero-bg-img').src;
    editBackup._overviewMapSrc = document.getElementById('overview-map-img').src;
    const fab = document.getElementById('admin-fab');
    fab.classList.add('editing');
    fab.innerHTML = '<i class="fas fa-times"></i>';
    document.getElementById('admin-toolbar').style.display = 'flex';
    showToast('✏️ Chế độ chỉnh sửa đã bật!');
}

function cancelEdits() {
    document.querySelectorAll('[data-editable]').forEach(el => {
        const key = el.getAttribute('data-editable');
        if (editBackup[key] !== undefined) el.innerHTML = editBackup[key];
        el.contentEditable = 'false';
        el.classList.remove('editing');
    });
    if (editBackup._bannerSrc) document.getElementById('hero-bg-img').src = editBackup._bannerSrc;
    if (editBackup._overviewMapSrc) document.getElementById('overview-map-img').src = editBackup._overviewMapSrc;
    document.getElementById('hero').classList.remove('edit-mode');
    document.body.classList.remove('edit-mode');
    const fab = document.getElementById('admin-fab');
    fab.classList.remove('editing');
    fab.innerHTML = '<i class="fas fa-pen"></i>';
    document.getElementById('admin-toolbar').style.display = 'none';
    isEditing = false;
    
    // Reload from Firebase to restore original images if any were changed
    if (window.pendingWardImages && Object.keys(window.pendingWardImages).length > 0) {
        window.pendingWardImages = {};
        loadFromFirebase();
    }
    
    showToast('↩️ Đã hủy thay đổi.');
}

function saveEdits() {
    const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
    if (!saved.siteData) saved.siteData = {};
    const mapping = {
        'hero-title': 'tieu_de', 'hero-subtitle': 'mo_ta_ngan',
        'stat-pop-value': 'dan_so_tong', 'stat-area-value': 'dien_tich_tong',
        'stat-hq-value': 'tru_so_chinh', 'intro-heading': 'gioi_thieu_title', 'intro-body': 'gioi_thieu'
    };
    document.querySelectorAll('[data-editable]').forEach(el => {
        const key = el.getAttribute('data-editable');
        const field = mapping[key];
        if (field) {
            if (key === 'hero-title') {
                saved.siteData[field] = el.innerHTML.replace(/<br\s*\/?>/gi, '\\n').replace(/<[^>]+>/g, '').trim();
            } else if (key === 'intro-body') {
                saved.siteData[field] = el.innerHTML;
            } else {
                saved.siteData[field] = el.textContent.trim();
            }
        }
        el.contentEditable = 'false';
        el.classList.remove('editing');
    });
    const bannerImg = document.getElementById('hero-bg-img');
    if (bannerImg.src !== editBackup._bannerSrc) saved.siteData.banner_url = bannerImg.src;
    
    const overviewMapImg = document.getElementById('overview-map-img');
    if (overviewMapImg && overviewMapImg.src !== editBackup._overviewMapSrc) {
        saved.siteData.overview_map_url = overviewMapImg.src;
    }

    localStorage.setItem('homeData', JSON.stringify(saved));

    // Sync to Firebase
    try {
        if (typeof firebase !== 'undefined' && firebase.apps.length) {
            firebase.firestore().collection('siteConfig').doc('main').set(saved.siteData, {merge: true}).catch(function(){});
            
            // Save pending ward images
            if (window.pendingWardImages) {
                Object.keys(window.pendingWardImages).forEach(slug => {
                    const newUrl = window.pendingWardImages[slug];
                    firebase.firestore().collection('wards').doc(slug).set({ featuredImage: newUrl }, {merge: true}).catch(function(){});
                });
                window.pendingWardImages = {};
            }
        }
    } catch(e) {}

    document.getElementById('hero').classList.remove('edit-mode');
    document.body.classList.remove('edit-mode');
    const fab = document.getElementById('admin-fab');
    fab.classList.remove('editing');
    fab.innerHTML = '<i class="fas fa-pen"></i>';
    document.getElementById('admin-toolbar').style.display = 'none';
    isEditing = false;
    showToast('✅ Đã lưu tất cả thay đổi!');
}

// =============================================
// CHANGE BANNER
// =============================================
function changeBanner() {
    const url = prompt('Nhập link ảnh bìa mới:\n(Google Drive link hoặc URL trực tiếp)', '');
    if (!url) return;
    let imgUrl = url;
    const driveMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (driveMatch) imgUrl = 'https://lh3.googleusercontent.com/d/' + driveMatch[1];
    const bannerImg = document.getElementById('hero-bg-img');
    bannerImg.src = imgUrl;
    bannerImg.style.opacity = '0.4';
    showToast('🖼️ Đã đổi ảnh bìa! Nhấn "Lưu" để giữ thay đổi.');
}

// =============================================
// ADMIN LOGOUT
// =============================================
function adminLogout() {
    if (isEditing) cancelEdits();
    if (firebaseAuth) firebaseAuth.signOut().catch(() => {});
    isAdmin = false;
    document.getElementById('admin-fab').style.display = 'none';
    showToast('👋 Đã đăng xuất admin.');
}


