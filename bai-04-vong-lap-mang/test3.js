const statusCodes = [200, 404, 200, 500];
let failCount = 0;
for (let i = 0; i < statusCodes.length; i++) {   // bị lặp lại thừa 1 vòng do đang để i <= statusCodes.length  --> đổi thành <
  if (statusCodes[i] !== 200) {
    failCount++;
  }
}
console.log(`FAIL: ${failCount}`);
for (const i of statusCodes) {  // dùng sai for in, dẫn tới in ra kết quả dạng chuối --> sửa thành for of
  console.log(`Request ${failCount + 1}: ${statusCodes[failCount]}`);
}
const firstError = statusCodes.find(code => code >= 600);
console.log(firstError.toString());