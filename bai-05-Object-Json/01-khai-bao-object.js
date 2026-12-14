// Thẻ nhân viên: nhiều thông tin của MỘT người gom vào một Object
const nhanVien = {
  ten: 'An',
  tuoi: 25,
  soDienThoai: '0901234567',
  daKyHopDong: true,
};  // từng dòng trong object coi là 1 thông tin.
// Từng thông tin sẽ chứa 2 thành phần.
// 1 - tên trường / key
// 2 - Giá trị / value

console.log(nhanVien);
console.log(nhanVien.ten);
console.log(`${nhanVien.ten} ${nhanVien.tuoi} tuổi, SĐT ${nhanVien.soDienThoai}`);

let hocsinh = {
  ten: 'Bình',
  tuoi: 18,
  lop: '12A1',
  diemTB: 8.5,
};

console.log(hocsinh.tuoi + 20);  // 38
