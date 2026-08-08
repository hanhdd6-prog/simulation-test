import React, { useState } from 'react';
import { Calculator, Check, RefreshCw, HelpCircle, Award, Sparkles } from 'lucide-react';
import { RESISTOR_COLOR_CODES, calculate4BandResistor, formatOhmValue } from '../data/resistorColorCodes';

export const ResistorCalculator: React.FC = () => {
  // 4-band selection state
  // Band 1 (Digit 1), Band 2 (Digit 2), Band 3 (Multiplier), Band 4 (Tolerance)
  const [band1Idx, setBand1Idx] = useState<number>(1); // Brown = 1
  const [band2Idx, setBand2Idx] = useState<number>(0); // Black = 0
  const [band3Idx, setBand3Idx] = useState<number>(2); // Red = x100
  const [band4Idx, setBand4Idx] = useState<number>(10); // Gold = ±5%

  const b1 = RESISTOR_COLOR_CODES[band1Idx];
  const b2 = RESISTOR_COLOR_CODES[band2Idx];
  const b3 = RESISTOR_COLOR_CODES[band3Idx];
  const b4 = RESISTOR_COLOR_CODES[band4Idx];

  const result = calculate4BandResistor(b1.value, b2.value, b3.multiplier, b4.tolerance || '±20%');

  // Practice Quiz Mode
  const [quizMode, setQuizMode] = useState<boolean>(false);
  const [targetOhm, setTargetOhm] = useState<number>(1000); // 1k
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);

  const generateNewTarget = () => {
    const commonValues = [220, 330, 470, 1000, 2200, 4700, 10000, 47000, 100000];
    const randomVal = commonValues[Math.floor(Math.random() * commonValues.length)];
    setTargetOhm(randomVal);
    setQuizFeedback(null);
  };

  const checkQuizAnswer = () => {
    if (result.ohmValue === targetOhm) {
      setQuizScore(prev => prev + 10);
      setQuizFeedback('✅ Chính xác xuất sắc! Bạn đã đọc đúng mã màu điện trở!');
    } else {
      setQuizFeedback(`❌ Chưa đúng! Giá trị hiện tại là ${result.formattedText}, mục tiêu cần chọn là ${formatOhmValue(targetOhm)}.`);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] text-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="mb-2">
            <span className="inline-block px-3 py-1 bg-yellow-400 text-slate-900 font-black text-xs uppercase border-2 border-slate-900">
              CÔNG CỤ TRA CỨU
            </span>
          </div>
          <h1 className="text-3xl font-black uppercase italic leading-none text-slate-900">
            TRA CỨU & TÍNH MÃ MÀU ĐIỆN TRỞ (4 VẠCH)
          </h1>
          <p className="text-sm font-semibold text-slate-600 mt-2">
            Chọn các vạch màu tương ứng để tính trị số Ôm (Ω) và độ sai số tiêu chuẩn của điện trở.
          </p>
        </div>

        <button
          onClick={() => {
            setQuizMode(!quizMode);
            if (!quizMode) generateNewTarget();
          }}
          className={`flex items-center space-x-2 px-5 py-3 rounded-2xl text-xs font-black uppercase border-2 border-slate-900 transition-all ${
            quizMode
              ? 'bg-blue-600 text-white shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
              : 'bg-yellow-400 hover:bg-yellow-300 text-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]'
          }`}
        >
          <Sparkles className="w-4 h-4 text-slate-900" />
          <span>{quizMode ? 'QUAY LẠI TÍNH MÀU' : 'LUYỆN TẬP ĐỌC MÃ MÀU (QUIZ)'}</span>
        </button>
      </div>

      {!quizMode ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Interactive Resistor Graphic & Result Box (7 Cols) */}
          <div className="lg:col-span-7 bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between space-y-6 text-slate-900">
            <h2 className="text-lg font-black uppercase italic text-slate-900 flex items-center space-x-2">
              <Calculator className="w-5 h-5 text-blue-600" />
              <span>MÔ HÌNH ĐIỆN TRỞ VÒNG MÀU</span>
            </h2>

            {/* Resistor Visual Graphic */}
            <div className="bg-slate-100 p-8 rounded-2xl border-2 border-slate-900 flex items-center justify-center">
              <div className="relative w-full max-w-md h-28 flex items-center justify-center">
                {/* Metal Leads Left/Right */}
                <div className="absolute w-full h-4 bg-slate-700 rounded-full border border-slate-900" />

                {/* Resistor Beige/Tan Ceramic Body */}
                <div className="relative w-64 h-20 bg-amber-100 rounded-2xl border-4 border-slate-900 shadow-lg flex items-center justify-between px-6 z-10">
                  {/* Band 1 */}
                  <div
                    className="w-5 h-full transition-colors border-x border-slate-900"
                    style={{ backgroundColor: b1.hex }}
                    title={`Vạch 1: ${b1.color}`}
                  />
                  {/* Band 2 */}
                  <div
                    className="w-5 h-full transition-colors border-x border-slate-900"
                    style={{ backgroundColor: b2.hex }}
                    title={`Vạch 2: ${b2.color}`}
                  />
                  {/* Band 3 (Multiplier) */}
                  <div
                    className="w-5 h-full transition-colors border-x border-slate-900"
                    style={{ backgroundColor: b3.hex }}
                    title={`Vạch 3: ${b3.color}`}
                  />
                  {/* Space for Tolerance Band */}
                  <div className="w-6" />
                  {/* Band 4 (Tolerance) */}
                  <div
                    className="w-5 h-full transition-colors border-x border-slate-900"
                    style={{ backgroundColor: b4.hex }}
                    title={`Vạch 4: ${b4.color}`}
                  />
                </div>
              </div>
            </div>

            {/* Main Result Card */}
            <div className="bg-yellow-400 text-slate-900 border-2 border-slate-900 rounded-2xl p-5 text-center space-y-2 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]">
              <div className="text-xs font-black uppercase tracking-wider text-slate-800">TRỊ SỐ ĐIỆN TRỞ TÍNH ĐƯỢC:</div>
              <div className="text-4xl font-black text-slate-900 tracking-tight italic">
                {result.formattedText}
              </div>
              <div className="text-xs font-bold text-slate-900">
                Chính xác: <span className="font-black text-blue-700">{result.ohmValue.toLocaleString('vi-VN')} Ω</span> | Sai số: <span className="font-black text-slate-900">{result.toleranceText}</span>
              </div>
            </div>

            {/* Formula Explanation Step-by-Step */}
            <div className="bg-slate-100 p-4 rounded-2xl border-2 border-slate-900 text-xs text-slate-900 space-y-2 font-medium">
              <div className="font-black uppercase text-blue-600">Công thức tính 4 Vạch Màu:</div>
              <div className="font-mono font-bold text-slate-900 text-sm">
                R = [ Vạch 1 ] [ Vạch 2 ] × 10<sup>Vạch 3</sup> = [{b1.value}] [{b2.value}] × {b3.multiplier.toLocaleString('vi-VN')} = {result.ohmValue.toLocaleString('vi-VN')} Ω
              </div>
            </div>
          </div>

          {/* Right: Color Band Selection Grid (5 Cols) */}
          <div className="lg:col-span-5 bg-slate-900 text-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-5">
            <h3 className="text-base font-black uppercase italic border-b-2 border-slate-800 pb-3 text-yellow-400">
              CHỌN MÀU CHO TỪNG VẠCH
            </h3>

            {/* Band 1 Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase text-slate-200 flex justify-between">
                <span>Vạch 1 (Chữ số thứ 1):</span>
                <span className="text-yellow-400">{b1.color} ({b1.value})</span>
              </label>
              <select
                value={band1Idx}
                onChange={(e) => setBand1Idx(Number(e.target.value))}
                className="w-full bg-slate-100 text-slate-900 font-bold border-2 border-slate-900 rounded-xl p-3 text-xs focus:outline-none"
              >
                {RESISTOR_COLOR_CODES.slice(1, 10).map((c, i) => (
                  <option key={i} value={i + 1}>
                    {c.color} - Số {c.value}
                  </option>
                ))}
              </select>
            </div>

            {/* Band 2 Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase text-slate-200 flex justify-between">
                <span>Vạch 2 (Chữ số thứ 2):</span>
                <span className="text-yellow-400">{b2.color} ({b2.value})</span>
              </label>
              <select
                value={band2Idx}
                onChange={(e) => setBand2Idx(Number(e.target.value))}
                className="w-full bg-slate-100 text-slate-900 font-bold border-2 border-slate-900 rounded-xl p-3 text-xs focus:outline-none"
              >
                {RESISTOR_COLOR_CODES.slice(0, 10).map((c, i) => (
                  <option key={i} value={i}>
                    {c.color} - Số {c.value}
                  </option>
                ))}
              </select>
            </div>

            {/* Band 3 Multiplier Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase text-slate-200 flex justify-between">
                <span>Vạch 3 (Hệ số nhân):</span>
                <span className="text-yellow-400">{b3.color} (×{b3.multiplier.toLocaleString('vi-VN')})</span>
              </label>
              <select
                value={band3Idx}
                onChange={(e) => setBand3Idx(Number(e.target.value))}
                className="w-full bg-slate-100 text-slate-900 font-bold border-2 border-slate-900 rounded-xl p-3 text-xs focus:outline-none"
              >
                {RESISTOR_COLOR_CODES.map((c, i) => (
                  <option key={i} value={i}>
                    {c.color} - Nhân ×{c.multiplier.toLocaleString('vi-VN')}
                  </option>
                ))}
              </select>
            </div>

            {/* Band 4 Tolerance Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-black uppercase text-slate-200 flex justify-between">
                <span>Vạch 4 (Sai số / Tolerance):</span>
                <span className="text-yellow-400">{b4.color} ({b4.tolerance || '±20%'})</span>
              </label>
              <select
                value={band4Idx}
                onChange={(e) => setBand4Idx(Number(e.target.value))}
                className="w-full bg-slate-100 text-slate-900 font-bold border-2 border-slate-900 rounded-xl p-3 text-xs focus:outline-none"
              >
                {RESISTOR_COLOR_CODES.filter(c => c.tolerance).map((c, i) => {
                  const actualIdx = RESISTOR_COLOR_CODES.findIndex(item => item.color === c.color);
                  return (
                    <option key={i} value={actualIdx}>
                      {c.color} - Sai số {c.tolerance}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
        </div>
      ) : (
        /* Quiz Practice Mode */
        <div className="bg-white text-slate-900 border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-6 max-w-3xl mx-auto">
          <div className="flex justify-between items-center border-b-2 border-slate-900 pb-4">
            <div>
              <h2 className="text-2xl font-black uppercase italic text-slate-900">LUYỆN TẬP MÃ MÀU ĐIỆN TRỞ</h2>
              <p className="text-xs font-bold text-slate-600">Hãy chọn các vòng màu sao cho giá trị đo được khớp với điện trở mục tiêu.</p>
            </div>
            <div className="bg-yellow-400 text-slate-900 border-2 border-slate-900 px-4 py-2 rounded-xl text-xs font-black uppercase shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
              ĐIỂM: {quizScore} ĐIỂM
            </div>
          </div>

          <div className="bg-slate-100 p-6 rounded-2xl border-2 border-slate-900 text-center space-y-3">
            <div className="text-xs font-black uppercase text-slate-500">MỤC TIÊU BẠN CẦN TẠO:</div>
            <div className="text-4xl font-black text-blue-600">{formatOhmValue(targetOhm)}</div>
            <div className="text-xs font-bold text-slate-700">
              Giá trị hiện tại bạn đang chỉnh: <span className="font-black text-slate-900">{result.formattedText}</span>
            </div>
          </div>

          {quizFeedback && (
            <div className={`p-4 rounded-2xl text-xs font-black uppercase text-center border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ${
              quizFeedback.includes('Chính xác') ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
            }`}>
              {quizFeedback}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={checkQuizAnswer}
              className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-black uppercase tracking-wider py-4 rounded-2xl text-xs border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition"
            >
              KIỂM TRA ĐÁP ÁN
            </button>
            <button
              onClick={generateNewTarget}
              className="bg-slate-900 hover:bg-slate-800 text-white font-black uppercase px-5 rounded-2xl text-xs border-2 border-slate-900 transition"
            >
              ĐỔI MỤC TIÊU
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
