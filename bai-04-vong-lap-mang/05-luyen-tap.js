for (let i = 1; i <= 6; i++){
    console.log(`Lần lặp thứ ${i}`);
}
console.log('Diem danh xong');

console.log('--------------------');

for (let a = 1; a <= 10; a++){
    if (a === 5){
        console.log('Đang bỏ qua lần lặp thứ 5');
        continue;// bỏ qua lần lặp thứ 5
    }
    if (a === 8){
        console.log('Dừng vòng lặp khi a = 8');
        break; // dừng vòng lặp khi a = 8
    }
    console.log(`Lần lặp thứ ${a}`);
}

console.log('--------------------');

const maxCalls = 6;
let calls = 0;
let isRunning = true;
while (isRunning){
    calls++;
    if (calls >= maxCalls){
        isRunning = false;
    }
console.log(`Lần gọi thứ ${calls}`);
}

console.log('--------------------');

const hocsinh = ['An', 'Bình', 'Cường', 'Dũng', 'Hải'];
console.log(hocsinh.length);
console.log(hocsinh[0]);
console.log(hocsinh[hocsinh.length - 1]);

hocsinh.push('Khoa');//thêm 1 phần tử vào cuối mảng
hocsinh.unshift('Linh');//thêm 1 phần tử vào đầu mảng
console.log(hocsinh);

hocsinh.pop();//xóa phần tử cuối mảng
hocsinh.shift();//xóa phần tử đầu mảng
console.log(hocsinh);

hocsinh.splice(1, 2);//xóa 2 phần tử từ vị trí thứ 1
console.log(hocsinh);

hocsinh.splice(1, 0, 'Minh', 'Quân');//thêm 2 phần tử từ vị trí thứ 1
console.log(hocsinh);

hocsinh.splice(1, 1, 'Hùng');//thay thế 1 phần tử từ vị trí thứ 1
console.log(hocsinh);

console.log('--------------------');

for (let  i = 0; i < hocsinh.length; i++){
    console.log(`Học sinh thứ ${i + 1} là: ${hocsinh[i]}`);
}