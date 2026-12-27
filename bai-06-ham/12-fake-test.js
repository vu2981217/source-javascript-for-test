// Hàm giả, mô phỏng hàm test() của Playwright
function fakeTest(name, fn) {  // tạo hàm fakeTest, truyền 2 tham số name và fn
  console.log(`▶ ${name}`); // hàm in ra đoạn text chứa tham số name

  // "Playwright" chuẩn bị sẵn một Object...
  const fixtures = {  //tạo 1 object fixtures
    page: {
      goto: (url) => console.log(`  (giả) mở trang ${url}`),     //hàm goto của playwright, in ra dòng text chứa tham số url
    },
    browserName: 'chromium',
  };

  // ...rồi GỌI LẠI hàm của bạn, đưa Object đó vào (đây chính là kỹ thuật callback đã học ở phần 10)
  fn(fixtures);
  console.log(`✔ xong: ${name}`);
}

fakeTest('mở trang đăng nhập', ({ page }) => {
  page.goto('https://crm.anhtester.com/admin/authentication');
});

fakeTest('in tên trình duyệt', ({ browserName }) => {
  console.log(`  đang chạy trên ${browserName}`);
});