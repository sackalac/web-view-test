# WebView Test

Trang đăng nhập giả lập chạy hoàn toàn trong trình duyệt. Dùng dữ liệu mẫu. Trang không xác thực, lưu hay gửi tên đăng nhập và mật khẩu. Mã trả về chỉ dùng để kiểm thử, không đổi được token thật.

## Mở trên GitHub Pages

- [Xem trước](https://sackalac.github.io/web-view-test/) hiển thị URL kết quả tại chỗ.
- [Mở với deep link](https://sackalac.github.io/web-view-test/?redirect_uri=myapp%3A%2F%2Fcallback) trả về `myapp://callback?code=MOCK_CODE_123456`.
- [Mở với loopback](https://sackalac.github.io/web-view-test/?redirect_uri=http%3A%2F%2F127.0.0.1%2F) trả về `http://127.0.0.1/?code=MOCK_CODE_123456`.

## Tích hợp

Trỏ WebView tới URL gốc ở trên, thêm `redirect_uri` đã mã hóa bằng `encodeURIComponent`. Nếu truyền `state`, trang sẽ trả lại giá trị đó trong callback. Chỉ dùng dữ liệu thử vì URL có thể xuất hiện trong lịch sử trình duyệt.

WebView cần bắt điều hướng đến callback và đọc query trước khi tải trang đích. Nếu mở ngoài app, deep link cần ứng dụng đã đăng ký scheme và loopback cần dịch vụ trên chính thiết bị.

Có thể dùng mọi tên miền, cổng, đường dẫn HTTP/HTTPS hoặc deep link dạng `myapp://callback` và `com.example.app:/oauth` mà không cần đăng ký trước trên trang này. Kiểm tra địa chỉ hiển thị trước khi bấm nút. Trang từ chối URI tương đối, URI chứa thông tin đăng nhập, các scheme như `javascript:`, `file:`, `data:` và tham số `redirect_uri` lặp lại.

Ví dụ tạo URL khi callback có sẵn query và fragment:

```js
const page = new URL("https://sackalac.github.io/web-view-test/");
page.searchParams.set("redirect_uri", "https://example.org/cb?lang=vi&mode=test#done");
page.searchParams.set("state", "demo");
console.log(page.href);
```

Trang giữ các tham số hiện có và fragment, thay thế `code` hoặc `error` cũ bằng kết quả mới.

Nhấn **Đăng nhập** với hai ô bất kỳ đã điền để trả về `code`. Mở **Tùy chọn kiểm thử** để đổi mã, giả lập lỗi (`error=server_error`) hoặc hủy (`error=access_denied`). Trang tĩnh không cung cấp API POST hay chức năng gia hạn token.

## Chạy cục bộ

Mở `index.html` hoặc chạy `python -m http.server 8080 --bind 127.0.0.1` tại thư mục repo và mở http://127.0.0.1:8080/. Chạy `node callback.test.js` để kiểm tra logic callback.
