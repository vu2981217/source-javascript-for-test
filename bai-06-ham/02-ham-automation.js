// Ghép địa chỉ trang từ địa chỉ gốc và đường dẫn
function buildUrl(baseUrl, path) {
  return `${baseUrl}${path}`;
}

// Đổi mã HTTP thành kết quả kiểm tra
function checkStatus(code) {
  if (code === 200) {
    return 'PASS';
  }
  return 'FAIL';
}

// Kiểm tra email ở mức đơn giản: có @ và không có dấu cách
function isValidEmail(email) {
  return email.includes('@') && !email.includes(' ');
}

const baseUrl = 'https://crm.anhtester.com';

console.log(buildUrl(baseUrl, '/admin/authentication'));
console.log(buildUrl(baseUrl, '/authentication/login'));
console.log(checkStatus(200), checkStatus(404));
console.log(isValidEmail('admin@example.com'), isValidEmail('admin.example.com'));