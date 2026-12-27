
const createUser = (role) => ({
  role: role,
  email: role + '@example.com'
});


// function createUser (role) {
//     return {role : role, email : role + '@example.com'}
// }

const isAdmin = (user) => user.role === 'admin';

// Test createUser
const admin = createUser('admin');
const customer = createUser('customer');

console.log('Admin:', admin);
console.log('Customer:', customer);

// Test isAdmin
console.log('Admin is admin?', isAdmin(admin));
console.log('Customer is admin?', isAdmin(customer));
