function buildLoginUrl() {  //tạo hàm buildLoginUrl 
  const loginPath = '/admin/authentication'; // biến 'loginPath' chỉ sống trong hàm này
  return `https://crm.anhtester.com${loginPath}`; //trả về dòng text 
}
console.log(buildLoginUrl());

const status = 200;
if (status === 200) {
  const message = 'PASS'; // chỉ sống trong khối if
  console.log(message);
}

for (let i = 1; i <= 2; i++) {
  console.log('Lần', i); // i chỉ sống trong vòng for
}

// Ra ngoài khối { } thì biến không còn --> báo lỗi biến chưa xác định
console.log(loginPath);

