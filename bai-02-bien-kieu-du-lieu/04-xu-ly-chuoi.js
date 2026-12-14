

// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';

console.log(rawHeading.length); //in ra độ dài của chuỗi rawHeading => 28
console.log(rawHeading === 'Login'); //so sanh chuoi rawHeading voi chuoi 'Login' => false

const heading = rawHeading.trim();//trim de loai bo khoang trang o dau va cuoi chuoi

console.log(heading);
console.log(heading.length);
console.log(heading === 'Login');

console.log("-----------------------------");

const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM'));
console.log(pageTitle.endsWith('Login'));
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);

console.log("-----------------------------");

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
