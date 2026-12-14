// Nạp file .env ở thư mục gốc project (đi lên 1 cấp từ thư mục chứa file này)
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const adminEmail = process.env.ADMIN_EMAIL;

console.log(adminEmail);
console.log(typeof adminEmail);

