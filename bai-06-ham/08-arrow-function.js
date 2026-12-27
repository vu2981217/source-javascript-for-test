// Cách 1: function thông thường
function tinhTong1(a, b) {
  return a + b;
}

// Cách 2: arrow function, thân có { } thì PHẢI viết return
const tinhTong2 = (a, b) => {
  return a + b;
};

// Cách 3: thân là một biểu thức, tự return
const tinhTong3 = (a, b) => a + b;

// Một tham số: bỏ được ngoặc tròn
const toUpper = text => text.toUpperCase();

// Không có tham số: giữ cặp ngoặc rỗng
const getBaseUrl = () => 'https://crm.anhtester.com';

console.log(tinhTong1(2, 3), tinhTong2(2, 3), tinhTong3(2, 3));
console.log(toUpper('admin'));
console.log(getBaseUrl());

// Lỗi hay gặp: thân có { } mà quên return
const tinhTongLoi = (a, b) => { a + b; };
console.log(tinhTongLoi(2, 3));