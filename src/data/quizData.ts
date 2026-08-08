import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    grade: 9,
    topic: 'Mã màu điện trở & Linh kiện cơ bản',
    question: 'Điện trở có các vòng màu lần lượt là: Nâu, Đen, Đỏ, Nhũ Vàng có trị số điện trở bằng bao nhiêu?',
    options: ['100 Ω ± 5%', '1.000 Ω (1 kΩ) ± 5%', '10.000 Ω (10 kΩ) ± 5%', '200 Ω ± 10%'],
    correctIndex: 1,
    explanation: 'Vòng 1 (Nâu) = 1, Vòng 2 (Đen) = 0. Vòng 3 (Đỏ) = nhân 100 (10^2). Vòng 4 (Nhũ Vàng) = sai số ±5%. Vậy R = 10 × 100 = 1000 Ω = 1 kΩ (±5%).'
  },
  {
    id: 'q2',
    grade: 9,
    topic: 'Mã màu điện trở & Linh kiện cơ bản',
    question: 'Công dụng chính của Điện trở (Resistor) trong mạch điện là gì?',
    options: [
      'Tích tụ năng lượng điện trường',
      'Cản trở dòng điện và phân chia điện áp',
      'Chỉnh lưu dòng điện xoay chiều thành một chiều',
      'Khuếch đại tín hiệu điện áp'
    ],
    correctIndex: 1,
    explanation: 'Điện trở dùng để hạn chế (cản trở) dòng điện chạy qua linh kiện và phân chia điện áp trong mạch điện.'
  },
  {
    id: 'q3',
    grade: 9,
    topic: 'Diode & Transistor',
    question: 'Linh kiện bán dẫn nào chỉ cho dòng điện chạy qua theo MỘT chiều duy nhất từ Anode (A) sang Cathode (K)?',
    options: ['Tụ điện (Capacitor)', 'Cuộn cảm (Inductor)', 'Diode bán dẫn', 'Trần-zi-sto (Transistor)'],
    correctIndex: 2,
    explanation: 'Diode có cấu tạo gồm 1 tiếp giáp P-N, chỉ cho dòng điện chạy qua theo chiều thuận từ A (Anode) sang K (Cathode).'
  },
  {
    id: 'q4',
    grade: 12,
    topic: 'Diode & Transistor',
    question: 'Linh kiện Transistor NPN có 3 cực lần lượt là B, C, E. Chữ B là viết tắt của cực nào?',
    options: ['Cực Phát (Emitter)', 'Cực Bazo / Cực Gốc (Base)', 'Cực Góp (Collector)', 'Cực Cổng (Gate)'],
    correctIndex: 1,
    explanation: 'Trong Transistor: B = Base (Cực gốc / cực điều khiển), C = Collector (Cực góp), E = Emitter (Cực phát).'
  },
  {
    id: 'q5',
    grade: 8,
    topic: 'An Toàn Điện & Mạch Điện',
    question: 'Khi sử dụng Đồng hồ Vạn năng (VOM) để đo ĐIỆN ÁP MỘT CHIỀU (DCV), ta cần chú ý điều gì?',
    options: [
      'Đo mắc nối tiếp đồng hồ vào mạch',
      'Mắc song song đồng hồ với đoạn mạch cần đo và đúng cực tính (+ với +, - với -)',
      'Không cần quan tâm đến cực tính',
      'Chuyển núm xoay sang thang đo Ôm (Ω)'
    ],
    correctIndex: 1,
    explanation: 'Khi đo điện áp DCV, vôn kế phải mắc SONG SONG với đoạn mạch cần đo và cắm que đỏ vào cực dương (+), que đen vào cực âm (-).'
  },
  {
    id: 'q6',
    grade: 9,
    topic: 'Mã màu điện trở & Linh kiện cơ bản',
    question: 'Tụ điện có trị số ghi là 104 J. Trị số điện dung của tụ điện này là bao nhiêu?',
    options: ['104 µF', '100.000 pF (100 nF = 0,1 µF)', '10.000 pF', '104 pF'],
    correctIndex: 1,
    explanation: 'Số 104 có nghĩa là 10 × 10^4 pF = 100.000 pF = 100 nF = 0,1 µF. Chữ J quy định sai số ±5%.'
  },
  {
    id: 'q7',
    grade: 12,
    topic: 'Mạch Điều Khiển Điện Tử',
    question: 'Để bảo vệ đèn LED không bị cháy do điện áp nguồn 9V quá cao, ta dùng linh kiện nào mắc nối tiếp với LED?',
    options: ['Tụ điện', 'Điện trở hạn dòng (Limiting Resistor)', 'Cuộn cảm', 'Công tắc'],
    correctIndex: 1,
    explanation: 'Đèn LED chỉ chịu được dòng nhỏ (~15-20mA, áp ~2V). Điện trở mắc nối tiếp sẽ gánh bớt điện áp thừa và sụt áp giúp LED sáng an toàn.'
  },
  {
    id: 'q8',
    grade: 8,
    topic: 'An Toàn Điện & Mạch Điện',
    question: 'Theo Định luật Ôm (Ohm\'s Law), mối liên hệ giữa Cường độ dòng điện (I), Điện áp (U) và Điện trở (R) là:',
    options: ['I = U / R', 'I = U × R', 'R = I / U', 'U = I / R'],
    correctIndex: 0,
    explanation: 'Định luật Ôm: Cường độ dòng điện chạy qua đoạn mạch tỉ lệ thuận với điện áp và tỉ lệ nghịch với điện trở: I = U / R.'
  },
  {
    id: 'q9',
    grade: 12,
    topic: 'Cổng Logic & Điện Tử Số',
    question: 'Cổng logic AND cho đầu ra bằng 1 (High) trong trường hợp nào?',
    options: [
      'Chỉ khi cả hai đầu vào đều bằng 1',
      'Khi có ít nhất một đầu vào bằng 1',
      'Khi cả hai đầu vào đều bằng 0',
      'Khi hai đầu vào trái ngược nhau'
    ],
    correctIndex: 0,
    explanation: 'Mạch logic AND (Cổng VÀ) cho đầu ra Y = 1 chỉ khi TẤT CẢ các đầu vào A và B đều ở mức cao (1).'
  },
  {
    id: 'q10',
    grade: 9,
    topic: 'Mã màu điện trở & Linh kiện cơ bản',
    question: 'Dòng điện một chiều (DC) chạy qua Cuộn Cảm lý tưởng sẽ thế nào?',
    options: [
      'Bị ngăn cản hoàn toàn',
      'Chạy qua bình thường vì cuộn cảm chỉ có điện trở dây dẫn rất nhỏ đối với dòng DC',
      'Làm cuộn cảm phát sáng',
      'Biến thành dòng điện xoay chiều'
    ],
    correctIndex: 1,
    explanation: 'Cuộn cảm chỉ cản trở dòng điện biến thiên (AC), đối với dòng một chiều DC không đổi (tần số f = 0) thì cảm kháng ZL = 2πfL = 0 Ω.'
  }
];
