//Bài tập 1 - Dữ liệu cho trang quên mật khẩu
//ghép URL đầy đủ từ baseUrl
const baseUrl = 'https://crm.anhtester.com';
const loginPath = '/admin/authentication/forgot_password';
const loginUrl = `${baseUrl}${loginPath}`;

const tabTitle = 'Perfex CRM | Anh Tester Demo - Login';
const tieudeThoTrenTrang = '\n            Forgot Password        ';
const chuoiThoCuaNut = '\n                    Confirm                ';

//làm sạch 2 chuôi thô và in kèm length
const tieudeSachTrenTrang = tieudeThoTrenTrang.replaceAll('/n','').trim();
console.log(tieudeSachTrenTrang.length);
const chuoiSachCuaNut = chuoiThoCuaNut.replaceAll('/n','').trim();
console.log(chuoiSachCuaNut.length);

//kiểm tra tiêu đề trên trang bằng ===
console.log(tieudeSachTrenTrang === 'Forgot Password');

//kiểm tra tiêu đề tab có chứa chữ Forgot
console.log(tabTitle.includes('Forgot'));