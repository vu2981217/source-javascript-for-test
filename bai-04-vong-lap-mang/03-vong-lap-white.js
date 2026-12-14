// Gọi điện: chưa ai nghe máy thì gọi lại, nhiều nhất 3 lần
const maxCalls = 3;
let callCount = 0;
let isAnswered = false;

while (callCount < maxCalls) {
  if (isAnswered === true) {
    console.log(`Gọi lần ${callCount}: đã có người nghe máy`);
    break; // thoát hẳn vòng lặp
  }else {   
  callCount++;
  console.log(`Gọi lần ${callCount}: không ai nghe máy`);}
}
console.log(`Dừng sau ${callCount} lần gọi`);