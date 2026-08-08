import React, { useState } from 'react';
import { Zap, Play, RotateCcw, AlertTriangle, Info, Gauge, Lightbulb, Activity, CheckCircle, ShieldAlert, Palette, Sliders } from 'lucide-react';
import { ELECTRONIC_COMPONENTS } from '../data/componentsData';
import { ElectronicComponentInfo } from '../types';
import { RESISTOR_COLOR_CODES, getResistorColorBands, calculate4BandResistor, formatOhmValue } from '../data/resistorColorCodes';

const LED_COLOR_MAP = {
  red: { name: 'Đỏ', hex: '#ef4444', glow: '#f87171', border: 'border-red-500', bg: 'bg-red-500' },
  green: { name: 'Xanh Lá', hex: '#22c55e', glow: '#4ade80', border: 'border-emerald-500', bg: 'bg-emerald-500' },
  blue: { name: 'Xanh Dương', hex: '#3b82f6', glow: '#60a5fa', border: 'border-blue-500', bg: 'bg-blue-500' },
  yellow: { name: 'Vàng', hex: '#eab308', glow: '#fde047', border: 'border-yellow-400', bg: 'bg-yellow-400' },
  white: { name: 'Trắng', hex: '#f8fafc', glow: '#ffffff', border: 'border-slate-300', bg: 'bg-slate-200' },
  purple: { name: 'Tím', hex: '#a855f7', glow: '#c084fc', border: 'border-purple-500', bg: 'bg-purple-500' }
};

