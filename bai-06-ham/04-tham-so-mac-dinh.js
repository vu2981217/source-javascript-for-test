// baseUrl có giá trị mặc định: không truyền thì dùng CRM demo
function buildUrl(path, baseUrl = 'https://crm.anhtester.com') {
  return `${baseUrl}${path}`;
}

console.log(buildUrl('/admin/authentication'));
console.log(buildUrl('/admin/authentication', 'http://localhost:8080'));

// Sai: tham số mặc định đứng TRƯỚC tham số bắt buộc
function buildUrlSai(baseUrl = 'https://crm.anhtester.com', path) {
  return `${baseUrl}${path}`;
}

console.log(buildUrlSai('/admin/authentication'));

//Dòng thứ ba sai mà không có thông báo lỗi. Đối số được gán cho tham số theo thứ tự từ trái sang phải: '/admin/authentication' rơi vào baseUrl, còn path là undefined. 
//Vì vậy tham số mặc định luôn đặt sau tham số bắt buộc.