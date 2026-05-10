import urllib.request
import urllib.parse
import json
import time

names = [
"Phường Sài Gòn", "Phường Tân Định", "Phường Bến Thành", "Phường Cầu Ông Lãnh", "Phường Bàn Cờ", "Phường Xuân Hòa", "Phường Nhiêu Lộc", "Phường Xóm Chiếu", "Phường Khánh Hội", "Phường Vĩnh Hội", "Phường Chợ Quán", "Phường An Đông", "Phường Chợ Lớn", "Phường Bình Tây", "Phường Bình Tiên", "Phường Bình Phú", "Phường Phú Lâm", "Phường Tân Thuận", "Phường Phú Thuận", "Phường Tân Mỹ", "Phường Tân Hưng", "Phường Chánh Hưng", "Phường Phú Định", "Phường Bình Đông", "Phường Diên Hồng", "Phường Vườn Lài", "Phường Hòa Hưng", "Phường Minh Phụng", "Phường Bình Thới", "Phường Hòa Bình", "Phường Phú Thọ", "Phường Đông Hưng Thuận", "Phường Trung Mỹ Tây", "Phường Tân Thới Hiệp", "Phường Thới An", "Phường An Phú Đông", "Phường An Lạc", "Phường Bình Tân", "Phường Tân Tạo", "Phường Bình Trị Đông", "Phường Bình Hưng Hòa", "Phường Gia Định", "Phường Bình Thạnh", "Phường Bình Lợi Trung", "Phường Thạnh Mỹ Tây", "Phường Bình Quới", "Phường Hạnh Thông", "Phường An Nhơn", "Phường Gò Vấp", "Phường An Hội Đông", "Phường Thông Tây Hội"
]

output_file = 'hcm_168_wards.json'
features = []

names = names[:50]

print(f"Bắt đầu tải tọa độ THỰC TẾ cho {len(names)} địa danh từ OpenStreetMap...")

def fetch_geom(name):
    query = urllib.parse.quote(name + ", Vietnam")
    url = f"https://nominatim.openstreetmap.org/search?q={query}&format=json&polygon_geojson=1&limit=1"
    
    # User-Agent chuẩn chỉ để không bị block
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
        print(f"Lỗi khi tải {name}: {e}")
        return "ERROR"
    return None

for i, name in enumerate(names):
    feat = fetch_geom(name)
    
    # Nếu bị block, thử lại 1 lần sau 10 giây
    if feat == "ERROR":
        time.sleep(10)
        feat = fetch_geom(name)
        
    if feat and feat != "ERROR":
        features.append(feat)
        print(f"[{i+1}/{len(names)}] Đã tải vị trí THỰC TẾ: {name}")
    else:
        print(f"[{i+1}/{len(names)}] Không tìm thấy vị trí thực tế trên OSM: {name}")
        
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump({"type": "FeatureCollection", "features": features}, f, ensure_ascii=False)
        
    time.sleep(2.5) # Đợi 2.5 giây giữa các request để OSM tuyệt đối không khóa IP

print(f"Hoàn tất. Đã lưu {len(features)} ranh giới thực tế vào {output_file}.")
