// bai-01-cai-dat/hello-env.js - đọc cấu hình từ file .env bằng package dotenv
require('dotenv').config();

console.log('Môi trường test:', process.env.TEST_ENV);
console.log('Trang sẽ kiểm thử:', process.env.BASE_URL);