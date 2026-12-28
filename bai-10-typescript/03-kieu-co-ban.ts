// Ghi rõ kiểu sau dấu hai chấm
const baseUrl: string = 'https://crm.anhtester.com';
let retryCount: number = 0;
let isHeadless: boolean = true;

// Suy luận kiểu: đã có giá trị ban đầu thì TypeScript tự hiểu kiểu
const loginPath = '/admin/authentication'; // string
let timeout = 30000;                       // number

retryCount = retryCount + 1;
isHeadless = false;
console.log(baseUrl + loginPath, retryCount, isHeadless, timeout);

// ----- Dòng lỗi cố ý: xem lỗi xong thì xoá -----
timeout = '60 giây';
retryCount = true;
console.log(timeout, retryCount);

