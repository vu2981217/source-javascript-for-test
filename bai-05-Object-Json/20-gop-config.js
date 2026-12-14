const baseConfig = {
  baseUrl: 'https://crm.anhtester.com',
  timeout: 30000,
  headless: true,
};

// Phần khác biệt của từng môi trường
const envConfigs = {
  dev: { baseUrl: 'http://localhost:8080', headless: false },
  staging: { timeout: 60000 },
};

const env = process.env.ENV ?? 'staging';
const envConfig = envConfigs[env] ?? {};
// Dấu chấm: chữ đứng sau dấu chấm chính là tên thuộc tính, viết cố định trong code.
// Ngoặc vuông: biểu thức bên trong được tính ra trước, kết quả mới là tên thuộc tính.

const config = { ...baseConfig, ...envConfig };
// Cách hoạt động
// { } tạo một object mới.
// ...baseConfig sao chép tất cả thuộc tính của baseConfig vào object mới.
// ...envConfig tiếp tục sao chép thuộc tính của envConfig vào. Nếu trùng tên thì giá trị sau ghi đè giá trị trước.

console.log(`Môi trường: ${env}`);
console.log(config);

