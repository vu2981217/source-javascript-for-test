// Lấy class LoginPage từ file LoginPage.js nằm cùng thư mục
import { LoginPage } from './LoginPage.js';

const loginPage = new LoginPage();
loginPage.open();
loginPage.login();

// File main.js không có dòng class LoginPage nào mà vẫn new LoginPage() và gọi method được, vì dòng import đã lấy class sang. 
// Class không viết constructor cũng được: JavaScript tự thêm một constructor rỗng, nên new LoginPage() không cần truyền gì