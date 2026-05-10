
        // ==========================================
        // DỮ LIỆU GEOJSON THỰC TẾ
        // ==========================================
        let hcmcGeoJSON = {
            "type": "FeatureCollection",
            "features": []
        };

        const mapCenter = [10.776, 106.700]; // Tọa độ trung tâm TP.HCM

        // ==========================================
        // KHỞI TẠO BẢN ĐỒ TỔNG QUAN & BASEMAPS
        // ==========================================
        // Tắt bộ điều khiển zoom mặc định để đặt lại vị trí
        const map = L.map('map', { zoomControl: false, zoomSnap: 0.5 }).setView(mapCenter, 14);

        // 1. Lớp bản đồ nền (Basemaps)
        const basemapLight = L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; CARTO'
        });
        const basemapSatellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: '&copy; Esri'
        });
        const basemapStreet = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap'
        });
        const basemapDark = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; CARTO'
        });

        // Đặt bản đồ Mặc định
        basemapLight.addTo(map);

        // Tích hợp Control Layers
        const baseMaps = {
            "Bản đồ Tối giản": basemapLight,
            "Bản đồ Vệ tinh": basemapSatellite,
            "Bản đồ Đường phố": basemapStreet,
            "Bản đồ Ban đêm": basemapDark
        };
        L.control.layers(baseMaps, null, { position: 'topright' }).addTo(map);

        // Đưa Zoom Control xuống góc phải dưới
        L.control.zoom({ position: 'bottomright' }).addTo(map);

        // GPS Locate
        let gpsMarker = null;
        function locateMe() {
            const btn = document.getElementById('gps-btn');
            if (!navigator.geolocation) { showToast('Trình duyệt không hỗ trợ định vị'); return; }
            btn.classList.add('locating');
            navigator.geolocation.getCurrentPosition(function(pos) {
                const lat = pos.coords.latitude, lng = pos.coords.longitude;
                btn.classList.remove('locating');
                if (gpsMarker) map.removeLayer(gpsMarker);
                var icon = L.divIcon({ className: 'gps-marker-pulse', iconSize: [20, 20], iconAnchor: [10, 10] });
                gpsMarker = L.marker([lat, lng], { icon: icon }).addTo(map);
                gpsMarker.bindPopup('<b>📍 Vị trí của bạn</b><br>Lat: ' + lat.toFixed(5) + ', Lng: ' + lng.toFixed(5)).openPopup();
                map.flyTo([lat, lng], 15, { duration: 1.5 });
                showToast('📍 Đã xác định vị trí của bạn!');
            }, function(err) {
                btn.classList.remove('locating');
                showToast('❌ Không thể định vị: ' + err.message);
            }, { enableHighAccuracy: true, timeout: 10000 });
        }
        window.locateMe = locateMe;

        // Tạo nút Reset/Home (⌂) góc phải dưới
        const HomeControl = L.Control.extend({
            options: { position: 'bottomright' },
            onAdd: function () {
                const btn = L.DomUtil.create('div', 'leaflet-control-home');
                btn.innerHTML = '<i class="fas fa-expand-arrows-alt"></i>';
                btn.title = "Toàn cảnh bản đồ";
                btn.onclick = () => {
                    map.setView(mapCenter, 14);
                    map.closePopup();
                };
                return btn;
            }
        });
        map.addControl(new HomeControl());

        // ==========================================
        // VẼ DỮ LIỆU POLYGON VÀ HIỆU ỨNG
        // ==========================================
        let geojsonLayer;

        // Xử lý hiệu ứng lướt chuột (Hover)
        function highlightFeature(e) {
            const layer = e.target;
            layer.setStyle({
                weight: 3,
                color: '#e74c3c', // Viền đỏ nổi bật
                fillOpacity: 0.6
            });
            if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
                layer.bringToFront();
            }
        }

        // Bỏ hiệu ứng lướt chuột
        function resetHighlight(e) {
            geojsonLayer.resetStyle(e.target);
        }

        // Đính kèm dữ liệu vào từng Phường
        function onEachFeature(feature, layer) {
            // 1. Tooltip (Nhãn dán theo chuột)
            layer.bindTooltip(feature.properties.name, {
                className: 'custom-tooltip',
                sticky: true // Bám theo mũi tên chuột
            });

            // 2. Custom Pop-up - tải từ Firestore khi mở
            const wardName = feature.properties.name;
            const wardSlug = toSlug(wardName);
            const popupPlaceholder = `
                <div class="custom-popup">
                    <div class="popup-header">
                        ${wardName.toUpperCase()}
                    </div>
                    <div class="popup-body">
                        <div class="popup-desc">
                            <i class="fas fa-info-circle"></i>
                            <span class="popup-desc-text">${feature.properties.desc}</span>
                        </div>
                        <div class="popup-stats">
                            <span class="popup-area"><i class="fas fa-vector-square"></i> ${feature.properties.area}</span>
                            <span class="popup-pop"><i class="fas fa-users"></i> ${feature.properties.pop}</span>
                        </div>
                    </div>
                    <a class="cta-btn" href="#${wardSlug}">
                        XEM CHI TIẾT <i class="fas fa-chevron-right" style="margin-left:5px"></i>
                    </a>
                </div>
            `;

            const popup = L.popup({
                className: 'custom-popup-wrapper',
                closeButton: true
            }).setContent(popupPlaceholder);

            layer.bindPopup(popup);

            // Khi popup mở: tải dữ liệu Firestore
            layer.on('popupopen', function () {
                const slug = toSlug(wardName);
                db.collection('wards').doc(slug).get().then(doc => {
                    if (doc.exists) {
                        const d = doc.data();
                        const container = popup.getElement();
                        if (!container) return;

                        const descEl = container.querySelector('.popup-desc-text');
                        const areaEl = container.querySelector('.popup-area');
                        const popEl = container.querySelector('.popup-pop');

                        if (descEl && d.desc) descEl.textContent = d.desc;
                        if (areaEl && d.area) areaEl.innerHTML = '<i class="fas fa-vector-square"></i> ' + d.area;
                        if (popEl && d.population) popEl.innerHTML = '<i class="fas fa-users"></i> ' + d.population;
                    }
                }).catch(() => { });
            });

            // 3. Gắn sự kiện Hover
            layer.on({
                mouseover: highlightFeature,
                mouseout: resetHighlight
            });
        }

        // Render GeoJSON lên bản đồ (Tải từ file bất đồng bộ)
        fetch('hcm_168_wards.json')
            .then(response => response.json())
            .then(data => {
                hcmcGeoJSON = data; // Lưu dữ liệu thật vào biến
                geojsonLayer = L.geoJSON(hcmcGeoJSON, {
                    style: function () {
                        return {
                            fillColor: '#3498db', // Màu rực rỡ
                            weight: 2,
                            color: 'white', // Viền trắng tương phản sắc nét
                            fillOpacity: 0.5 // Giảm độ đậm xuống 0.5 để nhìn thấy bản đồ đường phố bên dưới
                        };
                    },
                    onEachFeature: onEachFeature
                }).addTo(map);

                // Zoom bản đồ vừa vặn với toàn bộ dữ liệu tải về
                if (hcmcGeoJSON.features.length > 0) {
                    map.fitBounds(geojsonLayer.getBounds());
                }
            })
            .catch(error => {
                console.error("Lỗi khi tải file dữ liệu ranh giới:", error);
            });

        // ==========================================
        // QUẦN ĐẢO HOÀNG SA & TRƯỜNG SA TRÊN BẢN ĐỒ CHÍNH
        // ==========================================
        (function addIslandMarkers() {
            // Tọa độ chính xác quần đảo Hoàng Sa (Paracel Islands)
            const hoangSaCoord = [16.5, 112.0];
            // Tọa độ chính xác quần đảo Trường Sa (Spratly Islands)  
            const truongSaCoord = [10.0, 114.0];

            // === QUẦN ĐẢO HOÀNG SA ===
            // Vẽ một số chấm đảo nhỏ mô phỏng quần đảo
            const hoangSaIslets = [
                [16.83, 112.34], [16.50, 112.00], [16.45, 111.60],
                [16.33, 112.70], [16.55, 112.50], [16.60, 111.80],
                [16.52, 112.20], [16.38, 112.10], [16.70, 112.30]
            ];
            hoangSaIslets.forEach(coord => {
                L.circleMarker(coord, {
                    radius: 3,
                    fillColor: '#da251d',
                    color: '#ffd700',
                    weight: 1.5,
                    fillOpacity: 0.9
                }).addTo(map);
            });

            // Nhãn Hoàng Sa
            const hoangSaIcon = L.divIcon({
                className: 'island-marker',
                html: `<div class="island-label-main">
                    <span class="island-star">★</span> Quần Đảo Hoàng Sa <span class="island-star">★</span>
                    <span class="island-vn">VIỆT NAM</span>
                </div>`,
                iconSize: [220, 50],
                iconAnchor: [110, 60]
            });
            L.marker(hoangSaCoord, { icon: hoangSaIcon, interactive: false }).addTo(map);

            // === QUẦN ĐẢO TRƯỜNG SA ===
            // Vẽ một số chấm đảo nhỏ mô phỏng quần đảo
            const truongSaIslets = [
                [10.00, 114.00], [9.88, 114.33], [10.18, 113.85],
                [9.60, 114.20], [10.38, 114.35], [9.78, 113.80],
                [10.05, 114.50], [9.50, 114.00], [10.20, 114.20],
                [9.70, 114.50], [10.40, 113.90]
            ];
            truongSaIslets.forEach(coord => {
                L.circleMarker(coord, {
                    radius: 3,
                    fillColor: '#da251d',
                    color: '#ffd700',
                    weight: 1.5,
                    fillOpacity: 0.9
                }).addTo(map);
            });

            // Nhãn Trường Sa
            const truongSaIcon = L.divIcon({
                className: 'island-marker',
                html: `<div class="island-label-main">
                    <span class="island-star">★</span> Quần Đảo Trường Sa <span class="island-star">★</span>
                    <span class="island-vn">VIỆT NAM</span>
                </div>`,
                iconSize: [230, 50],
                iconAnchor: [115, 60]
            });
            L.marker(truongSaCoord, { icon: truongSaIcon, interactive: false }).addTo(map);
        })();

        // ==========================================
        // THANH TÌM KIẾM THÔNG MINH
        // ==========================================
        const searchInput = document.getElementById('search-input');
        const suggestionsBox = document.getElementById('search-suggestions');

        searchInput.addEventListener('input', function () {
            const query = this.value.toLowerCase().trim();
            suggestionsBox.innerHTML = '';

            if (query === '') {
                suggestionsBox.classList.remove('active');
                return;
            }

            // Lọc dữ liệu
            const matches = hcmcGeoJSON.features.filter(f =>
                f.properties.name.toLowerCase().includes(query)
            );

            if (matches.length > 0) {
                suggestionsBox.classList.add('active');
                matches.forEach(match => {
                    const div = document.createElement('div');
                    div.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${match.properties.name}`;
                    div.onclick = () => {
                        // Khi chọn từ gợi ý
                        searchInput.value = match.properties.name;
                        suggestionsBox.classList.remove('active');

                        // Tìm layer tương ứng, zoom và mở popup
                        geojsonLayer.eachLayer(layer => {
                            if (layer.feature.properties.name === match.properties.name) {
                                map.fitBounds(layer.getBounds());
                                layer.openPopup();
                            }
                        });
                    };
                    suggestionsBox.appendChild(div);
                });
            } else {
                suggestionsBox.classList.remove('active');
            }
        });

        // Ẩn gợi ý khi click ra ngoài
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-container')) {
                suggestionsBox.classList.remove('active');
            }
        });

        // ==========================================
        // FIREBASE INITIALIZATION
        // ==========================================
        firebase.initializeApp({
            apiKey: "AIzaSyAtKb9xhGcgQI1tCJr9VulHsdzoeNvsC_4",
            authDomain: "cttnyouthuel2526.firebaseapp.com",
            projectId: "cttnyouthuel2526",
            storageBucket: "cttnyouthuel2526.firebasestorage.app",
            messagingSenderId: "1018178134599",
            appId: "1:1018178134599:web:d40715d06886c723350762"
        });
        const auth = firebase.auth();
        const db = firebase.firestore();
        let isAdmin = false;
        let currentWardName = '';

        // ==========================================
        // HELPER FUNCTIONS
        // ==========================================
        function removeVietnameseTones(s) {
            s = s.replace(/đ/g, 'd').replace(/Đ/g, 'D');
            var result = '';
            var nfd = s.normalize('NFD');
            for (var i = 0; i < nfd.length; i++) {
                var ch = nfd[i];
                var code = ch.charCodeAt(0);
                if (code === 0x0323) { // combining dot below (dấu nặng)
                    result += 'z';
                } else if (code >= 0x0300 && code <= 0x036f) {
                    // skip other combining marks (accents)
                } else {
                    result += ch;
                }
            }
            return result;
        }
        function toSlug(name) {
            return removeVietnameseTones(name).toLowerCase().replace(/[^a-z0-9]/g, '') + 'tphcm';
        }
        function slugToName(slug) {
            if (!hcmcGeoJSON.features.length) return null;
            return hcmcGeoJSON.features.find(f => toSlug(f.properties.name) === slug)?.properties.name || null;
        }
        function driveToImg(url) {
            const m = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
            return m ? 'https://lh3.googleusercontent.com/d/' + m[1] : url;
        }
        function ytToEmbed(url) {
            const m = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=|youtube\.com\/embed\/)([a-zA-Z0-9_-]+)/);
            return m ? 'https://www.youtube.com/embed/' + m[1] : url;
        }
        function showToast(msg) {
            const t = document.getElementById('toast');
            t.textContent = msg;
            t.classList.add('show');
            setTimeout(() => t.classList.remove('show'), 3000);
        }

        // ==========================================
        // FIREBASE AUTH (simplified - admin via homepage)
        // ==========================================
        auth.onAuthStateChanged(user => {
            isAdmin = !!user;
            var fab = document.getElementById('edit-fab');
            if (fab) fab.style.display = (user && currentWardName) ? 'block' : 'none';
        });

        // ==========================================
        // HEADER BANNER
        // ==========================================
        function loadHeaderBanner() {
            db.collection('settings').doc('site').get().then(doc => {
                if (doc.exists && doc.data().headerBanner) {
                    const url = driveToImg(doc.data().headerBanner);
                    const header = document.querySelector('.glass-header');
                    header.style.backgroundImage = "url('" + url + "')";
                }
            }).catch(() => { });
        }
        // Load on page start
        loadHeaderBanner();

        function changeHeaderBanner() {
            const url = prompt('Đặt ảnh bìa header (dán link Google Drive hoặc URL ảnh):');
            if (url === null) return; // cancelled
            if (url === '') {
                // Clear banner
                db.collection('settings').doc('site').set({ headerBanner: '' }, { merge: true }).then(() => {
                    document.querySelector('.glass-header').style.backgroundImage = 'none';
                    showToast('Đã xóa ảnh bìa header!');
                });
                return;
            }
            db.collection('settings').doc('site').set({ headerBanner: url }, { merge: true }).then(() => {
                const imgUrl = driveToImg(url);
                const header = document.querySelector('.glass-header');
                header.style.backgroundImage = "url('" + imgUrl + "')";
                showToast('Đã cập nhật ảnh bìa header!');
            }).catch(e => showToast('Lỗi: ' + e.message));
        }

        // ==========================================
        // ADMIN - redirect to quanly.html
        // ==========================================
        function showAdmin() { window.location.href = 'quanly.html'; }
        function hideAdmin() { }
        function filterAdminTable() { }

        // ==========================================
        // IMPORT DỮ LIỆU HÀNG LOẠT
        // ==========================================

        // Chuẩn hóa tên cột (loại bỏ dấu, lowercase, thay khoảng trắng)
        function normalizeColName(name) {
            if (!name) return '';
            return removeVietnameseTones(name.toString())
                .toLowerCase()
                .replace(/[^a-z0-9]/g, '_')
                .replace(/_+/g, '_')
                .replace(/^_|_$/g, '');
        }

        // Mapping tên cột linh hoạt
        const COL_MAP = {
            'ten': ['ten', 'ten_phuong_xa', 'ten_phuong', 'phuong_xa', 'name', 'ward_name', 'ward'],
            'mo_ta': ['mo_ta', 'mota', 'description', 'desc', 'mo_ta_ngan'],
            'dan_so': ['dan_so', 'danso', 'population', 'pop', 'dan_so_nguoi'],
            'dien_tich': ['dien_tich', 'dientich', 'area', 'dt', 'dien_tich_km2'],
            'tru_so_ubnd': ['tru_so_ubnd', 'trusoubnd', 'tru_so', 'ubnd', 'organization', 'org'],
            'hanh_chinh_cong': ['hanh_chinh_cong', 'hanhchinhcong', 'hcc', 'tt_hcc', 'phuc_vu_hcc'],
            'cau_chuyen': ['cau_chuyen', 'cauchuyen', 'story', 'lich_su', 'lichsu'],
            'anh_bia': ['anh_bia', 'anhbia', 'cover', 'cover_image', 'anh_dai_dien'],
            'hinh_anh': ['hinh_anh', 'hinhanh', 'images', 'anh', 'album_anh'],
            'video': ['video', 'videos', 'youtube', 'video_youtube']
        };

        function resolveColumn(headers, fieldKey) {
            const aliases = COL_MAP[fieldKey] || [fieldKey];
            const normalizedHeaders = headers.map(h => normalizeColName(h));
            for (const alias of aliases) {
                const idx = normalizedHeaders.indexOf(alias);
                if (idx !== -1) return headers[idx];
            }
            return null;
        }

        // Tìm ward name khớp nhất trong GeoJSON
        function findMatchingWard(inputName) {
            if (!inputName) return null;
            const cleaned = inputName.toString().trim();

            // Exact match
            let match = hcmcGeoJSON.features.find(f => f.properties.name === cleaned);
            if (match) return match.properties.name;

            // Case-insensitive match
            match = hcmcGeoJSON.features.find(f =>
                f.properties.name.toLowerCase() === cleaned.toLowerCase()
            );
            if (match) return match.properties.name;

            // Remove diacritics match
            const cleanedNorm = removeVietnameseTones(cleaned).toLowerCase();
            match = hcmcGeoJSON.features.find(f =>
                removeVietnameseTones(f.properties.name).toLowerCase() === cleanedNorm
            );
            if (match) return match.properties.name;

            // Partial/contains match
            match = hcmcGeoJSON.features.find(f =>
                f.properties.name.toLowerCase().includes(cleaned.toLowerCase()) ||
                cleaned.toLowerCase().includes(f.properties.name.toLowerCase())
            );
            if (match) return match.properties.name;

            return null;
        }

        // Xử lý file upload
        document.getElementById('import-file').addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (!file) return;

            document.getElementById('import-filename').textContent = '📄 ' + file.name;
            document.getElementById('import-result').innerHTML = '';
            document.getElementById('import-result').className = '';

            const reader = new FileReader();
            reader.onload = function (evt) {
                try {
                    const data = new Uint8Array(evt.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const sheetName = workbook.SheetNames[0];
                    const sheet = workbook.Sheets[sheetName];
                    const jsonData = XLSX.utils.sheet_to_json(sheet, { defval: '' });

                    if (jsonData.length === 0) {
                        showImportResult('error', 'File không có dữ liệu. Vui lòng kiểm tra lại.');
                        return;
                    }

                    // Hiện xác nhận trước khi import
                    const headers = Object.keys(jsonData[0]);
                    const tenCol = resolveColumn(headers, 'ten');

                    if (!tenCol) {
                        showImportResult('error', `Không tìm thấy cột <strong>tên</strong> phường/xã. Cần có cột: <code>ten</code>, <code>ten_phuong_xa</code>, hoặc <code>name</code>.<br>Các cột tìm thấy: ${headers.map(h => '<code>' + h + '</code>').join(', ')}`);
                        return;
                    }

                    if (confirm(`Tìm thấy ${jsonData.length} dòng dữ liệu.\nCột tên: "${tenCol}"\n\nBạn có muốn nhập dữ liệu vào hệ thống không?`)) {
                        processImport(jsonData, headers);
                    }
                } catch (err) {
                    showImportResult('error', 'Lỗi đọc file: ' + err.message);
                }
            };
            reader.readAsArrayBuffer(file);
            // Reset input
            this.value = '';
        });

        async function processImport(jsonData, headers) {
            const progress = document.getElementById('import-progress');
            const bar = document.getElementById('import-bar');
            const status = document.getElementById('import-status');
            progress.classList.add('active');

            // Resolve column names
            const cols = {};
            for (const key of Object.keys(COL_MAP)) {
                cols[key] = resolveColumn(headers, key);
            }

            let imported = 0, skipped = 0, errors = 0;
            const skippedNames = [];
            const total = jsonData.length;

            for (let i = 0; i < total; i++) {
                const row = jsonData[i];
                const inputName = cols.ten ? row[cols.ten] : '';

                // Update progress
                const pct = Math.round(((i + 1) / total) * 100);
                bar.style.width = pct + '%';
                status.textContent = `Đang xử lý ${i + 1}/${total}: ${inputName || '(trống)'}...`;

                if (!inputName) {
                    skipped++;
                    skippedNames.push(`Dòng ${i + 2}: (tên trống)`);
                    continue;
                }

                const wardName = findMatchingWard(inputName);
                if (!wardName) {
                    skipped++;
                    skippedNames.push(`Dòng ${i + 2}: "${inputName}"`);
                    continue;
                }

                // Build data object
                const wardData = {
                    name: wardName,
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                };

                if (cols.mo_ta && row[cols.mo_ta]) wardData.desc = row[cols.mo_ta].toString();
                if (cols.dan_so && row[cols.dan_so]) wardData.population = row[cols.dan_so].toString();
                if (cols.dien_tich && row[cols.dien_tich]) wardData.area = row[cols.dien_tich].toString();
                if (cols.tru_so_ubnd && row[cols.tru_so_ubnd]) wardData.organization = row[cols.tru_so_ubnd].toString();
                if (cols.hanh_chinh_cong && row[cols.hanh_chinh_cong]) wardData.hcc = row[cols.hanh_chinh_cong].toString();
                if (cols.cau_chuyen && row[cols.cau_chuyen]) wardData.story = row[cols.cau_chuyen].toString();
                if (cols.anh_bia && row[cols.anh_bia]) wardData.coverImage = row[cols.anh_bia].toString();

                if (cols.hinh_anh && row[cols.hinh_anh]) {
                    wardData.images = row[cols.hinh_anh].toString().split('|').map(s => s.trim()).filter(s => s);
                }
                if (cols.video && row[cols.video]) {
                    wardData.videos = row[cols.video].toString().split('|').map(s => s.trim()).filter(s => s);
                }

                // Write to Firestore
                try {
                    const slug = toSlug(wardName);
                    await db.collection('wards').doc(slug).set(wardData, { merge: true });
                    imported++;
                } catch (err) {
                    errors++;
                    console.error('Import error for', wardName, err);
                }

                // Small delay to avoid rate limiting
                if (i % 10 === 9) {
                    await new Promise(r => setTimeout(r, 200));
                }
            }

            // Show result
            bar.style.width = '100%';
            status.textContent = 'Hoàn tất!';

            let resultHTML = `<strong>✅ Kết quả nhập dữ liệu:</strong><br>`;
            resultHTML += `• Nhập thành công: <strong>${imported}</strong> phường/xã<br>`;
            if (skipped > 0) {
                resultHTML += `• Bỏ qua (không khớp tên): <strong>${skipped}</strong><br>`;
                if (skippedNames.length > 0) {
                    resultHTML += `<details style="margin-top:8px"><summary style="cursor:pointer;color:inherit">Xem chi tiết bỏ qua</summary><div style="margin-top:5px;font-size:0.85rem">`;
                    resultHTML += skippedNames.join('<br>');
                    resultHTML += `</div></details>`;
                }
            }
            if (errors > 0) {
                resultHTML += `• Lỗi ghi dữ liệu: <strong>${errors}</strong><br>`;
            }

            showImportResult(errors > 0 ? 'error' : 'success', resultHTML);

            // Refresh admin table
            renderAdminTable();

            // Hide progress after 2s
            setTimeout(() => progress.classList.remove('active'), 2000);
        }

        function showImportResult(type, html) {
            const el = document.getElementById('import-result');
            el.className = 'import-result ' + type;
            el.innerHTML = html;
            el.style.display = 'block';
        }

        // Tải file mẫu Excel
        function downloadTemplate() {
            const templateData = [];

            // Lấy danh sách tên từ GeoJSON
            hcmcGeoJSON.features.forEach(f => {
                templateData.push({
                    'ten': f.properties.name,
                    'mo_ta': '',
                    'dan_so': f.properties.pop || '',
                    'dien_tich': f.properties.area || '',
                    'tru_so_ubnd': '',
                    'hanh_chinh_cong': '',
                    'cau_chuyen': '',
                    'anh_bia': '',
                    'hinh_anh': '',
                    'video': ''
                });
            });

            const ws = XLSX.utils.json_to_sheet(templateData);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'DuLieu168PhuongXa');

            // Set column widths
            ws['!cols'] = [
                { wch: 30 }, { wch: 40 }, { wch: 15 }, { wch: 15 },
                { wch: 40 }, { wch: 40 }, { wch: 50 }, { wch: 50 },
                { wch: 60 }, { wch: 60 }
            ];

            const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
            const blob = new Blob([wbout], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const dlUrl = URL.createObjectURL(blob);
            const dlA = document.createElement('a');
            dlA.href = dlUrl;
            dlA.download = 'MauDuLieu_168PhuongXa.xlsx';
            document.body.appendChild(dlA);
            dlA.click();
            document.body.removeChild(dlA);
            URL.revokeObjectURL(dlUrl);
            showToast('Đã tải file mẫu!');
        }

        // ==========================================
        // EDIT PANEL
        // ==========================================
        function openEditPanel() {
            if (!isAdmin || !currentWardName) return;
            const slug = toSlug(currentWardName);
            db.collection('wards').doc(slug).get().then(doc => {
                const d = doc.exists ? doc.data() : {};
                document.getElementById('edit-cover').value = d.coverImage || '';
                document.getElementById('edit-desc').value = d.desc || '';
                document.getElementById('edit-pop').value = d.population || '';
                document.getElementById('edit-area').value = d.area || '';
                document.getElementById('edit-org').value = d.organization || '';
                document.getElementById('edit-hcc').value = d.hcc || '';
                document.getElementById('edit-story').value = d.story || '';
                // Load cover position
                const pos = d.coverPosition || 'center';
                setCoverPos(pos);
                renderEditImages(d.images || []);
                renderEditVideos(d.videos || []);
                updateCoverPreview();
                document.getElementById('edit-panel').classList.add('active');
            });
        }
        function closeEditPanel() { document.getElementById('edit-panel').classList.remove('active'); }

        // Cover position controls
        function setCoverPos(pos) {
            // Highlight active preset
            document.querySelectorAll('#cover-pos-presets button').forEach(b => b.classList.remove('active'));
            const presetMap = { 'top': 0, 'center': 50, 'bottom': 100, 'left': 50, 'right': 50 };
            const labels = { 'top': '↑ Trên', 'center': '◎ Giữa', 'bottom': '↓ Dưới', 'left': '← Trái', 'right': '→ Phải' };

            // Check if it's a preset name or a custom value like 'center 30%'
            let yVal = 50;
            if (pos in presetMap) {
                yVal = presetMap[pos];
                document.querySelectorAll('#cover-pos-presets button').forEach(b => {
                    if (b.textContent.trim() === labels[pos]) b.classList.add('active');
                });
            } else if (pos.includes('%')) {
                // Custom value like 'center 30%'
                const match = pos.match(/(\d+)%/);
                if (match) yVal = parseInt(match[1]);
            }

            document.getElementById('cover-pos-y').value = yVal;
            document.getElementById('cover-pos-value').textContent = yVal + '%';
            updateCoverPreview();
        }

        function updateCoverPosFromSlider() {
            const val = document.getElementById('cover-pos-y').value;
            document.getElementById('cover-pos-value').textContent = val + '%';
            // Clear active presets
            document.querySelectorAll('#cover-pos-presets button').forEach(b => b.classList.remove('active'));
            if (val == 0) document.querySelector('#cover-pos-presets button:nth-child(1)').classList.add('active');
            else if (val == 50) document.querySelector('#cover-pos-presets button:nth-child(2)').classList.add('active');
            else if (val == 100) document.querySelector('#cover-pos-presets button:nth-child(3)').classList.add('active');
            updateCoverPreview();
        }

        function getCurrentCoverPos() {
            const yVal = document.getElementById('cover-pos-y').value;
            return 'center ' + yVal + '%';
        }

        function updateCoverPreview() {
            const coverUrl = document.getElementById('edit-cover').value;
            const preview = document.getElementById('cover-preview');
            if (coverUrl) {
                const imgUrl = driveToImg(coverUrl);
                const pos = getCurrentCoverPos();
                preview.style.backgroundImage = "url('" + imgUrl + "')";
                preview.style.backgroundPosition = pos;
                preview.style.display = 'block';
            } else {
                preview.style.backgroundImage = 'none';
                preview.style.backgroundColor = '#f0f0f0';
            }
        }
        function renderEditImages(imgs) {
            const c = document.getElementById('edit-images');
            c.innerHTML = '';
            imgs.forEach((url, i) => {
                c.innerHTML += `<div class="img-item-row"><input value="${url}" id="img-${i}"><button class="remove-btn" onclick="this.parentElement.remove()">×</button></div>`;
            });
        }
        function renderEditVideos(vids) {
            const c = document.getElementById('edit-videos');
            c.innerHTML = '';
            vids.forEach((url, i) => {
                c.innerHTML += `<div class="img-item-row"><input value="${url}" id="vid-${i}"><button class="remove-btn" onclick="this.parentElement.remove()">×</button></div>`;
            });
        }
        function addImageField() {
            const c = document.getElementById('edit-images');
            c.insertAdjacentHTML('beforeend', `<div class="img-item-row"><input placeholder="Dán link Google Drive..."><button class="remove-btn" onclick="this.parentElement.remove()">×</button></div>`);
        }
        function addVideoField() {
            const c = document.getElementById('edit-videos');
            c.insertAdjacentHTML('beforeend', `<div class="img-item-row"><input placeholder="Dán link YouTube..."><button class="remove-btn" onclick="this.parentElement.remove()">×</button></div>`);
        }
        function saveWardData() {
            if (!currentWardName) return;
            const slug = toSlug(currentWardName);
            const images = [...document.querySelectorAll('#edit-images input')].map(i => i.value).filter(v => v);
            const videos = [...document.querySelectorAll('#edit-videos input')].map(i => i.value).filter(v => v);
            const data = {
                name: currentWardName,
                coverImage: document.getElementById('edit-cover').value,
                coverPosition: getCurrentCoverPos(),
                desc: document.getElementById('edit-desc').value,
                population: document.getElementById('edit-pop').value,
                area: document.getElementById('edit-area').value,
                organization: document.getElementById('edit-org').value,
                hcc: document.getElementById('edit-hcc').value,
                story: document.getElementById('edit-story').value,
                images, videos,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            };
            db.collection('wards').doc(slug).set(data, { merge: true }).then(() => {
                showToast('Đã lưu thành công!');
                closeEditPanel();
                openDetailView(currentWardName); // Refresh detail view
            }).catch(e => showToast('Lỗi: ' + e.message));
        }

        // Delete a gallery image by index
        window.deleteGalleryImage = function (idx, event) {
            event.stopPropagation();
            if (!isAdmin || !currentWardName) return;
            if (!confirm('Bạn có chắc muốn xóa ảnh này?')) return;
            const slug = toSlug(currentWardName);
            db.collection('wards').doc(slug).get().then(doc => {
                if (doc.exists) {
                    const d = doc.data();
                    const images = d.images || [];
                    images.splice(idx, 1);
                    return db.collection('wards').doc(slug).update({ images: images });
                }
            }).then(() => {
                showToast('Đã xóa ảnh!');
                openDetailView(currentWardName);
            }).catch(e => showToast('Lỗi: ' + e.message));
        };

        // ==========================================
        // LOGIC CHUYỂN ĐỔI TRANG CHI TIẾT (HASH ROUTING)
        // ==========================================
        let miniMap;

        window.openDetailView = function (wardName) {
          try {
            const feature = hcmcGeoJSON.features.find(f => f.properties.name === wardName);
            if (!feature) { console.warn('Ward not found:', wardName); return; }
            currentWardName = wardName;

            // Update hash without triggering hashchange
            const slug = toSlug(wardName);
            if (location.hash !== '#' + slug) {
                history.replaceState(null, '', '#' + slug);
            }

            // Switch views
            document.getElementById('map-view').style.display = 'none';
            var adminViewEl = document.getElementById('admin-view');
            if (adminViewEl) adminViewEl.style.display = 'none';
            const detailView = document.getElementById('detail-view');
            detailView.style.display = 'block';
            detailView.scrollTo(0, 0);

            // Show edit FAB for admin
            var editFab = document.getElementById('edit-fab');
            if (editFab) editFab.style.display = isAdmin ? 'block' : 'none';

            // Fill default data from GeoJSON
            document.getElementById('detail-title').innerText = feature.properties.name.toUpperCase();
            document.getElementById('detail-area').innerText = feature.properties.area;
            document.getElementById('detail-pop').innerText = feature.properties.pop;
            // Danh sách xã/phường không sáp nhập
            const noMergeWards = ['Xã Bình Châu', 'Xã Hòa Hiệp', 'Xã Long Sơn', 'Xã Thạnh An', 'Phường Thới Hòa'];
            const mergePrefix = noMergeWards.includes(feature.properties.name) ? '' : 'Sáp nhập từ ';
            document.getElementById('detail-intro').innerHTML = 'Đơn vị hành chính <strong id="detail-name-bold">' + feature.properties.name + '</strong>. ' + mergePrefix + feature.properties.desc + '. Dưới đây là các thông số hạ tầng và lịch sử biến động địa giới hành chính của đơn vị.';
            document.getElementById('detail-org').innerText = '--';
            document.getElementById('detail-hcc').innerText = '--';
            // Reset cover to default
            var heroImg = document.querySelector('.detail-hero img');
            if (heroImg) {
                heroImg.src = '1.png';
                heroImg.style.objectPosition = 'center';
            }

            // Clear gallery to prevent duplicates
            var gallery = document.querySelector('.gallery');
            if (gallery) gallery.innerHTML = '<div class="img-item img-1"></div><div class="img-item img-2"></div><div class="img-item img-3"></div>';

            // Hide video grid by default
            var videoGrid = document.getElementById('video-grid');
            if (videoGrid) { videoGrid.style.display = 'none'; videoGrid.innerHTML = ''; }

            // GIS coords from centroid
            if (feature.geometry && feature.geometry.coordinates) {
                try {
                    const coords = feature.geometry.coordinates[0][0];
                    if (coords && coords[0]) {
                        const lat = coords[0][1] || coords[1];
                        const lng = coords[0][0] || coords[0];
                        document.getElementById('gis-coords').innerText = (typeof lat === 'number' ? lat.toFixed(4) : '--') + '° N, ' + (typeof lng === 'number' ? lng.toFixed(4) : '--') + '° E';
                    }
                } catch (e) { }
            }

            // Override with Firestore data if available
            db.collection('wards').doc(slug).get().then(doc => {
                if (doc.exists) {
                    const d = doc.data();
                    if (d.desc) document.getElementById('detail-intro').innerHTML = 'Đơn vị hành chính <strong id="detail-name-bold">' + feature.properties.name + '</strong>. ' + mergePrefix + d.desc + '. Dưới đây là các thông số hạ tầng và lịch sử biến động địa giới hành chính của đơn vị.';
                    if (d.area) document.getElementById('detail-area').innerText = d.area;
                    if (d.population) document.getElementById('detail-pop').innerText = d.population;
                    if (d.organization) document.getElementById('detail-org').innerText = d.organization;
                    if (d.hcc) document.getElementById('detail-hcc').innerText = d.hcc;
                    // Apply cover image from Firestore
                    if (d.coverImage) {
                        var hi = document.querySelector('.detail-hero img');
                        if (hi) {
                            hi.src = driveToImg(d.coverImage);
                            if (d.coverPosition) {
                                hi.style.objectFit = 'cover';
                                hi.style.objectPosition = d.coverPosition;
                            }
                        }
                    }
                    // Update Block 3 story
                    if (d.story) document.getElementById('detail-story').innerText = d.story;
                    // Update gallery images - clear first then rebuild
                    if (d.images && d.images.length > 0) {
                        var galleryEl = document.querySelector('.gallery');
                        if (galleryEl) {
                            galleryEl.innerHTML = '';
                            d.images.forEach((url, idx) => {
                                const imgUrl = driveToImg(url);
                                const deleteBtn = isAdmin ? `<button class="img-delete-btn" onclick="deleteGalleryImage(${idx}, event)" title="Xóa ảnh">×</button>` : '';
                                const div = document.createElement('div');
                                div.className = 'img-item';
                                div.style.backgroundImage = "url('" + imgUrl + "')";
                                div.innerHTML = deleteBtn;
                                galleryEl.appendChild(div);
                            });
                        }
                    }
                    // Update videos - only show if data exists
                    var vgrid = document.getElementById('video-grid');
                    if (vgrid && d.videos && d.videos.length > 0) {
                        vgrid.innerHTML = '';
                        vgrid.style.display = 'grid';
                        d.videos.forEach(url => {
                            const embedUrl = ytToEmbed(url);
                            vgrid.innerHTML += `<div class="video-item" style="padding:0;overflow:hidden"><iframe src="${embedUrl}" style="width:100%;height:100%;border:none" allowfullscreen></iframe></div>`;
                        });
                    }
                }
            }).catch(function(err) { console.error('Firestore load error:', err); });

            // Mini Map - completely replace container for fresh Leaflet instance
            if (miniMap) {
                try { miniMap.remove(); } catch (e) { }
                miniMap = null;
            }
            var oldMap = document.getElementById('mini-map');
            if (oldMap) {
                var mapParent = oldMap.parentElement;
                oldMap.remove();
                var newMap = document.createElement('div');
                newMap.id = 'mini-map';
                newMap.style.width = '100%';
                newMap.style.height = '100%';
                mapParent.appendChild(newMap);

                var wardFeature = feature; // capture for closure
                setTimeout(function() {
                    miniMap = L.map('mini-map', { zoomControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false });
                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap' }).addTo(miniMap);
                    var singleLayer = L.geoJSON(wardFeature, { style: { color: '#e74c3c', weight: 3, fillOpacity: 0.15 } }).addTo(miniMap);
                    miniMap.invalidateSize();
                    miniMap.fitBounds(singleLayer.getBounds(), { padding: [20, 20] });
                }, 400);
            }
          } catch(err) {
            console.error('openDetailView CRASH:', err);
            alert('Lỗi mở chi tiết: ' + err.message);
          }
        };

        // Back button
        document.getElementById('back-btn').addEventListener('click', () => {
            document.getElementById('detail-view').style.display = 'none';
            document.getElementById('map-view').style.display = 'block';
            document.getElementById('edit-fab').style.display = 'none';
            currentWardName = '';
            location.hash = '';
            setTimeout(() => map.invalidateSize(), 100);
        });

        // Hash change listener
        window.addEventListener('hashchange', () => {
            const slug = location.hash.replace('#', '');
            if (!slug) return;
            const name = slugToName(slug);
            if (name) openDetailView(name);
        });

        // On page load, check hash
        window.addEventListener('load', () => {
            setTimeout(() => {
                const slug = location.hash.replace('#', '');
                if (slug) {
                    const name = slugToName(slug);
                    if (name) openDetailView(name);
                }
            }, 1500); // Wait for GeoJSON to load
        });

    