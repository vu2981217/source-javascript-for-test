class TestUser {
  // constructor tự chạy mỗi lần gọi new TestUser(...)
  constructor(email, role, loginPath) {
    // this = object đang được tạo
    this.email = email;
    this.role = role;
    this.loginPath = loginPath;
    this.isLoggedIn = false; // giá trị mặc định, không cần truyền vào
  }
}

const admin = new TestUser('admin@example.com', 'admin', '/admin/authentication');
const pm = new TestUser('projectmanager@example.com', 'project-manager', '/admin/authentication');
const customer = new TestUser('customer@example.com', 'customer', '/authentication/login');

console.log(admin);
console.log(pm.role, '|', customer.loginPath);

// Mỗi object giữ dữ liệu RIÊNG: sửa admin, hai object kia không đổi
admin.isLoggedIn = true;
console.log(admin.isLoggedIn, pm.isLoggedIn, customer.isLoggedIn);


// constructor là hàm đặc biệt, tự chạy mỗi lần bạn viết new TestUser(...). Giá trị trong ngoặc tròn được truyền vào tham số của nó.
// this trong constructor là object đang được tạo. this.email = email nghĩa là: lấy giá trị của tham số email, lưu vào thuộc tính email của object mới.
// Mỗi object giữ dữ liệu riêng. Dòng kết quả cuối true false false: sửa admin không ảnh hưởng tới pm và customer.
// Tên class viết hoa chữ đầu mỗi từ (TestUser, LoginPage); tên biến chứa object viết thường chữ đầu (admin, loginPage). 
// Nhìn chữ hoa là biết đó là khuôn, không phải object.