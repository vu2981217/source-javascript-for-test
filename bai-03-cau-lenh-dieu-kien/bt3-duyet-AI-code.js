let status = 404;
const retries = 0;
const env = "staging";
const errorCount = "0";
const actualTitle = "Perfex CRM | Anh Tester Demo - Login";
if (status === 200) {
  console.log("Trang phản hồi thành công");
} else {
    console.log(`Trang phản hồi lỗi, status=${status}`);
}
const retryCount = retries ?? 3;
console.log(`Số lần chạy lại: ${retryCount}`);
let baseUrl;
switch (env) {
  case "dev":
    baseUrl = "https://dev.crm.example.com";
    break;
  case "staging":
    baseUrl = "https://staging.crm.example.com";
    break;
  case "prod":
    baseUrl = "https://crm.anhtester.com";
    break;
  default:
    console.log(`ENV="${env}" không hợp lệ. Chỉ nhận: dev | staging | prod`);
}
console.log(`Mở trang: ${baseUrl}`);
let result;
if (errorCount == 0) {
  if (actualTitle.includes("Login")) {
    result = "PASS";
  } else {
    result = "FAIL-TITLE";
  }
} else {
  result = "FAIL-ERROR";
}
console.log(result);
