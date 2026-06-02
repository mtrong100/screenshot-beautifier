# Screenshot Beautifier

> 🇬🇧 [English](#english) | 🇻🇳 [Tiếng Việt](#tiếng-việt)

---

## English

### Overview

**Screenshot Beautifier** is a free, browser-based tool that lets you transform plain screenshots into stunning presentation-ready images — with beautiful backgrounds, browser/phone frames, shadows, borders, and more. No upload to server, no account needed, everything runs in your browser.

### Features

- **Multiple Background Types** — Gradient presets, solid colors, mesh gradients, custom image backgrounds
- **Browser & Phone Frames** — Add a macOS-style browser bar or a modern phone notch frame
- **Drop Shadow** — Configurable shadow size, opacity, and color
- **Border & Radius** — Corner radius control and optional stroke border
- **Export Options** — PNG, JPG, WebP; 1×, 2×, 3× scale; adjustable quality
- **Copy to Clipboard** — Copy the rendered image directly
- **Theme** — Light, Dark, and System-follow modes (Material Design 3)
- **Bilingual** — English and Vietnamese interface
- **Settings Memory** — All customizations saved to localStorage
- **PWA Support** — Install as a web app on mobile and desktop
- **Responsive** — Works on mobile, tablet, and desktop
- **Paste Support** — Ctrl+V / Cmd+V to paste screenshots directly

### Usage

1. **Upload** — Drag & drop, click Browse, or paste (Ctrl+V) a screenshot
2. **Customize** — Use the right panel to adjust background, frame, shadow, border, padding
3. **Export** — Click Export or Copy to save/share your beautified image

### Tech Stack

- Vanilla HTML, CSS, JavaScript (no build tools required)
- Material Design 3 design system
- [html2canvas](https://html2canvas.hertzen.com/) for rendering
- Be Vietnam Pro font (Google Fonts) — full Vietnamese support
- Progressive Web App (PWA) with Service Worker

### Installation (Local)

1. Clone or download this repository
2. Open `index.html` in a modern browser, **or**
3. Serve with any static server:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```
4. Open `http://localhost:8080`

### Browser Support

Chrome 90+, Edge 90+, Firefox 88+, Safari 15+

### License

MIT License — Free to use and modify.

---

## Tiếng Việt

### Tổng quan

**Screenshot Beautifier** là công cụ miễn phí, chạy ngay trên trình duyệt, giúp bạn biến đổi ảnh chụp màn hình đơn giản thành những hình ảnh trình bày ấn tượng — với nền đẹp, khung trình duyệt/điện thoại, bóng đổ, viền và nhiều hơn nữa. Không cần tải lên máy chủ, không cần tài khoản, mọi thứ chạy ngay trong trình duyệt của bạn.

### Tính năng

- **Nhiều loại nền** — Gradient có sẵn, màu đơn sắc, gradient lưới, ảnh nền tuỳ chỉnh
- **Khung trình duyệt & điện thoại** — Thêm thanh trình duyệt kiểu macOS hoặc khung notch điện thoại hiện đại
- **Bóng đổ** — Điều chỉnh kích thước, độ mờ và màu sắc của bóng
- **Viền & Bo góc** — Điều chỉnh độ bo góc và viền tuỳ chọn
- **Tuỳ chọn xuất ảnh** — PNG, JPG, WebP; tỉ lệ 1×, 2×, 3×; chất lượng tuỳ chỉnh
- **Sao chép vào clipboard** — Sao chép ảnh đã tô điểm trực tiếp
- **Chủ đề** — Chế độ Sáng, Tối, và Theo hệ thống (Material Design 3)
- **Song ngữ** — Giao diện tiếng Anh và tiếng Việt
- **Ghi nhớ cài đặt** — Tất cả tuỳ chỉnh được lưu vào localStorage
- **Hỗ trợ PWA** — Cài đặt như ứng dụng web trên điện thoại và máy tính
- **Responsive** — Hoạt động trên điện thoại, máy tính bảng và máy tính
- **Dán từ clipboard** — Ctrl+V / Cmd+V để dán ảnh chụp màn hình trực tiếp

### Hướng dẫn sử dụng

1. **Tải ảnh lên** — Kéo thả, nhấn Chọn Tệp, hoặc dán (Ctrl+V) ảnh chụp màn hình
2. **Tuỳ chỉnh** — Dùng bảng điều khiển bên phải để điều chỉnh nền, khung, bóng, viền, khoảng đệm
3. **Xuất ảnh** — Nhấn Xuất ảnh hoặc Sao chép để lưu/chia sẻ ảnh đã tô điểm

### Công nghệ sử dụng

- HTML, CSS, JavaScript thuần (không cần công cụ build)
- Hệ thống thiết kế Material Design 3
- [html2canvas](https://html2canvas.hertzen.com/) để render ảnh
- Font Be Vietnam Pro (Google Fonts) — hỗ trợ đầy đủ tiếng Việt
- Progressive Web App (PWA) với Service Worker

### Cài đặt (Cục bộ)

1. Clone hoặc tải về repository này
2. Mở `index.html` trong trình duyệt hiện đại, **hoặc**
3. Chạy với bất kỳ máy chủ tĩnh nào:
   ```bash
   npx serve .
   # hoặc
   python3 -m http.server 8080
   ```
4. Mở `http://localhost:8080`

### Trình duyệt hỗ trợ

Chrome 90+, Edge 90+, Firefox 88+, Safari 15+

### Giấy phép

MIT License — Miễn phí sử dụng và chỉnh sửa.
