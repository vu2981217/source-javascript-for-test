class TestCase {
    constructor (id, title){
        this.id = id;
        this.title = title;
        this.status = 'not-run';
    }

    markPassed(){
       this.status = 'passed';
    }

    markFailed(){
       this.status = 'failed';
    }

    summary(){
        return `[${this.status}] ${this.id} - ${this.title}`;
    }

}

//tạo 3 object
const tc01 = new TestCase('TC01', 'Mở trang đăng nhập');
const tc02 = new TestCase('TC02', 'Đăng nhập bằng tài khoản Admin vào CRM');
const tc03 = new TestCase('TC03', 'Đăng nhập sai email');

//gắn kết quả test
tc01.markPassed();
tc02.markPassed();
tc03.markFailed();

// In kết quả từng test case
const testCases = [tc01, tc02, tc03];

for (const testCase of testCases) {
  console.log(testCase.summary());
}