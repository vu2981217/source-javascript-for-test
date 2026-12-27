const users = [
  { email: 'admin@example.com', role: 'admin' },
  { email: 'customer@example.com', role: 'customer' },
];
const getEmails = (list) => {return list.map((user) => user.email); };  //ko có return
console.log(getEmails(users));  
const createResult = (status) => ({status: status} ); // ko có dấu ngoặc tròn
console.log(createResult('PASS'));
function buildUrl(path, baseUrl = 'https://crm.anhtester.com') { //lỗi để tham số mặc định đứng trước tham số bắt buộc
  return `${baseUrl}${path}`;
}
console.log(buildUrl('/admin/authentication'));
function getRole() {
  return users[0].role;
}
console.log(getRole()); // thiếu ()
function done() {
  console.log('xong');
}
setTimeout(done, 100); //truyền done () làm callback