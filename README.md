# Công cụ Luyện tập Giao tiếp Học đường (SchoolComm Coach)

Đây là một ứng dụng web hoàn chỉnh (Single-Page Application) giúp giáo viên và nhân viên nhà trường luyện tập kỹ năng giao tiếp sư phạm, thấu cảm và xử lý tình huống thực tế khi làm việc với phụ huynh, học sinh, ông bà hoặc người giám hộ. 

Ứng dụng tích hợp công nghệ **Gemini API** tiên tiến để đóng vai nhiều nhân vật với các nét tính cách và độ khó khác nhau, đồng thời cung cấp báo cáo đánh giá năng lực chi tiết dựa trên kho tài liệu do người dùng tự tải lên.

---

## 🌟 Tính năng nổi bật

1. **Tải lên Tài liệu Tri thức:**
   - Hỗ trợ tải lên nhiều định dạng tài liệu thực tế: **PDF, DOCX, TXT, Markdown**.
   - Gemini sử dụng toàn bộ nội dung tài liệu này làm kho tri thức chuẩn (Knowledge Base) để đối chiếu thông tin về học phí, quy chế, nội quy, chương trình FCIA, STEM... khi tranh luận và chấm điểm giáo viên.

2. **Cấu hình Phiên luyện tập Đa dạng:**
   - **Vai nhân vật:** Phụ huynh, Học sinh, Ông bà, Người giám hộ.
   - **Tính cách chủ đạo:** Cho phép phối hợp nhiều tính cách như *khó tính, cáu gắt, lo lắng, đòi hỏi cao, không tin tưởng, thích tranh luận*...
   - **4 Cấp độ Thử thách:**
     - *Dễ:* Chỉ hỏi thẳng các thông tin chính xác có sẵn trong tài liệu.
     - *Trung bình:* 70% trong tài liệu, 30% tình huống thực tế ngoài tài liệu.
     - *Khó:* 50% bám sát tài liệu, 50% ngoài tài liệu kèm phản biện mạnh mẽ.
     - *Chuyên gia:* Đánh đố, chất vấn dồn dập, suy luận, thay đổi cảm xúc linh hoạt, bắt lỗi lật vấn đề.

3. **Hội thoại Tương tác Thông minh:**
   - Giao diện phòng chat hiện đại với hiệu ứng gõ phông chữ tinh tế, tự động scroll và chỉ số đếm lượt đối thoại.
   - Nhân vật giữ đúng cấu hình vai trò và nét tính cách suốt cuộc hội thoại, không bao giờ tự trả lời thay giáo viên.

4. **Báo cáo Đánh giá Chuyên sâu (Dashboard):**
   - **Điểm số tổng kết** (trên thang điểm 100) hiển thị dưới dạng biểu đồ tròn.
   - **Biểu đồ mạng nhện (Radar Chart)** đánh giá 8 khía cạnh năng lực: *Độ chính xác thông tin, Thái độ ứng xử, Khả năng giải thích, Khả năng thuyết phục, Kỹ năng xử lý phản đối, Sự đồng cảm, Khả năng giao tiếp, Khả năng dẫn dắt*.
   - **Bảng đối thoại chi tiết (STT, Câu hỏi, Câu trả lời, Đúng, Thiếu, Chưa phù hợp, Gợi ý cải thiện)** hiển thị tối ưu hóa cho cả máy tính và điện thoại.
   - **Danh sách lỗi thường gặp** (thiếu thấu cảm, hứa vượt quyền hạn, không bám sát tài liệu...).
   - **Phiên bản viết lại mẫu** từ chuyên gia ngôn ngữ của Gemini.
   - **Cẩm nang thực chiến** hướng dẫn xử lý phụ huynh khó tính, câu hỏi ngoài tài liệu, hay câu hỏi chưa có thông tin.

5. **Bảo mật & Lưu trữ Cục bộ (LocalStorage):**
   - Toàn bộ lịch sử chat, tệp tài liệu văn bản trích xuất, cấu hình, và báo cáo phân tích được lưu an toàn tại LocalStorage của trình duyệt, không chia sẻ ra ngoài và không bị mất khi F5 tải lại trang.

---

## 🛠️ Công nghệ sử dụng

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts, Motion.
- **Backend:** Node.js, Express, Multer (xử lý tệp tải lên), `pdf-parse` (trích xuất PDF), `mammoth` (trích xuất DOCX).
- **Trí tuệ nhân tạo:** `@google/genai` (SDK chính thức của Google sử dụng mô hình **Gemini 3.5 Flash**).

---

## 🚀 Hướng dẫn cài đặt và chạy ứng dụng

### 1. Chuẩn bị API Key của Gemini
Để ứng dụng hoạt động, bạn cần một **Gemini API Key**.
- Nhấp vào mục **Settings** (Cài đặt) -> **Secrets** (Bí mật) ở góc trên/bên cạnh màn hình AI Studio.
- Thêm hoặc xác nhận biến môi trường:
  ```env
  GEMINI_API_KEY="MÃ_API_KEY_CỦA_BẠN"
  ```
- Hệ thống AI Studio sẽ tự động nạp khóa API này một cách bảo mật ở phía Server (backend), bảo vệ tuyệt đối, không lộ ra Client.

### 2. Cài đặt các gói phụ thuộc (Dependencies)
Cài đặt tất cả các thư viện cần thiết bằng cách chạy lệnh sau tại thư mục gốc:
```bash
npm install
```

### 3. Khởi chạy chế độ Phát triển (Development Mode)
Để khởi chạy ứng dụng cục bộ ở cổng `3000`:
```bash
npm run dev
```
Trình duyệt của bạn sẽ hiển thị giao diện mô phỏng phòng luyện tập giao tiếp ngay lập tức.

### 4. Build dự án để phân phối (Production Build)
Để biên dịch tối ưu hóa toàn bộ mã nguồn Frontend và đóng gói mã nguồn Server Express:
```bash
npm run build
```
Để khởi chạy server đã đóng gói:
```bash
npm start
```

---

## 📝 Quy trình thực hiện Luyện tập & Đánh giá

1. **Bước 1: Tải tài liệu lên**  
   Kéo và thả hoặc nhấp chọn các file chính sách, biểu phí hoặc nội quy của trường vào khung **Tài liệu tham khảo**. Hệ thống sẽ tự động chuyển văn bản và hiển thị trong danh sách.
2. **Bước 2: Tùy chỉnh nhân vật**  
   Lựa chọn vai đóng vai (Ví dụ: *Phụ huynh*), chọn các tính cách (Ví dụ: *Khó tính*, *Quan tâm kết quả học*), và chọn cấp độ thử thách (Ví dụ: *Khó*).
3. **Bước 3: Bấm "Bắt đầu luyện tập"**  
   Nhân vật do Gemini đóng vai sẽ tự động đưa ra lời mở đầu tương ứng với cấu hình của họ.
4. **Bước 4: Nhắn tin hội thoại**  
   Nhập tin nhắn phản hồi của giáo viên và gửi đi. Hãy trò chuyện ít nhất 3-5 lượt thoại để Gemini có đủ dữ liệu đánh giá toàn diện.
5. **Bước 5: Bấm "Kết thúc & Đánh giá"**  
   Bấm kết thúc để đóng phòng hội thoại. Gemini sẽ lập tức tổng hợp lịch sử chat, đối chiếu tri thức tài liệu và xuất ra Dashboard báo cáo đánh giá cực kỳ chi tiết trong vòng vài giây!
