const fs = require('node:fs');  //lấy bộ công cụ đọc ghi file của Node.js
// ===== 1. Đọc data test từ file JSON =====
const users = JSON.parse(fs.readFileSync('bai-05-object-json/data/users.json', 'utf8'));

// ===== 2. Lọc tài khoản đang hoạt động =====
const activeUser = users.filter(v => v.isActive === true); 
console.log(activeUser); 

//=== 3. Dùng for...of và lấy nhanh { email, role } để in mỗi tài khoản một dòng.
for (const { email, role }  of users) {
  console.log(`${email} : ${role}`);
}