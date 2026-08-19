import React from 'react';
import { Mail, Globe, Sparkles, CheckCircle, Heart } from 'lucide-react';

export const WritingCultureTab: React.FC = () => {
  const everydayExpressions = [
    { type: 'Strong Opinion (Ý kiến mạnh mẽ)', phrases: ['I strongly believe that...', 'I am sure that...', 'I have no doubt that...'] },
    { type: 'Neutral Opinion (Ý kiến trung lập)', phrases: ['In my opinion,...', 'To my mind,...', 'I suppose that...'] }
  ];

  const britishValues = [
    { num: 1, title: 'Truthful & Honest', descVi: 'Thật thà và trung thực, dạy con cái nói sự thật từ nhỏ.' },
    { num: 2, title: 'Respect Older People', descVi: 'Tôn trọng người lớn tuổi.' },
    { num: 3, title: 'Good Table Manners', descVi: 'Thói quen văn minh trên bàn ăn.' },
    { num: 4, title: 'Say Please & Thank You', descVi: 'Nói lời cảm ơn và xin lỗi lịch sự.' },
    { num: 5, title: 'Help with Chores', descVi: 'Giúp đỡ công việc nhà gia đình.' }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Writing Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
            Phần VI - Trang 14 & 15
          </span>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-5 h-5 text-amber-500" />
            WRITING: Writing about family routines (Viết thư về sinh hoạt gia đình)
          </h2>
        </div>
        <p className="text-xs text-slate-500 mb-6">
          Phân tích cấu trúc lá thư điện tử (email) miêu tả các thói quen sinh hoạt gắn kết gia đình (family routines).
        </p>

        {/* Email Sample Analysis */}
        <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-md border border-slate-800 space-y-3 font-sans">
          <div className="border-b border-slate-800 pb-2 text-xs text-slate-400 space-y-1">
            <p><strong>To:</strong> dong@webmail.com</p>
            <p><strong>Subject:</strong> My family routines</p>
          </div>
          <div className="text-xs text-slate-200 leading-relaxed space-y-2">
            <p>Hi Dong,</p>
            <p>
              How are you getting on? In your last email you asked me about my family routines. Well, we have quite a few routines to help us learn life skills and build family bonds, but I'll tell you about three main ones.
            </p>
            <p>
              First, my family always have dinner together. Dinners are important for us since we share our daily experiences and talk about the latest news. Second, we watch our favourite game show on TV together every Friday evening... Third, every two weeks, on Saturday we clean the house together.
            </p>
            <p>Please write back soon. Best, Joey</p>
          </div>
        </div>
      </div>

      {/* Everyday English Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
            Phần VII - Trang 15
          </span>
          <h2 className="text-xl font-bold text-slate-900">EVERYDAY ENGLISH: Expressing Opinions (Bày tỏ quan điểm)</h2>
        </div>
        <p className="text-xs text-slate-500 mb-6">Các mẫu câu bày tỏ ý kiến cá nhân trong tiếng Anh giao tiếp hàng ngày.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {everydayExpressions.map((exp, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h4 className="font-bold text-amber-700 text-sm mb-3">{exp.type}</h4>
              <ul className="space-y-2 text-xs font-semibold text-slate-800">
                {exp.phrases.map((phrase, pIdx) => (
                  <li key={pIdx} className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-xs flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span>{phrase}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Culture Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
            CULTURE - Trang 16
          </span>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Globe className="w-5 h-5 text-amber-500" />
            5 Giá trị gia đình truyền thống ở Anh (British Family Values)
          </h2>
        </div>
        <p className="text-xs text-slate-500 mb-6">Kết quả khảo sát tại Vương quốc Anh về các giá trị gia đình quan trọng nhất trong thế kỷ 21.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {britishValues.map((v) => (
            <div key={v.num} className="p-4 rounded-xl border border-slate-200 bg-amber-50/30 hover:border-amber-400 transition-all">
              <span className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 font-black text-xs flex items-center justify-center mb-2">
                {v.num}
              </span>
              <h4 className="font-bold text-slate-900 text-sm">{v.title}</h4>
              <p className="text-xs text-slate-600 mt-1">{v.descVi}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
