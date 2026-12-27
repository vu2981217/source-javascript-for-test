// KHÔNG nên: các hàm truyền dữ liệu cho nhau qua biến toàn cục
let currentRole = 'admin';

function describeUser() {
  return `Đang test với vai trò ${currentRole}`; 
}

function switchToCustomer() {
  currentRole = 'customer'; // âm thầm đổi biến dùng chung
}

console.log(describeUser()); // in ra biến toàn cục  'admin'
switchToCustomer();
console.log(describeUser()); // cùng một lời gọi, kết quả đã khác, dùng biến trong hàm 'customer' vì trước đó chạy hàm switchToCustomer

// Nên: hàm cần gì thì nhận qua tham số
function describeRole(role) {
  return `Đang test với vai trò ${role}`;
}

console.log(describeRole('admin'));
console.log(describeRole('admin')); // gọi bao nhiêu lần cũng ra như nhau