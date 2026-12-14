const testEmails = ['admin@example.com', '', 'pm.example.com', 'customer@example.com'];// mảng testEmails có 4 giá trị

for (const email of testEmails) {  // đặt 1 biến email để gọi ra từng giá trị trong mảng testEmails
  if (email === '') {    // điều kiện if, nếu biến email rỗng thì in ra câu '(rỗng) -> bỏ qua' 
    console.log('(rỗng) -> bỏ qua');
    continue;    //tiếp tục lặp (vẫn trong vòng lặp for)
  }
  if (email.includes('@')) {  //nếu biến email có chứa ký tự @ thì in ra câu 'email -> hợp lệ, đem đi thử đăng nhập'
    console.log(`${email} -> hợp lệ, đem đi thử đăng nhập`);
  } else {  // nếu không thì in ra câu 'email -> sai định dạng'
    console.log(`${email} -> sai định dạng`);
  }
}

//Đọc là "với từng email trong testEmails". for...of vẫn dùng được break và continue.