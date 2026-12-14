const config = {
  baseUrl: 'https://crm.anhtester.com',
  timeout: 30000,
  headless: true,
};

console.log(Object.keys(config));// tạo ra 1 mảng chỉ chứa tên trường/key (không chứa giá trị) (VD: ['baseUrl', 'timeout', 'headless'])
console.log(Object.values(config)); // tạo ra 1 mảng chỉ chứa giá trị
console.log(Object.entries(config)); // tạo ra 1 mảng chứa cả key và value theo từng hàng. Kết quả là 1 mảng chứa các mảng nhỏ

//DUyệt mảng key sau khi đổi từ object thành mảng
for (const key of Object.keys(config)) {
  console.log(`${key} = ${config[key]}`);
}

//Duyệt mảng entry (key + value) sau khi đổi từ object thành mảng
for (const [key1, value] of Object.entries(config)) {
  console.log(`${key1} = ${value}`);
}
// baseUrl = https://crm.anhtester.com
// timeout = 30000
// headless = true

//Object ko duyệt trực tiếp bằng for of được.
//Dùng 3 hàm đổi object thành mảng (mảng key, mảng giá trị, mảng các cặp) để duyệt như bài 4.