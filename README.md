# Trong lòng có gì?

Trò chơi **Thật & Thách dành cho hai người** với trọng tâm là cảm xúc hiện tại, nhu cầu, người cũ và người hiện tại, tương lai, gia đình, công việc, đời sống, du lịch, sự thân mật và quá trình hàn gắn.

## Bản này có gì?

- 270 câu hỏi Thật được viết riêng, không ghép câu bằng mẫu lặp; toàn bộ câu chữ dùng cách nói đời thường, ngắn và đi thẳng vào điều cần hỏi.
- 54 câu mới được tách thành 3 chủ đề riêng: **Quà tặng trong tình yêu**, **Cưới xin và hôn nhân**, **Sở thích của hai người**.
- Mỗi câu có một mục tiêu cảm xúc và hai câu đào sâu: hiểu nguyên nhân, rồi chuyển thành nhu cầu hoặc hành động.
- 36 thử thách kết nối và 18 hình phạt nhẹ.
- 5 giai đoạn quan hệ, 4 mức độ sâu và 15 vùng trò chuyện.
- Điểm riêng cho hai người, đổi lượt tự động và hình phạt sau mỗi 3 lần bỏ qua có tính phạt.
- Nội dung nhạy cảm bị khóa mặc định; từ chối câu nhạy cảm hoặc thử thách cần đồng thuận không bị phạt.
- Trình quản lý câu hỏi hoạt động thật: tìm, lọc, thêm, sửa, hoàn tác, ẩn, khôi phục, xóa, xuất/nhập JSON và cập nhật hàng loạt bằng Excel.
- Có sẵn mẫu Excel chứa đủ 270 câu; giữ nguyên `id` để sửa câu cũ, để trống `id` để thêm câu mới, hoặc dùng cột `hanh_dong` để ẩn/khôi phục.
- Các thay đổi trong trình quản lý được lưu trên chính trình duyệt bằng `localStorage`.

## Chạy thử trên máy

Yêu cầu Node.js 22.

```bash
npm ci
npm run dev
```

Mở địa chỉ hiện trong cửa sổ lệnh. Trước khi đăng, có thể kiểm tra bản GitHub Pages bằng:

```bash
npm run build:pages
npm run preview
```

## Đăng lên GitHub Pages bằng GitHub Desktop

Đây là cách dễ nhất nếu bạn không quen lệnh Git.

