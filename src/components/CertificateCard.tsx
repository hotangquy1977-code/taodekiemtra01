import React, { useState, useEffect } from 'react';
import { TestResult } from '../types';
import {
  Award,
  GraduationCap,
  Sparkles,
  ShieldCheck,
  Printer,
  Maximize2,
  X,
  Medal,
  CheckCircle2,
  Share2,
  Copy,
  Check,
  Crown,
  Flame,
  Star,
  ThumbsUp,
  HeartHandshake
} from 'lucide-react';

interface CertificateCardProps {
  result: TestResult;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ result }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [teacherAvatar, setTeacherAvatar] = useState<string | null>(null);

  useEffect(() => {
    const loadAvatar = () => {
      try {
        const saved = localStorage.getItem('GIA_SU_TIENG_ANH_10_TEACHER_AVATAR');
        setTeacherAvatar(saved);
      } catch (e) {
        console.error('LocalStorage access blocked:', e);
      }
    };

    loadAvatar();
    window.addEventListener('teacherAvatarUpdated', loadAvatar);
    return () => window.removeEventListener('teacherAvatarUpdated', loadAvatar);
  }, []);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${remainderSecs < 10 ? '0' : ''}${remainderSecs}`;
  };

  // Determine Motivational Badge & Honor Title based on exact percentage rules
  const getMotivationalTheme = (pct: number) => {
    if (pct >= 90) {
      return {
        title: 'XUẤT SẮC',
        badgeText: 'HẠNG DANH DỰ BỨT PHÁ',
        subText: 'Thành Tích Đỉnh Cao - Xuất Sắc Toàn Diện',
        gradientBg: 'from-amber-400 via-yellow-400 to-amber-600',
        textColor: 'text-amber-300',
        borderColor: 'border-amber-400',
        quote: '🌟 Em là niềm tự hào lớn của Thầy Dương Đoàn! Tinh thần học tập và trí tuệ đỉnh cao!',
        icon: <Crown className="w-5 h-5 text-amber-300" />
      };
    } else if (pct >= 80) {
      return {
        title: 'GIỎI',
        badgeText: 'HỌC SINH GIỎI VỮNG VÀNG',
        subText: 'Thành Tích Rực Rỡ - Kiến Thức Sâu Sắc',
        gradientBg: 'from-emerald-400 via-teal-400 to-emerald-600',
        textColor: 'text-emerald-300',
        borderColor: 'border-emerald-400',
        quote: '👏 Kết quả tuyệt vời! Em đã nắm rất vững kiến thức và sẵn sàng đạt điểm 10 trên lớp!',
        icon: <Medal className="w-5 h-5 text-emerald-300" />
      };
    } else if (pct >= 50) {
      return {
        title: 'HOÀN THÀNH TỐT',
        badgeText: 'TIẾN BỘ RÕ RỆT',
        subText: 'Nỗ Lực Tuyệt Vời - Bứt Phá Mục Tiêu',
        gradientBg: 'from-blue-400 via-sky-400 to-blue-600',
        textColor: 'text-sky-300',
        borderColor: 'border-sky-400',
        quote: '🚀 Tuyên dương nỗ lực rất lớn của em! Tiếp tục phát huy để chạm tay tới mức Giỏi & Xuất sắc nhé!',
        icon: <ThumbsUp className="w-5 h-5 text-sky-300" />
      };
    } else {
      return {
        title: 'HOÀN THÀNH',
        badgeText: 'DŨNG CẢM VƯỢT KHÓ',
        subText: 'Quyết Tâm Học Tập - Không Bao Giờ Bỏ Cuộc',
        gradientBg: 'from-orange-400 via-amber-500 to-orange-600',
        textColor: 'text-orange-300',
        borderColor: 'border-orange-400',
        quote: '💪 Thầy khen ngợi tinh thần kiên trì làm trọn bài! Thầy Dương Đoàn luôn đồng hành giúp em bứt phá!',
        icon: <Flame className="w-5 h-5 text-orange-300" />
      };
    }
  };

  const theme = getMotivationalTheme(result.scorePercentage);

  const certificateContent = (
    <div className="w-full aspect-[16/9] bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 border-4 border-amber-400/90 rounded-2xl p-4 sm:p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-between shadow-2xl select-none print:shadow-none print:border-amber-500">
      {/* Outer Decorative Border Frame */}
      <div className="absolute inset-2 sm:inset-3 border-2 border-dashed border-amber-400/40 rounded-xl pointer-events-none"></div>

      {/* Corner Ornaments */}
      <div className="absolute top-3 left-3 w-8 h-8 sm:w-12 sm:h-12 border-t-4 border-l-4 border-amber-400 rounded-tl-lg pointer-events-none"></div>
      <div className="absolute top-3 right-3 w-8 h-8 sm:w-12 sm:h-12 border-t-4 border-r-4 border-amber-400 rounded-tr-lg pointer-events-none"></div>
      <div className="absolute bottom-3 left-3 w-8 h-8 sm:w-12 sm:h-12 border-b-4 border-l-4 border-amber-400 rounded-bl-lg pointer-events-none"></div>
      <div className="absolute bottom-3 right-3 w-8 h-8 sm:w-12 sm:h-12 border-b-4 border-r-4 border-amber-400 rounded-br-lg pointer-events-none"></div>

      {/* Background Watermark & Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <GraduationCap className="w-96 h-96 text-amber-300" />
      </div>
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Certificate Header */}
      <div className="text-center space-y-0.5 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-1">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span className="text-[9px] sm:text-xs font-black uppercase tracking-[0.2em] text-amber-300 bg-amber-500/20 px-3 py-0.5 rounded-full border border-amber-400/30">
            GIA SƯ TIẾNG ANH 10 • GLOBAL SUCCESS
          </span>
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
        </div>

        <h1 className="text-lg sm:text-2xl md:text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 uppercase font-serif drop-shadow-md">
          CERTIFICATE OF ACHIEVEMENT
        </h1>
        <p className="text-[9px] sm:text-xs font-bold text-sky-200 tracking-widest uppercase">
          GIẤY CHỨNG NHẬN TỰ HÀO THÀNH TÍCH ÔN TẬP
        </p>
      </div>

      {/* Certificate Body */}
      <div className="text-center space-y-1.5 sm:space-y-2 relative z-10 my-auto">
        <p className="text-[10px] sm:text-xs font-medium text-slate-300 italic">
          Trân trọng trao chứng chỉ danh dự cho Học sinh / Proudly Presented To:
        </p>

        {/* Student Name */}
        <div className="py-0.5">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-amber-300 font-serif tracking-wide drop-shadow-lg underline decoration-amber-500/50 decoration-2 underline-offset-8">
            {result.studentName.toUpperCase()}
          </h2>
          <p className="text-xs sm:text-sm font-bold text-sky-200 mt-1.5">
            Học sinh Lớp: <span className="text-amber-400 font-black">{result.className}</span>
          </p>
        </div>

        {/* Test Details */}
        <div className="max-w-2xl mx-auto bg-blue-900/50 border border-amber-400/40 rounded-xl p-2 sm:p-2.5 backdrop-blur-sm text-[11px] sm:text-xs text-slate-200 space-y-1">
          <p className="text-slate-100 font-medium">
            Đã hoàn thành nội dung kiểm tra: <strong className="text-amber-300">{result.unitName}</strong>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 font-bold pt-0.5">
            <span className="flex items-center gap-1 text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" /> Kết quả: {result.correctAnswers}/{result.totalQuestions} câu ({result.scorePercentage}%)
            </span>
            <span className="text-slate-500">•</span>
            <span className={`${theme.textColor} uppercase font-black`}>Xếp loại: {result.gradeLabel}</span>
            <span className="text-slate-500">•</span>
            <span className="text-sky-300">Thời gian: {formatTime(result.timeSpentSeconds)}</span>
          </div>

          {/* Inspirational Quote */}
          <p className="text-[10px] sm:text-[11px] text-amber-200/90 italic pt-0.5 border-t border-blue-700/50">
            "{theme.quote}"
          </p>
        </div>
      </div>

      {/* Certificate Footer / Seal & Signature */}
      <div className="flex items-end justify-between pt-1.5 border-t border-amber-400/30 relative z-10 text-[10px] sm:text-xs">
        {/* Left: Code & Date */}
        <div className="space-y-0.5 text-slate-400">
          <p className="font-mono text-[9px] sm:text-[10px] text-amber-400/90 font-bold">
            Mã chứng nhận: CERT-GS10-2026-{result.id.slice(-6).toUpperCase()}
          </p>
          <p className="text-[9px] sm:text-[10px]">Ngày cấp: {result.completedAt}</p>
          <p className="text-[9px] text-emerald-400 font-bold flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Xác thực bởi Hệ thống Gia sư Tiếng Anh 10
          </p>
        </div>

        {/* Center: Golden Seal Badge */}
        <div className="hidden sm:flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 via-orange-400 to-amber-600 p-0.5 shadow-lg flex items-center justify-center">
            <div className="w-full h-full rounded-full border-2 border-dashed border-slate-900 bg-amber-500 flex flex-col items-center justify-center text-slate-950 p-1">
              <Medal className="w-4 h-4 text-slate-950" />
              <span className="text-[6px] font-black uppercase text-center leading-none mt-0.5">
                VERIFIED 100%
              </span>
            </div>
          </div>
        </div>

        {/* Right: Teacher Signature & Avatar */}
        <div className="text-right flex items-center gap-2.5">
          {teacherAvatar && (
            <div className="w-11 h-11 rounded-full border-2 border-amber-400 overflow-hidden shadow-md shrink-0 bg-slate-900">
              <img src={teacherAvatar} alt="GV. Dương Đoàn" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="space-y-0.5">
            <p className="text-[9px] font-bold text-slate-300">GIÁO VIÊN BẢO TRỢ & PHÊ DUYỆT</p>
            <div className="inline-flex items-center gap-1 bg-rose-500/20 border border-rose-400/50 px-2 py-0.2 rounded text-[8px] font-black text-rose-300">
              <span>ĐÃ PHÊ DUYỆT</span>
            </div>
            <p className="text-xs sm:text-sm font-black text-amber-300 font-serif italic tracking-wider">
              GV. Dương Đoàn
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const handleCopyCertificateText = () => {
    const certText = `
