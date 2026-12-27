// Tạo file bt1-format-result.js. Viết arrow function formatResult({ name, status, durationMs = 0 }) trả về một chuỗi, 
// và hàm printAll(list, formatter) in kết quả của formatter cho từng phần tử. 
// Gọi printAll(results, formatResult) với mảng 3 kết quả test, kết quả thứ ba không có durationMs.


const formatResult = ({ name, status, durationMs = 0 }) => {
  return `${status} | ${name} | ${durationMs} ms`;
};

const printAll = (list, formatter) => {
  for (const phanTu of list) {
    console.log(formatter(phanTu));
  }
};

// Mảng kết quả test
const results = [
  {
    name: 'Mở trang đăng nhập Admin',
    status: 'PASS',
    durationMs: 1250
  },
  {
    name: 'Đăng nhập sai mật khẩu',
    status: 'FAIL',
    durationMs: 980
  },
  {
    name: 'Mở trang đăng nhập Customer',
    status: 'PASS'
  }
];

// Gọi hàm
printAll(results, formatResult);
