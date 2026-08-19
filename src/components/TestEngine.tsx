import React, { useState, useEffect } from 'react';
import { QuizQuestion, StudentProfile, CognitiveLevel, TestConfig, TestResult } from '../types';
import { QUESTION_BANK, UNITS_LIST } from '../data/questionBank';
import { ReportCard } from './ReportCard';
import {
  playGrandCorrectSound,
  playGentleEncouragementSound,
  triggerConfettiExplosion
} from '../utils/audioAndFx';
import {
  Play,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  RotateCcw,
  BookOpen,
  User,
  Sliders,
  CheckSquare,
  AlertTriangle,
  HelpCircle,
  FileText,
  Sparkles,
  Printer,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface TestEngineProps {
  studentProfile: StudentProfile | null;
  onOpenProfileModal: () => void;
  onCompleteActivity: (id: string) => void;
}

export const TestEngine: React.FC<TestEngineProps> = ({
  studentProfile,
  onOpenProfileModal,
  onCompleteActivity,
}) => {
  // Test Setup State
  const [testConfig, setTestConfig] = useState<TestConfig>({
    unitId: 'UNIT_1',
    questionCount: 10, // Default 10 questions, max 20
    difficulty: 'ALL',
  });

  // Test Execution State
  const [testState, setTestState] = useState<'SETUP' | 'TESTING' | 'RESULT'>('SETUP');
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [questionId: number]: number }>({});
  const [timeSpent, setTimeSpent] = useState(0); // in seconds
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [testResult, setTestResult] = useState<TestResult | null>(null);

  // Timer Effect
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  // Generate Teacher Comments helper
  const generateTeacherComments = (
    studentName: string,
    className: string,
    percentage: number,
    breakdown: {
      nhanBiet: { total: number; correct: number };
      thongHieu: { total: number; correct: number };
      vanDung: { total: number; correct: number };
    }
  ) => {
    let gradeLabel = '';
    let summary = '';
    let strengths: string[] = [];
    let improvements: string[] = [];
    let actionPlan = '';

    const thongHieuPct = breakdown.thongHieu.total > 0 ? Math.round((breakdown.thongHieu.correct / breakdown.thongHieu.total) * 100) : 100;
    const vanDungPct = breakdown.vanDung.total > 0 ? Math.round((breakdown.vanDung.correct / breakdown.vanDung.total) * 100) : 100;

    if (percentage >= 90) {
      gradeLabel = 'XUẤT SẮC (Grade A+)';
      summary = `Thầy Dương Đoàn rất tự hào về em ${studentName} (Lớp ${className})! Em đã đạt thành tích XUẤT SẮC (${percentage}%), thể hiện sự tập trung cao độ và vốn kiến thức Tiếng Anh 10 vô cùng vững vàng.`;
      strengths = [
        'Nắm thuộc lòng toàn bộ từ vựng & collocations trọng tâm của bài học.',
        'Phát âm chuẩn các phụ âm kép /br/, /kr/, /tr/ và nhận diện rất nhanh.',
        'Hiểu sâu bản chất các thì Hiện tại đơn, Hiện tại tiếp diễn & Động từ chỉ trạng thái (stative verbs).'
      ];
      improvements = [
        'Tiếp tục duy trì thói quen ôn luyện hàng ngày để giữ vững phong độ đỉnh cao.',
        'Thử sức thêm với các chủ đề bài học tiếp theo (Unit 2, Unit 3).'
      ];
      actionPlan = 'Tiếp tục ôn lại thẻ Flashcards và sẵn sàng bước vào các kỳ thi chính thức đạt điểm 10 tuyệt đối!';
    } else if (percentage >= 80) {
      gradeLabel = 'GIỎI (Grade A)';
      summary = `Chúc mừng em ${studentName} (Lớp ${className}) đã đạt kết quả GIỎI (${percentage}%)! Em nắm rất chắc lý thuyết và vận dụng thành thạo vào giải bài tập.`;
      strengths = [
        'Ghi nhớ tốt định nghĩa và ngữ cảnh sử dụng từ vựng.',
        'Thực hiện chính xác hầu hết các câu hỏi ở Mức Nhận biết và Mức Thông hiểu.'
      ];
      improvements = [
        'Chú ý hơn ở các câu hỏi Vận dụng viết lại câu để tránh mất điểm bẫy.',
        'Cần cẩn thận hơn khi chia động từ ở các câu có trạng từ chỉ tần suất.'
      ];
      actionPlan = 'Đọc kỹ lại phần giải thích chi tiết các câu chưa đúng bên dưới để chinh phục điểm Xuất sắc ở lần làm sau!';
    } else if (percentage >= 50) {
      gradeLabel = 'HOÀN THÀNH TỐT (Grade B)';
      summary = `Chúc mừng em ${studentName} (Lớp ${className}) đã HOÀN THÀNH TỐT bài kiểm tra (${percentage}%)! Em đã nắm vững lượng kiến thức nền tảng và có nhiều tiến bộ rõ rệt.`;
      strengths = [
        'Hoàn thành tốt các câu hỏi Mức Nhận biết từ vựng cơ bản và ngữ pháp chủ đạo.',
        'Có thái độ làm bài nghiêm túc, quyết tâm và quản lý thời gian hợp lý.'
      ];
      improvements = [
        `Cần củng cố thêm Mức Thông hiểu (${thongHieuPct}% đúng) và Mức Vận dụng (${vanDungPct}% đúng).`,
        'Xem kỹ lại quy tắc không chia tiếp diễn với stative verbs (want, love, know, agree).'
      ];
      actionPlan = 'Dành 15 phút ôn lại trang "Tài Liệu Unit 1" và thực hành lại bài test để bứt phá lên mức Giỏi & Xuất sắc!';
    } else {
      gradeLabel = 'HOÀN THÀNH (Grade C)';
      summary = `Em ${studentName} đã HOÀN THÀNH bài ôn tập (${percentage}%). Thầy tuyên dương tinh thần nỗ lực của em! Đừng lo lắng hay nản lòng, Thầy Dương Đoàn luôn ở bên hỗ trợ em bứt phá điểm số!`;
      strengths = [
        'Dũng cảm thử sức, hoàn thành trọn vẹn bài kiểm tra đến câu cuối cùng.'
      ];
      improvements = [
        'Cần ôn lại từ vựng trọng tâm trong phần Flashcards.',
        'Phân biệt rõ hơn giữa thì Hiện tại đơn và Hiện tại tiếp diễn.'
      ];
      actionPlan = 'Học lại bài giảng trong tab "Phương Pháp Học Lớp 10", xem kỹ giải thích chi tiết bên dưới và làm lại bài thi để nâng cao điểm số!';
    }

    return {
      gradeLabel,
      teacherComments: {
        summary,
        strengths,
        improvements,
        actionPlan
      }
    };
  };

  // Handle Start Test
  const handleStartTest = () => {
    if (!studentProfile || !studentProfile.studentName || !studentProfile.className) {
      onOpenProfileModal();
      return;
    }

    // Filter questions by unit and difficulty
    let pool = QUESTION_BANK.filter((q) => {
      const matchUnit = testConfig.unitId === 'ALL' || q.unitId === testConfig.unitId;
      const matchDiff = testConfig.difficulty === 'ALL' || q.difficulty === testConfig.difficulty;
      return matchUnit && matchDiff;
    });

    // Fallback if pool is empty
    if (pool.length === 0) {
      pool = QUESTION_BANK.filter((q) => testConfig.unitId === 'ALL' || q.unitId === testConfig.unitId);
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);

    // Take specified count (Max 20 as requested)
    const countToTake = Math.min(testConfig.questionCount, 20, shuffled.length);
    const selected = shuffled.slice(0, countToTake);

    setActiveQuestions(selected);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setTimeSpent(0);
    setIsTimerRunning(true);
    setTestState('TESTING');
  };

  // Handle Submit Test
  const handleSubmitTest = () => {
    setIsTimerRunning(false);

    let correctCount = 0;
    const breakdown = {
      nhanBiet: { total: 0, correct: 0 },
      thongHieu: { total: 0, correct: 0 },
      vanDung: { total: 0, correct: 0 },
    };

    activeQuestions.forEach((q) => {
      const isCorrect = userAnswers[q.id] === q.correct;
      if (isCorrect) correctCount++;

      if (q.difficulty === 'NHAN_BIET') {
        breakdown.nhanBiet.total++;
        if (isCorrect) breakdown.nhanBiet.correct++;
      } else if (q.difficulty === 'THONG_HIEU') {
        breakdown.thongHieu.total++;
        if (isCorrect) breakdown.thongHieu.correct++;
      } else if (q.difficulty === 'VAN_DUNG') {
        breakdown.vanDung.total++;
        if (isCorrect) breakdown.vanDung.correct++;
      }
    });

    const totalQ = activeQuestions.length;
    const percentage = Math.round((correctCount / totalQ) * 100);

    const selectedUnitObj = UNITS_LIST.find((u) => u.id === testConfig.unitId);
    const studentName = studentProfile?.studentName || 'Học sinh';
    const className = studentProfile?.className || 'Lớp 10';

    const { gradeLabel, teacherComments } = generateTeacherComments(
      studentName,
      className,
      percentage,
      breakdown
    );

    const testId = `RESULT-${Date.now().toString().slice(-6)}`;

    const resultData: TestResult = {
      id: testId,
      studentName,
      className,
      unitName: selectedUnitObj ? selectedUnitObj.name : 'Bộ đề tổng hợp',
      totalQuestions: totalQ,
      correctAnswers: correctCount,
      scorePercentage: percentage,
      timeSpentSeconds: timeSpent,
      completedAt: new Date().toLocaleString('vi-VN'),
      gradeLabel,
      breakdown,
      teacherComments,
    };

    // Save to LocalStorage History
    try {
      const existingHistoryStr = localStorage.getItem('GIA_SU_TIENG_ANH_10_TEST_HISTORY');
      const existingHistory: TestResult[] = existingHistoryStr ? JSON.parse(existingHistoryStr) : [];
      const updatedHistory = [resultData, ...existingHistory];
      localStorage.setItem('GIA_SU_TIENG_ANH_10_TEST_HISTORY', JSON.stringify(updatedHistory));
    } catch (e) {
      console.error(e);
    }

    setTestResult(resultData);
    setTestState('RESULT');
    onCompleteActivity('interactive-test');

    // Trigger powerful victory sound and confetti explosion if good score, or gentle encouraging sound if lower
    if (percentage >= 50) {
      playGrandCorrectSound();
      triggerConfettiExplosion();
    } else {
      playGentleEncouragementSound();
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${remainderSecs < 10 ? '0' : ''}${remainderSecs}`;
  };

  const getDifficultyBadge = (level: 'NHAN_BIET' | 'THONG_HIEU' | 'VAN_DUNG') => {
    switch (level) {
      case 'NHAN_BIET':
        return <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded-full text-xs font-bold">🟢 Mức 1: NHẬN BIẾT</span>;
      case 'THONG_HIEU':
        return <span className="bg-amber-100 text-amber-800 border border-amber-300 px-2.5 py-0.5 rounded-full text-xs font-bold">🟡 Mức 2: THÔNG HIỂU</span>;
      case 'VAN_DUNG':
        return <span className="bg-rose-100 text-rose-800 border border-rose-300 px-2.5 py-0.5 rounded-full text-xs font-bold">🔴 Mức 3: VẬN DỤNG</span>;
    }
  };

  // ---------------- MÀN HÌNH 1: THIẾT LẬP ĐỀ THI (SETUP) ----------------
  if (testState === 'SETUP') {
    return (
      <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
        {/* Banner Welcome */}
        <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-amber-500/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <BookOpen className="w-48 h-48 text-amber-400" />
          </div>

          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-slate-950 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                Hệ Thống Gia Sư 1-1
              </span>
              <span className="text-amber-300 text-xs font-semibold">Giáo viên hướng dẫn: Dương Đoàn</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Hệ Thống Luyện Tập & Ôn Tập Tiếng Anh 10
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Tùy chỉnh đề thi kiểm tra theo đúng nhu cầu học tập: Lựa chọn bài học, mức độ nhận thức (Nhận biết, Thông hiểu, Vận dụng) và số lượng câu hỏi (tối đa 20 câu/lần làm).
            </p>
          </div>
        </div>

        {/* Form Config Panel */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-500" />
              Thiết Lập Thông Tin & Cấu Trúc Đề Thi
            </h3>
            {studentProfile && (
              <button
                onClick={onOpenProfileModal}
                className="text-xs font-bold text-amber-600 hover:text-amber-700 underline"
              >
                Đổi thông tin học sinh
              </button>
            )}
          </div>

          {/* Student Profile Alert */}
          {!studentProfile || !studentProfile.studentName ? (
            <div className="bg-amber-50 border-2 border-dashed border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-amber-900">
              <div className="flex items-center gap-3">
                <User className="w-6 h-6 text-amber-600 shrink-0" />
                <div>
                  <p className="font-bold text-xs sm:text-sm">Chưa có thông tin học sinh!</p>
                  <p className="text-xs text-amber-700">Vui lòng nhập Tên và Lớp học trước khi bắt đầu làm đề thi.</p>
                </div>
              </div>
              <button
                onClick={onOpenProfileModal}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs shrink-0 shadow-sm transition-all"
              >
                Nhập Tên & Lớp
              </button>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-base shadow-sm">
                  {studentProfile.studentName[0]?.toUpperCase()}
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Học sinh làm bài:</p>
                  <p className="text-sm font-black text-slate-900">
                    {studentProfile.studentName} <span className="text-amber-600">({studentProfile.className})</span>
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                ✓ Sẵn sàng làm bài
              </span>
            </div>
          )}

          {/* 1. Chọn bài học (Topic/Unit) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              1. CHỌN BÀI HỌC (TOPIC / UNIT):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {UNITS_LIST.map((unit) => {
                const isSelected = testConfig.unitId === unit.id;
                return (
                  <button
                    key={unit.id}
                    onClick={() => setTestConfig({ ...testConfig, unitId: unit.id })}
                    className={`p-4 rounded-2xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md ring-2 ring-amber-400'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>{unit.name}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 shrink-0 text-slate-950" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Chọn Mức Độ Nhận Thức (Difficulty Level) */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              2. CHỌN MỨC ĐỘ NHẬN THỨC (COGNITIVE LEVEL):
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'ALL', label: 'TỔNG HỢP 3 MỨC ĐỘ', desc: 'Bao gồm cả Nhận biết, Thông hiểu, Vận dụng' },
                { id: 'NHAN_BIET', label: '🟢 NHẬN BIẾT', desc: 'Kiến thức cơ bản, từ vựng, nhận diện' },
                { id: 'THONG_HIEU', label: '🟡 THÔNG HIỂU', desc: 'Hiểu bản chất ngữ pháp, ngữ cảnh' },
                { id: 'VAN_DUNG', label: '🔴 VẬN DỤNG', desc: 'Viết lại câu, giải thích lỗi sai' },
              ].map((diff) => {
                const isSelected = testConfig.difficulty === diff.id;
                return (
                  <button
                    key={diff.id}
                    onClick={() => setTestConfig({ ...testConfig, difficulty: diff.id as CognitiveLevel })}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      isSelected
                        ? 'bg-slate-900 text-amber-400 border-slate-900 ring-2 ring-amber-400 shadow-md'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <p className="font-black text-xs">{diff.label}</p>
                    <p className="text-[10px] mt-1 opacity-80 leading-tight">{diff.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Chọn Số Lượng Câu Hỏi (Max 20) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                3. CHỌN SỐ LƯỢNG CÂU HỎI (TỐI ĐA 20 CÂU / LẦN LÀM):
              </label>
              <span className="text-sm font-black text-amber-600 bg-amber-100 px-3 py-0.5 rounded-full">
                {testConfig.questionCount} Câu
              </span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[5, 10, 15, 20].map((num) => {
                const isSelected = testConfig.questionCount === num;
                return (
                  <button
                    key={num}
                    onClick={() => setTestConfig({ ...testConfig, questionCount: num })}
                    className={`py-3 rounded-2xl font-black text-sm border transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {num} Câu
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start Button */}
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={handleStartTest}
              className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-base px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>BẮT ĐẦU LÀM BÀI TẬP (CÓ TÍNH THỜI GIAN)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- MÀN HÌNH 2: ĐANG LÀM BÀI THI (TESTING) ----------------
  if (testState === 'TESTING') {
    const currentQuestion = activeQuestions[currentQuestionIndex];
    const answeredCount = Object.keys(userAnswers).length;

    return (
      <div className="space-y-6 animate-fadeIn max-w-5xl mx-auto">
        {/* Top Control Bar */}
        <div className="bg-slate-900 text-white rounded-2xl p-4 border border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-sm">
              {studentProfile?.studentName[0]?.toUpperCase()}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200">{studentProfile?.studentName}</p>
              <p className="text-[10px] text-amber-400 font-semibold">Lớp: {studentProfile?.className} | GV: Dương Đoàn</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 bg-slate-800 px-3.5 py-1.5 rounded-xl border border-slate-700 text-amber-400 font-mono font-bold text-sm">
              <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Thời gian: {formatTime(timeSpent)}</span>
            </div>

            <div className="text-xs text-slate-300">
              Đã làm: <strong className="text-emerald-400">{answeredCount}</strong> / {activeQuestions.length} câu
            </div>

            <button
              onClick={handleSubmitTest}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-4 py-2 rounded-xl text-xs shadow-md transition-all"
            >
              Nộp Bài
            </button>
          </div>
        </div>

        {/* Question Cards & Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Question View */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
            {/* Question Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="bg-slate-900 text-white text-xs font-black px-3 py-1 rounded-xl">
                  CÂU {currentQuestionIndex + 1} / {activeQuestions.length}
                </span>
                <span className="bg-slate-100 text-slate-700 text-xs font-bold px-2.5 py-1 rounded-xl">
                  {currentQuestion.category}
                </span>
              </div>
              <div>{getDifficultyBadge(currentQuestion.difficulty)}</div>
            </div>

            {/* Question Title */}
            <div className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {currentQuestion.question}
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, optIdx) => {
                const isSelected = userAnswers[currentQuestion.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    onClick={() =>
                      setUserAnswers({
                        ...userAnswers,
                        [currentQuestion.id]: optIdx,
                      })
                    }
                    className={`w-full text-left p-4 rounded-2xl border text-sm font-semibold transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md font-bold'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>{option}</span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-bold ${
                        isSelected
                          ? 'border-slate-950 bg-slate-950 text-amber-400'
                          : 'border-slate-300 bg-white text-slate-400'
                      }`}
                    >
                      {isSelected ? '✓' : ''}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                disabled={currentQuestionIndex === 0}
                onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs transition-all"
              >
                <ChevronLeft className="w-4 h-4" /> Câu trước
              </button>

              {currentQuestionIndex < activeQuestions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestionIndex((prev) => Math.min(activeQuestions.length - 1, prev + 1))}
                  className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs shadow-md transition-all"
                >
                  Câu tiếp <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleSubmitTest}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-6 py-2.5 rounded-xl text-xs shadow-lg transition-all"
                >
                  Hoàn thành & Nộp bài
                </button>
              )}
            </div>
          </div>

          {/* Question Palette Sidebar */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 space-y-4 h-fit">
            <h4 className="text-xs font-black uppercase text-slate-800 border-b border-slate-100 pb-2">
              Danh Sách Câu Hỏi ({answeredCount}/{activeQuestions.length})
            </h4>

            <div className="grid grid-cols-5 gap-2">
              {activeQuestions.map((q, idx) => {
                const isAnswered = userAnswers[q.id] !== undefined;
                const isCurrent = currentQuestionIndex === idx;

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={`w-9 h-9 rounded-xl font-bold text-xs transition-all flex items-center justify-center ${
                      isCurrent
                        ? 'ring-2 ring-amber-500 ring-offset-2 bg-slate-900 text-amber-400 font-black'
                        : isAnswered
                        ? 'bg-emerald-500 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-1 text-[11px] text-slate-500">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-emerald-500 inline-block"></span>
                <span>Đã chọn đáp án</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block"></span>
                <span>Chưa chọn</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- MÀN HÌNH 3: KẾT QUẢ & PHIẾU ĐIỂM (RESULT) ----------------
  if (testState === 'RESULT' && testResult) {
    return (
      <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
        {/* Formal Report Card Component */}
        <ReportCard
          result={testResult}
          onRetake={() => setTestState('SETUP')}
          showRetakeBtn={true}
        />

        {/* Detailed Question Review */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          <h3 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
            XEM LẠI CHI TIẾT TỪNG CÂU HỎI VÀ LỜI GIẢNG
          </h3>

          <div className="space-y-6">
            {activeQuestions.map((q, idx) => {
              const userAns = userAnswers[q.id];
              const isCorrect = userAns === q.correct;

              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-2xl border space-y-3 ${
                    isCorrect
                      ? 'bg-emerald-50/40 border-emerald-300'
                      : 'bg-rose-50/40 border-rose-300'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-black text-xs text-slate-900">
                      Câu {idx + 1}: {q.category}
                    </span>
                    <div>{getDifficultyBadge(q.difficulty)}</div>
                  </div>

                  <p className="text-sm font-bold text-slate-900">{q.question}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold">
                    {q.options.map((opt, optIdx) => {
                      const isUserChoice = userAns === optIdx;
                      const isRightAns = q.correct === optIdx;

                      return (
                        <div
                          key={optIdx}
                          className={`p-2.5 rounded-xl border flex items-center justify-between ${
                            isRightAns
                              ? 'bg-emerald-500 text-white border-emerald-500 font-bold'
                              : isUserChoice
                              ? 'bg-rose-500 text-white border-rose-500 font-bold'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          <span>{opt}</span>
                          {isRightAns && <span>✓ Đáp án đúng</span>}
                          {isUserChoice && !isRightAns && <span>✗ Bạn chọn</span>}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3 bg-white/80 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
                    <p className="font-bold text-amber-800">💡 Giải thích đáp án:</p>
                    <p>{q.explanation}</p>
                    {q.teacherNote && (
                      <p className="text-slate-600 italic border-l-2 border-amber-500 pl-2 mt-1">
                        👨‍🏫 Lời giảng thầy Dương Đoàn: {q.teacherNote}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return null;
};
