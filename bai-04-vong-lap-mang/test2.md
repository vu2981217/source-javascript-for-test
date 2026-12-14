# Bài tập luyện tập – Vòng lặp & Mảng (Bối cảnh Tester)

> **Phạm vi kiến thức:** `for`, `while` có giới hạn số lần, mảng, `for...of`, `map`, `filter`, `find`, `includes`.
>
> **KHÔNG dùng:** object, hàm tự viết (`function ...`, `const tenHam = () => ...`), `async/await`, `reduce`.
>
> Callback viết trực tiếp bên trong `map` / `filter` / `find` (ví dụ `emails.filter(e => e.includes("@"))`) thì **được phép** dùng.

---

## Bài 1 – In danh sách email test (Dễ)

Cho mảng email dùng để test chức năng đăng nhập:

```js
const emails = ["admin@test.com", "user01@test.com", "guest@test.com", "qa.lead@test.com"];
```

**Yêu cầu:**

1. Dùng vòng lặp `for` (có chỉ số `i`) in ra từng email theo định dạng:
   ```
   Test case 1: admin@test.com
   Test case 2: user01@test.com
   ...
   ```
2. Dùng `for...of` in lại danh sách, nhưng lần này chỉ in email.
3. In ra tổng số email cần test: `Tổng số email: 4`.

---

## Bài 2 – Phân loại mã HTTP (Dễ – Trung bình)

Sau một lượt chạy API test, bạn thu được danh sách mã HTTP trả về:

```js
const statusCodes = [200, 201, 404, 500, 200, 403, 502, 204, 401, 200];
```

**Yêu cầu:**

1. Dùng `filter` lấy ra các mã **thành công** (từ 200 đến 299).
2. Dùng `filter` lấy ra các mã **lỗi phía client** (từ 400 đến 499).
3. Dùng `filter` lấy ra các mã **lỗi phía server** (từ 500 trở lên).
4. In ra số lượng của từng nhóm, ví dụ:
   ```
   Thành công: 5
   Lỗi client: 3
   Lỗi server: 2
   ```
5. Dùng `includes` kiểm tra xem trong danh sách có mã `500` không. In ra `"Có lỗi 500 – cần báo dev!"` hoặc `"Không có lỗi 500"`.

---

## Bài 3 – Làm sạch & kiểm tra email (Trung bình)

Dữ liệu email lấy từ file Excel bị "bẩn": có khoảng trắng thừa, chữ hoa lẫn lộn, và có cả email sai định dạng.

```js
const rawEmails = [
  "  Admin@Test.com ",
  "USER01@test.com",
  "invalid-email",
  " guest@TEST.com",
  "no_at_sign.com",
  "qa.lead@test.com  ",
];
```

**Yêu cầu:**

1. Dùng `map` tạo mảng mới `cleanEmails`: mỗi email đã được bỏ khoảng trắng đầu/cuối và chuyển hết sang chữ thường.
   (Gợi ý: `.trim()`, `.toLowerCase()`)
2. Dùng `filter` + `includes` tạo mảng `validEmails` chỉ chứa email **có ký tự `@`**.
3. Dùng `filter` tạo mảng `invalidEmails` chứa email **không có `@`**.
4. Dùng `find` tìm email **đầu tiên bắt đầu bằng `"guest"`** và in ra.
   (Gợi ý: `.startsWith()`)
5. Dùng `find` tìm email chứa chữ `"hacker"`. Nếu không tìm thấy (`undefined`), in ra `"Không tìm thấy email hacker"`.
6. In kết quả cuối cùng:
   ```
   Email hợp lệ: [ ... ]
   Email không hợp lệ: [ ... ]
   ```

---

## Bài 4 – Retry gọi API có giới hạn số lần (Trung bình – Khó)

Mô phỏng việc gọi lại (retry) một API không ổn định. Mảng dưới đây là kết quả **lần lượt** của mỗi lần gọi:

