import { QuizQuestion } from '../types';

export const UNITS_LIST = [
  { id: 'ALL', name: 'Tổng hợp tất cả các bài' },
  { id: 'UNIT_1', name: 'Unit 1: Family Life (Cuộc sống gia đình)' },
  { id: 'UNIT_2', name: 'Unit 2: Humans and the Environment (Con người & Môi trường)' },
  { id: 'UNIT_3', name: 'Unit 3: Music (Âm nhạc)' },
];

export const QUESTION_BANK: QuizQuestion[] = [
  // --- UNIT 1: NHẬN BIẾT ---
  {
    id: 101,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Which of the following words means 'a person who earns money to support their family'?",
    options: ["A. Homemaker", "B. Breadwinner", "C. Housekeeper", "D. Babysitter"],
    correct: 1,
    difficulty: 'NHAN_BIET',
    category: 'Từ vựng',
    explanation: "Breadwinner (/ˈbredwɪnə(r)/) nghĩa là người trụ cột kiếm tiền nuôi gia đình.",
    teacherNote: "Ghi nhớ: Breadwinner = Trụ cột tài chính, Homemaker = Người nội trợ."
  },
  {
    id: 102,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Which of the following words contains the consonant blend /br/?",
    options: ["A. crash", "B. track", "C. breadwinner", "D. cream"],
    correct: 2,
    difficulty: 'NHAN_BIET',
    category: 'Phát âm',
    explanation: "'breadwinner' bắt đầu bằng phụ âm kép /br/. Các từ khác: crash (/kr/), track (/tr/), cream (/kr/).",
    teacherNote: "Hãy phát âm bật hơi âm /br/ rõ ràng khi đọc bread, breakfast, brown."
  },
  {
    id: 103,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Choose the correct word to complete the sentence: 'My father cleans the house and does the _____ lifting.'",
    options: ["A. heavy", "B. strong", "C. hard", "D. big"],
    correct: 0,
    difficulty: 'NHAN_BIET',
    category: 'Từ vựng',
    explanation: "Cụm từ cố định (collocation): 'do the heavy lifting' = làm việc nặng nhọc.",
    teacherNote: "Trong bài học Unit 1, 'heavy lifting' là một trong các cụm phân chia công việc nhà."
  },
  {
    id: 104,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Which of the following time expressions is a common signal word for the Present Continuous tense?",
    options: ["A. every day", "B. at the moment", "C. twice a week", "D. usually"],
    correct: 1,
    difficulty: 'NHAN_BIET',
    category: 'Ngữ pháp',
    explanation: "'at the moment' (ngay lúc này) là dấu hiệu nhận biết của thì Hiện tại tiếp diễn.",
    teacherNote: "Khi thấy 'at the moment', 'now', 'Look!', 'Listen!' hãy chú ý công thức am/is/are + V-ing."
  },
  {
    id: 105,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "What does the phrase 'shop for groceries' mean?",
    options: ["A. Do the laundry", "B. Put out the rubbish", "C. Buy food and household goods", "D. Wash the dishes"],
    correct: 2,
    difficulty: 'NHAN_BIET',
    category: 'Từ vựng',
    explanation: "'Groceries' là thực phẩm và hàng tạp hóa sinh hoạt hàng ngày.",
    teacherNote: "Lưu ý 'groceries' luôn ở dạng số nhiều."
  },
  {
    id: 106,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Which of the following words starts with the consonant sound /tr/?",
    options: ["A. tree", "B. brown", "C. crane", "D. crash"],
    correct: 0,
    difficulty: 'NHAN_BIET',
    category: 'Phát âm',
    explanation: "'tree' đọc là /triː/ với âm /tr/. 'brown' (/br/), 'crane' (/kr/).",
    teacherNote: "Âm /tr/ phát âm uốn lưỡi nhẹ, khác với âm /ch/."
  },

  // --- UNIT 1: THÔNG HIỂU ---
  {
    id: 107,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Choose the correct form of the verb in brackets: 'Look! My mother (cook) _____ dinner in the kitchen.'",
    options: ["A. cooks", "B. is cooking", "C. cook", "D. is cook"],
    correct: 1,
    difficulty: 'THONG_HIEU',
    category: 'Ngữ pháp',
    explanation: "Có mệnh lệnh từ 'Look!' báo hiệu hành động đang diễn ra tại thời điểm nói -> chia 'is cooking'.",
    teacherNote: "Chủ ngữ 'My mother' là ngôi thứ 3 số ít nên dùng 'is' + V-ing."
  },
  {
    id: 108,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Choose the correct sentence that describes the daily routine of Nam's family:",
    options: [
      "A. Nam's family is dividing the housework equal every day.",
      "B. Nam's family divides the housework equally every day.",
      "C. Nam's family divide housework equal every day.",
      "D. Nam's family is divided housework equally every day."
    ],
    correct: 1,
    difficulty: 'THONG_HIEU',
    category: 'Ngữ pháp',
    explanation: "Hành động lặp đi lặp lại 'every day' dùng Thì Hiện tại đơn. Trạng từ 'equally' bổ nghĩa cho động từ 'divides'.",
    teacherNote: "Phải dùng trạng từ 'equally' (một cách bình đẳng/đều đặn) thay vì tính từ 'equal'."
  },
  {
    id: 109,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Find the underlined part that needs correction in the following sentence: 'I am wanting to buy some groceries for dinner now.'",
    options: ["A. am wanting", "B. to buy", "C. groceries", "D. for dinner"],
    correct: 0,
    difficulty: 'THONG_HIEU',
    category: 'Ngữ pháp',
    explanation: "'want' là động từ chỉ trạng thái (stative verb), không được dùng ở thì Hiện tại tiếp diễn. Phải sửa thành 'want'.",
    teacherNote: "Các động từ chỉ cảm xúc/tri thức như want, like, love, know, agree không chia tiếp diễn."
  },
  {
    id: 110,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "According to the Unit 1 reading passage, how does doing housework help cultivate 'gratitude' in children?",
    options: [
      "A. It helps children earn extra pocket money for savings.",
      "B. It fosters appreciation and respect for their parents' hard work.",
      "C. It helps children finish their school homework faster.",
      "D. It allows children to feel free to play video games."
    ],
    correct: 1,
    difficulty: 'THONG_HIEU',
    category: 'Đọc hiểu',
    explanation: "Bài đọc nêu: 'Doing chores helps develop children's gratitude to their parents... learn to appreciate all the hard work parents do.'",
    teacherNote: "'Gratitude' = lòng biết ơn. Đây là một giá trị đạo đức quan trọng trong bài đọc."
  },
  {
    id: 111,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Choose the most suitable response in conversation: 'Anna: Do you think teenagers should do housework?'",
    options: [
      "A. Minh: Yes, I strongly believe that it teaches them life skills.",
      "B. Minh: No, I don't care about dinner.",
      "C. Minh: I am preparing dinner now.",
      "D. Minh: She usually goes to school by bus."
    ],
    correct: 0,
    difficulty: 'THONG_HIEU',
    category: 'Giao tiếp',
    explanation: "'I strongly believe that...' là mẫu câu bày tỏ quan điểm mạnh mẽ (Strong opinion) học trong Everyday English.",
    teacherNote: "Hãy nhớ các cụm bày tỏ quan điểm: I strongly believe that..., In my opinion,..."
  },

  // --- UNIT 1: VẬN DỤNG ---
  {
    id: 112,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Choose the sentence that is closest in meaning to the original: 'Lan's habit is to do the laundry every Saturday.' (using 'usually')",
    options: [
      "A. Lan usually is doing the laundry every Saturday.",
      "B. Lan usually does the laundry on Saturdays.",
      "C. Lan does usually the laundry every Saturday.",
      "D. Lan is usually do the laundry on Saturdays."
    ],
    correct: 1,
    difficulty: 'VAN_DUNG',
    category: 'Ngữ pháp',
    explanation: "Trạng từ tần suất 'usually' đứng trước động từ thường 'does'. Diễn tả thói quen chia Hiện tại đơn.",
    teacherNote: "Vị trí trạng từ tần suất: Đứng trước động từ thường, đứng sau động từ tobe."
  },
  {
    id: 113,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Read the context and choose the correct verb forms: 'Usually, my mother (do) _____ the cooking, but today she (work) _____ late, so I (prepare) _____ dinner.'",
    options: [
      "A. does / works / prepare",
      "B. is doing / is working / am preparing",
      "C. does / is working / am preparing",
      "D. does / works / am preparing"
    ],
    correct: 2,
    difficulty: 'VAN_DUNG',
    category: 'Ngữ pháp',
    explanation: "'Usually' -> Hiện tại đơn (does); 'today she works late' & 'I am preparing' -> Tình huống tạm thời hôm nay dùng Hiện tại tiếp diễn (is working / am preparing).",
    teacherNote: "Đây chính là tình huống thực tế trong đoạn hội thoại Getting Started giữa Nam và Minh!"
  },
  {
    id: 114,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Choose the correct word form to complete the passage: 'Sharing housework helps children learn to take _____. They realize that they must finish their tasks even if they don't enjoy them.'",
    options: ["A. responsible", "B. responsibility", "C. responsibly", "D. irresponsibility"],
    correct: 1,
    difficulty: 'VAN_DUNG',
    category: 'Từ vựng',
    explanation: "Cụm từ 'take responsibility for sth' (chịu trách nhiệm). Cần dùng danh từ 'responsibility' sau động từ 'take'.",
    teacherNote: "Phân biệt từ loại: responsible (adj) - responsibility (n) - responsibly (adv)."
  },
  {
    id: 115,
    unitId: 'UNIT_1',
    unitName: 'Unit 1: Family Life',
    question: "Select the grammatically and semantically correct sentence about family roles:",
    options: [
      "A. My father is the breadwinner because he earns money for the family.",
      "B. My father is the homemaker because he earns money for the family.",
      "C. My father is the laundry because he earns money for the family.",
      "D. My father is heavy lifting because he earns money for the family."
    ],
    correct: 0,
    difficulty: 'VAN_DUNG',
    category: 'Từ vựng',
    explanation: "Breadwinner = người kiếm tiền nuôi gia đình. Homemaker = người làm nội trợ.",
    teacherNote: "Đáp án A hoàn toàn đúng về mặt danh từ chỉ người và mệnh đề nguyên nhân 'because'."
  },

  // --- UNIT 2 & OTHER UNITS: NHẬN BIẾT ---
  {
    id: 201,
    unitId: 'UNIT_2',
    unitName: 'Unit 2: Humans and Environment',
    question: "Which of the following terms refers to an environmentally friendly lifestyle?",
    options: ["A. Green lifestyle", "B. Modern lifestyle", "C. Fast lifestyle", "D. Old lifestyle"],
    correct: 0,
    difficulty: 'NHAN_BIET',
    category: 'Từ vựng',
    explanation: "'Green lifestyle' nghĩa là lối sống xanh, thân thiện với môi trường.",
    teacherNote: "Unit 2 tập trung vào chủ đề bảo vệ môi trường và giảm bớt dấu chân cacbon."
  },
  {
    id: 202,
    unitId: 'UNIT_2',
    unitName: 'Unit 2: Humans and Environment',
    question: "What does the term 'carbon footprint' refer to?",
    options: ["A. Footprints left on sand", "B. A stain caused by carbon", "C. The total amount of greenhouse gases produced by human activities", "D. A pair of athletic shoes"],
    correct: 2,
    difficulty: 'NHAN_BIET',
    category: 'Từ vựng',
    explanation: "'Carbon footprint' chỉ lượng khí nhà kính (chủ yếu là CO2) tạo ra do hoạt động của con người.",
    teacherNote: "Mục tiêu của lối sống xanh là 'reduce our carbon footprint'."
  },
  {
    id: 203,
    unitId: 'UNIT_3',
    unitName: 'Unit 3: Music',
    question: "Which term means 'an object or device used for producing musical sounds'?",
    options: ["A. Musical tool", "B. Musical instrument", "C. Musical device", "D. Musical equipment"],
    correct: 1,
    difficulty: 'NHAN_BIET',
    category: 'Từ vựng',
    explanation: "'Musical instrument' là nhạc cụ (đàn piano, ghi-ta, trống...).",
    teacherNote: "Unit 3 xoay quanh các thể loại âm nhạc và chương trình âm nhạc truyền hình."
  },

  // --- UNIT 2 & OTHER UNITS: THÔNG HIỂU ---
  {
    id: 204,
    unitId: 'UNIT_2',
    unitName: 'Unit 2: Humans and Environment',
    question: "Choose the correct passive form of the sentence: 'People drop plastic bags in the river.'",
    options: [
      "A. Plastic bags are dropped in the river by people.",
      "B. Plastic bags were dropped in the river.",
      "C. Plastic bags drop in the river.",
      "D. Plastic bags are drop in the river."
    ],
    correct: 0,
    difficulty: 'THONG_HIEU',
    category: 'Ngữ pháp',
    explanation: "Câu bị động Hiện tại đơn: S + am/is/are + V3/ed. Plastic bags (số nhiều) -> are dropped.",
    teacherNote: "Unit 2 ôn tập cấu trúc câu bị động (Passive voice)."
  },
  {
    id: 205,
    unitId: 'UNIT_3',
    unitName: 'Unit 3: Music',
    question: "Complete the sentence with the correct form of the verb in brackets: 'They decided _____ a live concert next month.'",
    options: ["A. organize", "B. to organize", "C. organizing", "D. organized"],
    correct: 1,
    difficulty: 'THONG_HIEU',
    category: 'Ngữ pháp',
    explanation: "Động từ 'decide' theo sau bởi To-Infinitive: decide to do something.",
    teacherNote: "Ghi nhớ các động từ + to-V: decide, want, plan, agree, hope."
  },

  // --- UNIT 2 & OTHER UNITS: VẬN DỤNG ---
  {
    id: 206,
    unitId: 'UNIT_2',
    unitName: 'Unit 2: Humans and Environment',
    question: "Choose the correct passive voice transformation: 'We should turn off electrical appliances when not in use.'",
    options: [
      "A. Electrical appliances should turned off when not in use.",
      "B. Electrical appliances should be turned off when not in use.",
      "C. Electrical appliances should be turn off when not in use.",
      "D. Electrical appliances are turned off by we."
    ],
    correct: 1,
    difficulty: 'VAN_DUNG',
    category: 'Ngữ pháp',
    explanation: "Bị động với động từ khuyết thiếu (Modal verb): S + modal + be + V3/ed -> should be turned off.",
    teacherNote: "Công thức bị động với should/can/must: Modal verb + BE + Past Participle."
  },
  {
    id: 207,
    unitId: 'UNIT_3',
    unitName: 'Unit 3: Music',
    question: "Choose the sentence that best combines the two sentences: 'The singer was tired. She performed brilliantly on stage.'",
    options: [
      "A. The singer was tired, but she performed brilliantly on stage.",
      "B. The singer was tired, so she performed brilliantly on stage.",
      "C. The singer was tired, or she performed brilliantly on stage.",
      "D. The singer was tired, and she performed brilliantly on stage."
    ],
    correct: 0,
    difficulty: 'VAN_DUNG',
    category: 'Ngữ pháp',
    explanation: "Mối quan hệ tương phản (mệt nhưng vẫn hát xuất sắc) cần dùng liên từ 'but'.",
    teacherNote: "Chú ý nghĩa các liên từ kết hợp: and (và), but (nhưng), or (hoặc), so (vì vậy)."
  }
];
