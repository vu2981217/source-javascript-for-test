// Công thức pha cà phê: viết MỘT lần, pha bao nhiêu ly cũng được
function phaCaPhe(loai, soThiaDuong) {
  const ly = `1 ly ${loai}, ${soThiaDuong} thìa đường`;
  return ly; // ly cà phê làm ra = giá trị trả về
}

// Gọi hàm: mỗi lần một nguyên liệu khác
const lyCuaAn = phaCaPhe('cà phê sữa', 2);
const lyCuaBinh = phaCaPhe('cà phê đen', 0);

console.log(lyCuaAn);
console.log(lyCuaBinh);

// function loginCRM () {    //Hàm không có tham số
//     const username = 'admin';
//     const password = '123456';
//     console.log (`Đăng nhập CRM với username: ${username} và password: ${password}`);
// }

// loginCRM();

function loginCRM (username, password) {    //Hàm có tham số
    console.log (`Đăng nhập CRM với username: ${username} và password: ${password}`);
}

loginCRM('admin', '123456');
loginCRM();

function tinhLaiSuat (tienGui, laiSuat, thoiGian) {
    const tienLai = tienGui * (laiSuat/100) * thoiGian;
    return tienLai;
}
const tienLai = tinhLaiSuat(1000000, 0.12, 12);
console.log(`Tiền lãi: ${tienLai}`);

function getCustomerTotal () {
    const totalCustomers = '4584';
    return totalCustomers;  //mang giá trị ra bên ngoài hàn để sử dụng
}
console.log(`Tổng số khách hàng: ${getCustomerTotal()}`);

const totalCustomers = getCustomerTotal(); //gán giá trị trả về của hàm vào biến totalCustomers
console.log(`So sánh tổng số khách hàng: ${totalCustomers==='4584' ? 'Đúng' : 'Sai'}`);

//Hàm có trả về là trung gian tính toán của các hàm khác.
//Hàm không trả về là hàm chạy trực tiếp, không có giá trị trả về, chỉ thực hiện một hành động nào đó.
//Tên biến trong hàm có thể đặt giống tên biến ngoài hàm, nhưng khi gọi hàm thì nó sẽ ưu tiên lấy giá trị của biến trong hàm.
//Tên biến trong hàm có thể đặt giống tên biến trong hàm khác, nhưng khi gọi hàm thì nó sẽ ưu tiên lấy giá trị của biến trong hàm đó.
//Hàm có thể gọi hàm khác bên trong nó, nhưng không được gọi chính nó (gây ra vòng lặp vô hạn).
//Hàm ko gọi được biến trong hàm khác, nhưng có thể gọi biến ngoài hàm (biến toàn cục).

function verifyTheTotalCustomers () {
    //LoginCRm
    //Get total custioner from UI
    //So sánh với giá trị mong muốn.
}

