1. Câu điều kiện  if else
if (điều_kiện_1) {
         code1; 
         } 
else if (điều_kiện_2){     
    code2; 
    }
else {
         code3; 
         }

Note: Nested condition = code smell (code này hạn chế, dễ gây mất tập trung) = &&

2. Câu vòng lặp loop
* Vòng lặp dùng để lặp lại 1 đoạn logic.  
* Có thể lặp một số lần nhất định, hoặc lặp vô hạn, tuỳ theo điều kiện dừng.
* Trong JavaScript, có các loại vòng lặp:
for (i)
for (of)
for (each)
for (in)
while
do…while

for (khởi tạo biến; đánh giá điều kiện; vập nhật giá trị của biến) {
    // code
}

3. Convention đặt tên
//Snake cases: khong duoc viet Hoa => Dùng khi 
const xin_chao_toi_la_hanh = true;

//kebab case => Tên file
const xin-chao-ten-toi-la-hanh = true;

//Camel case => Tên biến
const xinChaoTenToiLaHanh = true;

//Pascal Case => Tên class
const XinChaoTenToiLaHanh = true;

//Upper case or Screaming Snake cases => tên hằng số
const XIN_CHAO_TEN_TOI_LA_HANH = true;

4. Convention cho Git
Trong lớp học: dùng convention: <type>: <short_description>
Type: loại 
* fix: sửa lỗi ở code có sẵn
* feat: code thêm tính năng, test case mới (viết tắt feature)
* chore: việc vặt (sửa config, đổi tên biến/file,…)
message: tin nhắn (ngắn gọn, <50 char, mô tả trực tiếp vấn đề, hiện tại đơn)
Vd: git commit -m"feat: add code for test case AUTH_001”