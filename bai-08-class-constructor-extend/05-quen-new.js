class TestUser {
  constructor(email) {
    this.email = email;
  }
}

// Sai: gọi class như gọi hàm, thiếu new
const admin = TestUser('admin@example.com');
console.log(admin.email);