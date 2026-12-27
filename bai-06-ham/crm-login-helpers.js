const fs = require('node:fs');

// Tên biến môi trường chứa mật khẩu của từng vai trò (chỉ là TÊN biến)
const passwordEnvNames = {
  admin: 'ADMIN_PASSWORD',
  'project-manager': 'PM_PASSWORD',
  customer: 'CUSTOMER_PASSWORD',
};

// ===== Các hàm nhỏ, mỗi hàm một việc =====
function loadUsers(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

const findUserByRole = (users, role) => users.find((user) => user.role === role);  //hàm findUserByRole, để tìm phần tử đầu tiên trong file.

function buildUrl(path, baseUrl = 'https://crm.anhtester.com') {
  return `${baseUrl}${path}`;
}

const isValidEmail = (email) => email.includes('@') && !email.includes(' ');

const maskPassword = (password) => (password ? '***' : 'CHƯA ĐẶT');

// ===== Hàm ghép: gọi các hàm nhỏ ở trên =====
function prepareLoginData(users, role) {
  const user = findUserByRole(users, role);
  if (!user) {
    return { status: 'FAIL', note: 'không có tài khoản cho vai trò này' };
  }

  const { email, loginPath } = user;
  const envName = passwordEnvNames[role];

  return {
    status: isValidEmail(email) ? 'PASS' : 'FAIL',
    loginUrl: buildUrl(loginPath),
    email,
    password: `${envName} = ${maskPassword(process.env[envName])}`,
  };
}

// ===== Chạy với 3 vai trò =====
const users = loadUsers('bai-05-object-json/data/users.json');

for (const role of ['admin', 'project-manager', 'customer']) {
  const result = prepareLoginData(users, role);
  console.log(role, result);
}