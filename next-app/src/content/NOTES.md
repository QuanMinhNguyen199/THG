# Nội dung chưa xác nhận

JSON không chứa được ghi chú, nên các điểm còn chờ xác nhận của nội dung nằm ở đây, theo file.
Khi một điểm đã được xác nhận, sửa nội dung (trang soạn hoặc file JSON) rồi xoá dòng tương ứng.

| File | Điểm chưa xác nhận |
|---|---|
| `pages/ve-thehegeo/su-menh-tam-nhin.json` | Người sáng lập duyệt câu chữ sứ mệnh và tầm nhìn. |
| `pages/ve-thehegeo/kinh-nghiem-du-an.json` | Trang tự liệt kê các dự án của trang Use Case (block "Danh sách dự án"). Thời gian, trạng thái nghiệm thu và vai trò hợp đồng chưa có, đang hiện "Đang cập nhật". |
| `pages/ung-dung/a360.json` | Tài liệu gốc ghi "3 tầng" ở tiêu đề và "bốn tầng" trong nội dung; liệt kê ba tầng × bốn (12 chiều) nhưng nói "16 chiều". Đang hiện như tài liệu liệt kê. |
| `pages/ung-dung/ai-platform.json` | Ai được dùng cổng LLM API và theo điều kiện nào. |
| `pages/giai-phap/aiot.json` | Cảm biến đang liệt kê là cảm biến kết cấu; cần xác nhận cảm biến và dự án cho quan trắc môi trường, địa chất và sân bay. Bảng "Công trình tiêu biểu" cần ảnh hiện trường, khách hàng, vai trò và thời gian; tạm liệt kê theo tên. |
| `pages/giai-phap/tu-van.json` | Ba mảng tư vấn theo đúng danh sách được cung cấp; câu mô tả phạm vi và dự án tiêu biểu cần xác nhận. |
| `jobs.json` | Nguồn: các JD trong thư mục JD của dự án (21/10/2026). Ba JD (AI, Data, DevOps) ghi "Khu đô thị Ciputra" ở đầu và "Giảng Võ" ở mục 6; đang hiện Giảng Võ (cả sáu JD đều ghi ở mục 6). |
| `pages/geoagents.json` (`problem`, `process`, `applications.more`) | Ba phần thêm thử ngày 18/12/2026, rút từ trang BCG "AI in Financial Services", chờ duyệt. Câu chữ "Bài toán" là giả định về khách hàng, ghép từ mô tả GEO Service, HKD và AI DN360; ý "nhiều dữ liệu nghiệp vụ không được đưa lên dịch vụ AI bên ngoài" cần xác nhận. Bốn bước "Một nhiệm vụ chạy thế nào" dựa trên nguyên tắc "con người duyệt mọi bước quan trọng"; ví dụ HKD lấy từ trang HKD. Chưa có số đo kết quả nào cho các case, nên trang chưa hiện kết quả. |
| `pages/geoagents.json` | Hồ sơ case study của phần "Ứng dụng thực tiễn" (mô hình giấy 3D) vẫn nằm trong `cases.ts`; tiêu đề hai dòng của mỗi tầng trong bản gốc không hiện trên site nên không chuyển sang nội dung. |
| `cases/tdn.json` (`sample`) | Hồ sơ mẫu thêm ngày 18/12/2026 là minh hoạ khái niệm (ý từ BCG Smart Banking AI), dữ liệu giả lập (`mock: true`). Cần đội sản phẩm xác nhận: (1) AI DN360 có đối chiếu doanh thu BCTC với doanh thu kê khai GTGT không; (2) Agent có trình bày căn cứ theo từng dòng dữ liệu không; (3) câu "đề nghị cán bộ thuế xem xét" có đúng cách sản phẩm làm. Chưa có căn cứ trong repo cho phân luồng, gửi thông báo hay tích hợp, nên hồ sơ không nhắc tới. |
| `globals/footer.json` | Số điện thoại trong thiết kế trông như số mẫu; cần số thật. |
| `cases/*.json` | Nội dung `quan-ly-du-an` (PTSC M&C) do người dùng cung cấp. `dich-vu-cong` và `ai-platform` là case minh hoạ (`mock: true`), chưa có nội dung chính thức và chưa trang nào dùng. `tdn` (AI DN360) lấy từ mô tả sản phẩm sẵn có. |
