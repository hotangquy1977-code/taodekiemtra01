import React, { useState } from 'react';
import { LOOKING_BACK_GRAMMAR_ERRORS } from '../data/unit1Data';
import { AlertCircle, CheckCircle, RefreshCw, Layers } from 'lucide-react';

export const LookingBackTab: React.FC = () => {
  const [showCorrections, setShowCorrections] = useState(true);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 border border-amber-500/30 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
            Phần VIII - Trang 16
          </span>
          <h2 className="text-xl font-bold text-slate-900">LOOKING BACK - Ôn tập tổng hợp Unit 1</h2>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">
          Tổng hợp và sửa lỗi ngữ pháp thì Hiện tại đơn / Hiện tại tiếp diễn, các từ vựng chỉ việc nhà và quy tắc phát âm.
        </p>
      </div>

      {/* Grammar Error Correction Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Sửa lỗi ngữ pháp trong câu (Grammar Error Correction)
          </h3>
          <button
            onClick={() => setShowCorrections(!showCorrections)}
            className="text-xs font-semibold bg-amber-500 text-slate-950 px-3 py-1.5 rounded-lg hover:bg-amber-600 transition-colors"
          >
            {showCorrections ? 'Ẩn giải thích chi tiết' : 'Hiện giải thích chi tiết'}
          </button>
        </div>

        <div className="space-y-4">
          {LOOKING_BACK_GRAMMAR_ERRORS.map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
              <p className="text-sm font-semibold text-slate-900">{item.sentence}</p>

              {showCorrections && (
                <div className="pt-2 border-t border-slate-200/80 text-xs space-y-1">
                  <p className="text-rose-600 font-bold">❌ Lỗi sai: "{item.errorWord}"</p>
                  <p className="text-emerald-700 font-bold">✅ Sửa thành: "{item.correction}"</p>
                  <p className="text-slate-600 italic">💡 Lý do: {item.reasonVi}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
