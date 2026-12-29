# CubeAtlas

Thư viện công thức Rubik tiếng Việt, chạy bằng trình duyệt và dùng được ngoại tuyến.

## Mở trang

Mở **index.html** bằng Chrome, Edge hoặc Firefox. Giữ các tệp trong cùng thư mục.

Quy ước màu 3D dùng vàng ở trên, xanh lá ở trước, cam bên phải và đỏ bên trái.
Trắng ở dưới và xanh dương ở sau. Một số khối Rubik có sơ đồ màu khác.

## Nội dung

- Ký hiệu xoay và hướng dẫn cơ bản cho 3×3.
- 41 thế F2L, có sơ đồ vị trí cặp góc và cạnh.
- 57 thế OLL và 21 thế PLL, có sơ đồ nhận dạng và chuỗi động tác.
- Xem từng bước trên mô hình Rubik 3D, kéo để xoay góc nhìn hoặc dùng phím mũi tên, chép công thức, lưu yêu thích và đánh dấu đã học.
- Bật hoặc tắt chế độ tô đen các ô không cần thiết. Tùy chọn được lưu trên thiết bị.
- Đồng hồ luyện tập, chuỗi xáo trộn ngẫu nhiên và lịch sử thời gian.

Mã F2L/OLL/PLL có dấu chấm là số thứ tự nội bộ của thư viện. Một số thế có tên thông dụng. Các chuỗi được tạo từ các phép xoay của mô hình khối, vì vậy có thể dài hơn công thức tối ưu thường dùng trong speedcubing. Trang tập trung vào Rubik 3×3.

## Dữ liệu và riêng tư

Tiến độ, mục đã lưu và thời gian được lưu trong bộ nhớ của trình duyệt trên thiết bị. Xóa dữ liệu trình duyệt có thể làm mất lịch sử. Trang không cần tài khoản hay kết nối mạng.

## Tệp

- `index.html` — giao diện chính
- `style.css` — bố cục và giao diện thích ứng
- `app.js` — điều hướng, tìm kiếm, học và đồng hồ
- `cube.js` — mô hình phép xoay mặt
- `cube3d.js` — hiển thị khối 3D và góc nhìn
- `cases.js` — dữ liệu OLL và PLL
- `test.cjs` — kiểm tra dữ liệu bằng Node.js

Nếu có Node.js, chạy `node test.cjs` trong thư mục này để kiểm tra dữ liệu và các phép xoay.
