//Câu 2 - Làm sạch và đổi ra số
const giaTri1 = "  $2,400.00 ";
const giaTri2 = "3.600.000 ₫";
const giaTri3 = "Showing 1 to 25 of 137 entries";

//Đổi hai chuỗi tiền ra số
const chuyenDoi1 = Number(giaTri1.replaceAll("$", "").replaceAll(",", "").trim());
const chuyenDoi2 = Number(giaTri2.replaceAll("₫", "").replaceAll(".", "").trim());

//lấy con số 137 bằng split
const ketQua3 = Number(giaTri3.split(' ')[5]);

//in từng kết quả kèm typeof.
console.log(chuyenDoi1, typeof chuyenDoi1);
console.log(chuyenDoi2, typeof chuyenDoi2);
console.log(ketQua3, typeof ketQua3);

