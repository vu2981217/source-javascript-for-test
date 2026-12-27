// ../ = lùi ra thư mục pom/, rồi đi vào pages/
import { LoginPage } from '../LoginPage.js';  

//  ./ là cùng thư mục với file đang viết
//  ../ là lùi ra một thư mục

const loginPage = new LoginPage();
loginPage.open();
loginPage.login('admin@example.com');