export const CircuitSimulator: React.FC = () => {
  // Simulator Controls & State
  const [voltage, setVoltage] = useState<number>(9); // 9V default
  const [resistance, setResistance] = useState<number>(330); // 330 Ohm default
  const [isSwitchClosed, setIsSwitchClosed] = useState<boolean>(true);
  const [circuitPreset, setCircuitPreset] = useState<'led_simple' | 'series_parallel' | 'transistor_switch' | 'diode_protect'>('led_simple');
  const [viewMode, setViewMode] = useState<'schematic' | 'realistic'>('schematic');
  const [selectedComponent, setSelectedComponent] = useState<ElectronicComponentInfo | null>(null);

  // Dynamic Component Color Customization State
  const [ledColorKey, setLedColorKey] = useState<keyof typeof LED_COLOR_MAP>('red');
  const [showBandSelector, setShowBandSelector] = useState<boolean>(false);

  // Active LED color data
  const selectedLed = LED_COLOR_MAP[ledColorKey];

  // Resistor Color Bands calculation
  const resistorBands = getResistorColorBands(resistance);

  // Meter probe state
  const [meterMode, setMeterMode] = useState<'voltage' | 'current' | 'resistance'>('current');

  // Calculations
  // Total resistance
  let effectiveResistance = resistance;
  if (circuitPreset === 'series_parallel') {
    // 2 resistors in parallel: R_eq = R / 2
    effectiveResistance = resistance / 2;
  }

  // LED forward voltage drop ~ 2V
  const ledForwardVoltage = 2.0;
  const netVoltage = Math.max(0, voltage - (isSwitchClosed ? ledForwardVoltage : 0));
  
  // Current in Amperes: I = U / R
  const currentAmp = isSwitchClosed ? (voltage > ledForwardVoltage ? netVoltage / effectiveResistance : 0) : 0;
  const currentMilliAmp = currentAmp * 1000;
  const powerWatt = voltage * currentAmp;

  // LED State & Brightness Analysis:
  // Normal LED operating range: 10mA to 25mA
  // < 1mA: Off
  // 1mA - 8mA: Dim (Sáng yếu)
  // 8mA - 25mA: Normal/Optimal (Sáng đẹp)
  // 25mA - 40mA: Very Bright (Sáng chói, nóng)
  // > 40mA: Overload / Blown (Cháy LED!)
  const isOverloaded = currentMilliAmp > 40;
  const isBlown = currentMilliAmp > 80;

  // LED Brightness Intensity Scale (0.0 to 1.0+)
  const brightnessRatio = Math.min(1.0, Math.max(0, currentMilliAmp / 25.0));

  const getLedStatusText = () => {
    if (!isSwitchClosed) return { text: 'Tắt (Khóa K mở)', color: 'text-slate-400' };
    if (isBlown) return { text: 'ĐÃ CHÁY! (Dòng điện quá mức)', color: 'text-red-500 font-bold animate-bounce' };
    if (isOverloaded) return { text: `Cực sáng! (Quá tải ${currentMilliAmp.toFixed(0)}mA)`, color: 'text-amber-500 font-bold' };
    if (currentMilliAmp >= 8) return { text: `Sáng rõ (Cường độ ${Math.round(brightnessRatio * 100)}%)`, color: 'text-emerald-400 font-semibold' };
    if (currentMilliAmp >= 0.5) return { text: `Sáng yếu (Cường độ ${Math.round(brightnessRatio * 100)}%)`, color: 'text-yellow-400' };
    return { text: 'Tắt (Dòng điện quá nhỏ)', color: 'text-slate-400' };
  };

  const ledStatus = getLedStatusText();

  // Handler to manually set color bands for resistor
  const handleBandChange = (b1Idx: number, b2Idx: number, b3Idx: number) => {
    const b1 = RESISTOR_COLOR_CODES[b1Idx];
    const b2 = RESISTOR_COLOR_CODES[b2Idx];
    const b3 = RESISTOR_COLOR_CODES[b3Idx];
    const calc = calculate4BandResistor(b1.value, b2.value, b3.multiplier, '±5%');
    setResistance(Math.max(10, Math.min(2000, calc.ohmValue)));
  };

  const handleReset = () => {
    setVoltage(9);
    setResistance(330);
    setIsSwitchClosed(true);
    setLedColorKey('red');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Header & Preset Selection */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] text-slate-900">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="mb-2">
              <span className="inline-block px-3 py-1 bg-yellow-400 text-slate-900 font-black text-xs uppercase border-2 border-slate-900">
                BÀI TẬP 01: PHÒNG THÍ NGHIỆM ẢO
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black leading-none uppercase italic text-slate-900">
              MÔ PHỎNG LINH KIỆN & MẠCH ĐIỆN
            </h2>
            <p className="text-sm font-semibold text-slate-600 mt-2">
              Thực hành lắp mạch, điều chỉnh thông số và quan sát trạng thái linh kiện theo Định luật Ôm.
            </p>
          </div>

          {/* Presets & View Mode Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-900 flex space-x-1">
              <button
                onClick={() => setCircuitPreset('led_simple')}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase transition-all border-2 ${
                  circuitPreset === 'led_simple'
                    ? 'bg-blue-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'border-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                1. LED & Điện Trở
              </button>
              <button
                onClick={() => setCircuitPreset('series_parallel')}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase transition-all border-2 ${
                  circuitPreset === 'series_parallel'
                    ? 'bg-blue-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'border-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                2. Mạch Song Song
              </button>
              <button
                onClick={() => setCircuitPreset('transistor_switch')}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase transition-all border-2 ${
                  circuitPreset === 'transistor_switch'
                    ? 'bg-blue-600 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'border-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                3. Transistor
              </button>
            </div>

            <div className="bg-slate-100 p-1.5 rounded-2xl border-2 border-slate-900 flex space-x-1">
              <button
                onClick={() => setViewMode('schematic')}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase transition-all border-2 ${
                  viewMode === 'schematic'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'border-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                Sơ Đồ Nguyên Lý
              </button>
              <button
                onClick={() => setViewMode('realistic')}
                className={`px-3 py-2 rounded-xl text-xs font-black uppercase transition-all border-2 ${
                  viewMode === 'realistic'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'border-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-200'
                }`}
              >
                Trực Quan
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Simulation Stage & Control Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left/Main Canvas Interactive Circuit View (8 Cols) */}
        <div className="lg:col-span-8 bg-white border-4 border-slate-900 rounded-3xl p-6 relative min-h-[420px] flex flex-col justify-between shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
          {/* Top Status Bar */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center space-x-2 bg-slate-900 text-white px-4 py-2 rounded-xl border-2 border-slate-900 text-xs font-black uppercase">
              <span className="text-slate-400">TRẠNG THÁI:</span>
              <span className={isSwitchClosed ? 'text-emerald-400' : 'text-yellow-400'}>
                {isSwitchClosed ? '● ĐANG THÔNG MẠCH' : '○ MẠCH HỞ (KHÓA K MỞ)'}
              </span>
            </div>

            <button
              onClick={handleReset}
              className="flex items-center space-x-1 bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-black uppercase px-3.5 py-2 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>ĐẶT LẠI</span>
            </button>
          </div>

          {/* Interactive SVG Circuit Diagram */}
          <div className="my-6 relative flex items-center justify-center bg-slate-100 rounded-2xl border-2 border-dashed border-slate-400 p-4" style={{ backgroundImage: 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}>
            <svg className="w-full max-w-2xl h-64 text-slate-900" viewBox="0 0 600 240">
              <defs>
                {/* Glow Filters */}
                <filter id="glow-led" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <filter id="glow-wire">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Outer Loop Wires */}
              <rect
                x="60"
                y="40"
                width="480"
                height="160"
                rx="12"
                fill="none"
                stroke={isSwitchClosed ? (isBlown ? '#ef4444' : '#2563eb') : '#64748b'}
                strokeWidth={isSwitchClosed ? '5' : '3'}
                strokeDasharray={isSwitchClosed ? '8 4' : 'none'}
                className={isSwitchClosed ? 'animate-pulse' : ''}
              />

              {/* Current Electron Flow Animation Particles */}
              {isSwitchClosed && !isBlown && currentAmp > 0 && (
                <g className="opacity-90">
                  <circle cx="120" cy="40" r="4" fill="#2563eb" className="animate-ping" />
                  <circle cx="300" cy="40" r="4" fill="#2563eb" />
                  <circle cx="480" cy="120" r="4" fill="#2563eb" />
                  <circle cx="300" cy="200" r="4" fill="#2563eb" />
                  <circle cx="60" cy="120" r="4" fill="#2563eb" />
                </g>
              )}

              {/* 1. POWER SOURCE (Nguồn DC) */}
              <g
                className="cursor-pointer transition transform hover:scale-105"
                onClick={() => setSelectedComponent(ELECTRONIC_COMPONENTS.find(c => c.id === 'battery') || null)}
              >
                <rect x="35" y="90" width="50" height="60" rx="6" fill="#0f172a" stroke="#0f172a" strokeWidth="3" />
                {/* Battery Plates */}
                <line x1="50" y1="100" x2="50" y2="140" stroke="#ef4444" strokeWidth="5" />
                <line x1="70" y1="110" x2="70" y2="130" stroke="#3b82f6" strokeWidth="4" />
                <text x="38" y="82" fill="#0f172a" fontSize="12" fontWeight="900">NGUỒN VCC</text>
                <text x="48" y="168" fill="#2563eb" fontSize="13" fontWeight="900">{voltage} V</text>
              </g>

              {/* 2. SWITCH (Khóa K) */}
              <g
                className="cursor-pointer transition hover:opacity-80"
                onClick={() => setIsSwitchClosed(!isSwitchClosed)}
              >
                <circle cx="180" cy="40" r="7" fill="#0f172a" />
                <circle cx="240" cy="40" r="7" fill="#0f172a" />
                {/* Arm */}
                <line
                  x1="180"
                  y1="40"
                  x2={isSwitchClosed ? "240" : "225"}
                  y2={isSwitchClosed ? "40" : "20"}
                  stroke={isSwitchClosed ? "#10b981" : "#f59e0b"}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <text x="180" y="20" fill="#0f172a" fontSize="12" fontWeight="900">KHÓA K ({isSwitchClosed ? 'ĐÓNG' : 'MỞ'})</text>
              </g>

              {/* 3. RESISTOR (Điện trở với 4 vạch màu trực quan) */}
              <g
                className="cursor-pointer transition transform hover:scale-105"
                onClick={() => setSelectedComponent(ELECTRONIC_COMPONENTS.find(c => c.id === 'resistor') || null)}
              >
                {/* Resistor Lead Wire extensions */}
                <line x1="300" y1="40" x2="320" y2="40" stroke="#0f172a" strokeWidth="4" />
                <line x1="420" y1="40" x2="440" y2="40" stroke="#0f172a" strokeWidth="4" />

                {/* Resistor Body */}
                <rect x="320" y="22" width="100" height="36" rx="8" fill="#fef3c7" stroke="#0f172a" strokeWidth="3" />
                
                {/* 4 Color Bands painted directly on Resistor */}
                <rect x="332" y="22" width="10" height="36" fill={resistorBands.b1.hex} stroke="#0f172a" strokeWidth="0.5" />
                <rect x="348" y="22" width="10" height="36" fill={resistorBands.b2.hex} stroke="#0f172a" strokeWidth="0.5" />
                <rect x="364" y="22" width="10" height="36" fill={resistorBands.b3.hex} stroke="#0f172a" strokeWidth="0.5" />
                <rect x="394" y="22" width="10" height="36" fill={resistorBands.b4.hex} stroke="#0f172a" strokeWidth="0.5" />

                <text x="325" y="14" fill="#0f172a" fontSize="11" fontWeight="900">ĐIỆN TRỞ R</text>
                <text x="322" y="72" fill="#2563eb" fontSize="12" fontWeight="900">R = {resistance} Ω</text>
              </g>

              {/* 4. LED / LOAD (Đèn LED đổi màu & cường độ sáng theo R) */}
              <g
                className="cursor-pointer transition transform hover:scale-105"
                onClick={() => setSelectedComponent(ELECTRONIC_COMPONENTS.find(c => c.id === 'led') || null)}
              >
                {/* Dynamic Glow Halo & Light Beams if ON */}
                {isSwitchClosed && !isBlown && currentMilliAmp >= 0.5 && (
                  <g>
                    {/* Ambient Radial Glow */}
                    <circle
                      cx="540"
                      cy="120"
                      r={14 + brightnessRatio * 46}
                      fill={isOverloaded ? '#f59e0b' : selectedLed.glow}
                      opacity={0.2 + brightnessRatio * 0.75}
                      filter="url(#glow-led)"
                    />

                    {/* Light Emission Rays */}
                    {brightnessRatio > 0.05 && (
                      <g stroke={isOverloaded ? '#f59e0b' : selectedLed.glow} strokeWidth="2.5" strokeLinecap="round" opacity={0.3 + brightnessRatio * 0.7}>
                        <line x1="540" y1={120 - (18 + brightnessRatio * 20)} x2="540" y2={120 - (28 + brightnessRatio * 28)} />
                        <line x1="540" y1={120 + (18 + brightnessRatio * 20)} x2="540" y2={120 + (28 + brightnessRatio * 28)} />
                        <line x1={540 - (18 + brightnessRatio * 20)} y1="120" x2={540 - (28 + brightnessRatio * 28)} y2="120" />
                        <line x1={540 + (18 + brightnessRatio * 20)} y1="120" x2={540 + (28 + brightnessRatio * 28)} y2="120" />
                        <line x1={540 - (14 + brightnessRatio * 14)} y1={120 - (14 + brightnessRatio * 14)} x2={540 - (21 + brightnessRatio * 21)} y2={120 - (21 + brightnessRatio * 21)} />
                        <line x1={540 + (14 + brightnessRatio * 14)} y1={120 - (14 + brightnessRatio * 14)} x2={540 + (21 + brightnessRatio * 21)} y2={120 - (21 + brightnessRatio * 21)} />
                      </g>
                    )}
                  </g>
                )}

                {/* LED Body Triangle */}
                <polygon
                  points="525,105 555,120 525,135"
                  fill={isBlown ? '#64748b' : isSwitchClosed && currentMilliAmp >= 0.5 ? selectedLed.hex : '#0f172a'}
                  stroke={isBlown ? '#ef4444' : '#0f172a'}
                  strokeWidth="3"
                />
                <line x1="555" y1="105" x2="555" y2="135" stroke={isBlown ? '#ef4444' : '#0f172a'} strokeWidth="4" />

                {/* Blown Smoke Effect */}
                {isBlown && (
                  <g className="animate-bounce">
                    <text x="520" y="80" fontSize="24">💥🔥</text>
                    <text x="500" y="60" fill="#ef4444" fontSize="12" fontWeight="900">CHÁY LED!</text>
                  </g>
                )}

                <text x="480" y="165" fill="#0f172a" fontSize="12" fontWeight="900">
                  ĐÈN LED ({selectedLed.name.toUpperCase()})
                </text>
              </g>

              {/* Parallel Resistor in Preset 2 */}
              {circuitPreset === 'series_parallel' && (
                <g>
                  <line x1="300" y1="40" x2="300" y2="100" stroke="#2563eb" strokeWidth="3" />
                  <line x1="430" y1="40" x2="430" y2="100" stroke="#2563eb" strokeWidth="3" />
                  <line x1="300" y1="100" x2="330" y2="100" stroke="#2563eb" strokeWidth="3" />
                  <line x1="400" y1="100" x2="430" y2="100" stroke="#2563eb" strokeWidth="3" />
                  <rect x="330" y="88" width="70" height="24" rx="4" fill="#0f172a" stroke="#0f172a" strokeWidth="2" />
                  <text x="335" y="104" fill="#ffffff" fontSize="10" fontWeight="900">R2 = {resistance}Ω</text>
                  <text x="325" y="128" fill="#2563eb" fontSize="11" fontWeight="900">SONG SONG</text>
                </g>
              )}
            </svg>
          </div>

          {/* Bottom Live Measurement Readout */}
          <div className="bg-slate-900 border-4 border-slate-900 rounded-2xl p-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
            <div className="flex items-center space-x-3 border-r border-slate-800 pr-2">
              <div className="p-2 bg-yellow-400 text-slate-900 rounded-xl font-black">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-black uppercase text-slate-400">Điện áp Nguồn (U)</div>
                <div className="text-xl font-black text-white">{voltage} V</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 border-r border-slate-800 pr-2">
              <div className="p-2 bg-blue-600 text-white rounded-xl font-black">
                <Gauge className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-black uppercase text-slate-400">Điện trở Tương đương</div>
                <div className="text-xl font-black text-white">{effectiveResistance.toFixed(0)} Ω</div>
              </div>
            </div>

            <div className="flex items-center space-x-3 border-r border-slate-800 pr-2">
              <div className="p-2 bg-emerald-500 text-slate-900 rounded-xl font-black">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-black uppercase text-slate-400">Dòng Điện (I)</div>
                <div className={`text-xl font-black ${isBlown ? 'text-red-400' : 'text-emerald-400'}`}>
                  {currentMilliAmp.toFixed(1)} mA
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-500 text-white rounded-xl font-black">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-black uppercase text-slate-400">Trạng Thái Đèn</div>
                <div className={`text-xs font-black uppercase ${ledStatus.color}`}>
                  {ledStatus.text}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Interactive Sliders & Parameter Controls (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Sliders Box */}
          <div className="bg-slate-900 text-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-5">
            <h3 className="text-lg font-black uppercase italic tracking-wider flex items-center space-x-2 border-b-2 border-slate-800 pb-3 text-yellow-400">
              <Zap className="w-5 h-5 text-yellow-400" />
              <span>ĐIỀU CHỈNH THÔNG SỐ</span>
            </h3>

            {/* 1. LED COLOR PICKER */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-black uppercase">
                <span className="text-slate-300 flex items-center space-x-1.5">
                  <Palette className="w-4 h-4 text-yellow-400" />
                  <span>Chọn Màu Đèn LED:</span>
                </span>
                <span className="text-yellow-400 font-black">{selectedLed.name}</span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {(Object.keys(LED_COLOR_MAP) as Array<keyof typeof LED_COLOR_MAP>).map((key) => {
                  const item = LED_COLOR_MAP[key];
                  const isSelected = ledColorKey === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setLedColorKey(key)}
                      title={`Đổi LED sang màu ${item.name}`}
                      className={`h-9 rounded-xl border-2 transition-all flex items-center justify-center ${
                        isSelected
                          ? 'border-white scale-110 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] ring-2 ring-yellow-400'
                          : 'border-slate-800 hover:scale-105 opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: item.hex }}
                    >
                      {isSelected && <div className="w-2.5 h-2.5 bg-slate-900 rounded-full" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. RESISTOR COLOR BANDS DISPLAY & CONTROL */}
            <div className="space-y-3 pt-3 border-t-2 border-slate-800">
              <div className="flex justify-between items-center text-xs font-black uppercase">
                <span className="text-slate-300 flex items-center space-x-1.5">
                  <Sliders className="w-4 h-4 text-blue-400" />
                  <span>Mã Màu Điện Trở R:</span>
                </span>
                <button
                  onClick={() => setShowBandSelector(!showBandSelector)}
                  className="text-[10px] bg-blue-600 hover:bg-blue-500 text-white px-2.5 py-1 rounded-lg font-black uppercase border border-slate-700"
                >
                  {showBandSelector ? 'Ẩn Vạch Màu' : 'Chỉnh Vạch Màu'}
                </button>
              </div>

              {/* 4 Bands Visual Preview Badge */}
              <div className="bg-slate-950 p-2.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-6 rounded-sm border border-slate-900" style={{ backgroundColor: resistorBands.b1.hex }} title={`Vạch 1: ${resistorBands.b1.color}`} />
                  <div className="w-3 h-6 rounded-sm border border-slate-900" style={{ backgroundColor: resistorBands.b2.hex }} title={`Vạch 2: ${resistorBands.b2.color}`} />
                  <div className="w-3 h-6 rounded-sm border border-slate-900" style={{ backgroundColor: resistorBands.b3.hex }} title={`Vạch 3: ${resistorBands.b3.color}`} />
                  <div className="w-3 h-6 rounded-sm border border-slate-900" style={{ backgroundColor: resistorBands.b4.hex }} title={`Vạch 4: ${resistorBands.b4.color}`} />
                </div>
                <div className="text-xs font-black text-blue-400">
                  {resistance} Ω ({formatOhmValue(resistance)})
                </div>
              </div>

              {/* Expandable Direct Color Band Selectors */}
              {showBandSelector && (
                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2 text-xs">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Vạch 1 (Số thứ nhất):</label>
                    <select
                      value={RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b1.color)}
                      onChange={(e) => handleBandChange(Number(e.target.value), RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b2.color), RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b3.color))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-bold text-xs"
                    >
                      {RESISTOR_COLOR_CODES.slice(1, 10).map((c, i) => (
                        <option key={i} value={i + 1}>Vạch 1: {c.color} ({c.value})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Vạch 2 (Số thứ hai):</label>
                    <select
                      value={RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b2.color)}
                      onChange={(e) => handleBandChange(RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b1.color), Number(e.target.value), RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b3.color))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-bold text-xs"
                    >
                      {RESISTOR_COLOR_CODES.slice(0, 10).map((c, i) => (
                        <option key={i} value={i}>Vạch 2: {c.color} ({c.value})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Vạch 3 (Hệ số nhân):</label>
                    <select
                      value={RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b3.color)}
                      onChange={(e) => handleBandChange(RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b1.color), RESISTOR_COLOR_CODES.findIndex(c => c.color === resistorBands.b2.color), Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-white font-bold text-xs"
                    >
                      {RESISTOR_COLOR_CODES.slice(0, 7).map((c, i) => (
                        <option key={i} value={i}>Vạch 3: {c.color} (×{c.multiplier.toLocaleString('vi-VN')})</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Voltage Control Slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-black uppercase">
                <span className="text-slate-300">Điện áp nguồn (VCC)</span>
                <span className="text-yellow-400 font-black">{voltage} VOLT</span>
              </div>
              <input
                type="range"
                min="1"
                max="24"
                step="0.5"
                value={voltage}
                onChange={(e) => setVoltage(parseFloat(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-400 border border-slate-700"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>1V (PIN TIỂU)</span>
                <span>9V (PIN VUÔNG)</span>
                <span>24V (CÔNG NGHIỆP)</span>
              </div>
            </div>

            {/* Resistance Control Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-black uppercase">
                <span className="text-slate-300">Điện trở hạn dòng (R)</span>
                <span className="text-blue-400 font-black">{resistance} ÔM (Ω)</span>
              </div>
              <input
                type="range"
                min="10"
                max="2000"
                step="10"
                value={resistance}
                onChange={(e) => setResistance(parseInt(e.target.value))}
                className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500 border border-slate-700"
              />
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>10 Ω (NGUY HIỂM)</span>
                <span>330 Ω (CHUẨN LED)</span>
                <span>2.000 Ω (2kΩ)</span>
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[10, 100, 220, 330, 470, 1000, 2000].map((val) => (
                  <button
                    key={val}
                    onClick={() => setResistance(val)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-black transition ${
                      resistance === val
                        ? 'bg-blue-600 text-white border border-white'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {val >= 1000 ? `${val / 1000}kΩ` : `${val}Ω`}
                  </button>
                ))}
              </div>
            </div>

            {/* Switch Toggle */}
            <div className="pt-3 border-t-2 border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-xs font-black uppercase text-white">Khóa K (Công Tắc)</div>
                <div className="text-[11px] font-semibold text-slate-400">Đóng mạch để dòng điện chạy</div>
              </div>
              <button
                onClick={() => setIsSwitchClosed(!isSwitchClosed)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-900 transition-all ${
                  isSwitchClosed
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                {isSwitchClosed ? 'ĐÓNG (ON)' : 'MỞ (OFF)'}
              </button>
            </div>
          </div>

          {/* Pedagogical Observations & Formula Card */}
          <div className="bg-white text-slate-900 border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-4">
            <h3 className="text-base font-black uppercase italic flex items-center space-x-2 text-slate-900">
              <Info className="w-5 h-5 text-blue-600" />
              <span>GHI NHỚ ĐỊNH LUẬT ÔM</span>
            </h3>

            <div className="bg-slate-100 p-4 rounded-2xl border-2 border-slate-900 text-xs space-y-2 text-slate-900 font-medium">
              <div className="font-black uppercase text-blue-600">Công thức tính Định luật Ôm:</div>
              <div className="text-center bg-yellow-400 text-slate-900 p-2.5 rounded-xl border-2 border-slate-900 font-black text-base">
                I = U / R &nbsp; ⇔ &nbsp; U = I × R
              </div>
              <p className="leading-relaxed text-slate-700 font-semibold">
                • Khi <strong>Điện trở R tăng</strong> ➔ <strong>Dòng điện I giảm</strong> ➔ LED sáng yếu hơn.<br />
                • Khi <strong>Điện áp U tăng</strong> ➔ <strong>Dòng điện I tăng</strong> ➔ Cần tăng R để không cháy LED.
              </p>
            </div>

            {/* Overload Warning Box */}
            {isOverloaded && (
              <div className="bg-red-500 text-white p-4 rounded-2xl border-2 border-slate-900 text-xs flex items-start space-x-3 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                <AlertTriangle className="w-6 h-6 text-yellow-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-black uppercase text-yellow-300 text-sm">Cảnh Báo An Toàn Điện!</div>
                  <p className="text-xs font-semibold mt-1 leading-relaxed">
                    Dòng điện quá 30mA sẽ làm cháy mối nối P-N của LED. Hãy kéo tăng điện trở R để hạ dòng điện xuống an toàn.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Component Details Modal */}
      {selectedComponent && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-white text-slate-900 border-4 border-slate-900 rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
            <div className="flex justify-between items-start border-b-2 border-slate-900 pb-3">
              <h3 className="text-xl font-black uppercase text-blue-600">{selectedComponent.nameVi}</h3>
              <button
                onClick={() => setSelectedComponent(null)}
                className="text-slate-900 font-black bg-yellow-400 hover:bg-yellow-300 border-2 border-slate-900 px-3 py-1 rounded-xl text-xs uppercase"
              >
                ✕ ĐÓNG
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-800 font-semibold">
              <div>
                <span className="font-black uppercase text-slate-900">Ký hiệu mạch:</span> {selectedComponent.symbol} | <span className="font-black uppercase text-slate-900">Đơn vị:</span> {selectedComponent.unit}
              </div>
              <p><strong>Mô tả:</strong> {selectedComponent.description}</p>
              <p><strong>Chức năng:</strong> {selectedComponent.functionality}</p>
              <p><strong>Ứng dụng thực tế:</strong> {selectedComponent.realWorldApp}</p>
              {selectedComponent.formula && (
                <div className="bg-yellow-400 text-slate-900 p-3 rounded-xl border-2 border-slate-900 font-black text-sm">
                  Công thức: {selectedComponent.formula}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
