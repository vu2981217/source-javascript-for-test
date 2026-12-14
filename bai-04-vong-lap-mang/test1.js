const baseUrl = 'https://crm.anhtester.com';
const loginPath = '/admin/authentication';
// Email chép từ file Excel: thừa khoảng trắng, lẫn chữ hoa, có dòng trống
const rawEmails = ['  Admin@Example.com', 'pm@example.com ', '', 'customer.example.com', 'customer@example.com'];
// Mã HTTP giả lập cho từng lần thử, theo đúng thứ tự các email hợp lệ
const statusCodes = [200, 500, 200];

const emails = []; // đặt 1 biến là email, kiểu mảng rỗng
for (const email of rawEmails) {   // chạy vòng lặp for, để duyệt từng thuộc tính trong mảng rawEmails, 
  emails.push(email.trim().toLowerCase()); // mỗi lần duyệt sẽ lọc ra 1 thuộc tính của mảng rawEmail, loại bỏ khoảng trắng và in thường chữ cái đầu, rồi thêm vào mảng emails rỗng ở trên

}
console.log(emails); //in ra kết quả để check mảng emails sau khi đã lọc data.

const validEmails = [];  // đặt 1 biến là validEmails, kiểu mảng rỗng
for (const email of emails) { //chạy vòng lặp for để duyệt từng thuộc tính trong mảng emails.
  if (email.includes('@')) {  //nếu phần tử nào có chứa @ thì lấy bỏ vào mảng validEmails.
    validEmails.push(email);
  }
}
console.log(validEmails); // in ra kết quả để check mảng validEmails.

const skipCount = emails.length - validEmails.length;
console.log(skipCount);
