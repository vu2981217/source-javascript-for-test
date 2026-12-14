const menu = ['  Dashboard', 'Customers ', '', ' Projects  ', 'Tasks\n'];

//Làm sạch bằng map
const cleanMenu = menu.map(v => v.replaceAll('\n','').trim());

//bỏ phần tử rỗng bằng filter
const filterMenu = cleanMenu.filter(v => v.trim(''));

//in từng tên kèm số thứ tự từ 1 bằng for
for (let i = 0; i < filterMenu.length; i++) {
  console.log(`${i + 1}: ${filterMenu[i]}`);
}

//kiểm danh sách có Projects không bằng includes.
for (const option of cleanMenu){
    if (option.includes('Projects')){
        console.log(`Danh sách có Projects`);
    }
}