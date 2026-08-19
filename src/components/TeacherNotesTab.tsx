import React, { useState, useEffect } from 'react';
import { Sparkles, BookOpen, CheckCircle, GraduationCap, Award, HelpCircle, Layers } from 'lucide-react';

export const TeacherNotesTab: React.FC = () => {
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

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
      {/* Teacher Intro Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-500/30">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {teacherAvatar ? (
            <div className="w-20 h-20 rounded-full border-4 border-amber-300 overflow-hidden shadow-md bg-slate-900 shrink-0">
              <img src={teacherAvatar} alt="GV. Dương Đoàn" className="w-full h-full object-cover" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-amber-500 text-slate-950 font-black text-2xl flex items-center justify-center shrink-0 border-4 border-amber-300 shadow-md">
              DĐ
            </div>
          )}
          <div className="space-y-1 text-center sm:text-left">
            <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
              Góc Hướng Dẫn Tự Học
            </span>
            <h2 className="text-2xl font-black text-white">Giáo Viên Dương Đoàn</h2>
            <p className="text-xs text-amber-300 font-semibold">Chuyên gia Luyện thi & Thiết kế Phương pháp Học Tiếng Anh 10 Global Success</p>
            <p className="text-xs text-slate-300 pt-1 leading-relaxed">
              Chào các em học sinh Lớp 10! Để đạt điểm cao trong các bài kiểm tra 15 phút, 1 tiết và thi học kỳ, các em cần nắm chắc 3 cấp độ nhận thức: <strong>Nhận biết</strong>, <strong>Thông hiểu</strong>, và <strong>Vận dụng</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* 3 Cognitive Levels Strategy */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
        <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-amber-500" />
          Mẹo Phân Tích & Ôn Tập Theo 3 Mức Độ Nhận Thức
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-emerald-50/70 border border-emerald-200 p-5 rounded-2xl space-y-2">
            <span className="bg-emerald-600 text-white font-bold text-[11px] px-2.5 py-1 rounded-full uppercase">
              1. Mức Nhận Biết (40%)
            </span>
            <h4 className="font-bold text-emerald-950 text-sm">Nắm chắc từ vựng & âm kép</h4>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Nhớ nghĩa các từ vựng chỉ việc nhà (breadwinner, homemaker, heavy lifting, groceries) và cách phát âm /br/, /kr/, /tr/.
            </p>
          </div>

          <div className="bg-amber-50/70 border border-amber-200 p-5 rounded-2xl space-y-2">
            <span className="bg-amber-600 text-white font-bold text-[11px] px-2.5 py-1 rounded-full uppercase">
              2. Mức Thông Hiểu (40%)
            </span>
            <h4 className="font-bold text-amber-950 text-sm">Phân biệt thì ngữ pháp</h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              Phân biệt Hiện tại đơn (thói quen, usually, every day) và Hiện tại tiếp diễn (đang xảy ra, now, at the moment). Chú ý Stative Verbs.
            </p>
          </div>

          <div className="bg-rose-50/70 border border-rose-200 p-5 rounded-2xl space-y-2">
            <span className="bg-rose-600 text-white font-bold text-[11px] px-2.5 py-1 rounded-full uppercase">
              3. Mức Vận Dụng (20%)
            </span>
            <h4 className="font-bold text-rose-950 text-sm">Viết lại câu & đọc hiểu sâu</h4>
            <p className="text-xs text-rose-800 leading-relaxed">
              Viết lại câu không thay đổi nghĩa, phát hiện lỗi sai trong câu phức, áp dụng collocations vào bài viết email và thảo luận.
            </p>
          </div>
        </div>
      </div>

      {/* Checklist for Unit 1 */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-amber-500" />
          Checklist Tự Ôn Tập Unit 1 Trước Kỳ Thi
        </h3>

        <div className="space-y-3 text-xs text-slate-800 font-semibold">
          {[
            'Đọc thuộc 12 từ vựng trọng tâm trong thẻ Flashcards.',
            'Thuộc 5 cụm động từ đi kèm danh từ (put out the rubbish, do the laundry, shop for groceries, do heavy lifting, do washing-up).',
            'Nhớ rõ không chia tiếp diễn với: want, like, love, need, know, agree.',
            'Hiểu 5 lợi ích của việc trẻ em làm việc nhà trong bài Reading.',
            'Luyện làm bài trắc nghiệm 20 câu đạt từ 8 điểm trở lên.'
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
                ✓
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
