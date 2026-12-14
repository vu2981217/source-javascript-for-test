//bài 1
const emails = ["admin@test.com", "user01@test.com", "guest@test.com", "qa.lead@test.com"];
// 1. Dùng vòng lặp `for` (có chỉ số `i`) in ra từng email theo định dạng:
//    ```
//    Test case 1: admin@test.com
//    Test case 2: user01@test.com
//    ...
//    ```
for (let i = 0; i < emails.length; i++){
    console.log(`Test case ${i+1}: ${emails[i]}`);
}
// 2. Dùng `for...of` in lại danh sách, nhưng lần này chỉ in email.
for (const mail of emails){
    console.log(mail);
}
// 3. In ra tổng số email cần test: `Tổng số email: 4`.
console.log(`Tổng số email: ${emails.length}`);