```js
const responses = [503, 503, 500, 200, 200];
const maxRetry = 3;
```

**Yêu cầu:**

1. Dùng vòng lặp `while` để "gọi API": mỗi lần lặp lấy mã tiếp theo trong mảng `responses`.
2. Vòng lặp **dừng khi**:
   - Nhận được mã `200`, **hoặc**
   - Đã thử quá `maxRetry` lần (tức là tối đa 1 lần gọi đầu + 3 lần retry = 4 lần gọi).
3. Mỗi lần gọi in ra:
   ```
   Lần gọi 1: 503 -> thất bại, thử lại...
   Lần gọi 2: 503 -> thất bại, thử lại...
   Lần gọi 3: 500 -> thất bại, thử lại...
   Lần gọi 4: 200 -> THÀNH CÔNG
   ```
4. Sau vòng lặp, in ra kết luận: `"PASS sau X lần gọi"` hoặc `"FAIL: hết số lần retry"`.
5. **Thử lại** với `maxRetry = 2` và kiểm tra chương trình in ra `FAIL`.
6. **Thử lại** với `responses = [500, 500]` và `maxRetry = 5` — đảm bảo chương trình **không bị lặp vô hạn** và không đọc ra ngoài mảng (không in ra `undefined`).

> ⚠️ Điều kiện `while` phải luôn có giới hạn số lần — tuyệt đối không viết `while (true)` mà không có lối thoát.

---

## Bài 5 – Báo cáo kết quả test đăng nhập (Khó – Tổng hợp)

Bạn chạy test đăng nhập cho từng email. Hai mảng dưới đây có **cùng thứ tự**: phần tử thứ `i` của `loginEmails` tương ứng với mã HTTP thứ `i` của `loginResults`.

```js
const loginEmails  = ["admin@test.com", "user01@test.com", "locked@test.com", "user02@test.com", "guest@test.com", "user03@test.com"];
const loginResults = [200, 200, 403, 500, 401, 200];
const blacklist    = ["locked@test.com", "spam@test.com"];
```

**Yêu cầu:**

1. Dùng vòng lặp `for` (theo chỉ số `i`) duyệt cả hai mảng cùng lúc và in báo cáo:
   ```
   [PASS] admin@test.com -> 200
   [PASS] user01@test.com -> 200
   [FAIL] locked@test.com -> 403 (email trong blacklist)
   [FAIL] user02@test.com -> 500
   [FAIL] guest@test.com -> 401
   [PASS] user03@test.com -> 200
   ```
   - `PASS` khi mã là `200`, ngược lại là `FAIL`.
   - Dùng `includes` trên mảng `blacklist` để thêm ghi chú `(email trong blacklist)`.
2. Trong cùng vòng lặp, `push` email PASS vào mảng `passedEmails` và email FAIL vào mảng `failedEmails`.
3. Dùng `map` tạo mảng `failMessages` từ `failedEmails`, mỗi phần tử có dạng:
   `"Cần kiểm tra lại: user02@test.com"`.
   Sau đó dùng `for...of` in từng dòng của `failMessages`.
4. Dùng `find` trên `loginResults` tìm **mã lỗi server đầu tiên** (>= 500) và in ra. Nếu không có, in `"Không có lỗi server"`.
5. Tính và in **tỉ lệ pass** theo phần trăm, làm tròn 2 chữ số thập phân:
   ```
   Tổng: 6 | Pass: 3 | Fail: 3 | Tỉ lệ pass: 50.00%
   ```
   (Gợi ý: `.toFixed(2)`)
6. **Nâng cao:** Nếu tỉ lệ pass dưới `80%`, in thêm dòng `"KẾT LUẬN: Build KHÔNG đạt, chặn release"`; ngược lại in `"KẾT LUẬN: Build đạt"`.

---

**Gợi ý cách làm:** Mỗi bài tạo một file riêng (ví dụ `bai1.js`, `bai2.js`, ...) rồi chạy bằng `node bai1.js` để kiểm tra kết quả.
