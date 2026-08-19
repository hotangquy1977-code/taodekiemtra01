import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award, Sparkles, HelpCircle } from 'lucide-react';
import {
  playGrandCorrectSound,
  playGentleEncouragementSound,
  triggerConfettiExplosion
} from '../utils/audioAndFx';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const QUIZ_QUESTIONS: Question[] = [
  {
    id: 1,
    question: "Nam's mother is the main _____ in his family; she earns money to support everyone.",
    options: ["A. homemaker", "B. breadwinner", "C. housekeeper", "D. maid"],
    correct: 1,
    explanation: "Breadwinner nghĩa là 'trụ cột gia đình (người đi làm kiếm tiền nuôi nhà)'."
  },
  {
    id: 2,
    question: "My father usually cleans the house and does the _____ lifting.",
    options: ["A. heavy", "B. hard", "C. strong", "D. big"],
    correct: 0,
    explanation: "Cụm từ cố định 'do the heavy lifting' nghĩa là làm công việc nặng nhọc."
  },
  {
    id: 3,
    question: "Look! My mother _____ dinner in the kitchen.",
    options: ["A. cooks", "B. is cooking", "C. cook", "D. cooked"],
    correct: 1,
    explanation: "Có từ nhận biết 'Look!' -> Hành động đang xảy ra tại thời điểm nói -> chia Hiện tại tiếp diễn 'is cooking'."
  },
  {
    id: 4,
    question: "Lan _____ for her exams at the moment, so she cannot help with housework.",
    options: ["A. studies", "B. is studying", "C. study", "D. studied"],
    correct: 1,
    explanation: "Có 'at the moment' -> Hiện tại tiếp diễn 'is studying'."
  },
  {
    id: 5,
    question: "We usually shop for _____ at the local supermarket on Saturday mornings.",
    options: ["A. groceries", "B. laundry", "C. rubbish", "D. clothes"],
    correct: 0,
    explanation: "Cụm 'shop for groceries' nghĩa là đi mua thực phẩm, hàng tạp hóa."
  },
  {
    id: 6,
    question: "Sharing household chores helps _____ family bonds.",
    options: ["A. break", "B. weaken", "C. strengthen", "D. destroy"],
    correct: 2,
    explanation: "Strengthen family bonds = củng cố / thắt chặt tình cảm gia đình."
  },
  {
    id: 7,
    question: "Doing housework teaches children to take _____ for their actions.",
    options: ["A. responsible", "B. responsibility", "C. responsibly", "D. irresponsibility"],
    correct: 1,
    explanation: "Cụm 'take responsibility' = nhận trách nhiệm (dùng danh từ responsibility)."
  },
  {
    id: 8,
    question: "Which word has the sound /br/?",
    options: ["A. crash", "B. track", "C. breadwinner", "D. cream"],
    correct: 2,
    explanation: "Breadwinner bắt đầu bằng phụ âm kép /br/."
  },
  {
    id: 9,
    question: "My brother always _____ out the rubbish after dinner.",
    options: ["A. puts", "B. is putting", "C. put", "D. putting"],
    correct: 0,
    explanation: "Thói quen có 'always' -> chia Hiện tại đơn 'puts'."
  },
  {
    id: 10,
    question: "'_____ my opinion, teenagers should share housework equally with parents.'",
    options: ["A. On", "B. In", "C. At", "D. With"],
    correct: 1,
    explanation: "Cụm từ biểu đạt ý kiến: 'In my opinion' = Theo ý kiến của tôi."
  }
];

interface PracticeQuizTabProps {
  onCompleteActivity: (activityId: string) => void;
}

export const PracticeQuizTab: React.FC<PracticeQuizTabProps> = ({ onCompleteActivity }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qId: number, optionIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) {
        score++;
      }
    });
    return score;
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onCompleteActivity('practice-quiz');

    const finalScore = calculateScore();
    if (finalScore >= 5) {
      playGrandCorrectSound();
      triggerConfettiExplosion();
    } else {
      playGentleEncouragementSound();
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const score = calculateScore();

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="bg-gradient-to-r from-blue-600 via-sky-500 to-blue-700 border-2 border-orange-400 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase border border-orange-300">
            Bài kiểm tra trắc nghiệm
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">TRẮC NGHIỆM TỔNG HỢP UNIT 1 (10 CÂU)</h2>
        </div>
        <p className="text-sky-100 text-xs sm:text-sm leading-relaxed max-w-2xl">
          Thử sức với 10 câu hỏi trắc nghiệm bao quát từ vựng, ngữ pháp, phát âm và giao tiếp của Unit 1.
        </p>
      </div>

      {submitted && (
        <div className="bg-gradient-to-br from-blue-900 to-sky-900 text-white rounded-3xl p-6 sm:p-8 border-2 border-orange-400 text-center shadow-2xl animate-fadeIn space-y-3">
          <Award className="w-14 h-14 text-orange-400 mx-auto" />
          <h3 className="text-2xl sm:text-3xl font-black text-orange-400">
            Kết Quả Bài Làm: {score} / {QUIZ_QUESTIONS.length} Câu Đúng
          </h3>
          <p className="text-sm text-sky-100 max-w-md mx-auto leading-relaxed">
            {score === 10
              ? '🎉 Xuất sắc! Bạn đã nắm vững 100% kiến thức Unit 1!'
              : score >= 7
              ? '👍 Rất tốt! Hãy xem lại các câu chưa đúng bên dưới.'
              : '💪 Cố gắng lên! Hãy đọc lại các phần lý thuyết để cải thiện.'}
          </p>
          <button
            onClick={handleReset}
            className="mt-2 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-black px-6 py-3 rounded-2xl text-xs transition-all shadow-lg border border-orange-300"
          >
            <RotateCcw className="w-4 h-4" /> Làm lại bài kiểm tra
          </button>
        </div>
      )}

      <div className="space-y-6">
        {QUIZ_QUESTIONS.map((q, idx) => {
          const userAns = selectedAnswers[q.id];
          const isCorrect = submitted && userAns === q.correct;
          const isWrong = submitted && userAns !== undefined && userAns !== q.correct;

          return (
            <div
              key={q.id}
              className={`p-5 sm:p-6 rounded-3xl border-2 transition-all bg-white shadow-sm ${
                submitted
                  ? isCorrect
                    ? 'border-emerald-400 bg-emerald-50/40'
                    : isWrong
                    ? 'border-rose-400 bg-rose-50/40'
                    : 'border-blue-100'
                  : 'border-blue-100 hover:border-blue-300'
              }`}
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                  {idx + 1}
                </span>
                <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">{q.question}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {q.options.map((opt, optIdx) => {
                  const isSelected = userAns === optIdx;
                  return (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`text-left p-3.5 rounded-2xl text-xs font-bold border-2 transition-all ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600 shadow-md font-black'
                          : 'bg-sky-50/50 text-slate-800 border-sky-100 hover:bg-sky-100/80 hover:border-blue-300'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs">
                  <p className={`font-bold flex items-center gap-1.5 ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                    {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    Đáp án đúng: {q.options[q.correct]}
                  </p>
                  <p className="text-slate-600 mt-1 italic">💡 {q.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={Object.keys(selectedAnswers).length < QUIZ_QUESTIONS.length}
            className="bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-black px-10 py-3.5 rounded-2xl shadow-xl border border-orange-300 transition-all text-sm"
          >
            Nộp bài & Xem điểm
          </button>
        </div>
      )}
    </div>
  );
};
