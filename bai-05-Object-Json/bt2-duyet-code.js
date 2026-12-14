const defaultUser = { email: 'admin@example.com', role: 'admin', profile: { language: 'en' } };
const customer = { ...defaultUser,role: 'customer'}; 
console.log(customer.role); 
const copy = {
  ...defaultUser,
  profile: { ...defaultUser.profile, language: 'vi' },
};
console.log(defaultUser.profile.language);
const sameData = { role: 'admin' }; 
console.log(sameData.role === 'admin');
console.log(defaultUser.company?.name ?? 'chưa có công ty'); 
const user = JSON.parse(JSON.stringify(defaultUser));
console.log(user.email);