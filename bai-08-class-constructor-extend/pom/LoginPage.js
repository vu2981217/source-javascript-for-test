// Lấy class cha từ file nằm cùng thư mục pages/
import { BasePage } from './BasePage.js'; 

export class LoginPage extends BasePage {   //cho phép file khác lấy class Loginpage, đồng thời biến class LoginPage thành class con của class BasePage bằng 'extend'

  constructor() {
    super('/admin/authentication');  // super(...) gọi constructor của class cha
    this.emailLabel = 'Email Address'; //biến riêng của class LoginPage
    this.passwordLabel = 'Password'; //biến riêng của class LoginPage
    this.loginButtonName = 'Login'; //biến riêng của class LoginPage
  }

  login(email) {
    console.log(`Điền "${email}" vào ô ${this.emailLabel}`);
    console.log(`Điền mật khẩu vào ô ${this.passwordLabel}`);
    console.log(`Bấm nút ${this.loginButtonName}`);
  }
}