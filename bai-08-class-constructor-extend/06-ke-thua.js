// Class cha: phần mà trang nào cũng có
class BasePage {
  constructor(path, title) {  // 2 biến là path và tittle
    this.url = `https://crm.anhtester.com${path}`;
    this.title = title;
  }

  open() {  //hàm open, in ra câu có chứa biến url
    console.log(`Mở trang ${this.url}`);
  }
   
  getTitle() {   //hàm getTittle trả về biến tittle của class
    return this.title;
  }
}

// Class con: có mọi thứ của BasePage, thêm phần riêng của trang đăng nhập
class LoginPage extends BasePage {
  constructor() {
    // super(...) gọi constructor của class cha
    super('/admin/authentication', 'Perfex CRM | Anh Tester Demo - Login');
    this.emailLabel = 'Email Address';  //đây là biến của riêng class LoginPage
  }

  login(email) {  //hàm login in ra câu chứa biến email và emailLabel
    console.log(`Điền "${email}" vào ô ${this.emailLabel} rồi bấm Login`);
  }
}

const loginPage = new LoginPage();   //tạo mới 1 LoginPage dựa vào class LoginPage
loginPage.open();                     // method kế thừa từ BasePage
console.log(loginPage.getTitle());    // method kế thừa từ BasePage
loginPage.login('admin@example.com'); // method riêng của LoginPage
console.log(loginPage);