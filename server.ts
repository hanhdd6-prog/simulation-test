import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory / file-backed leaderboard & quiz results storage
const DATA_FILE = path.join(process.cwd(), "data_store.json");

interface LeaderboardEntry {
  id: string;
  studentName: string;
  studentClass: string;
  score: number;
  totalQuestions: number;
  topic: string;
  timeSpentSec: number;
  date: string;
  badges: string[];
}

function loadLeaderboard(): LeaderboardEntry[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const data = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading leaderboard file:", err);
  }
  return [
    {
      id: "1",
      studentName: "Nguyễn Văn An",
      studentClass: "9A1",
      score: 100,
      totalQuestions: 10,
      topic: "Mã màu điện trở & Linh kiện cơ bản",
      timeSpentSec: 145,
      date: new Date().toLocaleDateString("vi-VN"),
      badges: ["Thợ Điện Tinh Anh", "Điểm Trệt 10"]
    },
    {
      id: "2",
      studentName: "Trần Thị Mai",
      studentClass: "9A2",
      score: 90,
      totalQuestions: 10,
      topic: "Diode & Trần-zi-sto (Transistor)",
      timeSpentSec: 180,
      date: new Date().toLocaleDateString("vi-VN"),
      badges: ["Chuyên Gia Transistor"]
    },
    {
      id: "3",
      studentName: "Lê Hoàng Nam",
      studentClass: "9A1",
      score: 80,
      totalQuestions: 10,
      topic: "An Toàn Điện & Mạch Điện",
      timeSpentSec: 210,
      date: new Date().toLocaleDateString("vi-VN"),
      badges: ["An Toàn Là Trên Hết"]
    }
  ];
}

function saveLeaderboard(entries: LeaderboardEntry[]) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving leaderboard file:", err);
  }
}

// Global leaderboard state
let leaderboardEntries: LeaderboardEntry[] = loadLeaderboard();

// Get Gemini Client safely
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("Chưa cấu hình GEMINI_API_KEY trong Môi trường");
    }
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

// --- API ENDPOINTS ---

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Get Leaderboard
app.get("/api/leaderboard", (req, res) => {
  res.json({ success: true, leaderboard: leaderboardEntries });
});

// Submit Quiz Result to Leaderboard
app.post("/api/leaderboard", (req, res) => {
  try {
    const { studentName, studentClass, score, totalQuestions, topic, timeSpentSec, badges } = req.body;
    
    if (!studentName || score === undefined) {
      return res.status(400).json({ success: false, message: "Thiếu thông tin học sinh hoặc điểm số" });
    }

    const newEntry: LeaderboardEntry = {
      id: Date.now().toString(),
      studentName: String(studentName).trim(),
      studentClass: String(studentClass || "Tự do").trim(),
      score: Number(score),
      totalQuestions: Number(totalQuestions || 10),
      topic: String(topic || "Trắc nghiệm tổng hợp"),
      timeSpentSec: Number(timeSpentSec || 0),
      date: new Date().toLocaleDateString("vi-VN"),
      badges: Array.isArray(badges) ? badges : []
    };

    leaderboardEntries.unshift(newEntry);
    // Sort by score desc, then timeSpentSec asc
    leaderboardEntries.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.timeSpentSec - b.timeSpentSec;
    });

    // Keep top 100 entries
    if (leaderboardEntries.length > 100) {
      leaderboardEntries = leaderboardEntries.slice(0, 100);
    }

    saveLeaderboard(leaderboardEntries);

    res.json({ success: true, message: "Lưu kết quả thành công!", newEntry, leaderboard: leaderboardEntries });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message || "Lỗi lưu kết quả" });
  }
});

// AI Tutor - Giải thích nguyên lý linh kiện & mạch điện
app.post("/api/gemini/explain", async (req, res) => {
  try {
    const { componentName, question, circuitState } = req.body;
    const ai = getAIClient();

    const prompt = `Bạn là Trợ lý Giáo viên AI môn Công nghệ & Điện tử Việt Nam.
Hãy giải thích ngắn gọn, dễ hiểu, sinh động cho học sinh trung học về:
Linh kiện / Chủ đề: "${componentName || "Điện tử cơ bản"}"
Câu hỏi / Thắc mắc: "${question || "Hãy giải thích nguyên lý hoạt động và ứng dụng thực tế."}"
State mạch điện hiện tại (nếu có): ${JSON.stringify(circuitState || {})}

Yêu cầu trả lời:
1. Giải thích nguyên lý cốt lõi bằng văn phong sư phạm thân thiện, vui vẻ.
2. Nêu 1-2 ứng dụng thực tế gần gũi (VD: trong tivi, quạt máy, đèn LED bàn học).
3. Đưa ra 1 mẹo hoặc câu đố ngắn giúp học sinh ghi nhớ.
Sử dụng định dạng Markdown sạch sẽ.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({ success: true, answer: response.text });
  } catch (err: any) {
    console.error("Gemini Explain Error:", err);
    res.status(500).json({
      success: false,
      message: err.message || "Không thể kết nối AI trợ giảng lúc này. Vui lòng kiểm tra GEMINI_API_KEY.",
    });
  }
});

// AI Quiz Generator - Tạo câu hỏi trắc nghiệm tự động
app.post("/api/gemini/generate-quiz", async (req, res) => {
  try {
    const { grade, topic, count = 5 } = req.body;
    const ai = getAIClient();

    const prompt = `Hãy tạo danh sách ${count} câu hỏi trắc nghiệm môn Công nghệ Điện tử lớp ${grade || 9}, chủ đề: "${topic || "Linh kiện điện tử cơ bản"}".
Định dạng đầu ra BẮT BUỘC là 1 mảng JSON chứa các object có cấu trúc sau:
[
  {
    "id": "q1",
    "question": "Nội dung câu hỏi...",
    "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],
    "correctIndex": 0,
    "explanation": "Giải thích ngắn gọn lý do đáp án A đúng..."
  }
]
Không bao gồm bất kỳ văn bản nào khác ngoài JSON hợp lệ.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const text = response.text || "";
    // Clean codeblock markers if any
    const cleanJson = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const quizData = JSON.parse(cleanJson);

    res.json({ success: true, quiz: quizData });
  } catch (err: any) {
    console.error("Gemini Quiz Gen Error:", err);
    res.status(500).json({
      success: false,
      message: "Không thể tự động tạo câu hỏi từ Gemini AI.",
    });
  }
});

// Serve Vite dev or production static build
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
