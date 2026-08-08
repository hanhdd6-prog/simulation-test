import React from 'react';
import { Cpu, Award, Zap, Calculator, HelpCircle, UserCheck, BookOpen, Sparkles } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  studentName: string;
  studentClass: string;
  totalScore: number;
  openAiTutor: () => void;
  openPromptGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  studentName,
  studentClass,
  totalScore,
  openAiTutor,
  openPromptGuide
}) => {
  const navItems = [
    { id: 'simulator', label: 'Mô Phỏng Mạch Điện', icon: Zap },
    { id: 'quiz', label: 'Bài Tập Trắc Nghiệm', icon: BookOpen },
    { id: 'resistor', label: 'Tính Mã Màu Điện Trở', icon: Calculator },
    { id: 'leaderboard', label: 'Bảng Xếp Hạng', icon: Award },
    { id: 'teacher', label: 'Dành Cho Giáo Viên', icon: UserCheck },
  ];

  return (
    <header className="bg-white text-slate-900 border-b-4 border-slate-900 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Brand Logo & Bold Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('simulator')}>
            <div className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              <Cpu className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tighter leading-none uppercase italic text-slate-900">
                CÔNG NGHỆ 4.0
              </h1>
              <p className="text-[11px] font-black tracking-widest text-blue-600 uppercase mt-0.5">
                Hệ thống Học tập & Mô phỏng Trực tuyến
              </p>
            </div>
          </div>

          {/* Navigation Links - Bold Buttons */}
          <nav className="hidden lg:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-tight border-2 border-slate-900 transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                      : 'bg-slate-100 text-slate-900 hover:bg-yellow-400 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-yellow-300' : 'text-slate-700'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Profile & Action Tools */}
          <div className="flex items-center space-x-2.5">
            {/* AI Assistant Button */}
            <button
              id="btn-ai-tutor"
              onClick={openAiTutor}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-black uppercase bg-yellow-400 text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] hover:bg-yellow-300 transition-all"
              title="Trợ lý Giáo viên AI giải thích linh kiện & bài tập"
            >
              <Sparkles className="w-4 h-4 text-slate-900 animate-spin" />
              <span className="hidden sm:inline">Trợ Lý AI</span>
            </button>

            {/* Prompt Suggestion Button for Teacher */}
            <button
              id="btn-prompt-guide"
              onClick={openPromptGuide}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-black uppercase bg-slate-900 text-white border-2 border-slate-900 hover:bg-slate-800 transition-all"
              title="Đề xuất Prompt tạo bài tập & bảng xếp hạng cho Giáo viên"
            >
              <HelpCircle className="w-4 h-4 text-cyan-300" />
              <span className="hidden sm:inline">Prompt</span>
            </button>

            {/* Student Info Badge */}
            <div className="flex items-center space-x-2.5 pl-2 border-l-2 border-slate-200">
              <div className="text-right text-xs hidden sm:block">
                <div className="font-black text-slate-900 uppercase">{studentName || 'Học sinh'}</div>
                <div className="text-[11px] font-extrabold text-blue-600">
                  LỚP {studentClass || '9A'} • <span className="text-slate-900 font-black">{totalScore} ĐIỂM</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-slate-900 text-white font-black flex items-center justify-center text-sm border-2 border-slate-900 shadow-sm">
                {studentName ? studentName.charAt(0).toUpperCase() : 'HS'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex overflow-x-auto py-2.5 px-3 space-x-2 border-t-2 border-slate-900 bg-slate-100">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase whitespace-nowrap border-2 border-slate-900 transition-all ${
                isActive ? 'bg-blue-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]' : 'bg-white text-slate-900 hover:bg-yellow-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
