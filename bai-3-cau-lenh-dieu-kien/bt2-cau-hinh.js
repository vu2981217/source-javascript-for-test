//Câu 2 - Cấu hình theo môi trường
const env = (process.env.ENV ?? 'dev').trim().toLowerCase();
const loginPath = '/admin/authentication';
const configRetries = 0;
const retriesRight = configRetries ?? 2;

let timeout;

switch (env) {
  case 'dev':
    timeout = 60000;
    break;
  case 'staging':
    timeout = 30000;
    break;
  case 'prod':
    timeout = 15000;
    break;
  default:
    console.log(`ENV="${env}" không hợp lệ và không rơi vào prod`);
}

if (timeout !== undefined) {
  console.log(`[${env}] Timeout: ${timeout} , retries=${retriesRight}`);
} else {
  console.log('DỪNG: không xác định được môi trường test');
}

