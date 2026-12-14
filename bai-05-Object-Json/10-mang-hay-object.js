//tạo object 'adminUser' gồm 5 key
const adminUser = {
  email: 'admin@example.com',
  timeout: 30000,
  isActive: true,
  permissions: ['customers', 'projects'],
  profile: { language: 'en' },
};

// Object: mỗi key một kiểu riêng là chuyện bình thường
for (const key of Object.keys(adminUser)) {   //vòng for...of đi qua mảng mới, mỗi lượt lấy ra một tên key, ví dụ key = 'email'.
  const value = adminUser[key];  // cầm tên key đó quay lại object để lấy giá trị: adminUser['email'].
  const kind = Array.isArray(value) ? 'mảng' : typeof value;
  console.log(`${key}: ${kind}`);
} 
//tên key nằm trong một biến thì dùng ngoặc vuông [ ].
// // cách viết dài của dòng 13 
// let kind;
// if (Array.isArray(value)) {
//   kind = 'mảng';
// } else {
//   kind = typeof value;
// }
//Array.isArray(value) hỏi có phải mảng hay không. trả lời bằng true hoặc false
//Vì typeof gọi cả mảng lẫn object là 'object', 
//nên không phân biệt được hai loại này. Do đó code hỏi "có phải mảng không" trướ
//Nếu đúng là mảng thì ghi 'mảng'.
// Nếu không phải mảng thì mới dùng typeof để lấy tên kiểu.

// typeof không phân biệt được mảng với Object, Array.isArray thì được
console.log(typeof adminUser.permissions, typeof adminUser.profile);
console.log(Array.isArray(adminUser.permissions), Array.isArray(adminUser.profile));

// Mảng có length, Object thì không
console.log(adminUser.permissions.length);
console.log(adminUser.profile.length);
console.log(Object.keys(adminUser).length);

// Mảng duyệt thẳng bằng for...of, Object thì không
for (const item of adminUser.profile) {
  console.log(item);
}