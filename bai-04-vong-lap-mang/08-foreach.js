const browsers = ['chromium', 'firefox', 'webkit']; // đặt mảng browsers gồm 3 phần tử

browsers.forEach((browser, index) => {   //mỗi phần tử trong mảng, forEach sẽ gọi ra 1 lần, và đặt tên biến là browser, index là số thứ tự của phần tử trong mảng
  console.log(`${index + 1}. Chạy test trên ${browser}`);   //in ra câu "1. Chạy test trên chromium", "2. Chạy test trên firefox", "3. Chạy test trên webkit"
});


// forEach có hai giới hạn. 
// Một: không dùng được break, viết vào là Node.js báo SyntaxError: Illegal break statement. 
// Hai: forEach không chờ await, mà mọi thao tác Playwright đều cần await (bài async/await sẽ giải thích). 
// Vì vậy khoá học mặc định dùng for...of.