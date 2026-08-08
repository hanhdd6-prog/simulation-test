import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, RefreshCw } from 'lucide-react';

interface AiTutorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export const AiTutorModal: React.FC<AiTutorModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: 'Xin chào em! Thầy/Cô Trợ lý AI môn Công nghệ & Điện tử đây. Em có thắc mắc gì về nguyên lý linh kiện, mã màu điện trở hay câu hỏi trắc nghiệm nào chưa hiểu không?'
    }
  ]);
  const [inputQuestion, setInputQuestion] = useState<string>('');
  const [componentName, setComponentName] = useState<string>('Điện trở & Đèn LED');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSendQuestion = async () => {
    if (!inputQuestion.trim() || isLoading) return;

    const userMsg = inputQuestion.trim();
    setInputQuestion('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          componentName,
          question: userMsg
        })
      });

      const data = await res.json();
      if (data.success && data.answer) {
        setMessages(prev => [...prev, { sender: 'ai', text: data.answer }]);
      } else {
        setMessages(prev => [...prev, { sender: 'ai', text: 'Thầy/Cô AI chưa thể trả lời câu hỏi này lúc này. Em hãy thử lại nhé!' }]);
      }
    } catch (err) {
      console.error('AI Tutor Error:', err);
      setMessages(prev => [...prev, { sender: 'ai', text: 'Có lỗi kết nối máy chủ AI. Vui lòng kiểm tra lại.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white border-4 border-slate-900 rounded-3xl max-w-2xl w-full h-[560px] p-6 text-slate-900 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] animate-in fade-in zoom-in">
        {/* Header */}
        <div className="flex justify-between items-center border-b-2 border-slate-900 pb-3">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-yellow-400 rounded-2xl border-2 border-slate-900 text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <Bot className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h3 className="text-xl font-black uppercase italic text-slate-900">TRỢ LÝ AI CÔNG NGHỆ</h3>
              <p className="text-xs font-bold text-slate-600">Giải thích nguyên lý linh kiện & hướng dẫn bài tập</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-900 font-black hover:bg-slate-100 border-2 border-slate-900 px-3 py-1.5 rounded-xl text-xs uppercase"
          >
            ✕ ĐÓNG
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-2 text-xs font-bold">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-2.5 ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-yellow-400 border-2 border-slate-900 flex items-center justify-center text-slate-900 shrink-0 mt-0.5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`p-3.5 rounded-2xl max-w-[80%] leading-relaxed border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white font-bold rounded-br-none'
                    : 'bg-slate-100 text-slate-900 font-bold rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>

              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-blue-600 border-2 border-slate-900 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center space-x-2 text-blue-600 text-xs font-black uppercase italic">
              <RefreshCw className="w-4 h-4 animate-spin text-slate-900" />
              <span>Thầy/Cô AI đang suy nghĩ câu trả lời...</span>
            </div>
          )}
        </div>

        {/* Quick Topic Chips & Input Field */}
        <div className="space-y-2 border-t-2 border-slate-900 pt-3">
          <div className="flex overflow-x-auto gap-2 pb-1 text-[11px] font-bold">
            {['Vì sao LED bị cháy?', 'Công thức mã màu điện trở', 'Diode là gì?', 'Cấu tạo Transistor'].map((chip, i) => (
              <button
                key={i}
                onClick={() => setInputQuestion(chip)}
                className="bg-slate-100 hover:bg-yellow-300 text-slate-900 border-2 border-slate-900 px-3 py-1 rounded-xl whitespace-nowrap transition"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Nhập câu hỏi của em về linh kiện hay bài tập..."
              value={inputQuestion}
              onChange={(e) => setInputQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendQuestion()}
              className="flex-1 bg-slate-100 border-2 border-slate-900 font-bold rounded-xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={handleSendQuestion}
              disabled={isLoading || !inputQuestion.trim()}
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 border-2 border-slate-900 px-4 py-2.5 rounded-xl text-xs font-black uppercase transition flex items-center space-x-1 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
