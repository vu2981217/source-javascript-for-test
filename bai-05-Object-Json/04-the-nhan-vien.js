// Thẻ nhân viên: nhiều thông tin của MỘT người gom vào một Object
const nhanVien = {     
  ten: 'An',
  tuoi: 25,
  soDienThoai: '0901234567',
  daKyHopDong: true,
};

console.log(nhanVien);
console.log(nhanVien.ten);
console.log(`${nhanVien.ten} ${nhanVien.tuoi} tuổi, SĐT ${nhanVien.soDienThoai}`);
console.log(`${nhanVien.ten} ${nhanVien.daKyHopDong}`);