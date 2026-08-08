import React, { useState, useEffect } from 'react';
import { Award, Trophy, Medal, Search, Download, Filter, RefreshCw, UserCheck, CheckCircle, Sparkles } from 'lucide-react';
import { LeaderboardItem } from '../types';

export const LeaderboardSection: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('all');

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leaderboard');
      const data = await res.json();
      if (data.success && Array.isArray(data.leaderboard)) {
        setLeaderboard(data.leaderboard);
      }
    } catch (err) {
      console.error('Failed to load leaderboard from server:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  // Filtered leaderboard
  const filteredList = leaderboard.filter(item => {
    const matchesName = item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        item.studentClass.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClassFilter === 'all' || item.studentClass.toUpperCase().includes(selectedClassFilter.toUpperCase());
    return matchesName && matchesClass;
  });

  // Unique classes list for filter dropdown
  const uniqueClasses = Array.from(new Set(leaderboard.map(i => i.studentClass))).filter(Boolean);

  // Export CSV for Teacher
  const handleExportCSV = () => {
    if (leaderboard.length === 0) return;

    const headers = ["STT", "Họ tên học sinh", "Lớp", "Điểm số", "Bài thi / Chủ đề", "Thời gian làm bài", "Huy hiệu", "Ngày làm"];
    const rows = leaderboard.map((item, idx) => [
      idx + 1,
      `"${item.studentName}"`,
      `"${item.studentClass}"`,
      item.score,
      `"${item.topic}"`,
      `"${Math.floor(item.timeSpentSec / 60)} phút ${item.timeSpentSec % 60}s"`,
      `"${item.badges ? item.badges.join(", ") : ""}"`,
      `"${item.date}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Bang_Xep_Hang_Cong_Nghe_${new Date().toLocaleDateString('vi-VN').replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6 text-slate-900">
      {/* Header */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="mb-2">
            <span className="inline-block px-3 py-1 bg-yellow-400 text-slate-900 font-black text-xs uppercase border-2 border-slate-900">
              TOP HỌC SINH CÔNG NGHỆ 4.0
            </span>
          </div>
          <h1 className="text-3xl font-black uppercase italic leading-none text-slate-900">
            BẢNG XẾP HẠNG & KẾT QUẢ HỌC TẬP
          </h1>
          <p className="text-sm font-semibold text-slate-600 mt-2">
            Lưu trữ thành tích thực hành & trắc nghiệm mô phỏng điện tử trực tuyến.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={fetchLeaderboard}
            className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl border-2 border-slate-900 transition"
            title="Làm mới danh sách"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handleExportCSV}
            className="flex items-center space-x-2 bg-yellow-400 hover:bg-yellow-300 text-slate-900 px-4 py-3 rounded-xl text-xs font-black uppercase border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] transition"
          >
            <Download className="w-4 h-4" />
            <span>XUẤT FILE EXCEL / CSV</span>
          </button>
        </div>
      </div>

      {/* Top 3 Podium Highlights */}
      {!loading && leaderboard.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Rank 2 (Silver) */}
          <div className="bg-white border-4 border-slate-900 rounded-3xl p-5 text-center relative order-2 md:order-1 flex flex-col items-center justify-center space-y-2 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <div className="w-12 h-12 rounded-2xl bg-slate-200 border-2 border-slate-900 text-slate-900 font-black flex items-center justify-center text-lg">
              🥈 2
            </div>
            <div className="font-black text-slate-900 text-base uppercase">{leaderboard[1].studentName}</div>
            <div className="text-xs font-bold text-blue-600 uppercase">LỚP {leaderboard[1].studentClass}</div>
            <div className="text-2xl font-black text-slate-900">{leaderboard[1].score} ĐIỂM</div>
          </div>

          {/* Rank 1 (Gold) */}
          <div className="bg-yellow-400 border-4 border-slate-900 rounded-3xl p-6 text-center relative order-1 md:order-2 flex flex-col items-center justify-center space-y-2 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 border-2 border-slate-900 text-yellow-400 font-black flex items-center justify-center text-2xl shadow-xl animate-bounce">
              👑 1
            </div>
            <div className="font-black text-slate-900 text-xl uppercase italic">{leaderboard[0].studentName}</div>
            <div className="text-xs font-black uppercase text-slate-900">LỚP {leaderboard[0].studentClass}</div>
            <div className="text-3xl font-black text-slate-900">{leaderboard[0].score} ĐIỂM</div>
            <span className="text-xs bg-slate-900 text-yellow-400 px-3 py-1 rounded-xl font-black uppercase border-2 border-slate-900">
              QUÁN QUÂN CÔNG NGHỆ
            </span>
          </div>

          {/* Rank 3 (Bronze) */}
          <div className="bg-amber-100 border-4 border-slate-900 rounded-3xl p-5 text-center relative order-3 flex flex-col items-center justify-center space-y-2 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <div className="w-12 h-12 rounded-2xl bg-amber-300 border-2 border-slate-900 text-slate-900 font-black flex items-center justify-center text-lg">
              🥉 3
            </div>
            <div className="font-black text-slate-900 text-base uppercase">{leaderboard[2].studentName}</div>
            <div className="text-xs font-bold text-blue-600 uppercase">LỚP {leaderboard[2].studentClass}</div>
            <div className="text-2xl font-black text-slate-900">{leaderboard[2].score} ĐIỂM</div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl p-4 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-3.5 text-slate-500" />
          <input
            type="text"
            placeholder="Tìm tên học sinh..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100 border-2 border-slate-900 rounded-xl pl-9 pr-4 py-2.5 text-xs font-bold text-slate-900 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-900" />
          <select
            value={selectedClassFilter}
            onChange={(e) => setSelectedClassFilter(e.target.value)}
            className="bg-slate-100 border-2 border-slate-900 rounded-xl px-3 py-2.5 text-xs font-black uppercase text-slate-900 focus:outline-none"
          >
            <option value="all">TẤT CẢ CÁC LỚP</option>
            {uniqueClasses.map((cls, idx) => (
              <option key={idx} value={cls}>LỚP {cls}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white border-4 border-slate-900 rounded-3xl shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 border-b-4 border-slate-900 text-yellow-400 uppercase font-black tracking-wider">
                <th className="p-4 text-center w-16">Hạng</th>
                <th className="p-4">Họ và Tên Học Sinh</th>
                <th className="p-4">Lớp</th>
                <th className="p-4">Điểm Số</th>
                <th className="p-4">Chủ Đề / Bài Thi</th>
                <th className="p-4">Thời Gian</th>
                <th className="p-4">Huy Hiệu</th>
                <th className="p-4 text-right">Ngày Thi</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center font-bold text-slate-500">
                    Đang tải dữ liệu bảng xếp hạng...
                  </td>
                </tr>
              ) : filteredList.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center font-bold text-slate-500">
                    Chưa có kết quả thi nào khớp với bộ lọc.
                  </td>
                </tr>
              ) : (
                filteredList.map((item, index) => {
                  let rankBadge = `${index + 1}`;
                  if (index === 0) rankBadge = '🥇 1';
                  if (index === 1) rankBadge = '🥈 2';
                  if (index === 2) rankBadge = '🥉 3';

                  return (
                    <tr key={item.id || index} className="hover:bg-slate-50 transition font-bold">
                      <td className="p-4 text-center font-black text-slate-900 text-sm">
                        {rankBadge}
                      </td>
                      <td className="p-4 font-black text-slate-900 uppercase">
                        {item.studentName}
                      </td>
                      <td className="p-4 text-slate-900">
                        <span className="bg-yellow-400 text-slate-900 font-black px-2.5 py-1 rounded-lg border-2 border-slate-900 text-[11px] uppercase">
                          LỚP {item.studentClass}
                        </span>
                      </td>
                      <td className="p-4 font-black text-blue-600 text-sm">
                        {item.score} ĐIỂM
                      </td>
                      <td className="p-4 text-slate-700 max-w-xs truncate font-bold">
                        {item.topic}
                      </td>
                      <td className="p-4 text-slate-600 font-bold">
                        {Math.floor(item.timeSpentSec / 60)}m {item.timeSpentSec % 60}s
                      </td>
                      <td className="p-4">
                        <div className="flex flex-wrap gap-1">
                          {item.badges && item.badges.length > 0 ? (
                            item.badges.map((b, bIdx) => (
                              <span key={bIdx} className="bg-slate-900 text-white font-black px-2 py-0.5 rounded-lg text-[10px] uppercase border border-slate-900">
                                {b}
                              </span>
                            ))
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-right text-slate-500 font-bold">
                        {item.date}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
