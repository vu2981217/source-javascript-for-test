console.log('1. Bắt đầu');

// Hẹn: 1000 mili giây nữa thì gọi lại hàm này
setTimeout(() => {       //Đây là hàm yêu cầu JavaScript chờ một khoảng thời gian rồi thực hiện công việc.
  console.log('3. Đã chờ xong 1 giây');
}, 1000);    // 1000 là thời gian chờ, tính bằng mili giây (milliseconds).

console.log('2. Dòng này chạy ngay, không chờ');


// cấu trúc của 1 hàm setTimeOut
//setTimeout(FUNCTION, TIME);
// FUNCTION: Công việc muốn thực hiện.
// TIME: Thời gian chờ (mili giây)

// Thứ tự thực hiện trong code của jvscript là 
// Gặp console.log("1. Bắt đầu") → In ngay lập tức.

// Gặp setTimeout() → Đăng ký công việc chờ 2 giây, không đứng lại chờ.

// Gặp console.log("2. Dòng này chạy ngay, không chờ") → In ngay lập tức.

// Sau khoảng 1 giây, callback được thực thi → In "3. Đã chờ xong 1 giây');

// setTimeout(callback, 0) không có nghĩa là chạy ngay lập tức.

// Nó có nghĩa là: Đưa callback vào hàng đợi để thực thi sau khi các tác vụ đồng bộ hiện tại hoàn thành
