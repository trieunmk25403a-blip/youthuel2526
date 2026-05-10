// =============================================
// WARD LIST (168)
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
    "Xã Ngãi Giao","Xã Kim Long","Xã Châu Đức","Xã Bình Giã","Xã Xuân Sơn",
    "Xã Hồ Tràm","Xã Xuyên Mộc","Xã Hòa Hội","Xã Bàu Lâm","Đặc khu Côn Đảo",
    "Xã Bình Châu","Xã Hòa Hiệp","Xã Long Sơn","Xã Thạnh An","Phường Thới Hòa"
];

// =============================================
// FIREBASE
// =============================================
firebase.initializeApp({
    apiKey: "AIzaSyAtKb9xhGcgQI1tCJr9VulHsdzoeNvsC_4",
    authDomain: "cttnyouthuel2526.firebaseapp.com",
    projectId: "cttnyouthuel2526",
    storageBucket: "cttnyouthuel2526.firebasestorage.app",
    messagingSenderId: "1018178134599",
    appId: "1:1018178134599:web:d40715d06886c723350762"
});
const db = firebase.firestore();
const auth = firebase.auth();

// =============================================
// LOGIN
// =============================================
function doLogin() {
    const user = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value.trim();
    if (user === 'admin' && pass === 'admin') {
        auth.signInAnonymously().then(() => {
            document.getElementById('login-screen').style.display = 'none';
            document.getElementById('admin-dashboard').style.display = 'block';
            loadAllData();
            showToast('✅ Đăng nhập thành công!');
        }).catch(() => {
            // Offline mode
            document.getElementById('login-screen').style.display = 'none';
            document.getElementById('admin-dashboard').style.display = 'block';
            loadAllData();
            showToast('✅ Đăng nhập thành công (offline)!');
        });
    } else {
        document.getElementById('login-error').textContent = '❌ Sai tài khoản hoặc mật khẩu!';
    }
}
document.getElementById('login-pass').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

function doLogout() {
    auth.signOut().catch(() => {});
    window.location.href = 'index.html';
}

// =============================================
// TABS
// =============================================
function showTab(name) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.sidebar-item').forEach(s => s.classList.remove('active'));
    document.getElementById('tab-' + name).classList.add('active');
    event.currentTarget.classList.add('active');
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
// SLUG
// =============================================
function removeVietnameseTones(s) {
    s = s.replace(/đ/g, 'd').replace(/Đ/g, 'D');
    var result = '';
    var nfd = s.normalize('NFD');
    for (var i = 0; i < nfd.length; i++) {
        var ch = nfd[i];
        var code = ch.charCodeAt(0);
        if (code === 0x0323) result += 'z';
        else if (code >= 0x0300 && code <= 0x036f) {}
        else result += ch;
    }
    return result;
}
function toSlug(name) {
    return removeVietnameseTones(name).toLowerCase().replace(/[^a-z0-9]/g, '') + 'tphcm';
}

// =============================================
// LOAD ALL DATA
// =============================================
function loadAllData() {
    loadSiteConfig();
    renderWardList();
    loadNews();
}

// =============================================
// SITE CONFIG (localStorage + Firebase)
// =============================================
function loadSiteConfig() {
    // Load from localStorage first as cache
    const saved = localStorage.getItem('homeData');
    if (saved) {
        try {
            const d = JSON.parse(saved);
            if (d.siteData) applySiteConfigToForm(d.siteData);
        } catch (e) {}
    }
    // Then override with Firebase (source of truth for all devices)
    db.collection('siteConfig').doc('main').get().then(doc => {
        if (doc.exists) {
            const d = doc.data();
            applySiteConfigToForm(d);
            // Update localStorage cache
            const s = JSON.parse(localStorage.getItem('homeData') || '{}');
            s.siteData = d;
            localStorage.setItem('homeData', JSON.stringify(s));
        }
    }).catch(() => {});
}

function applySiteConfigToForm(d) {
    document.getElementById('cfg-title').value = d.tieu_de || '';
    document.getElementById('cfg-desc').value = d.mo_ta_ngan || '';
    document.getElementById('cfg-pop').value = d.dan_so_tong || '';
    document.getElementById('cfg-area').value = d.dien_tich_tong || '';
    document.getElementById('cfg-hq').value = d.tru_so_chinh || '';
    document.getElementById('cfg-intro').value = d.gioi_thieu || '';
}

