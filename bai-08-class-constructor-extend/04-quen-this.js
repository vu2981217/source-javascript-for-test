class TestUser {
  constructor(email, role) {
    this.email = email;
    this.role = role;
  }

  describe() {
    // Sai: thiếu this. trước email
    console.log(`[${this.role}] ${email}`);
  }
}

const admin = new TestUser('admin@example.com', 'admin');
admin.describe();