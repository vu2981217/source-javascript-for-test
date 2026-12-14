// Lỗi 2: dùng nháy đơn thay cho ngoặc kép
const jsonText = "{'email':'admin@example.com'}";
const user = JSON.parse(jsonText);
console.log(user);

//Dấu ^ và cụm line ... column ... chỉ đúng ký tự làm hỏng JSON: dấu } ngay sau dấu phẩy, và nháy đơn ở cột 2.