function saveSiteConfig() {
    const siteData = {
        tieu_de: document.getElementById('cfg-title').value,
        mo_ta_ngan: document.getElementById('cfg-desc').value,
        dan_so_tong: document.getElementById('cfg-pop').value,
        dien_tich_tong: document.getElementById('cfg-area').value,
        tru_so_chinh: document.getElementById('cfg-hq').value,
        gioi_thieu: document.getElementById('cfg-intro').value
    };
    const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
    saved.siteData = siteData;
    localStorage.setItem('homeData', JSON.stringify(saved));

    // Sync to Firebase
    db.collection('siteConfig').doc('main').set(siteData, { merge: true })
        .then(() => showToast('✅ Đã lưu cài đặt trang chủ (đồng bộ Firebase)!'))
        .catch(() => showToast('✅ Đã lưu cài đặt (localStorage only)'));
}

// =============================================
// WARD LIST
// =============================================
let wardFireData = {};

function renderWardList(filter) {
    const list = document.getElementById('ward-list');
    const q = (filter || '').toLowerCase();
    const filtered = WARD_LIST.filter(w => !q || w.toLowerCase().includes(q));
    
    // Load Firebase data for all wards
    db.collection('wards').get().then(snap => {
        snap.forEach(doc => { wardFireData[doc.id] = doc.data(); });
        list.innerHTML = filtered.map(name => {
            const slug = toSlug(name);
            const hasData = wardFireData[slug] && (wardFireData[slug].desc || wardFireData[slug].description || wardFireData[slug].population);
            return `<div class="ward-item" onclick="editWard('${name}')">
                <span>${name}</span>
                <span class="ward-status ${hasData ? 'has-data' : ''}">${hasData ? 'Có dữ liệu' : 'Trống'}</span>
            </div>`;
        }).join('');
    }).catch(() => {
        list.innerHTML = filtered.map(name => 
            `<div class="ward-item" onclick="editWard('${name}')"><span>${name}</span><span class="ward-status">—</span></div>`
        ).join('');
    });
}

document.getElementById('ward-search').addEventListener('input', function() {
    renderWardList(this.value);
});

let currentEditWard = '';
function editWard(name) {
    currentEditWard = name;
    const slug = toSlug(name);
    document.getElementById('ward-edit-name').textContent = '✏️ ' + name;
    document.getElementById('ward-edit').style.display = 'block';
    
    // Load from Firebase
    const data = wardFireData[slug] || {};
    document.getElementById('we-desc').value = data.desc || data.description || '';
    document.getElementById('we-pop').value = data.population || '';
    document.getElementById('we-area').value = data.area || '';
    document.getElementById('we-ubnd').value = data.organization || data.ubnd || '';
    document.getElementById('we-hcc').value = data.hcc || data.publicService || '';
    document.getElementById('we-story').value = data.story || '';
    document.getElementById('we-photos').value = (data.images || []).join('\n');
    document.getElementById('we-videos').value = (data.videos || []).join('\n');
    document.getElementById('we-banner').value = data.coverImage || '';
    
    document.getElementById('ward-edit').scrollIntoView({ behavior: 'smooth' });
}

function hideWardEdit() {
    document.getElementById('ward-edit').style.display = 'none';
}

function saveWard() {
    const slug = toSlug(currentEditWard);
    const data = {};
    const desc = document.getElementById('we-desc').value.trim();
    const pop = document.getElementById('we-pop').value.trim();
    const area = document.getElementById('we-area').value.trim();
    const ubnd = document.getElementById('we-ubnd').value.trim();
    const hcc = document.getElementById('we-hcc').value.trim();
    const story = document.getElementById('we-story').value.trim();
    const photos = document.getElementById('we-photos').value.trim().split('\n').filter(l => l.trim());
    const videos = document.getElementById('we-videos').value.trim().split('\n').filter(l => l.trim());
    const banner = document.getElementById('we-banner').value.trim();
    
    if (desc) data.desc = desc;
    if (pop) data.population = pop;
    if (area) data.area = area;
    if (ubnd) data.organization = ubnd;
    if (hcc) data.hcc = hcc;
    if (story) data.story = story;
    if (photos.length) data.images = photos;
    if (videos.length) data.videos = videos;
    if (banner) data.coverImage = banner;
    data.name = currentEditWard;
    
    db.collection('wards').doc(slug).set(data, { merge: true })
        .then(() => {
            wardFireData[slug] = data;
            showToast('✅ Đã lưu ' + currentEditWard);
            renderWardList();
        })
        .catch(err => showToast('❌ Lỗi: ' + err.message));
}

