// Hồ sơ nhân viên: mục diaChi bản thân nó lại là một Object
const nhanVien = { 
  ten: 'An',
  tuoi: 25,
  diaChi: { // cấp 1
    duong: '12 Lê Lợi', //cấp 2
    thanhPho: 'Đà Nẵng', // cấp 2
  },
};

console.log(nhanVien.diaChi);          // cả Object con
console.log(nhanVien.diaChi.thanhPho); // mỗi dấu chấm đi xuống một cấp

// Tài khoản test có 3 cấp: adminUser -> profile -> address
const adminUser = {
  email: 'admin@example.com',
  role: 'admin',
  profile: {
    displayName: 'Admin Anh Tester',
    language: 'en',
    address: { city: 'Hà Nội', country: 'Việt Nam' },
  },
};

console.log(adminUser.profile.displayName);  // cấp 2
console.log(adminUser.profile.address.city); // cấp 3

// Sửa và thêm ở cấp sâu: viết đủ đường đi tới chỗ cần sửa
adminUser.profile.language = 'vi';
adminUser.profile.address.zipCode = '100000';
console.log(adminUser.profile);

// Một cấp ở giữa có thể thiếu: đặt ?. ngay sau cấp đó
console.log(adminUser.company?.address?.city ?? 'chưa có công ty');

//Lồng bao nhiêu cấp cũng được, nhưng từ cấp thứ tư trở đi đường dẫn rất khó đọc. 
// Data test bạn tự viết nên giữ ở 2 đến 3 cấp