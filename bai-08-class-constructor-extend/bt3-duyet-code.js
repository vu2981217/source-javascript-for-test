class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }
  open() {
    console.log(`Mở trang ${this.url}`);
  }
}
class LoginPage extends BasePage {
  constructor() {
    super('/admin/authentication');  // lỗi dùng this trước super (đã sửa)
    this.emailLabel = 'Email Address';
    
  }
  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`); // lỗi thiếu this ở emailLabel (đã sửa)
    // console.log(email.includes('@') ? 'PASS' : 'FAIL'); //Lỗi class trang tự so sánh kết quả, tự in PASS/FAIL hoặc chứa expect(...)  ==> chuyển về test
  }
}
const loginPage = new LoginPage(); // lỗi thiếu new (đã sửa)
loginPage.open();
loginPage.login('admin@example.com');