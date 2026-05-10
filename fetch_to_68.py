import urllib.request
import urllib.parse
import json
import time
import os

# Danh sách 68 phường đầu tiên
names = [
"Phường Sài Gòn", "Phường Tân Định", "Phường Bến Thành", "Phường Cầu Ông Lãnh", "Phường Bàn Cờ",
"Phường Xuân Hòa", "Phường Nhiêu Lộc", "Phường Xóm Chiếu", "Phường Khánh Hội", "Phường Vĩnh Hội",
"Phường Chợ Quán", "Phường An Đông", "Phường Chợ Lớn", "Phường Bình Tây", "Phường Bình Tiên",
"Phường Bình Phú", "Phường Phú Lâm", "Phường Tân Thuận", "Phường Phú Thuận", "Phường Tân Mỹ",
"Phường Tân Hưng", "Phường Chánh Hưng", "Phường Phú Định", "Phường Bình Đông", "Phường Diên Hồng",
"Phường Vườn Lài", "Phường Hòa Hưng", "Phường Minh Phụng", "Phường Bình Thới", "Phường Hòa Bình",
"Phường Phú Thọ", "Phường Đông Hưng Thuận", "Phường Trung Mỹ Tây", "Phường Tân Thới Hiệp", "Phường Thới An",
"Phường An Phú Đông", "Phường An Lạc", "Phường Bình Tân", "Phường Tân Tạo", "Phường Bình Trị Đông",
"Phường Bình Hưng Hòa", "Phường Gia Định", "Phường Bình Thạnh", "Phường Bình Lợi Trung", "Phường Thạnh Mỹ Tây",
"Phường Bình Quới", "Phường Hạnh Thông", "Phường An Nhơn", "Phường Gò Vấp", "Phường An Hội Đông",
"Phường Thông Tây Hội", "Phường An Hội Tây", "Phường Đức Nhuận", "Phường Cầu Kiệu", "Phường Phú Nhuận",
"Phường Tân Sơn Hòa", "Phường Tân Sơn Nhất", "Phường Tân Hòa", "Phường Bảy Hiền", "Phường Tân Bình",
"Phường Tân Sơn", "Phường Tây Thạnh", "Phường Tân Sơn Nhì", "Phường Phú Thọ Hòa", "Phường Tân Phú",
"Phường Phú Thạnh", "Phường Hiệp Bình", "Phường Thủ Đức"
]

output_file = 'hcm_168_wards.json'
features = []

# Đọc file hiện có
if os.path.exists(output_file):
    try:
        with open(output_file, 'r', encoding='utf-8') as f:
            data = json.load(f)
            features = data.get('features', [])
        print(f"Đã đọc {len(features)} phường/xã từ file hiện có.")
    except Exception as e:
        print(f"Lỗi đọc file: {e}")

fetched_names = set(f['properties']['name'] for f in features)
to_fetch = [n for n in names if n not in fetched_names]

print(f"Cần tải thêm {len(to_fetch)} phường/xã để đạt đủ 68.")

if not to_fetch:
    print("Đã có đủ 68 phường/xã! Không cần tải thêm.")
    exit()

def fetch_geom(name):
    query = urllib.parse.quote(name + ", Vietnam")
    url = f"https://nominatim.qgis.org/search?q={query}&format=json&polygon_geojson=1&limit=1"
    req = urllib.request.Request(url, headers={'User-Agent': 'MegaCityMapper/1.0 (phong@gmail.com)'})
    try:
        res = urllib.request.urlopen(req, timeout=10)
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
    except Exception as e:
        print(f"Lỗi: {e}")
        return "ERROR"
    return None

for i, name in enumerate(to_fetch):
    feat = fetch_geom(name)
    if feat == "ERROR":
        time.sleep(5)
        feat = fetch_geom(name)

    if feat and feat != "ERROR":
        features.append(feat)
        fetched_names.add(name)
        print(f"[{i+1}/{len(to_fetch)}] ✓ Thành công: {name} (tổng: {len(features)})")
    else:
        print(f"[{i+1}/{len(to_fetch)}] ✗ Không tìm thấy: {name}")

    # Ghi file sau mỗi lần để không mất dữ liệu
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump({"type": "FeatureCollection", "features": features}, f, ensure_ascii=False)

    time.sleep(1.5)

print(f"\nHoàn tất! Tổng cộng {len(features)} phường/xã đã được lưu vào {output_file}.")
