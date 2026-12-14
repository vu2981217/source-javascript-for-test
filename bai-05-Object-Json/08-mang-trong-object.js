// Một Test Case: mỗi key một kiểu dữ liệu, trong đó tags và steps là MẢNG
const testCase = {
  id: 'CRM_LOGIN_TC_001',
  title: 'Mở trang đăng nhập khi chưa có phiên thì thấy biểu mẫu đăng nhập',
  priority: 'High',
  isAutomated: true,
  tags: ['@Smoke', '@CriticalPath', '@Login'],
  steps: [
    'Mở https://crm.anhtester.com/admin/authentication',
    'Đọc URL trên thanh địa chỉ',
    'Đọc chữ trên tab trình duyệt',
    'Nhìn tiêu đề hiển thị trong khối biểu mẫu',
  ],
};

// Tới được mảng rồi thì dùng mọi thứ đã học về mảng
console.log(testCase.tags);
console.log(testCase.tags.length);
console.log(testCase.tags[0]);
console.log(testCase.tags.includes('@Smoke'));

// Thêm phần tử vào mảng nằm trong Object
testCase.tags.push('@Regression'); // lệnh push để thêm phần tử vào mảng tags thuộc object testCase
console.log(testCase.tags);

// Duyệt mảng nằm trong Object
console.log(`${testCase.id} có ${testCase.steps.length} bước:`);
for (let i = 0; i < testCase.steps.length; i++) {
  console.log(`${i + 1}. ${testCase.steps[i]}`);
}