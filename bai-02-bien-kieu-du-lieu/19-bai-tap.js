//Bài 1 (Dễ): const và let
const baseUrl = 'https://crm.anhtester.com';//dùng const vì baseUrl không thay đổi
const loginPath = '/admin/authentication';// dùng const vì loginPath không thay đổi
const loginUrl = `${baseUrl}${loginPath}`;
const email = 'admin@example.com'; //chỉ ghi tên biến, không viết giá trị vào code
const password = 'qqqqqq'; //chỉ ghi tên biến, không viết giá trị vào code
let soLanDangNhap = 0; //do soLanDangNhap có thể thay đổi nên dùng let, không dùng const

//giá trị lấy từ trang đăng nhập Admin (chép nguyên từ trang thật)
const actualEmail = 'admin@example.com'; //dùng const vì actualEmail không thay đổi
const actualPassword = 'admin123'; //dùng const vì actualPassword không thay đổi
//so sánh bằng === và includes
const isEmailCorrect = actualEmail === email; //dùng const vì isEmailCorrect không thay đổi
const isPasswordCorrect = actualPassword === password; //dùng const vì isPasswordCorrect không thay đổi
const isLoginPage = loginUrl.includes(loginPath);//dùng const vì isLoginPage không thay đổi

console.log(`URL cần mở          : ${url}`);
console.log(`Email đăng nhập     : ${email} (${typeof email})`);
console.log(`Mật khẩu đăng nhập đã update : ${actualPassword.replace( 'admin123', 'newpassword')}`);
soLanDangNhap++;
console.log(`Số lần đăng nhập sai : ${soLanDangNhap}`);

console.log('-----------------------------');


//Bài 2 (Dễ+): Kiểu dữ liệu và typeof
const userName = 'admin'; //dùng const vì userName không thay đổi
let soLanThuDangNhap = 0;
const isRememberChecked = false; //dùng const vì isRememberChecked không thay đổi
let tokenDangNhap = null; //do tokenDangNhap có thể thay đổi nên dùng let, không dùng const
let thoiGianPhanHoi; //do thoiGianPhanHoi có thể thay đổi nên dùng let, không dùng const

console.log(`userName: ${typeof userName}`); //kiểu dữ liệu string
console.log(`Số lần thử đăng nhập: ${typeof soLanThuDangNhap}`);//kiểu dữ liệu number
console.log(`Có nhớ đăng nhập: ${typeof isRememberChecked}`);//kiểu dữ liệu boolean
console.log(`Token đăng nhập: ${typeof tokenDangNhap}`);//kiểu dữ liệu object
console.log(`Thời gian phản hồi: ${typeof thoiGianPhanHoi}`);//kiểu dữ liệu undefined

console.log(typeof "123");//kiểu dữ liệu string
console.log(typeof 123);//kiểu dữ liệu number

console.log('-----------------------------');

//Bài 3 (Trung bình): Template literal
console.log(`Đăng nhập với email ${email} tại ${loginUrl}
Đăng nhập với mật khẩu ${password} tại ${loginUrl}
Đăng nhập thất bại lần ${soLanDangNhap}
Sau lần thử này, tổng số lần thử là ${soLanDangNhap + 1}`);//dùng template literal để


console.log('-----------------------------');

// Bài 4 (Khó): trim, includes, replaceAll, split
const emailTho = "   admin@example.com   ";
const matKhauTho = "pass word 123";
//Email 
const emailSach = emailTho.trim(); //dùng trim để loại bỏ khoảng trắng đầu và cuối chuỗi
const isEmailValid = emailSach.includes('@') && emailSach.includes('.com'); //dùng includes để kiểm tra chuỗi có chứa ký tự @ và .com hay không
const isEmailThoValid = emailTho.includes('admin') || emailTho.includes(' '); //dung includes để kiểm tra chuỗi có chứa ký tự admin và .com hay không
const isEmailSame = emailSach === emailTho; //dùng === để so sánh chuỗi
const matKhauSach = matKhauTho.replaceAll(' ', '_'); //dùng replaceAll để loại bỏ tất cả khoảng trắng trong chuỗi
console.log(emailSach.split('@')); //dùng split để tách chuỗi thành mảng
console.log(emailTho.trim().replaceAll('example', 'test')); //dùng trim, replaceAll và split để xử lý chuỗi

console.log('-----------------------------');

//Bài 5 (Khó nhất): Number(), toán tử === và toán tử logic

const soLanThuTuApi = "abc";       // API trả về chuỗi
const soLanToiDa = 5;            // quy định của hệ thống: tối đa 5 lần
const emailNhap = "admin@example.com";
const matKhauNhap = "123456";
const coTickRemember = true;

const soLanThu = Number(soLanThuTuApi); //dùng Number() để chuyển chuỗi sang số
console.log(soLanThuTuApi === 3); //dùng toán tử === để so sánh giá trị và kiểu dữ liệu
console.log(soLanThu ===3); //dùng toán tử === để so sánh giá trị và kiểu dữ liệu
console.log(soLanThuTuApi == 3); //dùng toán tử == để so sánh giá trị, không so sánh kiểu dữ liệu
console.log(soLanThu === soLanToiDa); //dùng toán tử === để so sánh giá trị và kiểu dữ liệu

console.log(Number()); //dùng Number() để chuyển chuỗi sang số
console.log(Number("abc")); //dùng Number() để chuyển chuỗi sang số, nếu chuỗi không phải là số thì trả về NaN
console.log(Number(null)); //dùng Number() để chuyển chuỗi sang số, nếu chuỗi không phải là số thì trả về NaN
console.log(Number(undefined)); //dùng Number() để chuyển chuỗi sang số, nếu chuỗi không phải là số thì trả về NaN
console.log(Number("12px")); //dùng Number() để chuyển chuỗi sang số, nếu chuỗi không phải là số thì trả về NaN

//bieu thức logic: nếu email và mật khẩu đúng, số lần thử nhỏ hơn số lần tối đa, và có tick remember thì đăng nhập thành công
console.log(`Email hợp lệ: ${emailNhap.includes('@') && emailNhap.includes('.com')}`); //dùng includes để kiểm tra chuỗi có chứa ký tự @ và .com hay không
console.log(soLanThu < soLanToiDa); //dùng toán tử < để so sánh giá trị
console.log(emailNhap.includes('@') && emailNhap.includes('.com') && matKhauNhap !== "null" && soLanThu < soLanToiDa); //dùng toán tử === để so sánh giá trị và kiểu dữ liệu
console.log(coTickRemember || ((emailNhap.includes('@') && emailNhap.includes('.com') && matKhauNhap !== "null" && soLanThu < soLanToiDa) && soLanThu === 0));
console.log(emailNhap.includes('@') && emailNhap.includes('.com') && matKhauNhap === "null" && soLanThu < soLanToiDa);

