const loginPath = '/admin/authentication';

const baseUrlA = 'https://crm.anhtester.com';
const baseUrlB = 'https://crm.anhtester.com/';

console.log(`${baseUrlA}${loginPath}`);
console.log(`${baseUrlB}${loginPath}`);
console.log(`${baseUrlA}admin/authentication`);

//baseUrl không kết thúc bằng /
//Mọi đường dẫn bắt đầu bằng /.