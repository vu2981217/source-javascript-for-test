const baseUrl = 'https://crm.anhtester.com';

class TestUser {
  constructor(email, role, loginPath) {
    this.email = email;
    this.role = role;
    this.loginPath = loginPath;
  }

  // Method TRẢ VỀ giá trị
  getLoginUrl() {      //Method là hàm viết trong class, không cần từ khoá function
    return `${baseUrl}${this.loginPath}`;
  }

  // Method gọi method khác của chính object: this.tenMethod()
  describe() {
    console.log(`[${this.role}] ${this.email} đăng nhập tại ${this.getLoginUrl()}`);
  }
}

// Data dạng mảng các Object như ở bài Object và JSON
const rawUsers = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// Đổi mỗi Object dữ liệu thành một object TestUser có sẵn method
const users = rawUsers.map((item) => new TestUser(item.email, item.role, item.loginPath));

for (const user of users) {
  user.describe();
}

const customerUrl = users[2].getLoginUrl();
console.log(customerUrl); 