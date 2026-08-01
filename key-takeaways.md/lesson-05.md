1. Git
Restore từ staging area ⇒ working directory: 
`git restore --staged <tên_file>`
`git restore --staged <tên_file> file1 file2 file3`
`git restore --staged .`
Note: khi chưa có commit nào sau khi git init ⇒ không thể restore, có câu lệnh xử lý: `git rm --cached <file>`

`Git reset HEAD~1`: lấy về commit mới nhất về working directory

`Git reset HEAD~1`: lấy về 2 commit mới nhất về working directory

2. Branching = Collaboration

**Các bước tạo nhánh:**

B0: Kiểm tra các nhánh hiện tại:

`git branch`

B1: mỗi người tạo một nhánh từ root commit:

`git branch <ten_nhanh>`

B2: Nhảy qua branch đó để làm việc:

`git checkout <ten_nhanh>`

B1+B2: `git checkout -b <branch_name>`

**Note:** Phải tạo từ nhánh ***main**
**THỰC HÀNH: PUSH CODE CỦA MÌNH LÊN MAIN**

B1: Clone repo từ Github về Local: `git clone <URL>` ở terminal trong local folder trống (không cần tạo trước)

⇒ Repo folder từ github được clone về local
B3: Open GUI BASH ở repo folder mới clone về phần terminal: `git pull origin main`

B4: Tạo manual folder mới  `git checkout -b hanhta2309`

B5: Tạo file mới để code trong folder

B6: VS > open folder > terminal:  `git push origin <branch_name>`

⇒ Đẩy code của mình lên github

**Tạo Pull request ở Github:**

B1:  Vào **Pull Requests** tab của repo 

B2: Bấm **Create pull request** button

B3: Chọn branch của mình
B4: Create pull request > ra cái link nộp PR