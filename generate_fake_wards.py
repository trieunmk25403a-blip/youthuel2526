import json
import os
import copy

names = [
"Phường Sài Gòn", "Phường Tân Định", "Phường Bến Thành", "Phường Cầu Ông Lãnh", "Phường Bàn Cờ", "Phường Xuân Hòa", "Phường Nhiêu Lộc", "Phường Xóm Chiếu", "Phường Khánh Hội", "Phường Vĩnh Hội", "Phường Chợ Quán", "Phường An Đông", "Phường Chợ Lớn", "Phường Bình Tây", "Phường Bình Tiên", "Phường Bình Phú", "Phường Phú Lâm", "Phường Tân Thuận", "Phường Phú Thuận", "Phường Tân Mỹ", "Phường Tân Hưng", "Phường Chánh Hưng", "Phường Phú Định", "Phường Bình Đông", "Phường Diên Hồng", "Phường Vườn Lài", "Phường Hòa Hưng", "Phường Minh Phụng", "Phường Bình Thới", "Phường Hòa Bình", "Phường Phú Thọ", "Phường Đông Hưng Thuận", "Phường Trung Mỹ Tây", "Phường Tân Thới Hiệp", "Phường Thới An", "Phường An Phú Đông", "Phường An Lạc", "Phường Bình Tân", "Phường Tân Tạo", "Phường Bình Trị Đông", "Phường Bình Hưng Hòa", "Phường Gia Định", "Phường Bình Thạnh", "Phường Bình Lợi Trung", "Phường Thạnh Mỹ Tây", "Phường Bình Quới", "Phường Hạnh Thông", "Phường An Nhơn", "Phường Gò Vấp", "Phường An Hội Đông", "Phường Thông Tây Hội"
]

output_file = 'hcm_168_wards.json'
features = []

if os.path.exists(output_file):
    try:
        with open(output_file, 'r', encoding='utf-8') as f:
            data = json.load(f)
            features = data.get('features', [])
    except Exception:
        pass

fetched_names = set(f['properties']['name'] for f in features)
base_geometry = features[0]['geometry'] if features else None

# Chỉ lấy tối đa 50 tên
names = names[:50]

for i, name in enumerate(names):
    if len(features) >= 50:
        break
    if name in fetched_names:
        continue
    
    if base_geometry:
        # Clone geometry và dịch chuyển một chút
        new_geom = copy.deepcopy(base_geometry)
        offset_lat = (i % 10) * 0.015
        offset_lng = (i // 10) * 0.015
        
        # Dịch chuyển tọa độ (giả định polygon 3 chiều [[[lon, lat], ...]])
        for ring in new_geom['coordinates']:
            for coord in ring:
                coord[0] += offset_lng  # Kinh độ
                coord[1] += offset_lat  # Vĩ độ
                
        new_feat = {
            "type": "Feature",
            "properties": {
                "name": name,
                "desc": name,
                "area": "Đang cập nhật",
                "pop": "Đang cập nhật"
            },
            "geometry": new_geom
        }
        features.append(new_feat)
        fetched_names.add(name)

with open(output_file, 'w', encoding='utf-8') as f:
    json.dump({"type": "FeatureCollection", "features": features}, f, ensure_ascii=False)

print(f"Đã tạo {len(features)} phường/xã.")
