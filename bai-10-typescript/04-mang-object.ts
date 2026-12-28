// Mảng: kiểu của phần tử + []
const browsers: string[] = ['chromium', 'firefox'];
const timeouts: number[] = [5000, 30000];

// Object: ghi kiểu cho từng thuộc tính, dấu ? là thuộc tính tuỳ chọn
const adminUser: { email: string; role: string; phone?: string } = {
  email: 'admin@example.com',
  role: 'admin',
};

browsers.push('webkit');
console.log(browsers, timeouts.length);
console.log(adminUser.email, adminUser.phone ?? 'chưa có số');

// ----- Dòng lỗi cố ý: xem lỗi xong thì xoá -----
browsers.push(123);
console.log(adminUser.pasword);
const pmUser: { email: string; role: string } = { email: 'projectmanager@example.com' };