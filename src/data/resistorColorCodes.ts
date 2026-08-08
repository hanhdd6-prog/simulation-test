import { ResistorColorBand } from '../types';

export const RESISTOR_COLOR_CODES: ResistorColorBand[] = [
  { color: 'Đen (Black)', hex: '#000000', value: 0, multiplier: 1, textWhite: true },
  { color: 'Nâu (Brown)', hex: '#8B4513', value: 1, multiplier: 10, tolerance: '±1%', textWhite: true },
  { color: 'Đỏ (Red)', hex: '#DC2626', value: 2, multiplier: 100, tolerance: '±2%', textWhite: true },
  { color: 'Cam (Orange)', hex: '#EA580C', value: 3, multiplier: 1000, textWhite: true },
  { color: 'Vàng (Yellow)', hex: '#CA8A04', value: 4, multiplier: 10000, textWhite: false },
  { color: 'Lục / Xanh Lá (Green)', hex: '#16A34A', value: 5, multiplier: 100000, tolerance: '±0.5%', textWhite: true },
  { color: 'Lam / Xanh Dương (Blue)', hex: '#2563EB', value: 6, multiplier: 1000000, tolerance: '±0.25%', textWhite: true },
  { color: 'Tím (Violet)', hex: '#9333EA', value: 7, multiplier: 10000000, tolerance: '±0.1%', textWhite: true },
  { color: 'Xám (Gray)', hex: '#4B5563', value: 8, multiplier: 100000000, tolerance: '±0.05%', textWhite: true },
  { color: 'Trắng (White)', hex: '#F3F4F6', value: 9, multiplier: 1000000000, textWhite: false },
  { color: 'Kim Loại Nhũ Vàng (Gold)', hex: '#D97706', value: -1, multiplier: 0.1, tolerance: '±5%', textWhite: true },
  { color: 'Kim Loại Nhũ Bạc (Silver)', hex: '#9CA3AF', value: -2, multiplier: 0.01, tolerance: '±10%', textWhite: true }
];

export function calculate4BandResistor(band1Val: number, band2Val: number, band3Mult: number, band4Tol: string): { ohmValue: number; formattedText: string; toleranceText: string } {
  const digits = band1Val * 10 + band2Val;
  const ohmValue = digits * band3Mult;
  
  return {
    ohmValue,
    formattedText: formatOhmValue(ohmValue),
    toleranceText: band4Tol || '±20%'
  };
}

export function formatOhmValue(value: number): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toLocaleString('vi-VN')} MΩ`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toLocaleString('vi-VN')} kΩ`;
  }
  return `${value.toLocaleString('vi-VN')} Ω`;
}

export function getResistorColorBands(ohmValue: number): { b1: ResistorColorBand; b2: ResistorColorBand; b3: ResistorColorBand; b4: ResistorColorBand } {
  if (ohmValue <= 0) {
    return { b1: RESISTOR_COLOR_CODES[1], b2: RESISTOR_COLOR_CODES[0], b3: RESISTOR_COLOR_CODES[0], b4: RESISTOR_COLOR_CODES[10] };
  }

  let multExp = 0;
  let tempVal = ohmValue;

  while (tempVal >= 100) {
    tempVal /= 10;
    multExp++;
  }

  const rounded = Math.round(tempVal);
  const d1 = Math.floor(rounded / 10);
  const d2 = rounded % 10;

  const b1Idx = Math.max(1, Math.min(9, d1));
  const b2Idx = Math.max(0, Math.min(9, d2));
  const b3Idx = Math.max(0, Math.min(9, multExp));
  const b4Idx = 10; // Gold ±5%

  return {
    b1: RESISTOR_COLOR_CODES[b1Idx] || RESISTOR_COLOR_CODES[1],
    b2: RESISTOR_COLOR_CODES[b2Idx] || RESISTOR_COLOR_CODES[0],
    b3: RESISTOR_COLOR_CODES[b3Idx] || RESISTOR_COLOR_CODES[0],
    b4: RESISTOR_COLOR_CODES[b4Idx]
  };
}
