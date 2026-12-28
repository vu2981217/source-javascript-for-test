// ===== 1. Class cha: phần mà trang nào cũng có =====
class BasePage {
  constructor(path) {
    this.url = `https://crm.anhtester.com${path}`;
  }

  open() {
    console.log(`  Mở trang ${this.url}`);
  }
}


// class mới ForgotPasswordPage
class ForgotPasswordPage extends BasePage {
  constructor() {
    super("/admin/authentication/forgot_password");
    this.emailLabel = "Email Address";
    this.confirmButtonName = "Confirm";
  }
  //method requestReset pw
  requestReset(email) {
    console.log(`  Điền "${email}" vào ô ${this.emailLabel}`);
    console.log(`  Bấm nút ${this.confirmButtonName}`);
  }
}

function fakeTest(name, testFn) {
  console.log(`▶ ${name}`);
  testFn();
}

// thêm 1 faketest gọi class mới
fakeTest ("Mở trang quên mật khẩu", () => {
  const forgotPasswordPage = new ForgotPasswordPage();
  forgotPasswordPage.open();
});

fakeTest ("Thực hiện reset password", () => {
  const forgotPasswordPage = new ForgotPasswordPage();
  forgotPasswordPage.open();
  forgotPasswordPage.requestReset("admin1@example.com");
});