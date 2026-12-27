

// Bản thiết kế: viết MỘT lần
class Nha {
  constructor(chuNha, soPhong) {
    this.chuNha = chuNha;
    this.soPhong = soPhong;
  }

  moTa() {
    console.log(`Nhà của ${this.chuNha} có ${this.soPhong} phòng`);
  }
}

// Căn nhà thật: xây NHIỀU lần từ cùng một bản thiết kế
const nhaAn = new Nha('An', 3);
const nhaBinh = new Nha('Bình', 5);

nhaAn.moTa();
nhaBinh.moTa();
console.log(nhaAn);

console.log('========');

class Xe {
    constructor (mauXe, version, namSanXuat){
        this.mauXe = mauXe;
        this.dongXe = version;
        this.namSanXuat = namSanXuat;
    }
    gioiThieu () {
        console.log(`Đây là ${this.mauXe} thuộc version ${this.dongXe} được ra mắt vào năm ${this.namSanXuat}`);
    }
}

const xeHonDa = new Xe ('Vision', '3.0', 2000);
const xeLead = new Xe ('Lead', '4.5', 2020);

xeHonDa.gioiThieu();
xeLead.gioiThieu();