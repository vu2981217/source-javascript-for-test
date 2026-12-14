// Lỗi 1: thừa dấu phẩy sau thuộc tính cuối
const jsonText = '{"email":"admin@example.com","role":"admin",}';
const user = JSON.parse(jsonText);
console.log(user);

//JSON sai một ký tự là JSON.parse dừng với SyntaxError. 
//Hai lỗi gặp nhiều nhất khi sửa file .json bằng tay: thừa dấu phẩy cuối và dùng nháy đơn.