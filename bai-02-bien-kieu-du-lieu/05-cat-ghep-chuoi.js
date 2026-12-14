//ghép chuỗi dùng dấu cộng (+) hoặc template string (dấu `)
const firstName = 'Anh';
const lastName = 'Tester';
let fullName = firstName + ' ' + lastName;
console.log(fullName);

// Sử dụng template string
const fullName2 = `${firstName} ${lastName}`;
console.log(fullName2);

console.log('Họ và tên' + 'là: ' + fullName);
console.log(`Họ và tên là: ${fullName2}`);

let number = 30000;
let numberString = '90000';
console.log(number + numberString);
console.log(number + parseInt(numberString));

//tách chuỗi dùng split() và slice()
const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);

let str2 = pageTitle.split(' - ')[1];
console.log(str2);

let str3 = 'showing 1 to 10 of 100 entries';//từ automition playright lấy được
let soItem = str3.split(' ')[5];//tách chuỗi str3 ra thành mảng, lấy phần tử thứ 6 (index 5) => 100
console.log(soItem);
let soItemNumber = parseInt(soItem);//chuyển chuỗi soItem thành số nguyên
console.log(soItemNumber);


const tenTruyen = `Mã truyện ${firstName} Tên truyện ${lastName}`;
console.log(tenTruyen);