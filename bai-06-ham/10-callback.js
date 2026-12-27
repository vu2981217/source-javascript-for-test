const users = [
  { email: 'admin@example.com', role: 'admin', loginPath: '/admin/authentication' },
  { email: 'projectmanager@example.com', role: 'project-manager', loginPath: '/admin/authentication' },
  { email: 'customer@example.com', role: 'customer', loginPath: '/authentication/login' },
];

// Hàm nhận MỘT HÀM KHÁC (callback), rồi gọi lại nó cho từng user
function chayVoiMoiUser(danhSach, callback) {  // Tham số 'danhSach' được đặt để mỗi lần gọi hàm, ta sẽ truyền vào 1 mảng dữ liệu.
    //Tham số callback được đặt để khi chạy hàm này ta có thể truyền 1 hàm khác vào chạy cùng
  for (const user of danhSach) {
    callback(user);   
  }
}

// Cách 1: truyền một hàm có tên. Viết inEmail, KHÔNG viết inEmail()
function inEmail(user) {   
  console.log('Email:', user.email);  
}
chayVoiMoiUser(users, inEmail);// ở đây ta đang chạy hàm 'chayVoiMoiUser' dùng mảng 'users' và hàm 'inEmal'

// Cách 2: viết thẳng một arrow function vào chỗ tham số
chayVoiMoiUser(users, (user) => {  
  console.log(`[${user.role}] ${user.loginPath}`);
});

// map, find của mảng cũng nhận callback y như vậy
const roles = users.map((user) => user.role);
console.log(roles);

const findUserByRole = (list, role) => list.find((user) => user.role === role);
console.log(findUserByRole(users, 'customer').email);
console.log(findUserByRole(users, 'guest'));

// Sai: baoXong() là GỌI hàm ngay, rồi truyền KẾT QUẢ của nó (undefined) vào
function baoXong() {
  console.log('Đã xử lý xong');
}
chayVoiMoiUser(users, baoXong);


console.log ('=========');

//Luyện tập tự tạo hàm và gọi lại 1 hàm khác trong hàm
const sieuThi = [
  {tenHang : 'Hoa Quả', ngayNhapHang : '2026-12-01', soLuong : 200 },
  {tenHang : 'Sách Vở', ngayNhapHang : '2026-11-01', soLuong : 10200 },
  {tenHang : 'Chổi Lau Nhà', ngayNhapHang : '2025-12-01', soLuong : 2400 }
];

function checkSanPham(hangNhap, callback2){
  for (const sanPham of hangNhap){
    callback2(sanPham);
  }
}

function inThongTinSanPham (sanPham){
  console.log(` Sản phẩm: ${sanPham.tenHang}, ngày nhập hàng : ${sanPham.ngayNhapHang}`);
}
checkSanPham(sieuThi,inThongTinSanPham);