const fs = require('node:fs'); //lấy bộ công cụ đọc ghi file của Node.js (cú pháp import học ở bài async/await, import/export).
//1- require : Hàm có sẵn trong Node.js, dùng để nạp một module
//2- ('node:fs') : Tên module. fs là viết tắt của File System, bộ công cụ đọc, ghi, xoá file và thư mục. Tiền tố node: cho biết đây là module có sẵn của Node, không phải thư viện cài từ npm
//Lưu ý: require chỉ có trong Node.js. Nếu chạy đoạn code này trên trình duyệt, bạn sẽ gặp lỗi require is not defined.
// Cách 2: ES Module (cách mới, cú pháp import/export)
//import fs from 'node:fs';
//cách 2 chỉ chạy được khi file có đuôi .mjs, hoặc khi package.json có dòng  "type": "module"

// Đường dẫn tính từ thư mục project, nơi bạn gõ lệnh node
const jsonText = fs.readFileSync('bai-05-object-json/data/users.json', 'utf8'); //trả về chuỗi
console.log(typeof jsonText);

//giải thích dòng 10
// 1- fs:  Module File System nạp ở dòng 1
// 2- readFileSync ()  Hàm đọc file. Phần đuôi Sync (đồng bộ) nghĩa là chương trình đứng chờ đọc xong mới chạy tiếp dòng 5
// 3- 'bai-05...': tham số 1 đường dẫn tới file cần đọc
// 4- 'utf8': tham số 2 bảng mã dùng để đổi dữ liệu thô của file thành chữ
// 5 - 'const jsonText =' : Lưu nội dung đọc được vào biến jsonText
//'utf8'? Thiếu tham số này, hàm trả về một Buffer (dãy byte thô) thay vì chuỗi:



const users = JSON.parse(jsonText); //đổi nó thành Object.
console.log(users.length);

const pm = users.find((user) => user.role === 'project-manager');
console.log(pm.email);