1. Giải nén tệp ZIP của dự án.
2. Cài và mở [GitHub Desktop](https://desktop.github.com/), sau đó đăng nhập tài khoản GitHub.
3. Chọn **File → Add local repository** và chọn thư mục vừa giải nén.
4. Nếu GitHub Desktop báo thư mục chưa phải repository, chọn **create a repository**.
5. Đặt tên repository, ví dụ `trong-long-co-gi`, rồi chọn **Create repository**.
6. Bấm **Publish repository**. Muốn người khác mở được game thì không chọn chế độ riêng tư.
7. Mở repository trên GitHub, vào **Settings → Pages**.
8. Ở **Build and deployment → Source**, chọn **GitHub Actions**.
9. Mở tab **Actions** và chờ tác vụ **Deploy GitHub Pages** hiện dấu tích xanh.
10. Trở lại **Settings → Pages** để lấy địa chỉ website. Thông thường địa chỉ có dạng:

```text
https://TEN-TAI-KHOAN.github.io/TEN-REPOSITORY/
```

Mỗi lần sửa mã nguồn và bấm **Push origin** trong GitHub Desktop, website sẽ tự cập nhật.

## Đăng bằng dòng lệnh Git

Tạo một repository trống trên GitHub trước, không thêm sẵn README hay `.gitignore`. Sau đó mở Terminal tại thư mục dự án và chạy:

```bash
git init
git add .
git commit -m "Tao game Trong long co gi"
git branch -M main
git remote add origin https://github.com/TEN-TAI-KHOAN/TEN-REPOSITORY.git
git push -u origin main
```

Tiếp tục vào **Settings → Pages → Source → GitHub Actions** như hướng dẫn ở trên.

## Cách dùng trình quản lý câu hỏi

Tại màn hình đầu, chọn **Quản lý câu hỏi**.

- **Thêm câu:** điền chủ đề, độ sâu, câu chính, mục tiêu cảm xúc, hai câu đào sâu và giai đoạn phù hợp.
- **Sửa:** thay đổi câu mặc định hoặc câu tự thêm.
- **Hoàn tác:** đưa riêng một câu đã sửa về nội dung mặc định.
- **Ẩn / Khôi phục:** loại câu mặc định khỏi bộ chơi hoặc đưa câu đó trở lại.
- **Xóa:** chỉ áp dụng cho câu do bạn tự thêm.
- **Xuất JSON:** sao lưu toàn bộ câu thêm, câu sửa và danh sách câu bị ẩn.
- **Nhập JSON:** phục hồi dữ liệu trên trình duyệt hoặc thiết bị khác.
- **Tải mẫu Excel:** tải bảng có đủ 270 câu và danh mục 15 mã chủ đề hợp lệ.
- **Nhập Excel:** cập nhật nhiều câu cùng lúc. Việc nhập chỉ được lưu khi toàn bộ dòng hợp lệ, tránh cập nhật dở dang.
- **Khôi phục mặc định:** xóa toàn bộ tùy chỉnh trên thiết bị hiện tại.

Dữ liệu chỉnh sửa gắn với đúng địa chỉ website và trình duyệt đang dùng. Hãy **Xuất JSON** trước khi xóa dữ liệu trình duyệt, đổi tên repository hoặc chuyển sang thiết bị khác.

## Cấu trúc mẫu Excel

Ứng dụng đọc trang `Cap nhat cau hoi`. Không đổi tên trang hoặc tên cột.

| Cột | Cách nhập |
| --- | --- |
| `id` | Giữ nguyên để sửa câu cũ; để trống khi thêm câu mới. |
| `chu_de` | Dùng mã có trong trang `Danh muc`. |
| `do_sau` | Nhập số từ 1 đến 4. |
| `giai_doan` | Một hoặc nhiều mã, cách nhau bằng dấu phẩy; có thể dùng `tat_ca`. |
| `cau_hoi` | Một câu hỏi chính, đúng một dấu `?` và kết thúc bằng `?`. |
| `muc_tieu` | Điều câu hỏi muốn giúp hai người hiểu hoặc thay đổi. |
| `dao_sau_1` | Câu nối để hiểu nguyên nhân hoặc trải nghiệm. |
| `dao_sau_2` | Câu nối để chuyển thành nhu cầu, ranh giới hoặc hành động. |
| `nhay_cam` | `TRUE` hoặc `FALSE`; chủ đề chuyện ấy bắt buộc `TRUE`. |
| `hanh_dong` | `them_sua`, `an` hoặc `khoi_phuc`. |

Khi nhập Excel, ứng dụng kiểm tra toàn bộ tệp trước. Nếu một dòng không hợp lệ, không dòng nào bị cập nhật; danh sách lỗi sẽ hiện ngay trong màn hình quản lý.

## Chỉnh bộ mặc định bằng mã nguồn

- `app/data.ts`: 270 câu hỏi, 36 thử thách, 18 hình phạt, chủ đề và giai đoạn.
- `app/page.tsx`: luật chơi, tính điểm và trình quản lý câu hỏi.
- `app/globals.css`: toàn bộ giao diện.
- `.github/workflows/deploy-pages.yml`: quy trình tự đăng GitHub Pages.
- `scripts/validate-content.mjs`: chặn dữ liệu sai trước khi build.

Kiểm tra toàn bộ nội dung và TypeScript bằng:

```bash
npm run check
```

## Nguyên tắc an toàn

- Không ngắt lời và không dùng câu trả lời để công kích về sau.
- Người chơi có thể bỏ qua bất kỳ câu nào.
- Nội dung chuyện ấy chỉ dành cho hai người từ 18 tuổi và cần được cả hai chủ động bật.
- Sự đồng thuận có thể được rút lại bất cứ lúc nào. Từ chối không cần giải thích.
- Nếu xuất hiện cưỡng ép, đe dọa, bạo lực hoặc cảm giác mất an toàn, hãy dừng trò chơi. Ứng dụng này không thay thế tư vấn chuyên môn.