// =============================================
// NEWS
// =============================================
let newsItems = [];

function loadNews() {
    // Load from localStorage first as cache
    const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
    newsItems = saved.newsData || [];
    renderNewsAdmin();
    // Then override with Firebase (source of truth for all devices)
    db.collection('siteConfig').doc('news').get().then(doc => {
        if (doc.exists && doc.data().items) {
            newsItems = doc.data().items;
            renderNewsAdmin();
            // Update localStorage cache
            const s = JSON.parse(localStorage.getItem('homeData') || '{}');
            s.newsData = newsItems;
            localStorage.setItem('homeData', JSON.stringify(s));
        }
    }).catch(() => {});
}

function renderNewsAdmin() {
    const list = document.getElementById('news-list');
    if (newsItems.length === 0) {
        list.innerHTML = '<p style="color:#7f8c8d;text-align:center;padding:20px">Chưa có tin tức. Bấm "Thêm tin" để bắt đầu.</p>';
        return;
    }
    list.innerHTML = newsItems.map((item, i) => `
        <div class="news-admin-item">
            <div>
                <input value="${item.tieu_de || ''}" placeholder="Tiêu đề" onchange="newsItems[${i}].tieu_de=this.value">
                <textarea rows="2" placeholder="Mô tả" onchange="newsItems[${i}].mo_ta=this.value">${item.mo_ta || ''}</textarea>
                <input value="${item.link || ''}" placeholder="Link bài viết" onchange="newsItems[${i}].link=this.value">
                <input value="${item.anh || ''}" placeholder="Link ảnh" onchange="newsItems[${i}].anh=this.value">
                <input value="${item.ngay || ''}" placeholder="Ngày (VD: 10/05/2025)" onchange="newsItems[${i}].ngay=this.value">
            </div>
            <div class="news-actions">
                <button class="news-btn-save" onclick="saveAllNews()">💾</button>
                <button class="news-btn-del" onclick="deleteNews(${i})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function addNewsItem() {
    newsItems.push({ tieu_de: '', mo_ta: '', link: '', anh: '', ngay: '' });
    renderNewsAdmin();
}

function deleteNews(idx) {
    newsItems.splice(idx, 1);
    renderNewsAdmin();
    saveAllNews();
}

function saveAllNews() {
    const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
    saved.newsData = newsItems.filter(n => n.tieu_de);
    localStorage.setItem('homeData', JSON.stringify(saved));

    // Sync to Firebase
    db.collection('siteConfig').doc('news').set({ items: saved.newsData }, { merge: true })
        .then(() => showToast('✅ Đã lưu tin tức (đồng bộ Firebase)!'))
        .catch(() => showToast('✅ Đã lưu tin tức (localStorage only)'));
}

// =============================================
// EXCEL TEMPLATE
// =============================================
function downloadTemplate() {
    const wb = XLSX.utils.book_new();
    const ws1 = XLSX.utils.json_to_sheet([{
        tieu_de: 'THÀNH PHỐ TÔI\nTÊN GỌI TỰ HÀO',
        mo_ta_ngan: 'Khám phá các xã, phường mới...',
        dan_so_tong: '9.345.000+',
        dien_tich_tong: '2.095 km²',
        tru_so_chinh: 'UBND TP.HCM',
        gioi_thieu: 'Mô tả dài...'
    }]);
    XLSX.utils.book_append_sheet(wb, ws1, 'CaiDat');

    const ws2 = XLSX.utils.json_to_sheet(WARD_LIST.map(n => ({
        ten: n, mo_ta: '', dan_so: '', dien_tich: '', ubnd: '', hanh_chinh_cong: '', cau_chuyen: '', hinh_anh: '', video: '', anh_bia: ''
    })));
    ws2['!cols'] = [{wch:30},{wch:40},{wch:15},{wch:15},{wch:20},{wch:20},{wch:40},{wch:50},{wch:50},{wch:50}];
    XLSX.utils.book_append_sheet(wb, ws2, 'XaPhuong');

    const ws3 = XLSX.utils.json_to_sheet([{ tieu_de: '', mo_ta: '', link: '', anh: '', ngay: '' }]);
    XLSX.utils.book_append_sheet(wb, ws3, 'TinTuc');

    const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'DuLieu_168_XaPhuong.xlsx';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('📥 Đã tải file mẫu!');
}

// =============================================
// EXCEL IMPORT
// =============================================
let importedWards = [];

document.getElementById('import-file').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const status = document.getElementById('import-status');
    status.innerHTML = '⏳ Đang đọc file...';

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const wb = XLSX.read(new Uint8Array(evt.target.result), { type: 'array' });

            // CaiDat → lưu localStorage + đẩy Firebase ngay
            if (wb.SheetNames.includes('CaiDat')) {
                const rows = XLSX.utils.sheet_to_json(wb.Sheets['CaiDat'], { defval: '' });
                if (rows[0]) {
                    // Chuẩn hóa: đảm bảo các field đều là string
                    const siteData = {};
                    for (const key in rows[0]) {
                        siteData[key] = String(rows[0][key]);
                    }
                    const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
                    saved.siteData = siteData;
                    localStorage.setItem('homeData', JSON.stringify(saved));
                    // Hiện lên form ngay
                    applySiteConfigToForm(siteData);
                    // Đẩy lên Firebase để mọi thiết bị thấy
                    db.collection('siteConfig').doc('main').set(siteData, { merge: true })
                        .then(() => showToast('✅ Đã đồng bộ Cài đặt trang chủ lên Firebase!'))
                        .catch(() => {});
                }
            }

            // XaPhuong
            if (wb.SheetNames.includes('XaPhuong')) {
                importedWards = XLSX.utils.sheet_to_json(wb.Sheets['XaPhuong'], { defval: '' });
                importedWards = importedWards.filter(r => r.ten);
                const wardNames = importedWards.map(w => w.ten);
                const hasDataCount = importedWards.filter(w => w.mo_ta || w.dan_so || w.dien_tich).length;
                status.innerHTML = `✅ Đã đọc <strong>${importedWards.length}</strong> phường/xã` +
                    (hasDataCount > 0 ? ` (${hasDataCount} có dữ liệu)` : '') +
                    `. Bấm "Đẩy lên Firebase" để đồng bộ.` +
                    `<div style="margin-top:12px;max-height:200px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:8px;background:#fafbfc">` +
                    wardNames.map(n => `<div style="padding:8px 14px;border-bottom:1px solid #f0f0f0;font-size:0.85rem;display:flex;align-items:center;gap:8px">` +
                        `<i class="fas fa-map-marker-alt" style="color:#1a56a8;font-size:0.7rem"></i> ${n}</div>`).join('') +
                    `</div>`;
            }

            // DiaPhuongNoiBat (compatibility)
            if (wb.SheetNames.includes('DiaPhuongNoiBat')) {
                const feat = XLSX.utils.sheet_to_json(wb.Sheets['DiaPhuongNoiBat'], { defval: '' });
                const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
                saved.featuredData = feat.filter(r => r.ten);
                localStorage.setItem('homeData', JSON.stringify(saved));
            }

            // TinTuc → lưu localStorage + đẩy Firebase ngay
            if (wb.SheetNames.includes('TinTuc')) {
                const news = XLSX.utils.sheet_to_json(wb.Sheets['TinTuc'], { defval: '' }).filter(r => r.tieu_de);
                const saved = JSON.parse(localStorage.getItem('homeData') || '{}');
                saved.newsData = news;
                localStorage.setItem('homeData', JSON.stringify(saved));
                newsItems = news;
                renderNewsAdmin();
                // Đẩy lên Firebase để mọi thiết bị thấy
                db.collection('siteConfig').doc('news').set({ items: news }, { merge: true })
                    .then(() => showToast('✅ Đã đồng bộ Tin tức lên Firebase!'))
                    .catch(() => {});
            }

            showToast('✅ Đã nhập file Excel!');
        } catch (err) {
            status.innerHTML = '❌ Lỗi: ' + err.message;
        }
    };
    reader.readAsArrayBuffer(file);
    this.value = '';
});

function importToFirebase() {
    if (!importedWards.length) {
        showToast('⚠️ Chưa có dữ liệu. Hãy import file Excel trước!');
        return;
    }

    const total = importedWards.length;
    let done = 0;
    let errors = 0;

    // Show progress panel
    const panel = document.getElementById('upload-progress-panel');
    const barFill = document.getElementById('progress-bar-fill');
    const countEl = document.getElementById('progress-count');
    const percentEl = document.getElementById('progress-percent');
    const titleEl = document.getElementById('progress-title-text');
    const logEl = document.getElementById('progress-ward-log');

    panel.style.display = 'block';
    barFill.style.width = '0%';
    barFill.className = 'progress-bar-fill';
    countEl.textContent = `0/${total}`;
    percentEl.textContent = '0%';
    titleEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang đẩy dữ liệu lên Firebase...';
    logEl.innerHTML = '';

    // Scroll to progress panel
    panel.scrollIntoView({ behavior: 'smooth' });

    // Process wards sequentially for better UX
    function uploadNext(idx) {
        if (idx >= total) {
            // All done!
            const successCount = total - errors;
            titleEl.innerHTML = `<i class="fas fa-check-circle"></i> Hoàn tất! Đã đẩy ${successCount}/${total} phường/xã`;
            barFill.className = 'progress-bar-fill done';
            document.getElementById('import-status').innerHTML = 
                `✅ Hoàn tất! <strong>${successCount}</strong> thành công` + 
                (errors > 0 ? `, <strong style="color:#e74c3c">${errors}</strong> lỗi` : '') + '.';
            showToast('✅ Đồng bộ Firebase thành công!');
            renderWardList();
            return;
        }

        const row = importedWards[idx];
        const slug = toSlug(row.ten);
        const data = { name: row.ten };
        if (row.mo_ta) data.desc = row.mo_ta;
        if (row.dan_so) data.population = String(row.dan_so);
        if (row.dien_tich) data.area = String(row.dien_tich);
        if (row.ubnd) data.organization = row.ubnd;
        if (row.hanh_chinh_cong) data.hcc = row.hanh_chinh_cong;
        if (row.cau_chuyen) data.story = row.cau_chuyen;
        if (row.anh) data.images = row.anh.split('|').map(s => s.trim()).filter(l => l);
        if (row.video) data.videos = row.video.split('|').map(s => s.trim()).filter(l => l);
        if (row.anh_bia) data.coverImage = row.anh_bia;

        // Add "uploading" item to log
        const logItem = document.createElement('div');
        logItem.className = 'ward-log-item uploading';
        logItem.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>${row.ten}</span>`;
        logEl.prepend(logItem);
        logEl.scrollTop = 0;

        db.collection('wards').doc(slug).set(data, { merge: true }).then(() => {
            done++;
            wardFireData[slug] = data;
            logItem.className = 'ward-log-item success';
            logItem.innerHTML = `<i class="fas fa-check-circle"></i> <span>${row.ten}</span>`;
            updateProgress(done, total);
            uploadNext(idx + 1);
        }).catch(err => {
            done++;
            errors++;
            logItem.className = 'ward-log-item error';
            logItem.innerHTML = `<i class="fas fa-times-circle"></i> <span>${row.ten}</span> <small>${err.message}</small>`;
            updateProgress(done, total);
            uploadNext(idx + 1);
        });
    }

    function updateProgress(current, total) {
        const pct = Math.round((current / total) * 100);
        barFill.style.width = pct + '%';
        countEl.textContent = `${current}/${total}`;
        percentEl.textContent = pct + '%';
    }

    uploadNext(0);
}
