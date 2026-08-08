import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CircuitSimulator } from './components/CircuitSimulator';
import { QuizSection } from './components/QuizSection';
import { ResistorCalculator } from './components/ResistorCalculator';
import { LeaderboardSection } from './components/LeaderboardSection';
import { TeacherDashboard } from './components/TeacherDashboard';
import { PromptGuideModal } from './components/PromptGuideModal';
import { AiTutorModal } from './components/AiTutorModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('simulator');

  // Student Profile State (persisted in localStorage)
  const [studentName, setStudentName] = useState<string>(() => {
    return localStorage.getItem('app_student_name') || 'Nguyễn Văn An';
  });
  const [studentClass, setStudentClass] = useState<string>(() => {
    return localStorage.getItem('app_student_class') || '9A1';
  });
  const [totalScore, setTotalScore] = useState<number>(() => {
    return Number(localStorage.getItem('app_total_score')) || 100;
  });

  // Modal states
  const [isAiTutorOpen, setIsAiTutorOpen] = useState<boolean>(false);
  const [isPromptGuideOpen, setIsPromptGuideOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('app_student_name', studentName);
  }, [studentName]);

  useEffect(() => {
    localStorage.setItem('app_student_class', studentClass);
  }, [studentClass]);

  useEffect(() => {
    localStorage.setItem('app_total_score', totalScore.toString());
  }, [totalScore]);

  const handleQuizComplete = (pointsEarned: number) => {
    setTotalScore(prev => prev + pointsEarned);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-yellow-400 selection:text-slate-900">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        studentName={studentName}
        studentClass={studentClass}
        totalScore={totalScore}
        openAiTutor={() => setIsAiTutorOpen(true)}
        openPromptGuide={() => setIsPromptGuideOpen(true)}
      />

      {/* Main View Area */}
      <main className="flex-1 pb-10">
        {activeTab === 'simulator' && <CircuitSimulator />}
        {activeTab === 'quiz' && (
          <QuizSection
            studentName={studentName}
            setStudentName={setStudentName}
            studentClass={studentClass}
            setStudentClass={setStudentClass}
            onQuizComplete={handleQuizComplete}
          />
        )}
        {activeTab === 'resistor' && <ResistorCalculator />}
        {activeTab === 'leaderboard' && <LeaderboardSection />}
        {activeTab === 'teacher' && <TeacherDashboard />}
      </main>

      {/* Bold Typography Theme Footer */}
      <footer className="bg-white border-t-4 border-slate-900 px-6 sm:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-3">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-black uppercase tracking-widest text-slate-700">MÁY CHỦ: HOẠT ĐỘNG</span>
          </div>
          <span className="text-xs font-black uppercase text-slate-400 hidden sm:inline">|</span>
          <span className="text-xs font-black uppercase tracking-widest text-blue-600">HỌC TẬP & MÔ PHỎNG TRỰC TUYẾN</span>
        </div>
        <div>
          <p className="text-xs font-black uppercase text-slate-600 italic">
            © 2024 CÔNG NGHỆ 4.0 • TECHEDU SIMULATION SYSTEM V2.0
          </p>
        </div>
      </footer>

      {/* Modals */}
      <PromptGuideModal
        isOpen={isPromptGuideOpen}
        onClose={() => setIsPromptGuideOpen(false)}
      />

      <AiTutorModal
        isOpen={isAiTutorOpen}
        onClose={() => setIsAiTutorOpen(false)}
      />
    </div>
  );
}
