// Tham số có kiểu; sau ngoặc tròn là kiểu của giá trị trả về
function buildUrl(path: string, baseUrl?: string): string {
  return `${baseUrl ?? 'https://crm.anhtester.com'}${path}`;
}

// Arrow function ghi kiểu y như vậy
const isLoginTitle = (title: string): boolean => title.includes('Login');

// void: hàm không trả về gì
function logStep(message: string): void {
  console.log(`[STEP] ${message}`);
}

// Hàm async: kiểu của kết quả nằm trong Promise<...>, như bài trước
async function getTitle(): Promise<string> {
  return 'CRM - Anh Tester Demo - Login';
}

logStep(buildUrl('/admin/authentication'));
logStep(buildUrl('/admin/authentication', 'http://localhost:8080'));
const title = await getTitle();
console.log(title, isLoginTitle(title));

// ----- Dòng lỗi cố ý: xem lỗi xong thì xoá -----
buildUrl(404);
buildUrl();
const title2: string = getTitle();