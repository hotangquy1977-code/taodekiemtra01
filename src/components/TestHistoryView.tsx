import React, { useState, useEffect } from 'react';
import { TestResult, StudentProfile } from '../types';
import { ReportCard } from './ReportCard';
import { exportTestHistoryToExcel } from '../utils/excelExport';
import {
  FileText,
  Clock,
  Award,
  Trash2,
  BookOpen,
  User,
  Sparkles,
  ChevronRight,
  ArrowLeft,
  GraduationCap,
  Download,
  FileSpreadsheet
} from 'lucide-react';

interface TestHistoryViewProps {
  studentProfile: StudentProfile | null;
  onStartNewTest: () => void;
}

export const TestHistoryView: React.FC<TestHistoryViewProps> = ({
  studentProfile,
  onStartNewTest,
}) => {
  const [history, setHistory] = useState<TestResult[]>([]);
  const [selectedResult, setSelectedResult] = useState<TestResult | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('GIA_SU_TIENG_ANH_10_TEST_HISTORY');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleClearHistory = () => {
    if (window.confirm('Em có chắc chắn muốn xóa tất cả lịch sử phiếu điểm không?')) {
      try {
        localStorage.removeItem('GIA_SU_TIENG_ANH_10_TEST_HISTORY');
      } catch (e) {
        console.error('LocalStorage access blocked:', e);
      }
      setHistory([]);
      setSelectedResult(null);
    }
  };

  if (selectedResult) {
    return (
      <div className="space-y-6 animate-fadeIn max-w-4xl mx-auto">
        <button
          onClick={() => setSelectedResult(null)}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" /> Quay Lại Danh Sách Lịch Sử
        </button>

        <ReportCard
          result={selectedResult}
          onRetake={onStartNewTest}
          showRetakeBtn={true}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-amber-500/30">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-2 text-center sm:text-left">
            <span className="bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
              Lịch Sử Luyện Tập
            </span>
            <h2 className="text-2xl font-black text-white">
              HỒ SƠ KẾT QUẢ & NHẬN XÉT TỪ GIÁO VIÊN DƯƠNG ĐOÀN
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
              Tự động lưu trữ tất cả bài làm của học sinh trên ứng dụng. Thầy cô và học sinh có thể tải xuống file Excel báo cáo chi tiết bất kỳ lúc nào!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 shrink-0">
            {history.length > 0 && (
              <button
                onClick={() => exportTestHistoryToExcel(history)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-5 py-3 rounded-2xl text-xs shadow-lg transition-all flex items-center gap-2 border border-emerald-400"
                title="Tải toàn bộ lịch sử bài làm dưới dạng file Excel chuẩn UTF-8"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-200" /> Xuất File Excel ({history.length})
              </button>
            )}

            <button
              onClick={onStartNewTest}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-6 py-3 rounded-2xl text-xs shadow-lg transition-all flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" /> Làm Bài Kiểm Tra Mới
            </button>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 pb-4">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-500" />
            Danh Sách Phiếu Kết Quả Học Tập ({history.length} Lần Thi)
          </h3>

          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <>
                <button
                  onClick={() => exportTestHistoryToExcel(history)}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold px-3.5 py-1.5 rounded-xl text-xs border border-emerald-300 transition-colors flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Tải Excel Tất Cả
                </button>
                <button
                  onClick={handleClearHistory}
                  className="text-xs text-rose-600 hover:text-rose-700 font-bold flex items-center gap-1 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Xóa lịch sử
                </button>
              </>
            )}
          </div>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-12 space-y-3 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-2xl font-black">
              📜
            </div>
            <p className="text-sm font-bold text-slate-700">Chưa có phiếu kết quả nào được lưu!</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Hãy bấm nút bên dưới để bắt đầu làm bài kiểm tra trắc nghiệm 3 mức độ nhận thức đầu tiên.
            </p>
            <button
              onClick={onStartNewTest}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs shadow-md transition-all inline-flex items-center gap-2 mt-2"
            >
              <Sparkles className="w-4 h-4" /> Bắt Đầu Làm Bài Ngay
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedResult(item)}
                className="p-5 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-amber-50/50 hover:border-amber-300 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-slate-900 text-amber-400 font-bold text-[10px] px-2.5 py-0.5 rounded-full">
                      {item.unitName}
                    </span>
                    <span className="text-xs font-black text-slate-900">
                      Học sinh: {item.studentName} ({item.className})
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 italic line-clamp-1 mt-1">
                    "{item.teacherComments.summary}"
                  </p>

                  <p className="text-[10px] text-slate-400 flex items-center gap-1 pt-1">
                    <Clock className="w-3 h-3 text-amber-500" />
                    <span>Nộp bài lúc: {item.completedAt}</span>
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-200">
                  <div className="text-right">
                    <p className="text-xl font-black text-amber-600">
                      {item.correctAnswers}/{item.totalQuestions} câu
                    </p>
                    <p className="text-[11px] font-bold text-slate-700 bg-amber-100 px-2.5 py-0.5 rounded-full inline-block border border-amber-300">
                      {item.gradeLabel}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      exportTestHistoryToExcel([item], `Phieu_Diem_${item.studentName.replace(/\s+/g, '_')}_${item.id}.csv`);
                    }}
                    className="p-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-xl transition-colors border border-emerald-300"
                    title="Tải riêng kết quả bài làm này về file Excel"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                  </button>

                  <div className="w-9 h-9 rounded-full bg-slate-900 text-amber-400 font-black flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
