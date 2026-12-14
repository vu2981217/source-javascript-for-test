// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';

console.log(rawHeading.length);
console.log(rawHeading === 'Login');

const heading = rawHeading.trim();

console.log(heading);
console.log(heading.length);
console.log(heading === 'Login');

console.log('--- IGNORE ---');

const rawHeading2 = 'Millions clean up after massive Thanksgiving storms flood streets, knock out power';
const heading2 = rawHeading2.trim().toLowerCase();
console.log(heading2);
console.log(heading2.length);
console.log(heading2 === 'Testing');
console.log(heading2.includes('thanksgiving'));
console.log(heading2.toLowerCase().includes('thanksgiving'));
console.log(heading2.toUpperCase());
console.log(heading2.startsWith('Millions clean up'));
console.log(heading2.endsWith('power'));
console.log(heading2.replace('Thanksgiving', 'Christmas'));
console.log(heading2.split(' '));
console.log(heading2.split(' ')[0]);

const amountText = '1.250.000 ₫';

console.log(amountText.replace('.', ''));
console.log(amountText.replaceAll('.', '').replace('₫',''));
