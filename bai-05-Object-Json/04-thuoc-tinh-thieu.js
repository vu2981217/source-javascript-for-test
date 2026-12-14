const customerUser = {
  email: 'customer@example.com',
  role: 'customer',
};

// Đọc key không có: ra undefined, KHÔNG báo lỗi
console.log(customerUser.phone);

// ?? lấy giá trị mặc định khi thuộc tính thiếu
console.log(customerUser.phone ?? 'chưa có số');

// ?. trả undefined nếu phía trước nó không có gì
console.log(customerUser.company?.name);
console.log(customerUser.company?.name ?? 'khách lẻ');

// Không có ?. thì chương trình dừng với TypeError
console.log(customerUser.company.name);

//Đọc một key không có thì ra undefined, chương trình vẫn chạy. Đọc tiếp vào bên trong undefined thì dừng ngay với TypeError, lỗi gặp nhiều nhất với dữ liệu API. 
//Dấu ?. (optional chaining) chặn lỗi đó; thêm ?? của bài điều kiện để có giá trị mặc định.

//Không rải ?. khắp nơi. 
//Dữ liệu bắt buộc phải có (như email tài khoản test) mà thiếu thì phải để chương trình báo lỗi, test mới dừng đúng chỗ.