//Lấy nhanh ngay ở tham số của hàm

const baseUrl = 'https://crm.anhtester.com'; //biến toàn cục

// Cách 1: nhận cả Object, bên trong đọc bằng dấu chấm
function describeLogin1(user) {   // tạo 1 hàm tên là 'describeLogin1' có tham số là 'user'
  console.log(`[${user.role}] mở ${baseUrl}${user.loginPath}`);  //tham số user sẽ là 1 object
}

// Cách 2: lấy nhanh ngay ở chỗ nhận tham số
function describeLogin2({ role, loginPath }) { // tạo 1 hàm tên là 'describeLogin2' có tham số là 1 object javascript chứa 2 giá trị là 'role' và 'loginPath'
  console.log(`[${role}] mở ${baseUrl}${loginPath}`); 
}

const customer = {
  email: 'customer@example.com',
  role: 'customer',
  loginPath: '/authentication/login',
};

describeLogin1(customer);
describeLogin2(customer);

// //Dòng 11 dùng cú pháp destructuring (phân rã object) ngay trong tham số. Tên biến không mất đi, nó chỉ không cần thiết nữa.
// Khi gọi describeLogin2(customer) (dòng 22)
// Object customer được truyền vào hàm.
// JS thấy tham số có dạng { role, loginPath }, nên nó vào object đó lấy:
// customer.role gán vào biến role → 'customer'
// customer.loginPath gán vào biến loginPath → '/authentication/login'
// Thuộc tính email không được khai báo nên bị bỏ qua.
// Vì vậy bên trong hàm bạn dùng thẳng role và loginPath, không cần viết user.role như cách 1.
// Note: Tên biến trong { } phải trùng tên thuộc tính (key) của object. Nếu viết { vaiTro } thì vaiTro sẽ là undefined, vì customer không có key vaiTro.
// Muốn đổi tên thì viết: { role: vaiTro }, nghĩa là lấy role rồi đặt tên là vaiTro.
// Cách này có một nhược điểm: bên trong hàm không truy cập được toàn bộ object nữa, vì nó không có tên. Nếu cần cả object thì dùng cách 1.