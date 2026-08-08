import React, { useState } from 'react';
import { UserCheck, Sparkles, Plus, Download, BookOpen, CheckCircle, Trash2, Award } from 'lucide-react';
import { QuizQuestion } from '../types';
import { QUIZ_QUESTIONS } from '../data/quizData';

export const TeacherDashboard: React.FC = () => {
  const [grade, setGrade] = useState<number>(9);
  const [topic, setTopic] = useState<string>('Linh kiện điện tử & Mạch điện');
  const [questionCount, setQuestionCount] = useState<number>(5);

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedQuestions, setGeneratedQuestions] = useState<QuizQuestion[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  // AI Quiz Generation Handler
  const handleGenerateAiQuiz = async () => {
    setIsGenerating(true);
    setStatusMsg('Đang nhờ Gemini AI soạn bộ câu hỏi trắc nghiệm Công nghệ...');
    try {
      const res = await fetch('/api/gemini/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grade, topic, count: questionCount })
      });

      const data = await res.json();
      if (data.success && Array.isArray(data.quiz)) {
        setGeneratedQuestions(data.quiz);
        setStatusMsg(`✅ Đã tạo thành công ${data.quiz.length} câu hỏi mới bằng Gemini AI!`);
      } else {
        setStatusMsg('❌ Không thể tự động tạo câu hỏi. Vui lòng thử lại.');
      }
    } catch (err) {
      console.error('Quiz Gen Error:', err);
      setStatusMsg('❌ Có lỗi kết nối máy chủ khi tạo câu hỏi.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 text-slate-900">
      {/* Header */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="mb-2">
            <span className="inline-block px-3 py-1 bg-yellow-400 text-slate-900 font-black text-xs uppercase border-2 border-slate-900">
              BẢNG ĐIỀU KHIỂN GIÁO VIÊN
            </span>
          </div>
          <h1 className="text-3xl font-black uppercase italic leading-none text-slate-900">
            QUẢN LÝ ĐỀ THI & LỚP HỌC
          </h1>
          <p className="text-sm font-semibold text-slate-600 mt-2">
            Soạn đề trắc nghiệm tự động bằng AI, thêm bài tập mở rộng và theo dõi tiến độ học tập của học sinh.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: AI Quiz Generator Form (5 Cols) */}
        <div className="lg:col-span-5 bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-5">
          <h2 className="text-lg font-black uppercase italic flex items-center space-x-2 text-slate-900 border-b-2 border-slate-900 pb-3">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <span>SOẠN ĐỀ TỰ ĐỘNG BẰNG AI</span>
          </h2>

          <div className="space-y-4 text-xs font-bold">
            <div>
              <label className="block font-black uppercase text-slate-900 mb-1">Khối Lớp:</label>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="w-full bg-slate-100 border-2 border-slate-900 font-bold rounded-xl p-3 text-slate-900 focus:outline-none"
              >
                <option value={8}>Công Nghệ Lớp 8 (Mạch Điện & Bán Dẫn)</option>
                <option value={9}>Công Nghệ Lớp 9 (Linh Kiện & Sửa Chữa)</option>
                <option value={10}>Công Nghệ Lớp 10 (Thiết Kế & Công Nghệ)</option>
                <option value={12}>Công Nghệ Lớp 12 (Điện Tử Cơ Bản & Số)</option>
              </select>
            </div>

            <div>
              <label className="block font-black uppercase text-slate-900 mb-1">Chủ Đề Cần Soạn:</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Ví dụ: Mã màu điện trở, Cổng logic AND/OR"
                className="w-full bg-slate-100 border-2 border-slate-900 font-bold rounded-xl p-3 text-slate-900 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-black uppercase text-slate-900 mb-1">Số Câu Hỏi:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full bg-slate-100 border-2 border-slate-900 font-bold rounded-xl p-3 text-slate-900 focus:outline-none"
              />
            </div>

            <button
              onClick={handleGenerateAiQuiz}
              disabled={isGenerating}
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black uppercase tracking-wider py-4 rounded-2xl text-xs border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-slate-900" />
              <span>{isGenerating ? 'ĐANG SOẠN ĐỀ TỰ ĐỘNG...' : 'TẠO ĐỀ TRẮC NGHIỆM VỚI GEMINI AI'}</span>
            </button>

            {statusMsg && (
              <div className="p-3 bg-slate-100 border-2 border-slate-900 rounded-xl text-xs font-bold text-slate-900 leading-relaxed">
                {statusMsg}
              </div>
            )}
          </div>
        </div>

        {/* Right: Preview Generated & Bank Questions (7 Cols) */}
        <div className="lg:col-span-7 bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-4">
          <h2 className="text-lg font-black uppercase italic flex items-center justify-between border-b-2 border-slate-900 pb-3 text-slate-900">
            <span className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span>CÂU HỎI GEMINI AI VỪA TẠO</span>
            </span>
            <span className="text-xs bg-yellow-400 px-2.5 py-1 rounded-lg border-2 border-slate-900 font-black">
              {generatedQuestions.length} câu
            </span>
          </h2>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-2">
            {generatedQuestions.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs font-bold border-2 border-dashed border-slate-400 rounded-2xl">
                Chưa có câu hỏi AI nào được tạo. Hãy nhấn nút "TẠO ĐỀ TRẮC NGHIỆM VỚI GEMINI AI" ở bên trái.
              </div>
            ) : (
              generatedQuestions.map((q, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border-2 border-slate-900 space-y-2 text-xs font-bold">
                  <div className="font-black text-slate-900">
                    Câu {idx + 1}: {q.question}
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-slate-800">
                    {q.options.map((opt, oIdx) => (
                      <div
                        key={oIdx}
                        className={`p-2.5 rounded-xl border-2 ${
                          oIdx === q.correctIndex
                            ? 'bg-yellow-400 border-slate-900 font-black text-slate-900'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {String.fromCharCode(65 + oIdx)}. {opt}
                      </div>
                    ))}
                  </div>
                  <div className="text-[11px] text-blue-700 italic font-bold">
                    Giải thích: {q.explanation}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
