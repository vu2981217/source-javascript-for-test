//Lấy nhanh giá trị từ Object (destructuring)
////Biến user là 1 object
const user = {
  email: 'admin@example.com',
  role: 'admin',
  loginPath: '/admin/authentication',
};

// Cách cũ: mỗi thuộc tính một dòng
const email1 = user.email;
const role1 = user.role;
console.log(email1, role1);

// Lấy nhanh: tên biến trùng tên key
const { email, role } = user;
console.log(email, role);
//Dấu { } nằm bên trái dấu = không tạo Object. Nó nghĩa là: "lấy trong Object bên phải các key có tên này, đặt vào biến cùng tên". Trong { loginPath: adminLoginPath }, 
//    bên trái dấu hai chấm là tên key, bên phải là tên biến mới.

// Đổi tên biến: lấy key loginPath, đặt vào biến adminLoginPath
const { loginPath: adminLoginPath } = user; // const {tên key cũ : tên key mới} = tên object
console.log(adminLoginPath);
// //{ ... } = user nằm bên trái dấu =: không tạo object mới, mà nghĩa là "lấy giá trị ra từ object user".
// loginPath (bên trái dấu :): tên key cần lấy trong user.
// adminLoginPath (bên phải dấu :): tên biến mới để chứa giá trị đó.

// Giá trị mặc định khi key không có
const { timeout = 30000 } = user;  //do ko có key 'timeout' trong object 'user' nên kết quả sẽ trả ra 3000
console.log(timeout);
//cách viết tương đường: const timeout = user.timeout !== undefined ? user.timeout : 30000;
//Lưu ý quan trọng: giá trị mặc định chỉ được dùng khi giá trị là undefined (không có key, hoặc key có giá trị undefined). 
//Các giá trị null, 0, '', false vẫn được giữ nguyên:

//Có thể kết hợp đổi tên và giá trị mặc định (giống dòng 20 với dòng 27):
const { timeout: waitTime = 30000 } = user;
console.log(waitTime); // 30000