# Fishbowl – HTML5 Graphics Benchmark

Bể cá HTML5 canvas thuần (không thư viện): chọn số cá (Auto, 1 → 2000), bật/tắt 12 layer
(Water, Frame, Mask, Back, Fish, Front, Shine, Shadow, Audio, Logo, FPS, Needle) và xem FPS trên đồng hồ.

## Đưa lên GitHub Pages
1. Tạo repo mới, tải cả 12 file lên thư mục gốc (nhớ cả `.nojekyll`).
2. Settings → Pages → Source: `main` / `(root)` → Save.
3. Mở `https://<tên-bạn>.github.io/<tên-repo>/`.

## Các file
| File | Việc |
|---|---|
| `index.html` | Cấu trúc trang, logo, đồng hồ FPS, bảng điều khiển |
| `style.css` | Giao diện |
| `shape.js` | Hình dáng bình, đăng ký layer |
| `water.js` | Layer Water, Mask |
| `bowl.js` | Layer Frame, Back, Front |
| `fish.js` | Layer Fish |
| `shine.js` | Layer Shine, Shadow |
| `audio.js` | Layer Audio |
| `hud.js` | Layer Logo, FPS, Needle |
| `main.js` | Vòng lặp, chọn số cá, Auto |
| `README.md`, `.nojekyll` | Hướng dẫn, tắt Jekyll |
