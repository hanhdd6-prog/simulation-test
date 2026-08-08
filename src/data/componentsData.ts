import { ElectronicComponentInfo } from '../types';

export const ELECTRONIC_COMPONENTS: ElectronicComponentInfo[] = [
  {
    id: 'resistor',
    nameVi: 'Điện trở (Resistor)',
    symbol: 'R',
    unit: 'Ôm (Ω)',
    description: 'Linh kiện dùng để cản trở dòng điện trong mạch, hạ điện áp và phân chia điện áp.',
    functionality: 'Khống chế dòng điện qua linh kiện khác (như LED, Transistor), tránh quá tải bốc khói hoặc hỏng mạch.',
    realWorldApp: 'Có trong hầu hết thiết bị điện tử: sạc điện thoại, amply, tivi, mạch hạ áp.',
    colorCodeSupport: true,
    formula: 'U = I × R (Định luật Ôm)',
    schematicSvg: '<rect x="10" y="20" width="60" height="20" fill="none" stroke="currentColor" stroke-width="2"/>'
  },
  {
    id: 'capacitor',
    nameVi: 'Tụ điện (Capacitor)',
    symbol: 'C',
    unit: 'Farad (F, µF, nF, pF)',
    description: 'Linh kiện dùng để tích tụ và phóng điện năng, ngăn dòng điện một chiều (DC) và cho dòng xoay chiều (AC) đi qua.',
    functionality: 'Lọc nguồn phẳng điện áp, tạo mạch tạo dao động, lọc nhiễu tín hiệu tần số cao.',
    realWorldApp: 'Tụ lọc trong quạt máy, bo mạch nguồn tivi, mạch tạo xung chớp nháy.',
    formula: 'Q = C × U | W = ½ C U²',
    schematicSvg: '<line x1="25" y1="10" x2="25" y2="50" stroke="currentColor" stroke-width="3"/><line x1="45" y1="10" x2="45" y2="50" stroke="currentColor" stroke-width="3"/>'
  },
  {
    id: 'inductor',
    nameVi: 'Cuộn cảm (Inductor)',
    symbol: 'L',
    unit: 'Henry (H, mH, µH)',
    description: 'Cuộn dây dẫn tạo từ trường khi có dòng điện chạy qua. Dùng để chặn dòng điện biến thiên tần số cao.',
    functionality: 'Tích lũy năng lượng từ trường, lọc nhiễu dải tần, phối hợp trở kháng.',
    realWorldApp: 'Bếp từ, nguồn xung máy tính, bộ biến áp, quạt điện.',
    formula: 'e = -L (ΔI / Δt)',
    schematicSvg: '<path d="M10 30 Q20 10 30 30 Q40 10 50 30 Q60 10 70 30" fill="none" stroke="currentColor" stroke-width="2"/>'
  },
  {
    id: 'diode',
    nameVi: 'Diode bán dẫn (Diode)',
    symbol: 'D',
    unit: 'Volt (V), Ampe (A)',
    description: 'Linh kiện bán dẫn cấu tạo từ 1 tiếp giáp P-N, chỉ cho dòng điện đi theo 1 chiều từ Anode (A) sang Cathode (K).',
    functionality: 'Chỉnh lưu dòng xoay chiều (AC) thành một chiều (DC), bảo vệ ngược cực nguồn.',
    realWorldApp: 'Cầu Diode chỉnh lưu trong adapter sạc, mạch bảo vệ rơ-le.',
    formula: 'I = Iₛ (e^(V/Vₜ) - 1)',
    schematicSvg: '<polygon points="20,15 50,30 20,45" fill="currentColor"/><line x1="50" y1="15" x2="50" y2="45" stroke="currentColor" stroke-width="3"/>'
  },
  {
    id: 'led',
    nameVi: 'Đèn LED (Light Emitting Diode)',
    symbol: 'LED',
    unit: 'mI (mA), Volt (V)',
    description: 'Diode phát quang biến đổi điện năng trực tiếp thành quang năng khi có dòng điện thuận chạy qua.',
    functionality: 'Hiển thị trạng thái mạch, phát sáng tiết kiệm năng lượng, truyền tín hiệu quang.',
    realWorldApp: 'Đèn chiếu sáng gia đình, màn hình LED, đèn báo trạng thái thiết bị.',
    formula: 'R_lim = (U_nguồn - U_led) / I_led',
    schematicSvg: '<polygon points="20,15 50,30 20,45" fill="currentColor"/><line x1="50" y1="15" x2="50" y2="45" stroke="currentColor" stroke-width="3"/><path d="M40 10 L50 2 M48 15 L58 7" stroke="currentColor" stroke-width="2"/>'
  },
  {
    id: 'transistor',
    nameVi: 'Trần-zi-sto (Transistor NPN/PNP)',
    symbol: 'Q / T',
    unit: 'Hệ số khuếch đại β (hFE)',
    description: 'Linh kiện bán dẫn gồm 3 lớp P-N-P hoặc N-P-N với 3 cực B (Base), C (Collector), E (Emitter).',
    functionality: 'Đóng vai trò như một khóa điện tử (Switching) hoặc bộ khuếch đại tín hiệu điện.',
    realWorldApp: 'Bộ vi xử lý CPU, mạch khuếch đại loa âm thanh, mạch điều khiển động cơ.',
    formula: 'I_E = I_B + I_C | I_C = β × I_B',
    schematicSvg: '<line x1="25" y1="15" x2="25" y2="45" stroke="currentColor" stroke-width="3"/><line x1="25" y1="20" x2="45" y2="10" stroke="currentColor" stroke-width="2"/><line x1="25" y1="40" x2="45" y2="50" stroke="currentColor" stroke-width="2"/>'
  },
  {
    id: 'switch',
    nameVi: 'Công tắc / Khóa K (Switch)',
    symbol: 'SW / K',
    unit: 'Trạng thái (Đóng / Mở)',
    description: 'Linh kiện cơ khí đóng cắt dòng điện trong mạch thủ công hoặc tự động.',
    functionality: 'Cho phép hoặc ngắt dòng điện chạy qua một nhánh hay toàn bộ mạch.',
    realWorldApp: 'Công tắc đèn, nút bấm bật nguồn tivi, rơ-le ngắt điện tự động.',
    schematicSvg: '<circle cx="15" cy="30" r="4"/><circle cx="55" cy="30" r="4"/><line x1="15" y1="26" x2="50" y2="10" stroke="currentColor" stroke-width="2"/>'
  },
  {
    id: 'battery',
    nameVi: 'Nguồn điện DC (Pin / Acquy)',
    symbol: 'VCC / BAT',
    unit: 'Volt (V)',
    description: 'Nguồn cung cấp điện áp một chiều cố định cho mạch hoạt động.',
    functionality: 'Tạo hiệu điện thế đẩy các electron chuyển động tạo thành dòng điện.',
    realWorldApp: 'Pin 9V, Pin tiểu 1.5V AA, Acquy xe máy 12V.',
    formula: 'U = E - I × r',
    schematicSvg: '<line x1="25" y1="10" x2="25" y2="50" stroke="currentColor" stroke-width="4"/><line x1="45" y1="20" x2="45" y2="40" stroke="currentColor" stroke-width="2"/>'
  }
];
