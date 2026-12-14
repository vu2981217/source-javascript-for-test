const result = {
  testName: 'Mở trang đăng nhập Admin',
  status: 'passed',
  durationMs: 1250,
  note: undefined,
  tags: ['login', 'smoke'],
};

const jsonText = JSON.stringify(result);// đổi object thành chuỗi json
console.log(typeof result);
console.log(typeof jsonText);
console.log(jsonText);

// Tham số thứ 3 là số dấu cách thụt lề: in ra dễ đọc
console.log(JSON.stringify(result, null, 2));

//Thuộc tính note có giá trị undefined biến mất khỏi JSON. 
//JSON.stringify(result, null, 2) là cách in Object ra log cho dễ đọc: số 2 là số dấu cách thụt lề.
// giải thích dòng 15
//JSON.stringify nhận 3 tham số:
//1- value : giá trị cần đổi sang JSON
//2- replacer : (null) dùng để lọc hoặc biến đổi thuộc tính. 
//Truyền null nghĩa là giữ nguyên tất cả thuộc tính
//Tham số thứ 2 có thể là một mảng tên thuộc tính để chỉ lấy vài thuộc tính. 
//Ví dụ JSON.stringify(result, ['testName', 'status'], 2) chỉ in ra testName và status
//3- space (2) mỗi cấp lồng nhau thụt vào 2 dấu cách.
//So sánh với dòng 12 (ko có tham số thứ 3), json bị in dồn trên một dòng
//có thể truyền một chuỗi, ví dụ '\t' để thụt bằng tab.
