import urllib.request
import urllib.parse
import json
import time
import os

# 10 phường/xã CUỐI CÙNG (số 159 đến 168 trong danh sách 168)
next_10 = [
"Xã Hồ Tràm", "Xã Xuyên Mộc", "Xã Hòa Hội", "Xã Bàu Lâm",
"Đặc khu Côn Đảo", "Xã Bình Châu", "Xã Hòa Hiệp",
"Xã Long Sơn", "Xã Thạnh An", "Phường Thới Hòa"
]

output_file = 'hcm_168_wards.json'
features = []

if os.path.exists(output_file):
    with open(output_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
        features = data.get('features', [])
    print(f"Hiện có {len(features)} phường/xã.")

fetched_names = set(f['properties']['name'] for f in features)
to_fetch = [n for n in next_10 if n not in fetched_names]
print(f"Cần tải thêm {len(to_fetch)} phường/xã (mục tiêu: 98)...")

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
        print(f"[{i+1}/{len(to_fetch)}] ✓ {name} (tổng: {len(features)})")
    else:
        print(f"[{i+1}/{len(to_fetch)}] ✗ Không tìm thấy: {name}")

    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump({"type": "FeatureCollection", "features": features}, f, ensure_ascii=False)
    time.sleep(1.5)

print(f"\nXong! Tổng cộng {len(features)} phường/xã.")
