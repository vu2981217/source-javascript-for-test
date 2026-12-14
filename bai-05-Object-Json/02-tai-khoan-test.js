const adminUser = {
  email: process.env.ADMIN_EMAIL ?? 'admin@example.com',
  role: 'admin',
  loginPath: '/admin/authentication',
  'display-name': 'Admin Anh Tester',  //riêng display-name phải cho trong dấu nháy,
  // vì ko có dấu nháy JAva sẽ hiểu đây là phép trừ.
};

// Cách 1: dấu chấm - dùng nhiều nhất
console.log(adminUser.email);
console.log(adminUser.role);

// Cách 2: ngoặc vuông - khi tên key có dấu gạch ngang...
console.log(adminUser['display-name']);

// ...hoặc khi tên key nằm trong một biến
const field = 'loginPath';
console.log(adminUser[field]);

//ví dụ : đổi biến lấy được key khác
let field2 = 'email';
console.log(adminUser[field2]);  // 'admin@example.com'
field2 = 'role';
console.log(adminUser[field2]);  // 'admin'

//khi bạn biết sẵn tên key thì dùng dấu chấm, ví dụ obj.email. 
//Khi tên key nằm trong một biến thì dùng ngoặc vuông, ví dụ obj[bien]


//Object tài khoản test không chứa mật khẩu viết thẳng. 
//Nếu cần thì đọc từ biến môi trường: password: process.env.ADMIN_PASSWORD, 
// và không in giá trị đó ra log.

// Dấu chấm: chữ đứng sau dấu chấm chính là tên thuộc tính, viết cố định trong code.
// Ngoặc vuông: biểu thức bên trong được tính ra trước, kết quả mới là tên thuộc tính.
