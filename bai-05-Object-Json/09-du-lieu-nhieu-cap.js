// Dữ liệu giả lập theo dạng một API danh sách khách hàng hay trả về
const response = {
  status: 200,
  data: {
    total: 2,
    customers: [
      {
        id: 1,
        company: 'Anh Tester Co',
        isActive: true,
        contacts: [
          { name: 'An', email: 'an@example.com', isPrimary: true },
          { name: 'Bình', email: 'binh@example.com', isPrimary: false },
        ],
      },
      {
        id: 2,
        company: 'Beta Ltd',
        isActive: false,
        contacts: [],
      },
    ],
  },
};

// 1. In cả cục: phần lồng sâu bị ghi gọn thành [Object]
console.log(response);

// 2. Đi từng chặng: gặp Object thì .tênKey, gặp mảng thì [chỉ số]
console.log(response.data.total);
console.log(response.data.customers.length);
console.log(response.data.customers[0].company);
console.log(response.data.customers[0].contacts[1].email);

// 3. Đặt tên cho chặng đã đi để khỏi viết lại cả đường dẫn
const customers = response.data.customers;

// 4. Mảng rỗng: contacts[0] là undefined, đọc tiếp phải có ?.
console.log(customers[1].contacts[0]?.email ?? 'chưa có liên hệ');

// 5. Hai vòng lặp lồng nhau: từng khách hàng, rồi từng liên hệ của khách hàng đó
for (const customer of customers) {
  console.log(`${customer.company}: ${customer.contacts.length} liên hệ`);
  for (const contact of customer.contacts) {
    console.log(`  - ${contact.name} (${contact.email})`);
  }
}

// 6. find trên mảng nằm ở cấp sâu
const primaryContact = customers[0].contacts.find((contact) => contact.isPrimary);
console.log(primaryContact.email);