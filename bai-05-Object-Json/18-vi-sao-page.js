// Hàm giả, mô phỏng cách Playwright chạy một test
function fakeRunTest(testFn) {
  // Playwright chuẩn bị sẵn MỘT Object chứa nhiều thứ...
  const fixtures = {
    page: 'trang giả',
    context: 'context giả',
    browserName: 'chromium',
  };
  // ...rồi truyền cả Object đó vào hàm test của bạn
  testFn(fixtures);
}

// Viết đúng: dấu { } lấy nhanh page ra khỏi Object
fakeRunTest(({ page }) => {    // đây là viết thẳng 1 arrow function (=>) vào chỗ tham số để callback 1 hàm khác trong hàm 'fakeRunTest'
  console.log('Có ngoặc nhọn   :', page); 
});

// Lấy nhiều thứ cùng lúc
fakeRunTest(({ page, browserName }) => {
  console.log('Lấy hai giá trị :', page, '|', browserName);
});

// Viết sai: thiếu { } nên "page" là CẢ Object
fakeRunTest(({page}) => {
  console.log('Thiếu ngoặc nhọn:', page);
});

//Ở đây hàm fakeRunTest khai báo ban đầu chỉ nhằm mục địch truyền object vào từng hàm bên dưới. 
