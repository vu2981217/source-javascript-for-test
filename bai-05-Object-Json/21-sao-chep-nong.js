const baseConfig = {
  baseUrl: 'https://crm.anhtester.com',
  viewport: { 
    width: 1280, 
    height: 720 },
};

const mobileConfig = { ...baseConfig }; // tạo 1 biến để chép lại toàn bộ biến baseConfig

// Thuộc tính tầng ngoài: sửa bản sao, bản gốc giữ nguyên
mobileConfig.baseUrl = 'https://m.crm.anhtester.com';
console.log(baseConfig.baseUrl); // kết quả là 'https://crm.anhtester.com'

// Object lồng bên trong: hai bản vẫn dùng CHUNG
mobileConfig.viewport.width = 390; // đổi thuộc tính width thành 390
console.log(baseConfig.viewport.width); // kết quả là 390 vì sửa viewpoint của bản sao mà bản gốc cũng bị đổi
//Lý do vì dấu ... chỉ chép tầng ngoài cùng, object lồng bên trong (tầng trong) vẫn dùng chung. Mảng trong object cũng y như vậy.

// Cách đúng: tạo Object mới cho cả phần lồng
const tabletConfig = {
  ...baseConfig,
  viewport: { ...baseConfig.viewport, width: 768 },
};
console.log(tabletConfig.viewport.width, baseConfig.viewport.width);

// Dấu ... cũng gộp được mảng
const browsers = [...['chromium', 'firefox'], ...['webkit']];
console.log(browsers);