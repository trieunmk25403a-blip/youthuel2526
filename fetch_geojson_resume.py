import urllib.request
import urllib.parse
import urllib.error
import json
import time
import os

names = [
"Phường Sài Gòn", "Phường Tân Định", "Phường Bến Thành", "Phường Cầu Ông Lãnh", "Phường Bàn Cờ", "Phường Xuân Hòa", "Phường Nhiêu Lộc", "Phường Xóm Chiếu", "Phường Khánh Hội", "Phường Vĩnh Hội", "Phường Chợ Quán", "Phường An Đông", "Phường Chợ Lớn", "Phường Bình Tây", "Phường Bình Tiên", "Phường Bình Phú", "Phường Phú Lâm", "Phường Tân Thuận", "Phường Phú Thuận", "Phường Tân Mỹ", "Phường Tân Hưng", "Phường Chánh Hưng", "Phường Phú Định", "Phường Bình Đông", "Phường Diên Hồng", "Phường Vườn Lài", "Phường Hòa Hưng", "Phường Minh Phụng", "Phường Bình Thới", "Phường Hòa Bình", "Phường Phú Thọ", "Phường Đông Hưng Thuận", "Phường Trung Mỹ Tây", "Phường Tân Thới Hiệp", "Phường Thới An", "Phường An Phú Đông", "Phường An Lạc", "Phường Bình Tân", "Phường Tân Tạo", "Phường Bình Trị Đông", "Phường Bình Hưng Hòa", "Phường Gia Định", "Phường Bình Thạnh", "Phường Bình Lợi Trung", "Phường Thạnh Mỹ Tây", "Phường Bình Quới", "Phường Hạnh Thông", "Phường An Nhơn", "Phường Gò Vấp", "Phường An Hội Đông", "Phường Thông Tây Hội", "Phường An Hội Tây", "Phường Đức Nhuận", "Phường Cầu Kiệu", "Phường Phú Nhuận", "Phường Tân Sơn Hòa", "Phường Tân Sơn Nhất", "Phường Tân Hòa", "Phường Bảy Hiền", "Phường Tân Bình", "Phường Tân Sơn", "Phường Tây Thạnh", "Phường Tân Sơn Nhì", "Phường Phú Thọ Hòa", "Phường Tân Phú", "Phường Phú Thạnh", "Phường Hiệp Bình", "Phường Thủ Đức", "Phường Tam Bình", "Phường Linh Xuân", "Phường Tăng Nhơn Phú", "Phường Long Bình", "Phường Long Phước", "Phường Long Trường", "Phường Cát Lái", "Phường Bình Trưng", "Phường Phước Long", "Phường An Khánh", "Phường Đông Hòa", "Phường Dĩ An", "Phường Tân Đông Hiệp", "Phường An Phú", "Phường Bình Hòa", "Phường Lái Thiêu", "Phường Thuận An", "Phường Thuận Giao", "Phường Thủ Dầu Một", "Phường Phú Lợi", "Phường Chánh Hiệp", "Phường Bình Dương", "Phường Hòa Lợi", "Phường Phú An", "Phường Tây Nam", "Phường Long Nguyên", "Phường Bến Cát", "Phường Chánh Phú Hòa", "Phường Vĩnh Tân", "Phường Bình Cơ", "Phường Tân Uyên", "Phường Tân Hiệp", "Phường Tân Khánh", "Phường Vũng Tàu", "Phường Tam Thắng", "Phường Rạch Dừa", "Phường Phước Thắng", "Phường Long Hương", "Phường Bà Rịa", "Phường Tam Long", "Phường Tân Hải", "Phường Tân Phước", "Phường Phú Mỹ", "Phường Tân Thành", "Xã Vĩnh Lộc", "Xã Tân Vĩnh Lộc", "Xã Bình Lợi", "Xã Tân Nhựt", "Xã Bình Chánh", "Xã Hưng Long", "Xã Bình Hưng", "Xã Bình Khánh", "Xã An Thới Đông", "Xã Cần Giờ", "Xã Củ Chi", "Xã Tân An Hội", "Xã Thái Mỹ", "Xã An Nhơn Tây", "Xã Nhuận Đức", "Xã Phú Hòa Đông", "Xã Bình Mỹ", "Xã Đông Thạnh", "Xã Hóc Môn", "Xã Xuân Thới Sơn", "Xã Bà Điểm", "Xã Nhà Bè", "Xã Hiệp Phước", "Xã Thường Tân", "Xã Bắc Tân Uyên", "Xã Phú Giáo", "Xã Phước Hòa", "Xã Phước Thành", "Xã An Long", "Xã Trừ Văn Thố", "Xã Bàu Bàng", "Xã Long Hòa", "Xã Thanh An", "Xã Dầu Tiếng", "Xã Minh Thạnh", "Xã Châu Pha", "Xã Long Hải", "Xã Long Điền", "Xã Phước Hải", "Xã Đất Đỏ", "Xã Nghĩa Thành", "Xã Ngãi Giao", "Xã Kim Long", "Xã Châu Đức", "Xã Bình Giã", "Xã Xuân Sơn", "Xã Hồ Tràm", "Xã Xuyên Mộc", "Xã Hòa Hội", "Xã Bàu Lâm", "Đặc khu Côn Đảo", "Xã Bình Châu", "Xã Hòa Hiệp", "Xã Long Sơn", "Xã Thạnh An", "Phường Thới Hòa"
]

