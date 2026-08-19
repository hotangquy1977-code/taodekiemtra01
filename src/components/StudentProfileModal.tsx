import React, { useState } from 'react';
import { User, GraduationCap, CheckCircle2, X } from 'lucide-react';
import { StudentProfile } from '../types';

interface StudentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveProfile: (profile: StudentProfile) => void;
  currentProfile: StudentProfile | null;
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  isOpen,
  onClose,
  onSaveProfile,
  currentProfile,
}) => {
  const [studentName, setStudentName] = useState(currentProfile?.studentName || '');
  const [className, setClassName] = useState(currentProfile?.className || '');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setError('Vui lòng nhập Họ và Tên học sinh.');
      return;
    }
    if (!className.trim()) {
      setError('Vui lòng nhập Lớp học (ví dụ: 10A1).');
      return;
    }
    setError('');
    onSaveProfile({
      studentName: studentName.trim(),
      className: className.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full p-6 relative overflow-hidden">
        {/* Header Decor */}
        <div className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 -m-6 p-6 mb-6 text-white flex items-center justify-between border-b-2 border-orange-400">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2.5 rounded-2xl shadow-md border border-orange-300">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white">Thông Tin Học Sinh</h3>
              <p className="text-xs text-sky-100 font-medium">Gia Sư Tiếng Anh 10 - Thầy Dương Đoàn</p>
            </div>
          </div>
          {currentProfile?.studentName && (
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-bold">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
              <User className="w-4 h-4 text-blue-600" />
              Họ và Tên Học Sinh <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Ví dụ: Nguyễn Văn An"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full bg-sky-50/50 border border-sky-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              Lớp Học <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Ví dụ: 10A1"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              className="w-full bg-sky-50/50 border border-sky-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
            />
          </div>

          <div className="bg-sky-50 border border-sky-200 p-3 rounded-xl text-xs text-blue-900 font-medium">
            💡 Thông tin này sẽ được in trực tiếp lên <strong>Phiếu Kết Quả Luyện Tập</strong> và báo cáo gửi cho Giáo viên Dương Đoàn.
          </div>

          <div className="pt-2 flex gap-3">
            {currentProfile?.studentName && (
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs transition-all"
              >
                Hủy
              </button>
            )}
            <button
              type="submit"
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-black py-2.5 rounded-xl text-xs shadow-md border border-orange-300 transition-all flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Xác Nhận & Lưu Thông Tin</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
