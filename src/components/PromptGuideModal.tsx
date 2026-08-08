import React, { useState } from 'react';
import { HelpCircle, Copy, Check, Sparkles, Database, Award, BookOpen, Layers } from 'lucide-react';

interface PromptGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromptGuideModal: React.FC<PromptGuideModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const samplePromptText = `Bạn là chuyên gia phát triển ứng dụng web giáo dục. Hãy xây dựng một Web App học tập tương tác môn Công nghệ & Điện tử dành cho học sinh Trung học với các tính năng chi tiết sau:

1. GIAO DIỆN & TRẢI NGHIỆM HỌC TẬP (UI/UX):
- Phong cách hiện đại, trực quan, giao diện tối mắt an toàn (Dark Theme) kết hợp màu nhấn Cyan/Blue.
- Tương thích tốt trên cả máy tính, máy tính bảng và điện thoại di động của học sinh.

2. MÔ PHỎNG MẠCH ĐIỆN & LINH KIỆN TƯƠNG TÁC (CIRCUIT LAB):
- Cho phép học sinh thao tác mô phỏng đóng/ngắt Khóa K, điều chỉnh Điện áp Nguồn (VCC) và Điện trở hạn dòng (R).
- Tính toán thời gian thực theo Định luật Ôm (I = U / R) và hiển thị dòng điện (mA).
- Có hiệu ứng sáng mờ/sáng rõ của đèn LED và cảnh báo vỡ mối nối / quá tải cháy LED khi dòng điện I > 40mA.
- Hỗ trợ công cụ tra cứu mã màu điện trở 4 vòng màu (Resistor Color Code Calculator).

3. BÀI TẬP TRẮC NGHIỆM CÔNG NGHỆ CHUẨN SGK (QUIZ ENGINE):
- Ngân hàng câu hỏi trắc nghiệm chia theo khối lớp (Lớp 8, 9, 10, 12) với các chủ đề: Linh kiện bán dẫn, Mã màu điện trở, Cổng logic, An toàn điện.
- Hỗ trợ tính giờ làm bài, chấm điểm tức thì, đưa ra giải thích đáp án sư phạm chi tiết sau mỗi câu.
- Tích hợp Gemini AI để tự động sinh đề thi mới theo từng chủ đề yêu cầu.

4. LƯU TRỮ KẾT QUẢ HỌC TẬP & BẢNG XẾP HẠNG TRỰC TUYẾN (LEADERBOARD & STORAGE):
- Học sinh nhập Họ tên và Lớp trước khi làm bài thi.
- Lưu trữ kết quả thi (Họ tên, Lớp, Điểm số, Thời gian hoàn thành, Danh hiệu đạt được) vào cơ sở dữ liệu server/cloud.
- Hiển thị Bảng xếp hạng trực tuyến vinh danh Top học sinh xuất sắc nhất, có bộ lọc theo từng Lớp/Trường.
- Hỗ trợ Giáo viên xuất Bảng điểm lớp ra file Excel/CSV để lấy điểm thường xuyên/định kỳ.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(samplePromptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white border-4 border-slate-900 rounded-3xl max-w-3xl w-full p-6 text-slate-900 space-y-6 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] animate-in fade-in zoom-in my-8">
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-yellow-400 rounded-2xl border-2 border-slate-900 text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black uppercase italic text-slate-900">MẪU PROMPT CHO GIÁO VIÊN CÔNG NGHỆ</h3>
              <p className="text-xs font-bold text-slate-600">Tối ưu hóa các yêu cầu mô phỏng, trắc nghiệm, lưu trữ & bảng xếp hạng</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-900 font-black hover:bg-slate-100 border-2 border-slate-900 px-3 py-1.5 rounded-xl text-xs uppercase"
          >
            ✕ ĐÓNG
          </button>
        </div>

        {/* Breakdown of Key Modules */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-bold">
          <div className="bg-slate-100 p-4 rounded-2xl border-2 border-slate-900 space-y-2">
            <div className="font-black text-blue-600 uppercase flex items-center space-x-2">
              <Database className="w-4 h-4" />
              <span>1. LƯU TRỮ KẾT QUẢ HỌC TẬP</span>
            </div>
            <p className="text-slate-800 leading-relaxed font-semibold">
              Cơ chế tự động lưu Họ tên, Lớp, Số câu đúng, Điểm số, Thời gian hoàn thành và Ngày nộp bài vào bộ nhớ Server/Firebase để bảo toàn dữ liệu khi học sinh đổi thiết bị.
            </p>
          </div>

          <div className="bg-slate-100 p-4 rounded-2xl border-2 border-slate-900 space-y-2">
            <div className="font-black text-amber-600 uppercase flex items-center space-x-2">
              <Award className="w-4 h-4" />
              <span>2. BẢNG XẾP HẠNG TRỰC TUYẾN</span>
            </div>
            <p className="text-slate-800 leading-relaxed font-semibold">
              Vinh danh Top học sinh điểm cao nhất, mở khóa các danh hiệu ("Thợ Điện Tinh Anh", "Kĩ Sư Điện Tử") và hỗ trợ Giáo viên lọc theo Lớp để lấy điểm quá trình.
            </p>
          </div>
        </div>

        {/* Copyable Prompt Box */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-black uppercase text-slate-900">Mẫu Prompt Chuẩn Copy Vào AI Studio:</span>
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1 bg-yellow-400 hover:bg-yellow-300 text-slate-900 px-4 py-2 rounded-xl text-xs font-black uppercase border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-slate-900" /> : <Copy className="w-3.5 h-3.5 text-slate-900" />}
              <span>{copied ? 'ĐÃ SAO CHÉP!' : 'SAO CHÉP PROMPT'}</span>
            </button>
          </div>

          <textarea
            readOnly
            value={samplePromptText}
            className="w-full h-64 bg-slate-900 border-2 border-slate-900 rounded-2xl p-4 text-xs font-mono text-yellow-300 focus:outline-none leading-relaxed"
          />
        </div>

        <div className="bg-yellow-400/20 border-2 border-slate-900 p-4 rounded-2xl text-xs text-slate-900 font-bold leading-relaxed">
          💡 <strong>Mẹo dành cho Giáo viên:</strong> Thầy/Cô có thể tùy chỉnh các khung khối lớp (Lớp 8, 9, 10, 12) hoặc thay đổi tên bài tập cho phù hợp nhất với kế hoạch giảng dạy thực tế của trường mình!
        </div>
      </div>
    </div>
  );
};