output_file = 'hcm_168_wards.json'
features = []

# Đọc dữ liệu cũ nếu có để chạy tiếp
if os.path.exists(output_file):
    try:
        with open(output_file, 'r', encoding='utf-8') as f:
            data = json.load(f)
            features = data.get('features', [])
            print(f"Đã tìm thấy {len(features)} phường/xã đã tải thành công trước đó.")
    except Exception as e:
        print("Không đọc được file cũ, tải lại từ đầu.")

# Lấy danh sách tên đã tải
fetched_names = set(f['properties']['name'] for f in features)

def fetch_geom(name):
    query = urllib.parse.quote(name + ", Vietnam")
    url = f"https://nominatim.openstreetmap.org/search?q={query}&format=json&polygon_geojson=1&limit=1"
    
    # Đổi User-Agent để tránh bị block cứng
    req = urllib.request.Request(url, headers={'User-Agent': f'MegaCityMapperApp/2.0 ({name.replace(" ", "")}@example.com)'})
    try:
        res = urllib.request.urlopen(req, timeout=15)
        data = json.loads(res.read())
        if data and 'geojson' in data[0]:
            geojson = data[0]['geojson']
            if geojson['type'] in ['Polygon', 'MultiPolygon']:
                return {
                    "type": "Feature",
                    "properties": {
                        "name": name,
                        "desc": data[0].get('display_name', '').split(',')[0],
                        "area": "Đang cập nhật",
                        "pop": "Đang cập nhật"
                    },
                    "geometry": geojson
                }
    except urllib.error.HTTPError as e:
        if e.code == 429:
            print("=> Bị giới hạn tốc độ (429), chờ 10 giây...")
            time.sleep(10)
            return "RETRY"
    except Exception as e:
        pass
    return None

print(f"Bắt đầu tải tiếp tục...")

for i, name in enumerate(names):
    if name in fetched_names:
        continue
        
    feat = fetch_geom(name)
    
    while feat == "RETRY":
        feat = fetch_geom(name)
        
    if feat and feat != "RETRY":
        features.append(feat)
        fetched_names.add(name)
        print(f"[{i+1}/{len(names)}] Tải THÀNH CÔNG: {name}")
        # Lưu file ngay lập tức mỗi khi thành công để không bị mất dữ liệu
        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump({"type": "FeatureCollection", "features": features}, f, ensure_ascii=False)
    else:
        print(f"[{i+1}/{len(names)}] BỎ QUA (Không tìm thấy ranh giới trên OSM): {name}")
    
    # Nghỉ 2.5 giây giữa mỗi request để tuân thủ luật của Nominatim và không bị block
    time.sleep(2.5)

print(f"Hoàn tất. Tổng cộng có {len(features)}/168 ranh giới đã được tải. Kiểm tra file hcm_168_wards.json")
