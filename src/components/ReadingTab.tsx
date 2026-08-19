import React, { useState } from 'react';
import { READING_QUESTIONS } from '../data/unit1Data';
import { BookOpen, Check, X, HelpCircle, Eye, EyeOff } from 'lucide-react';

interface ReadingTabProps {
  onCompleteActivity: (activityId: string) => void;
}

export const ReadingTab: React.FC<ReadingTabProps> = ({ onCompleteActivity }) => {
  const [showViText, setShowViText] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelectOption = (qId: string, option: string) => {
    setUserAnswers((prev) => ({ ...prev, [qId]: option }));
  };

  const handleCheckAnswers = () => {
    setSubmitted(true);
    onCompleteActivity('reading-comprehension');
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title Header */}
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/5 border border-amber-500/30 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-amber-500 text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full uppercase">
            Phần III - Trang 11 & 12
          </span>
          <h2 className="text-xl font-bold text-slate-900">READING: Benefits of Doing Housework</h2>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">
          Bài đọc phân tích những lợi ích thiết thực khi trẻ em làm việc nhà: rèn luyện kỹ năng sống (life skills), học cách chịu trách nhiệm (take responsibility), thể hiện lòng biết ơn (gratitude), thắt chặt tình cảm gia đình (family bonds) và phát triển nhân cách (character).
        </p>
      </div>

      {/* Main Reading Passage */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-500" />
            Đoạn văn đọc hiểu (Passage)
          </h3>
          <button
            onClick={() => setShowViText(!showViText)}
            className="flex items-center gap-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-lg transition-colors"
          >
            {showViText ? <EyeOff className="w-4 h-4 text-amber-600" /> : <Eye className="w-4 h-4 text-amber-600" />}
            {showViText ? 'Ẩn bản dịch Tiếng Việt' : 'Xem bản dịch Tiếng Việt'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* English Text */}
          <div className="space-y-4 text-slate-800 text-sm leading-relaxed bg-slate-50 p-5 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-900 text-base mb-2 text-amber-700">Benefits of doing housework</h4>
            <p>
              Most people think that housework is boring and is the responsibility of wives and mothers only. Many parents don't ask their children to do housework so that they have more time to play or study. However, studies show doing chores is good for children.
            </p>
            <p>
              Kids who do housework develop important life skills that they will need for the rest of their lives. Doing the laundry, cleaning the house, and taking care of others are among the important skills that children will need when they start their own families. These are the things that schools cannot fully teach, so it's important for children to learn them at home. Sharing housework also helps young people learn to take <span className="bg-amber-200 font-bold px-1 rounded">responsibility</span>. They know that they have to try to finish their tasks even though they do not enjoy doing them.
            </p>
            <p>
              Doing chores also helps develop children's <span className="bg-amber-200 font-bold px-1 rounded">gratitude</span> to their parents. When doing housework, they learn to appreciate all the hard work their parents do around the house for them. In addition, doing chores together helps <span className="bg-amber-200 font-bold px-1 rounded">strengthen</span> family <span className="bg-amber-200 font-bold px-1 rounded">bonds</span>, creating special moments between children and parents. It makes children feel they are members of a team.
            </p>
            <p>
              All in all, doing housework can bring a lot of benefits to children. It teaches them life skills and helps build their <span className="bg-amber-200 font-bold px-1 rounded">character</span>. Therefore, parents should encourage their kids to share the housework for their own good as well as the good of the whole family.
            </p>
          </div>

          {/* Vietnamese Translation (Toggleable) */}
          {showViText ? (
            <div className="space-y-4 text-slate-700 text-sm leading-relaxed bg-amber-50/60 p-5 rounded-xl border border-amber-200/80">
              <h4 className="font-bold text-amber-900 text-base mb-2">Bản dịch Tiếng Việt</h4>
              <p>
                Hầu hết mọi người cho rằng công việc nhà rất nhàm chán và chỉ là trách nhiệm của người vợ, người mẹ. Nhiều bậc cha mẹ không bảo con làm việc nhà để các em có thêm thời gian chơi hoặc học. Tuy nhiên, các nghiên cứu cho thấy làm việc nhà rất tốt cho trẻ em.
              </p>
              <p>
                Trẻ em làm việc nhà sẽ phát triển các kỹ năng sống quan trọng cần thiết cho suốt cuộc đời. Giặt quần áo, dọn dẹp nhà cửa và chăm sóc người khác là những kỹ năng quan trọng mà trẻ sẽ cần khi lập gia đình riêng. Đây là những điều nhà trường không thể dạy hết, vì vậy điều quan trọng là trẻ phải học ở nhà. Chia sẻ việc nhà cũng giúp giới trẻ học cách chịu trách nhiệm. Các em biết phải cố hoàn thành nhiệm vụ dù không thích.
              </p>
              <p>
                Làm việc nhà cũng giúp nuôi dưỡng lòng biết ơn của trẻ đối với cha mẹ. Khi làm việc nhà, các em biết trân trọng những công việc vất vả mà cha mẹ làm ở nhà cho mình. Ngoài ra, cùng làm việc nhà giúp thắt chặt tình cảm gia đình, tạo nên những khoảnh khắc đặc biệt giữa cha mẹ và con cái.
              </p>
              <p>
                Tóm lại, làm việc nhà mang lại nhiều lợi ích cho trẻ. Nó dạy trẻ kỹ năng sống và giúp hình thành nhân cách. Do đó, cha mẹ nên khuyến khích con cái chia sẻ việc nhà vì lợi ích của chính các em và cả gia đình.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl p-8 text-center text-slate-400 bg-slate-50/30">
              <BookOpen className="w-10 h-10 mb-2 opacity-50 text-amber-500" />
              <p className="text-xs font-semibold">Nhấn nút "Xem bản dịch Tiếng Việt" ở trên nếu bạn cần hỗ trợ hiểu nghĩa toàn bộ đoạn văn.</p>
            </div>
          )}
        </div>
      </div>

      {/* Reading Questions */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          Câu hỏi trắc nghiệm đọc hiểu (Comprehension Questions)
        </h3>
        <p className="text-xs text-slate-500 mb-6">Chọn đáp án chính xác nhất dựa trên nội dung bài đọc.</p>

        <div className="space-y-6">
          {READING_QUESTIONS.map((q) => {
            const selectedOpt = userAnswers[q.id];
            const isCorrect = submitted && selectedOpt === q.correctAnswer;
            return (
              <div key={q.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <p className="text-sm font-bold text-slate-900">{q.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options?.map((opt, optIdx) => (
                    <button
                      key={optIdx}
                      disabled={submitted}
                      onClick={() => handleSelectOption(q.id, opt)}
                      className={`text-left p-3 rounded-lg text-xs font-medium border transition-all ${
                        selectedOpt === opt
                          ? 'bg-amber-500 text-slate-950 font-bold border-amber-500 shadow-sm'
                          : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {submitted && (
                  <div className={`p-3 rounded-lg text-xs ${isCorrect ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}`}>
                    <p className="font-bold flex items-center gap-1">
                      {isCorrect ? <Check className="w-4 h-4 text-emerald-600" /> : <X className="w-4 h-4 text-rose-600" />}
                      {isCorrect ? 'Chính xác!' : `Đáp án đúng: ${q.correctAnswer}`}
                    </p>
                    <p className="mt-1 text-slate-600">{q.explanationVi}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleCheckAnswers}
            disabled={Object.keys(userAnswers).length < READING_QUESTIONS.length}
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow-md"
          >
            Kiểm tra đáp án Đọc hiểu
          </button>
        </div>
      </div>
    </div>
  );
};
