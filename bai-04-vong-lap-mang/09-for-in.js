const browsers = ['chromium', 'firefox', 'webkit'];

for (const item in browsers) {
  console.log(item, typeof item, item + 1);
}

//for...in đưa ra chỉ số ở dạng chuỗi chứ không phải phần tử, 
// nên item + 1 thành nối chuỗi '01'. 
// Với mảng, luôn dùng for...of.