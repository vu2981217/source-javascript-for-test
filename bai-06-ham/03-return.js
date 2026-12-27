// Hàm 1: TRẢ VỀ giá trị
function tinhTong(a, b) {
  return a + b;
}

// Hàm 2: chỉ IN RA, không return
function inTong(a, b) {
  console.log('Tổng là', a + b);
}

// Hàm 3: tính xong nhưng QUÊN return
function tinhTongQuenReturn(a, b) {
  const tong = a + b;
}

const ketQua1 = tinhTong(2, 3);
const ketQua2 = inTong(2, 3);
const ketQua3 = tinhTongQuenReturn(2, 3);
console.log(ketQua1, ketQua2, ketQua3);

// return DỪNG hàm ngay: các dòng phía sau không chạy nữa
function checkStatus(code) {
  if (code >= 500) {
    return 'FAIL: lỗi phía server';
  }
  if (code !== 200) {
    return 'FAIL';
  }
  return 'PASS';
}

console.log(checkStatus(503));
console.log(checkStatus(200));

//Thiếu return thì hàm trả undefined, và JavaScript không báo lỗi
//return dừng hàm ngay. 
//Với 503, hàm trả kết quả ở if đầu tiên, các dòng sau không chạy.