import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle, XCircle, Award, Clock, HelpCircle, ArrowRight, RotateCcw, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { QuizQuestion, LeaderboardItem } from '../types';

interface QuizSectionProps {
  studentName: string;
  setStudentName: (name: string) => void;
  studentClass: string;
  setStudentClass: (cls: string) => void;
  onQuizComplete: (score: number) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  studentName,
  setStudentName,
  studentClass,
  setStudentClass,
  onQuizComplete
}) => {
  // Quiz Filters
  const [selectedGrade, setSelectedGrade] = useState<number>(0); // 0 = Tất cả
  const [questions, setQuestions] = useState<QuizQuestion[]>(QUIZ_QUESTIONS);

  // Active Quiz State
  const [isQuizActive, setIsQuizActive] = useState<boolean>(false);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Timer
  const [timeSpentSec, setTimeSpentSec] = useState<number>(0);

  // Leaderboard submit state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  useEffect(() => {
    let timer: any;
    if (isQuizActive && !isFinished) {
      timer = setInterval(() => {
        setTimeSpentSec(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isQuizActive, isFinished]);

  const handleStartQuiz = () => {
    if (!studentName.trim()) {
      alert('Vui lòng nhập Tên học sinh trước khi bắt đầu bài thi!');
      return;
    }

    const filtered = selectedGrade === 0
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter(q => q.grade === selectedGrade);

    setQuestions(filtered);
    setScore(0);
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setUserAnswers(new Array(filtered.length).fill(null));
    setShowExplanation(false);
    setIsFinished(false);
    setTimeSpentSec(0);
    setSubmitSuccess(false);
    setIsQuizActive(true);
  };

  const handleSelectOption = (index: number) => {
    if (showExplanation) return; // Prevent changing after confirmed
    setSelectedAnswer(index);
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null) return;

    const currentQ = questions[currentIdx];
    const isCorrect = selectedAnswer === currentQ.correctIndex;

    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentIdx] = selectedAnswer;
    setUserAnswers(updatedAnswers);

    if (isCorrect) {
      setScore(prev => prev + 10);
    }

    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Finished!
      setIsFinished(true);
      setIsQuizActive(false);
      onQuizComplete(score);

      // Trigger Celebration Confetti if good score!
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  };

  // Submit Score to Server Leaderboard
  const handleSubmitScore = async () => {
    if (!studentName.trim()) return;

    setIsSubmitting(true);
    try {
      const topicName = selectedGrade === 0 ? "Trắc nghiệm tổng hợp Công nghệ" : `Công nghệ Lớp ${selectedGrade}`;
      const badges = [];
      if (score >= questions.length * 10) badges.push("Điểm Tuyệt Đối");
      if (timeSpentSec < 120) badges.push("Tốc Độ Thần Tốc");
      if (score >= 80) badges.push("Kĩ Sư Điện Tử");

      const res = await fetch("/api/leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName,
          studentClass: studentClass || "Tự do",
          score,
          totalQuestions: questions.length * 10,
          topic: topicName,
          timeSpentSec,
          badges
        })
      });

      const data = await res.json();
      if (data.success) {
        setSubmitSuccess(true);
      }
    } catch (err) {
      console.error("Submit error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentQ = questions[currentIdx];

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Quiz Welcome & Student Entry Header */}
      {!isQuizActive && !isFinished && (
        <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6 text-slate-900">
          <div className="border-b-2 border-slate-900 pb-5">
            <div className="mb-2">
              <span className="inline-block px-3 py-1 bg-yellow-400 text-slate-900 font-black text-xs uppercase border-2 border-slate-900">
                BÀI TẬP 02: TRẮC NGHIỆM CHUẨN SGK
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black uppercase italic leading-none text-slate-900">
              LUYỆN TẬP TRẮC NGHIỆM CÔNG NGHỆ
            </h1>
            <p className="text-sm font-semibold text-slate-600 mt-2">
              Ngân hàng câu hỏi bám sát chương trình SGK Công nghệ Trung học cơ sở & Phổ thông.
            </p>
          </div>

          {/* Student Profile Input Form */}
          <div className="bg-slate-100 p-5 rounded-2xl border-2 border-slate-900 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black uppercase text-slate-900 mb-1">
                Họ và Tên Học Sinh <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Ví dụ: Nguyễn Văn An"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-white border-2 border-slate-900 rounded-xl p-3 text-xs font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase text-slate-900 mb-1">
                Lớp / Trường
              </label>
              <input
                type="text"
                placeholder="Ví dụ: 9A1 - THCS Lê Lợi"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full bg-white border-2 border-slate-900 rounded-xl p-3 text-xs font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          {/* Grade Filter Selection */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-slate-900">Chọn Khối Lớp Luyện Tập:</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: 0, label: 'Tất cả khối' },
                { id: 8, label: 'Lớp 8' },
                { id: 9, label: 'Lớp 9' },
                { id: 10, label: 'Lớp 10' },
                { id: 12, label: 'Lớp 12' }
              ].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setSelectedGrade(g.id)}
                  className={`p-3 rounded-xl text-xs font-black uppercase border-2 border-slate-900 transition-all text-center ${
                    selectedGrade === g.id
                      ? 'bg-blue-600 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                      : 'bg-slate-100 text-slate-900 hover:bg-yellow-400'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleStartQuiz}
            className="w-full bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black uppercase tracking-wider py-4 rounded-2xl text-sm border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transition flex items-center justify-center space-x-2"
          >
            <BookOpen className="w-5 h-5" />
            <span>BẮT ĐẦU BÀI THI ({QUIZ_QUESTIONS.filter(q => selectedGrade === 0 || q.grade === selectedGrade).length} CÂU)</span>
          </button>
        </div>
      )}

      {/* Active Question Screen */}
      {isQuizActive && currentQ && (
        <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6 text-slate-900">
          {/* Header Progress & Timer */}
          <div className="flex flex-wrap items-center justify-between border-b-2 border-slate-900 pb-4 text-xs gap-2">
            <div className="flex items-center space-x-2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-xl font-black uppercase border-2 border-slate-900">
                CÂU {currentIdx + 1} / {questions.length}
              </span>
              <span className="font-bold text-slate-600">LỚP {currentQ.grade} • {currentQ.topic.toUpperCase()}</span>
            </div>

            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1.5 bg-slate-100 px-3 py-1 rounded-xl border-2 border-slate-900 font-black text-slate-900">
                <Clock className="w-4 h-4 text-blue-600" />
                <span>{Math.floor(timeSpentSec / 60)}:{(timeSpentSec % 60).toString().padStart(2, '0')}</span>
              </div>

              <div className="flex items-center space-x-1.5 bg-yellow-400 px-3 py-1 rounded-xl border-2 border-slate-900 font-black text-slate-900">
                <Award className="w-4 h-4" />
                <span>ĐIỂM: {score}</span>
              </div>
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
              {currentQ.question}
            </h2>
          </div>

          {/* Multiple Choice Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrectOpt = idx === currentQ.correctIndex;

              let optionStyle = "bg-slate-100 border-2 border-slate-900 text-slate-900 hover:bg-yellow-400 font-bold";
              if (showExplanation) {
                if (isCorrectOpt) {
                  optionStyle = "bg-emerald-500 text-white border-2 border-slate-900 font-black shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]";
                } else if (isSelected && !isCorrectOpt) {
                  optionStyle = "bg-red-500 text-white border-2 border-slate-900 font-black";
                }
              } else if (isSelected) {
                optionStyle = "bg-blue-600 text-white border-2 border-slate-900 font-black shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 rounded-2xl text-xs transition flex items-center justify-between ${optionStyle}`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="w-7 h-7 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-xs shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm font-bold">{option}</span>
                  </div>

                  {showExplanation && isCorrectOpt && <CheckCircle className="w-6 h-6 text-white" />}
                  {showExplanation && isSelected && !isCorrectOpt && <XCircle className="w-6 h-6 text-white" />}
                </button>
              );
            })}
          </div>

          {/* Explanation Card */}
          {showExplanation && (
            <div className="bg-slate-900 text-white border-2 border-slate-900 p-4 rounded-2xl space-y-2 text-xs">
              <div className="font-black text-yellow-400 flex items-center space-x-1.5 uppercase text-sm">
                <HelpCircle className="w-4 h-4" />
                <span>GIẢI THÍCH ĐÁP ÁN:</span>
              </div>
              <p className="text-slate-200 leading-relaxed font-semibold">{currentQ.explanation}</p>
            </div>
          )}

          {/* Bottom Action Controls */}
          <div className="flex justify-end pt-2">
            {!showExplanation ? (
              <button
                onClick={handleConfirmAnswer}
                disabled={selectedAnswer === null}
                className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-900 transition ${
                  selectedAnswer !== null
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed border-slate-300'
                }`}
              >
                XÁC NHẬN ĐÁP ÁN
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition"
              >
                <span>{currentIdx + 1 < questions.length ? 'CÂU TIẾP THEO' : 'XEM KẾT QUẢ'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Finished Result Screen */}
      {isFinished && (
        <div className="bg-white border-4 border-slate-900 rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] text-center space-y-6 text-slate-900 max-w-2xl mx-auto">
          <div className="p-4 bg-yellow-400 border-2 border-slate-900 rounded-2xl inline-block shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
            <Award className="w-14 h-14 text-slate-900 animate-bounce mx-auto" />
          </div>

          <div>
            <h2 className="text-3xl font-black uppercase italic">CHÚC MỪNG {studentName}!</h2>
            <p className="text-xs font-bold text-slate-600 mt-1 uppercase">
              Bạn đã hoàn thành bài kiểm tra trắc nghiệm môn Công Nghệ & Điện Tử.
            </p>
          </div>

          {/* Summary Badges & Stats */}
          <div className="bg-slate-100 p-6 rounded-2xl border-2 border-slate-900 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-3 rounded-xl border-2 border-slate-900">
              <div className="text-[11px] font-black uppercase text-slate-500">TỔNG ĐIỂM</div>
              <div className="text-3xl font-black text-blue-600">{score} / {questions.length * 10}</div>
            </div>

            <div className="bg-white p-3 rounded-xl border-2 border-slate-900">
              <div className="text-[11px] font-black uppercase text-slate-500">SỐ CÂU ĐÚNG</div>
              <div className="text-3xl font-black text-emerald-600">
                {userAnswers.filter((ans, idx) => ans === questions[idx].correctIndex).length} / {questions.length}
              </div>
            </div>

            <div className="bg-white p-3 rounded-xl border-2 border-slate-900">
              <div className="text-[11px] font-black uppercase text-slate-500">THỜI GIAN</div>
              <div className="text-3xl font-black text-slate-900">
                {Math.floor(timeSpentSec / 60)}m {timeSpentSec % 60}s
              </div>
            </div>
          </div>

          {/* Submit to Server Leaderboard Button */}
          {!submitSuccess ? (
            <button
              onClick={handleSubmitScore}
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-wider py-4 rounded-2xl text-xs border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] transition flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'ĐANG LƯU BẢNG XẾP HẠNG...' : 'LƯU ĐIỂM VÀO BẢNG XẾP HẠNG TRỰC TUYẾN'}</span>
            </button>
          ) : (
            <div className="p-4 bg-emerald-500 text-white border-2 border-slate-900 rounded-2xl text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              🎉 ĐÃ LƯU KẾT QUẢ THÀNH CÔNG VÀO BẢNG XẾP HẠNG TRỰC TUYẾN!
            </div>
          )}

          <button
            onClick={() => {
              setIsFinished(false);
              setIsQuizActive(false);
            }}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase px-6 py-3 rounded-xl border-2 border-slate-900 transition"
          >
            LÀM BÀI THI KHÁC
          </button>
        </div>
      )}
    </div>
  );
};
