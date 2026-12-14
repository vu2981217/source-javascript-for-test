console.log(Number('1250.50'));
console.log(Number(' 42 '));
console.log(Number('$1,250.00'));
console.log(Number('15px'));
console.log(Number(''));

console.log(parseFloat('1250.50'));
console.log(parseFloat('15px'));
console.log(parseFloat('1,250.00'));
console.log(parseFloat('$1,250.00'));

const amount = Number('$1,250.00');
console.log(Number.isNaN(amount));
console.log(typeof amount);

//note: dùng number vẫn sẽ đọc trường hợp rỗng thành 0.
//parseFloat('') sẽ đọc trường hợp rỗng thành NaN.
//nên khi dùng number để đổi chuối thành số, thì cần check thêm Number.isNaN() để tránh trường hợp chuỗi rỗng, hoặc chuỗi không phải số, sẽ bị đọc thành 0.