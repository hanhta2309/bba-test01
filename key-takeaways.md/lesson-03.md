I. Git
Tạo 2 keys: cho cá nhân và công ty

***Cách push local repo lên Github:***
1. Tạo repo ở GIT bash của folder với command - khởi tạo playwright: 

`npm init playwright@latest`

2. Tạo repo trên GITHUB (disable Readme file)
3. Lấy SSH ở GIT bash chung: `cat ~/.ssh/id_ed25519.pub`
4. https://github.com/settings/keys > New SSH > Copy SSH key (including mail) > Create > verify by mail
Ở terminal:
`git init` : khởi tạo

`git add .` : add all files vào vùng staging

`git add filename1 filename2 filename3`: thêm những file mình muốn thêm vào staging area (= dấu cách)

`git commit -m"message"` : tạo 1 commit với nội dung

`git remote add origin <link>`

⇒ Link này trong repo (copy + paste)

`git push origin main` : push file lên GitHub 

(config: nếu ko nói gì thì hãy push nhánh main ⇒ `git push` or `gp` )

II. Data type
a. Number: 
* số nguyên, số thực
* For infinity and NaN: to detect bug
b. String: Nháy đơn/kép/backstick work the same

c. Boolean: True/False

d. Toán tử so sanh

e. Toán tử logic (AND | OR)

f. Toán tử 1 ngôi: Chỉ cần 1 toán hạng để thực hiện:
* Prefix: toán tử nằm ở phía trước - tăng trước trả về sau (++x; --x)
* Postfix: Toán tử nằm ở phía sau - trả về trước, tăng sau (x++, x--)
Ví dụ:
let a = 10;
b =++a; //tang a len 11 roi tra ve => b co gia tri = 11
console.log(a);
console.log(b);

let c = 10;
d = c++; //tra ve gia tri 10 cho d roi moi tang
//=> d co gia tri = 10
//=> c co tang len 11
console.log(c);
console.log(d);

g. Toán tử toán học 

a = 1, b = 2. 

c = a + b ⇒ c=3

