//Câu 1 - Kiểm tra tiêu đề trang quên mật khẩu
const tieudeTho = '\n            Forgot Password        ';
const tieudeSach = tieudeTho.replaceAll('\n', '').trim();

if (tieudeSach === 'Forgot Password') {
  console.log('PASS');
}else {
  console.log(`FAIL: tiêu đề sai. Mong đợi "Forgot Password", thực tế "${tieudeSach}"`);
}

const tieudeDung = tieudeSach === 'Forgot Password' ? 'PASS' : `FAIL: tiêu đề sai. Mong đợi "Forgot Password", thực tế "${tieudeSach}"`;
console.log(tieudeDung);

const tieudeSai = tieudeTho === 'Forgot Password' ? 'PASS' : `FAIL: tiêu đề sai. Mong đợi "Forgot Password", thực tế "${tieudeTho}"`;
console.log(tieudeSai);