import React, { useState } from 'react';
import { DIALOGUE_GETTING_STARTED, GETTING_STARTED_TF_QUESTIONS, COLLOCATION_MATCHING } from '../data/unit1Data';
import { Volume2, Languages, Check, X, HelpCircle, Sparkles, User, MessageSquare } from 'lucide-react';
import {
  playGrandCorrectSound,
  playGentleEncouragementSound,
  triggerConfettiExplosion
} from '../utils/audioAndFx';

interface GettingStartedTabProps {
  onCompleteActivity: (activityId: string) => void;
}

export const GettingStartedTab: React.FC<GettingStartedTabProps> = ({ onCompleteActivity }) => {
  const [showTranslation, setShowTranslation] = useState(true);
  const [userAnswersTF, setUserAnswersTF] = useState<{ [key: string]: boolean | null }>({});
  const [submittedTF, setSubmittedTF] = useState(false);
  const [speakingLine, setSpeakingLine] = useState<number | null>(null);

  const handleSpeak = (text: string, index: number) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingLine(index);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.onend = () => setSpeakingLine(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleTFSelect = (id: string, value: boolean) => {
    setUserAnswersTF((prev) => ({ ...prev, [id]: value }));
  };

  const checkTFAnswers = () => {
    setSubmittedTF(true);
    onCompleteActivity('getting-started-tf');

    let correctCount = 0;
    GETTING_STARTED_TF_QUESTIONS.forEach((q) => {
      if (userAnswersTF[q.id] === q.correct) correctCount++;
    });

    if (correctCount >= 2) {
      playGrandCorrectSound();
      triggerConfettiExplosion();
    } else {
      playGentleEncouragementSound();
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Overview Card */}
      <div className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-orange-400">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase border border-orange-300">
            Phần I - Trang 8 & 9
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">GETTING STARTED - Household Chores</h2>
        </div>
        <p className="text-sky-100 text-xs sm:text-sm leading-relaxed max-w-3xl">
          Phần mở đầu chứa hội thoại giữa <strong>Nam</strong> và <strong>Minh</strong> nói về việc phân chia công việc nhà (household chores) trong gia đình. Bài học giúp bạn làm quen với các khái niệm trụ cột gia đình (breadwinner), người nội trợ (homemaker), việc phân chia việc nhà (divide chores) và cách dùng thì Hiện tại đơn / Hiện tại tiếp diễn.
        </p>
      </div>

      {/* Dialogue Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100 mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-amber-500" />
              1. Bài thoại: Household Chores (Listen & Read)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Nhấn vào biểu tượng loa để nghe phát âm giọng đọc tiếng Anh chuẩn.</p>
          </div>
          <button
            onClick={() => setShowTranslation(!showTranslation)}
            className="flex items-center gap-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg transition-colors self-start"
          >
            <Languages className="w-4 h-4 text-amber-600" />
            {showTranslation ? 'Ẩn dịch Tiếng Việt' : 'Hiện dịch Tiếng Việt'}
          </button>
        </div>

        <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
          {DIALOGUE_GETTING_STARTED.map((item, index) => {
            const isNam = item.speaker === 'Nam';
            return (
              <div
                key={index}
                className={`p-3.5 rounded-xl transition-all ${
                  isNam ? 'bg-amber-50/70 border border-amber-200/60 ml-0 sm:mr-8' : 'bg-slate-50 border border-slate-200/80 ml-0 sm:ml-8'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isNam ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-white'
                      }`}
                    >
                      {item.speaker[0]}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block mb-0.5">{item.speaker}</span>
                      <p className="text-sm font-medium text-slate-900 leading-snug">{item.text}</p>
                      {showTranslation && (
                        <p className="text-xs text-slate-600 mt-1 italic border-l-2 border-amber-400/50 pl-2">
                          {item.textVi}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => handleSpeak(item.text, index)}
                    title="Nghe phát âm"
                    className={`p-2 rounded-lg hover:bg-white text-slate-500 hover:text-amber-600 transition-colors shrink-0 ${
                      speakingLine === index ? 'text-amber-600 animate-pulse bg-amber-100' : ''
                    }`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* True / False Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-2">
          2. Bài tập True (T) / False (F) - Trang 9
        </h3>
        <p className="text-xs text-slate-500 mb-6">Đọc lại hội thoại và chọn Đúng (T) hoặc Sai (F) cho các câu dưới đây.</p>

        <div className="space-y-4">
          {GETTING_STARTED_TF_QUESTIONS.map((q) => {
            const userAnswer = userAnswersTF[q.id];
            const isCorrect = submittedTF && userAnswer === q.correct;
            const isWrong = submittedTF && userAnswer !== null && userAnswer !== q.correct;

            return (
              <div
                key={q.id}
                className={`p-4 rounded-xl border transition-all ${
                  submittedTF
                    ? isCorrect
                      ? 'bg-emerald-50/70 border-emerald-300'
                      : 'bg-rose-50/70 border-rose-300'
                    : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-800">{q.statement}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleTFSelect(q.id, true)}
                      disabled={submittedTF}
                      className={`px-4 py-1.5 rounded-lg font-bold text-xs transition-all ${
                        userAnswer === true
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      True (T)
                    </button>
                    <button
                      onClick={() => handleTFSelect(q.id, false)}
                      disabled={submittedTF}
                      className={`px-4 py-1.5 rounded-lg font-bold text-xs transition-all ${
                        userAnswer === false
                          ? 'bg-amber-500 text-slate-950 shadow-sm'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      False (F)
                    </button>
                  </div>
                </div>

                {submittedTF && (
                  <div className="mt-3 pt-2 border-t border-slate-200/60 text-xs">
                    <p className={`font-semibold flex items-center gap-1 ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                      {isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                      Đáp án chính xác: {q.correct ? 'True (T)' : 'False (F)'}
                    </p>
                    <p className="text-slate-600 mt-1">{q.explanationVi}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={checkTFAnswers}
            disabled={Object.keys(userAnswersTF).length < GETTING_STARTED_TF_QUESTIONS.length}
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold px-6 py-2.5 rounded-xl shadow-md transition-all text-sm"
          >
            Kiểm tra đáp án T/F
          </button>
        </div>
      </div>

      {/* Collocation Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          3. Cụm từ cố định (Verb / Phrasal Verb + Noun Phrase) - Trang 9
        </h3>
        <p className="text-xs text-slate-500 mb-6">Ghi nhớ các cụm động từ đi kèm danh từ chỉ việc nhà phổ biến nhất trong Unit 1.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {COLLOCATION_MATCHING.map((c, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-amber-50/30 transition-all">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-700 mb-1">
                <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-xs">{c.verb}</span>
                <span>+</span>
                <span className="text-slate-900">{c.noun}</span>
              </div>
              <p className="text-xs text-slate-600 font-medium border-t border-slate-200/60 pt-2 mt-2">
                👉 Nghĩa tiếng Việt: <strong>{c.meaningVi}</strong>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
