import React, { useState } from 'react';
import { TestResult } from '../types';
import { CertificateCard } from './CertificateCard';
import { exportTestHistoryToExcel } from '../utils/excelExport';
import {
  Award,
  Sparkles,
  Printer,
  Copy,
  Check,
  FileCheck,
  GraduationCap,
  Calendar,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  User,
  Medal,
  ShieldCheck,
  FileText,
  FileSpreadsheet
} from 'lucide-react';

interface ReportCardProps {
  result: TestResult;
  onRetake?: () => void;
  showRetakeBtn?: boolean;
}

export const ReportCard: React.FC<ReportCardProps> = ({
  result,
  onRetake,
  showRetakeBtn = true,
}) => {
  const [copied, setCopied] = useState(false);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${remainderSecs < 10 ? '0' : ''}${remainderSecs}`;
  };

  const getGradeBadge = (percentage: number) => {
    if (percentage >= 90) {
      return {
        label: 'XUẤT SẮC (Grade A+)',
        bg: 'bg-amber-500 text-slate-950 border-amber-400',
        text: 'text-amber-600',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
        icon: '🏆',
      };
    } else if (percentage >= 80) {
      return {
        label: 'GIỎI (Grade A)',
        bg: 'bg-emerald-600 text-white border-emerald-500',
        text: 'text-emerald-600',
        badgeBg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
        icon: '🌟',
      };
    } else if (percentage >= 65) {
      return {
        label: 'KHÁ (Grade B)',
        bg: 'bg-blue-600 text-white border-blue-500',
        text: 'text-blue-600',
        badgeBg: 'bg-blue-100 text-blue-900 border-blue-300',
        icon: '🟢',
      };
    } else if (percentage >= 50) {
      return {
        label: 'TRUNG BÌNH (Grade C)',
        bg: 'bg-amber-600 text-white border-amber-500',
        text: 'text-amber-600',
        badgeBg: 'bg-amber-100 text-amber-900 border-amber-300',
        icon: '🟡',
      };
    } else {
      return {
        label: 'CẦN CỐ GẮNG (Grade D)',
        bg: 'bg-rose-600 text-white border-rose-500',
        text: 'text-rose-600',
        badgeBg: 'bg-rose-100 text-rose-900 border-rose-300',
        icon: '🔴',
      };
    }
  };

  const gradeInfo = getGradeBadge(result.scorePercentage);

  const handleCopyReport = () => {
    const textReport = `
=== PHIẾU KẾT QUẢ HỌC TẬP TIẾNG ANH 10 ===
Giáo viên bảo trợ: Dương Đoàn
-------------------------------------------
• Học sinh: ${result.studentName} (Lớp ${result.className})
• Bài kiểm tra: ${result.unitName}
• Điểm số: ${result.correctAnswers}/${result.totalQuestions} câu (${result.scorePercentage}%)
• Xếp loại: ${result.gradeLabel}
• Thời gian làm bài: ${formatTime(result.timeSpentSeconds)}
• Ngày thực hiện: ${result.completedAt}
-------------------------------------------
• Nhận xét thầy Dương Đoàn: ${result.teacherComments.summary}
===========================================
    `.trim();

    navigator.clipboard.writeText(textReport);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const getPercentageBar = (correct: number, total: number, colorClass: string) => {
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    return (
      <div className="w-full space-y-1">
        <div className="flex justify-between text-[11px] font-bold">
          <span>{correct}/{total} câu</span>
          <span>{pct}%</span>
        </div>
        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
          <div
            className={`h-full ${colorClass} transition-all duration-500`}
            style={{ width: `${pct}%` }}
          ></div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-amber-400 shadow-2xl p-6 sm:p-10 relative overflow-hidden print:p-6 print:border-none print:shadow-none print:rounded-none">
      {/* Decorative Stamp Background */}
      <div className="absolute -top-10 -right-10 opacity-5 pointer-events-none">
        <GraduationCap className="w-80 h-80 text-amber-900" />
      </div>

      {/* Official Academic Header */}
      <div className="border-b-2 border-amber-200 pb-6 text-center space-y-2">
        <div className="flex flex-col items-center">
          <p className="text-[11px] font-black uppercase tracking-widest text-slate-700">
            CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM
          </p>
          <p className="text-[10px] font-bold text-slate-600 tracking-wider">
            Độc lập - Tự do - Hạnh phúc
          </p>
          <div className="w-24 h-0.5 bg-slate-400 my-1"></div>
        </div>

        <div className="pt-2">
          <span className="bg-amber-500 text-slate-950 text-[11px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            HỆ THỐNG GIA SƯ TIẾNG ANH 10 - GLOBAL SUCCESS
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2 uppercase">
            PHIẾU ĐÁNH GIÁ KẾT QUẢ HỌC TẬP
          </h1>
          <p className="text-xs font-bold text-amber-800">
            Giáo viên hướng dẫn & Bảo trợ: <span className="underline">Dương Đoàn</span>
          </p>
        </div>
      </div>

      {/* Student Profile & Result Summary */}
      <div className="my-6 grid grid-cols-1 md:grid-cols-12 gap-6 bg-gradient-to-br from-amber-50/80 via-orange-50/50 to-amber-50/80 p-6 rounded-2xl border border-amber-200 shadow-xs">
        {/* Left Column: Student Details */}
        <div className="md:col-span-7 space-y-3">
          <div className="flex items-center gap-2 border-b border-amber-200 pb-2">
            <User className="w-5 h-5 text-amber-600 shrink-0" />
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800">
              THÔNG TIN HỌC SINH LÀM BÀI
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-slate-500 font-medium">Họ và Tên Học Sinh:</p>
              <p className="text-base font-black text-slate-900">{result.studentName}</p>
            </div>
            <div>
              <p className="text-slate-500 font-medium">Lớp Học:</p>
              <p className="text-base font-black text-amber-700">{result.className}</p>
            </div>
            <div>
              <p className="text-slate-500 font-medium">Bài Kiểm Tra / Chủ Đề:</p>
              <p className="font-bold text-slate-800">{result.unitName}</p>
            </div>
            <div>
              <p className="text-slate-500 font-medium">Thời Gian Hoàn Thành:</p>
              <p className="font-bold text-slate-800 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-600 inline" />
                {formatTime(result.timeSpentSeconds)}
              </p>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-slate-500 flex items-center gap-2 border-t border-amber-200/60">
            <Calendar className="w-3.5 h-3.5 text-amber-600" />
            <span>Thời điểm nộp bài: <strong>{result.completedAt}</strong></span>
            <span className="mx-1">•</span>
            <span>Mã phiếu: <code className="font-mono font-bold text-slate-700">{result.id}</code></span>
          </div>
        </div>

        {/* Right Column: Score & Grade Card */}
        <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-amber-300 shadow-sm text-center flex flex-col items-center justify-center space-y-2">
          <p className="text-[11px] font-black uppercase text-slate-500 tracking-wider">
            KẾT QUẢ ĐIỂM SỐ TỔNG THỂ
          </p>

          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-black text-amber-600">{result.correctAnswers}</span>
            <span className="text-xl font-bold text-slate-400">/ {result.totalQuestions} câu</span>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200 my-1">
            <div
              className="bg-gradient-to-r from-amber-500 to-orange-500 h-full rounded-full transition-all duration-700"
              style={{ width: `${result.scorePercentage}%` }}
            ></div>
          </div>

          <div className={`px-4 py-1.5 rounded-full border text-xs font-black flex items-center gap-1.5 shadow-xs ${gradeInfo.badgeBg}`}>
            <span>{gradeInfo.icon}</span>
            <span>XẾP LOẠI: {result.gradeLabel}</span>
          </div>
        </div>
      </div>

      {/* 3 Cognitive Levels Table Breakdown */}
      <div className="space-y-3 my-6">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-amber-600" />
          BẢNG PHÂN TÍCH TỶ LỆ ĐÚNG THEO 3 MỨC ĐỘ NHẬN THỨC
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Mức 1: Nhận Biết */}
          <div className="bg-emerald-50/80 border border-emerald-200 p-4 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-emerald-950 flex items-center gap-1">
                🟢 MỨC 1: NHẬN BIẾT
              </span>
              <span className="text-[10px] font-bold bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full">
                Cơ bản
              </span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-tight">
              Từ vựng Unit, cụm từ vựng cố định (collocations) & phát âm âm kép /br/, /kr/, /tr/.
            </p>
            {getPercentageBar(result.breakdown.nhanBiet.correct, result.breakdown.nhanBiet.total, 'bg-emerald-500')}
          </div>

          {/* Mức 2: Thông Hiểu */}
          <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-amber-950 flex items-center gap-1">
                🟡 MỨC 2: THÔNG HIỂU
              </span>
              <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">
                Trung bình
              </span>
            </div>
            <p className="text-[11px] text-amber-800 leading-tight">
              Phân biệt Thì Hiện tại đơn & Tiếp diễn, Stative verbs, Bị động, Đọc hiểu ý chính.
            </p>
            {getPercentageBar(result.breakdown.thongHieu.correct, result.breakdown.thongHieu.total, 'bg-amber-500')}
          </div>

          {/* Mức 3: Vận Dụng */}
          <div className="bg-rose-50/80 border border-rose-200 p-4 rounded-2xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-rose-950 flex items-center gap-1">
                🔴 MỨC 3: VẬN DỤNG
              </span>
              <span className="text-[10px] font-bold bg-rose-200 text-rose-900 px-2 py-0.5 rounded-full">
                Nâng cao
              </span>
            </div>
            <p className="text-[11px] text-rose-800 leading-tight">
              Viết lại câu giữ nguyên nghĩa, sửa lỗi sai phức tạp, biến đổi từ loại (Word Forms).
            </p>
            {getPercentageBar(result.breakdown.vanDung.correct, result.breakdown.vanDung.total, 'bg-rose-500')}
          </div>
        </div>
      </div>

      {/* Teacher Commentary Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl border border-slate-800 relative overflow-hidden my-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-xs">
              DĐ
            </div>
            <div>
              <h3 className="text-sm font-black text-amber-400 uppercase tracking-wide">
                NHẬN XÉT CHI TIẾT TỪ GIÁO VIÊN DƯƠNG ĐOÀN
              </h3>
              <p className="text-[10px] text-slate-400">Đánh giá cá nhân hóa dựa trên dữ liệu bài làm</p>
            </div>
          </div>
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
        </div>

        {/* General Summary */}
        <div className="p-4 bg-slate-800/90 rounded-2xl border border-slate-700 text-xs sm:text-sm text-slate-200 leading-relaxed italic">
          "{result.teacherComments.summary}"
        </div>

        {/* Strengths & Improvements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Strengths */}
          <div className="p-4 bg-emerald-950/40 border border-emerald-800/60 rounded-2xl space-y-2">
            <p className="font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ƯU ĐIỂM BẢN THÂN CẦN PHÁT HUY:
            </p>
            <ul className="space-y-1.5 text-emerald-100">
              {result.teacherComments.strengths.map((str, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{str}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Improvements */}
          <div className="p-4 bg-amber-950/40 border border-amber-800/60 rounded-2xl space-y-2">
            <p className="font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
              <AlertCircle className="w-4 h-4 text-amber-400" />
              ĐIỂM CẦN LƯU Ý & KHẮC PHỤC:
            </p>
            <ul className="space-y-1.5 text-amber-100">
              {result.teacherComments.improvements.map((imp, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recommended Action Plan */}
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-xs space-y-1">
          <p className="font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
            📌 KẾ HOẠCH HÀNH ĐỘNG TIẾP THEO THEO HƯỚNG DẪN CỦA THẦY DƯƠNG ĐOÀN:
          </p>
          <p className="text-slate-200 leading-relaxed">
            {result.teacherComments.actionPlan}
          </p>
        </div>
      </div>

      {/* Signature & Electronic Seal */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t-2 border-amber-200 items-end">
        {/* Verification Note */}
        <div className="space-y-1 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>XÁC NHẬN CHÍNH THỨC TỪ HỆ THỐNG GIA SƯ 10</span>
          </div>
          <p className="text-[11px] leading-relaxed">
            Phiếu kết quả này được tạo tự động bởi Hệ Thống Gia Sư Môn Tiếng Anh 10 - Giáo viên Dương Đoàn. Dữ liệu đã được lưu trữ an toàn trong hồ sơ học tập cá nhân.
          </p>
        </div>

        {/* Teacher Stamp & Signature */}
        <div className="text-center sm:text-right space-y-2">
          <p className="text-xs font-bold text-slate-700">
            Hà Nội, Ngày {new Date().getDate()} tháng {new Date().getMonth() + 1} năm {new Date().getFullYear()}
          </p>
          <p className="text-xs font-black uppercase text-slate-900">
            GIÁO VIÊN BẢO TRỢ & PHÊ DUYỆT
          </p>

          {/* Stamp Badge */}
          <div className="inline-flex flex-col items-center p-3 border-2 border-dashed border-rose-500 rounded-2xl bg-rose-50/50 text-rose-800 shadow-xs my-2">
            <div className="w-12 h-12 rounded-full border-2 border-rose-600 flex items-center justify-center font-black text-rose-600 text-xs text-center p-1 leading-none uppercase">
              ĐÃ DUYỆT
            </div>
            <p className="text-[10px] font-black uppercase text-rose-700 mt-1">
              GV DƯƠNG ĐOÀN • TIẾNG ANH 10
            </p>
          </div>

          <p className="text-sm font-black text-slate-900 tracking-wider font-serif italic">
            Dương Đoàn
          </p>
        </div>
      </div>

      {/* 16:9 Certificate Section */}
      <CertificateCard result={result} />

      {/* Toolbar Buttons (Hidden on Print) */}
      <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-sm"
          >
            <Printer className="w-4 h-4 text-amber-400" /> In / Tải Phiếu Báo Điểm (PDF)
          </button>

          <button
            onClick={() => exportTestHistoryToExcel([result], `Phieu_Diem_${result.studentName.replace(/\s+/g, '_')}_${result.id}.csv`)}
            className="flex items-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-sm border border-emerald-500"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-200" /> Tải File Excel Kết Quả
          </button>

          <button
            onClick={handleCopyReport}
            className="flex items-center gap-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold px-4 py-2.5 rounded-xl text-xs border border-amber-300 transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-black">Đã sao chép!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-amber-700" />
                <span>Sao Chép Báo Cáo Gửi Thầy</span>
              </>
            )}
          </button>
        </div>

        {showRetakeBtn && onRetake && (
          <button
            onClick={onRetake}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs shadow-md transition-all"
          >
            <BookOpen className="w-4 h-4" /> Làm Đề Thi Khác
          </button>
        )}
      </div>
    </div>
  );
};
