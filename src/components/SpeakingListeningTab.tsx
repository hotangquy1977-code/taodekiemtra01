import React, { useState } from 'react';
import { Mic, Headphones, CheckCircle2, MessageSquare, ThumbsUp, ThumbsDown } from 'lucide-react';

interface SpeakingListeningTabProps {
  onCompleteActivity: (activityId: string) => void;
}

export const SpeakingListeningTab: React.FC<SpeakingListeningTabProps> = ({ onCompleteActivity }) => {
  const [activeSubTab, setActiveSubTab] = useState<'speaking' | 'listening'>('speaking');

  const speakingReasons = [
    { text: '1. Doing housework helps children develop life skills.', category: 'Should', textVi: 'Làm việc nhà giúp trẻ phát triển kỹ năng sống.' },
    { text: '2. Doing housework teaches them to take responsibility.', category: 'Should', textVi: 'Làm việc nhà dạy trẻ biết chịu trách nhiệm.' },
    { text: '3. Kids should be given plenty of playtime when they are young.', category: "Shouldn't", textVi: 'Trẻ em nên được chơi nhiều khi còn nhỏ.' },
    { text: '4. They may break or damage things when doing housework.', category: "Shouldn't", textVi: 'Trẻ có thể làm vỡ hoặc hỏng đồ khi làm việc nhà.' },
    { text: '5. Doing housework helps strengthen family bonds.', category: 'Should', textVi: 'Làm việc nhà giúp thắt chặt tình cảm gia đình.' },
    { text: '6. They need more time to study and do homework.', category: "Shouldn't", textVi: 'Trẻ cần nhiều thời gian hơn để học tập và làm bài tập.' },
  ];

  const listeningTF = [
    { num: 1, text: 'There are three people in Hieu\'s family.', ans: false, exp: 'Sai. Gia đình Hiếu có 4 người (bố, mẹ, anh trai và Hiếu).' },
    { num: 2, text: 'Hieu\'s parents teach him physics.', ans: false, exp: 'Sai. Bố mẹ Hiếu dạy những bài học về cuộc sống, không phải dạy lý thuyết vật lý.' },
    { num: 3, text: 'When Hieu needs help, his brother always helps him.', ans: true, exp: 'Đúng. Anh trai luôn sẵn sàng giúp đỡ Hiếu khi gặp khó khăn.' },
    { num: 4, text: 'Hieu\'s family routines help them spend some time together every week.', ans: true, exp: 'Đúng. Thói quen sinh hoạt gia đình giúp cả nhà gắn kết mỗi tuần.' },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Sub navigation bar */}
      <div className="flex bg-slate-200/80 p-1.5 rounded-xl gap-2 max-w-md">
        <button
          onClick={() => setActiveSubTab('speaking')}
          className={`flex-1 py-2 px-4 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
            activeSubTab === 'speaking' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <Mic className="w-4 h-4" /> IV. SPEAKING (Nói)
        </button>
        <button
          onClick={() => setActiveSubTab('listening')}
          className={`flex-1 py-2 px-4 rounded-lg font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
            activeSubTab === 'listening' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <Headphones className="w-4 h-4" /> V. LISTENING (Nghe)
        </button>
      </div>

      {activeSubTab === 'speaking' ? (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              Tranh luận: Trẻ em NÊN (Should) hay KHÔNG NÊN (Shouldn't) làm việc nhà?
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Phân loại các lý do vào 2 cột và tham khảo hội thoại mẫu bên dưới.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Should Column */}
              <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-emerald-800 font-bold mb-3 border-b border-emerald-200/80 pb-2">
                  <ThumbsUp className="w-4 h-4" />
                  <span>SHOULD (Nên làm việc nhà)</span>
                </div>
                <div className="space-y-2.5">
                  {speakingReasons
                    .filter((r) => r.category === 'Should')
                    .map((item, i) => (
                      <div key={i} className="bg-white p-3 rounded-lg border border-emerald-200 text-xs">
                        <p className="font-bold text-slate-800">{item.text}</p>
                        <p className="text-slate-500 mt-1 italic">{item.textVi}</p>
                      </div>
                    ))}
                </div>
              </div>

              {/* Shouldn't Column */}
              <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-4">
                <div className="flex items-center gap-2 text-rose-800 font-bold mb-3 border-b border-rose-200/80 pb-2">
                  <ThumbsDown className="w-4 h-4" />
                  <span>SHOULDN'T (Không nên làm việc nhà)</span>
                </div>
                <div className="space-y-2.5">
                  {speakingReasons
                    .filter((r) => r.category === "Shouldn't")
                    .map((item, i) => (
                      <div key={i} className="bg-white p-3 rounded-lg border border-rose-200 text-xs">
                        <p className="font-bold text-slate-800">{item.text}</p>
                        <p className="text-slate-500 mt-1 italic">{item.textVi}</p>
                      </div>
                    ))}
                </div>
              </div>
            </div>

            {/* Model Conversation */}
            <div className="mt-8 bg-amber-50/60 border border-amber-200 rounded-xl p-5">
              <h4 className="font-bold text-amber-900 text-sm mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-amber-600" />
                Hội thoại nói mẫu (Sample Dialogue):
              </h4>
              <div className="space-y-2 text-xs text-slate-800 leading-relaxed font-medium">
                <p><strong>Anna:</strong> Nam, why do you think children should do housework?</p>
                <p><strong>Nam:</strong> Because doing housework helps them develop life skills and learn to take responsibility.</p>
                <p><strong>Anna:</strong> It's true. Life skills such as cooking or cleaning are really necessary for kids when they grow up.</p>
                <p><strong>Minh:</strong> I agree, but I think kids should also have plenty of time to study and play.</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              LISTENING: Family Support (Chủ đề: Tình cảm & sự hỗ trợ gia đình)
            </h3>
            <p className="text-xs text-slate-500 mb-6">Phân tích bài nghe Talk Show và bài tập kiểm tra True/False.</p>

            <div className="space-y-4">
              {listeningTF.map((item) => (
                <div key={item.num} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{item.num}. {item.text}</span>
                    <p className="text-xs text-slate-500 mt-1">{item.exp}</p>
                  </div>
                  <span className={`px-3 py-1 rounded font-bold text-xs shrink-0 ${item.ans ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                    {item.ans ? 'True (Đúng)' : 'False (Sai)'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
