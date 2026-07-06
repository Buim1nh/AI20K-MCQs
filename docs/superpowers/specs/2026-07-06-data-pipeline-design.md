# AI Slide PDF to Flashcard - Data Pipeline Design

## 1. Context
Dự án nhằm tự động hóa việc trích xuất kiến thức từ 28 file PDF bài giảng và chuyển đổi thành hệ thống câu hỏi trắc nghiệm (MCQ) phục vụ cho giao diện Flashcard ôn tập. Tài liệu này đặc tả Giai đoạn 1: Data Pipeline.

## 2. Architecture: Subagent-Driven Processing
Hệ thống sử dụng mô hình Subagent để chống quá tải ngữ cảnh (context window pollution) và rủi ro quên dữ liệu:
- **Orchestrator (Main Agent)**: Phân bổ file và theo dõi tiến độ tổng thể.
- **Worker (Subagents)**: Mỗi subagent xử lý độc lập 1 file PDF. Subagent đọc nội dung, dùng LLM tổng hợp, sinh câu hỏi trắc nghiệm, và ghi trực tiếp kết quả xuống ổ cứng. Sau khi xong, subagent kết thúc vòng đời, giải phóng toàn bộ ngữ cảnh.

## 3. Scope & Requirements
- **Số lượng**: 28 file PDF trong thư mục gốc.
- **Yêu cầu sinh câu hỏi**:
  - Số lượng: Tùy biến từ **10 đến 20 câu** mỗi file (phụ thuộc vào độ dài và hàm lượng kiến thức).
  - Chất lượng: Bắt buộc phải dàn trải và **bao quát toàn bộ kiến thức cốt lõi** trong file, không chỉ tập trung vào một phần.
- **Lưu trữ**: File JSON kết quả sẽ được lưu tại thư mục `data/mcqs/` với tên tương ứng (vd: `day01_1_mcq.json`).

## 4. Data Structure
Cấu trúc JSON đầu ra cho mỗi file sẽ được chuẩn hóa nghiêm ngặt để Giai đoạn 2 (Frontend Flashcard) có thể import và map dữ liệu dễ dàng:

```json
[
  {
    "id": "[filename]_q[index]",
    "question": "Nội dung câu hỏi trắc nghiệm?",
    "options": [
      "A. Nội dung lựa chọn",
      "B. Nội dung lựa chọn",
      "C. Nội dung lựa chọn",
      "D. Nội dung lựa chọn"
    ],
    "correct_index": 0,
    "explanation": "Giải thích chi tiết và trích dẫn kiến thức từ bài giảng để người dùng hiểu tại sao đáp án lại đúng."
  }
]
```

## 5. Error Handling & Edge Cases
- **PDF Scanned/Hình ảnh**: Subagent sẽ cố gắng đọc text. Nếu file toàn ảnh không có text, subagent sẽ thông báo bỏ qua file đó.
- **File dung lượng lớn**: Subagent được phép đọc toàn bộ dữ liệu (vì context của subagent hoàn toàn trống).
