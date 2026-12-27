// Che mật khẩu trước khi đưa vào log
function maskPassword(password) {
  return password ? '***' : 'CHƯA ĐẶT';
}

// Nhận MỘT Object, lấy nhanh ngay ở tham số; role có giá trị mặc định
function describeLogin({ email, role = 'admin', password }) {
  return `[${role}] đăng nhập bằng ${email}, mật khẩu: ${maskPassword(password)}`;
}

console.log(describeLogin({ email: 'admin@example.com', password: process.env.ADMIN_PASSWORD }));

// Thứ tự key không quan trọng, vì lấy theo TÊN
console.log(describeLogin({ password: 'gia-tri-gia-de-thu', role: 'customer', email: 'customer@example.com' }));