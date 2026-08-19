import React, { useState, useEffect, useRef } from 'react';
import { GraduationCap, UserCheck, BookOpen, Award, Layers, Sparkles, Camera, Trash2, Upload } from 'lucide-react';
import { StudentProfile } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  studentProfile: StudentProfile | null;
  onOpenProfileModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  studentProfile,
  onOpenProfileModal,
}) => {
  const [teacherAvatar, setTeacherAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const savedAvatar = localStorage.getItem('GIA_SU_TIENG_ANH_10_TEACHER_AVATAR');
      if (savedAvatar) {
        setTeacherAvatar(savedAvatar);
      }
    } catch (e) {
      console.error('LocalStorage access blocked:', e);
    }
  }, []);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Kích thước ảnh quá lớn! Vui lòng chọn ảnh dưới 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        if (result) {
          setTeacherAvatar(result);
          try {
            localStorage.setItem('GIA_SU_TIENG_ANH_10_TEACHER_AVATAR', result);
          } catch (e) {
            console.error('LocalStorage access blocked:', e);
          }
          window.dispatchEvent(new Event('teacherAvatarUpdated'));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = () => {
    setTeacherAvatar(null);
    try {
      localStorage.removeItem('GIA_SU_TIENG_ANH_10_TEACHER_AVATAR');
    } catch (e) {
      console.error('LocalStorage access blocked:', e);
    }
    window.dispatchEvent(new Event('teacherAvatarUpdated'));
  };

  const tabs = [
    { id: 'test-engine', label: '📝 Luyện Tập & Kiểm Tra', badge: 'Mới' },
    { id: 'report-history', label: '📜 Phiếu Kết Quả & Nhận Xét' },
    { id: 'study-guide', label: '📚 Tài Liệu Unit 1 (9 Trang)' },
    { id: 'flashcards', label: '🎴 Thẻ Từ Vựng Flashcards' },
    { id: 'teacher-notes', label: '👨‍🏫 Phương Pháp Học Lớp 10' },
  ];

  return (
    <header className="bg-gradient-to-r from-blue-700 via-blue-600 to-sky-600 border-b-2 border-orange-400 text-white sticky top-0 z-50 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Hidden file input for Teacher Photo */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleAvatarUpload}
          accept="image/*"
          className="hidden"
        />

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Brand & Author Info */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 p-2.5 rounded-2xl shadow-lg shadow-orange-500/30 border border-orange-300">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>

            <div className="flex items-center gap-3">
              {/* Teacher Avatar Container */}
              <div className="relative group">
                {teacherAvatar ? (
                  <div className="relative w-12 h-12 rounded-full border-2 border-orange-300 overflow-hidden shadow-md bg-slate-900 shrink-0">
                    <img
                      src={teacherAvatar}
                      alt="Ảnh Giáo viên Dương Đoàn"
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                      title="Đổi ảnh Giáo viên"
                    >
                      <Camera className="w-5 h-5 text-amber-300" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 bg-orange-500/20 hover:bg-orange-500/30 text-orange-200 border border-orange-300/40 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all shadow-xs"
                    title="Tải hình ảnh của Giáo viên Dương Đoàn"
                  >
                    <Upload className="w-3.5 h-3.5 text-orange-300" />
                    <span>Tải ảnh GV</span>
                  </button>
                )}
                {teacherAvatar && (
                  <button
                    onClick={handleRemoveAvatar}
                    className="absolute -bottom-1 -right-1 bg-rose-600 text-white p-0.5 rounded-full hover:bg-rose-700 transition-colors shadow-xs"
                    title="Xóa ảnh GV"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-orange-500/30 text-orange-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-orange-300/40">
                    TIẾNG ANH LỚP 10 - GLOBAL SUCCESS
                  </span>
                  <span className="bg-sky-400/20 text-sky-100 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-sky-300/30 flex items-center gap-1">
                    👨‍🏫 Tác giả: Giáo viên Dương Đoàn
                  </span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white mt-0.5 flex items-center gap-2 drop-shadow-xs">
                  GIA SƯ MÔN TIẾNG ANH LỚP 10
                </h1>
              </div>
            </div>
          </div>

          {/* Student Profile Info */}
          <div className="flex items-center gap-3">
            {studentProfile && studentProfile.studentName ? (
              <button
                onClick={onOpenProfileModal}
                className="flex items-center gap-2.5 bg-blue-800/80 hover:bg-blue-800 border border-blue-400/60 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white transition-all shadow-md group"
                title="Sửa thông tin học sinh"
              >
                <div className="w-7 h-7 rounded-full bg-orange-500 border border-orange-300 text-white flex items-center justify-center font-black text-xs shadow-xs">
                  {studentProfile.studentName[0]?.toUpperCase()}
                </div>
                <div className="text-left">
                  <p className="font-bold text-white group-hover:text-orange-300 transition-colors">
                    {studentProfile.studentName}
                  </p>
                  <p className="text-[10px] text-sky-200">
                    Lớp: <span className="text-orange-300 font-bold">{studentProfile.className}</span>
                  </p>
                </div>
              </button>
            ) : (
              <button
                onClick={onOpenProfileModal}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs px-4 py-2 rounded-xl shadow-lg border border-orange-300 transition-all animate-pulse"
              >
                <UserCheck className="w-4 h-4" />
                <span>Nhập Tên & Lớp Học Sinh</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1.5 overflow-x-auto mt-3 pb-1 scrollbar-none border-t border-blue-500/50 pt-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 border border-orange-300 scale-102'
                    : 'text-blue-100 hover:text-white hover:bg-blue-600/80'
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="bg-rose-500 text-white text-[9px] font-black px-1.5 py-0.2 rounded-full uppercase border border-rose-300">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
