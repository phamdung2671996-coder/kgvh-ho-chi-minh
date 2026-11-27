# Không gian văn hóa Hồ Chí Minh – Công an phường Thới An

Web tĩnh, chạy trên GitHub Pages. Không cần cài đặt gì.

## Cấu trúc

```
index.html        Khung trang (không cần sửa)
css/style.css     Giao diện (màu sắc ở đầu file, mục :root)
js/data.js        ⭐ NỘI DUNG – chỉ cần sửa file này
js/main.js        Xử lý hiển thị (không cần sửa)
images/anh/       Ảnh tư liệu, ảnh chân dung, ảnh dòng thời gian
images/sach/      Ảnh bìa sách
```

## Cập nhật nội dung

1. Mở `js/data.js`, điền vào các ô `""`. Ô nào để trống sẽ hiện khung "Chưa có nội dung".
2. Ảnh: chép vào `images/anh/`, ghi đường dẫn như `"images/anh/ten-anh.jpg"`.
   Nên đặt tên file không dấu, không khoảng trắng; nén ảnh dưới ~500 KB.
3. Video: dán link YouTube đầy đủ.
4. Trích dẫn lời Bác: ghi **đúng nguyên văn** và ghi nguồn (tên văn bản, Hồ Chí Minh Toàn tập, tập, trang).

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ `kgvh-ho-chi-minh`), để chế độ **Public**.
2. Bấm **Add file → Upload files**, kéo toàn bộ nội dung thư mục này vào (giữ nguyên cấu trúc thư mục), bấm **Commit changes**.
3. Vào **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, thư mục `/ (root)` → **Save**.
4. Sau 1–2 phút, web có ở: `https://<tên-tài-khoản>.github.io/<tên-repo>/`

Mỗi lần sửa `data.js` hoặc thêm ảnh trên GitHub, web tự cập nhật sau khoảng 1 phút.