🏆 CHỨNG NHẬN HOÀN THÀNH BÀI ÔN TẬP TIẾNG ANH 10 🏆
-------------------------------------------------
• Tên Học Sinh: ${result.studentName} (Lớp ${result.className})
• Nội dung: ${result.unitName}
• Điểm số: ${result.correctAnswers}/${result.totalQuestions} câu (${result.scorePercentage}%)
• Xếp loại: ${result.gradeLabel}
• Ngày cấp: ${result.completedAt}
• Mã chứng nhận: CERT-GS10-2026-${result.id.slice(-6).toUpperCase()}
• Giáo viên bảo trợ: Dương Đoàn
-------------------------------------------------
Hệ Thống Gia Sư Môn Tiếng Anh 10 - Global Success
    `.trim();

    navigator.clipboard.writeText(certText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-4 my-8">
      <div className="flex items-center justify-between flex-wrap gap-2 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-4 rounded-2xl border border-amber-400/40 text-white shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-amber-500 rounded-xl text-slate-950 font-bold shadow-md">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-amber-300">
                CHỨNG NHẬN THÀNH TÍCH TỶ LỆ CHUẨN 16:9
              </h3>
              <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/40">
                {result.gradeLabel}
              </span>
            </div>
            <p className="text-xs text-sky-100">
              Bằng chứng nhận danh dự ghi nhận nỗ lực xuất sắc của học sinh {result.studentName}.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsFullscreen(true)}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs shadow-md transition-all border border-amber-300"
          >
            <Maximize2 className="w-4 h-4" /> Xem Toàn Màn Hình 16:9
          </button>
          <button
            onClick={handleCopyCertificateText}
            className="flex items-center gap-1.5 bg-blue-700 hover:bg-blue-600 text-white font-bold px-3.5 py-2 rounded-xl text-xs border border-blue-400 transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Đã sao chép' : 'Sao chép văn bản'}</span>
          </button>
        </div>
      </div>

      {/* Main 16:9 Certificate View */}
      {certificateContent}

      {/* Fullscreen Certificate Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <div className="w-full max-w-5xl space-y-4">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-amber-400" />
                <span className="font-black text-sm uppercase text-amber-300">
                  CHỨNG NHẬN DÀNH CHO HỌC SINH (TỶ LỆ CHUẨN 16:9)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1.5 bg-amber-500 text-slate-950 font-black px-4 py-2 rounded-xl text-xs shadow-md hover:bg-amber-600"
                >
                  <Printer className="w-4 h-4" /> In / Tải PDF
                </button>
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {certificateContent}
          </div>
        </div>
      )}
    </div>
  );
};
