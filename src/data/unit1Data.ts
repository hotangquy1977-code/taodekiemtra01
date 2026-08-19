import { VocabItem, GrammarPoint, ExerciseQuestion } from '../types';

export const VOCABULARY_LIST: VocabItem[] = [
  {
    id: '1',
    word: 'breadwinner',
    phonetic: '/ˈbredwɪnə(r)/',
    partOfSpeech: 'n',
    meaningVi: 'Trụ cột gia đình (người đi làm kiếm tiền nuôi gia đình)',
    exampleEn: 'My dad is the breadwinner; he earns money for the family.',
    exampleVi: 'Bố tôi là trụ cột gia đình; ông ấy kiếm tiền nuôi cả nhà.',
    collocations: ['be the breadwinner', 'sole breadwinner']
  },
  {
    id: '2',
    word: 'homemaker',
    phonetic: '/ˈhəʊmmeɪkə(r)/',
    partOfSpeech: 'n',
    meaningVi: 'Người nội trợ (người quán xuyến công việc nhà và chăm sóc gia đình)',
    exampleEn: 'Mum is the homemaker, so she does the chores.',
    exampleVi: 'Mẹ là người nội trợ, vì vậy mẹ làm công việc nhà.',
    collocations: ['be a homemaker', 'full-time homemaker']
  },
  {
    id: '3',
    word: 'groceries',
    phonetic: '/ˈɡrəʊsəriz/',
    partOfSpeech: 'n (plural)',
    meaningVi: 'Thực phẩm và hàng hóa tạp hóa',
    exampleEn: 'Mum usually buys groceries at the supermarket on weekends.',
    exampleVi: 'Mẹ thường mua thực phẩm và tạp hóa ở siêu thị vào cuối tuần.',
    collocations: ['buy groceries', 'shop for groceries']
  },
  {
    id: '4',
    word: 'heavy lifting',
    phonetic: '/ˌhev.i ˈlɪf.tɪŋ/',
    partOfSpeech: 'n phrase',
    meaningVi: 'Công việc nặng nhọc (mang vác vật nặng)',
    exampleEn: 'Dad cleans the house and does the heavy lifting.',
    exampleVi: 'Bố dọn dẹp nhà cửa và làm những việc nặng nhọc.',
    collocations: ['do the heavy lifting']
  },
  {
    id: '5',
    word: 'housework',
    phonetic: '/ˈhaʊswɜːk/',
    partOfSpeech: 'n (uncountable)',
    meaningVi: 'Công việc nhà (nấu ăn, dọn dẹp, giặt giũ...)',
    exampleEn: 'We divide the housework equally in our family.',
    exampleVi: 'Chúng tôi chia sẻ công việc nhà đều đặn trong gia đình.',
    collocations: ['do housework', 'help with housework', 'divide housework']
  },
  {
    id: '6',
    word: 'laundry',
    phonetic: '/ˈlɔːndri/',
    partOfSpeech: 'n',
    meaningVi: 'Quần áo giặt, việc giặt ủi',
    exampleEn: 'My sister does the laundry every two days.',
    exampleVi: 'Chị gái tôi giặt quần áo hai ngày một lần.',
    collocations: ['do the laundry']
  },
  {
    id: '7',
    word: 'washing-up',
    phonetic: '/ˌwɒʃ.ɪŋˈʌp/',
    partOfSpeech: 'n',
    meaningVi: 'Việc rửa chén bát',
    exampleEn: 'I do the washing-up and put out the rubbish after dinner.',
    exampleVi: 'Tôi rửa chén bát và đi đổ rác sau bữa tối.',
    collocations: ['do the washing-up']
  },
  {
    id: '8',
    word: 'rubbish',
    phonetic: '/ˈrʌbɪʃ/',
    partOfSpeech: 'n',
    meaningVi: 'Rác thải',
    exampleEn: 'Please put out the rubbish before 8 PM.',
    exampleVi: 'Xin hãy mang rác ra ngoài trước 8 giờ tối.',
    collocations: ['put out the rubbish', 'take out the rubbish']
  },
  {
    id: '9',
    word: 'gratitude',
    phonetic: '/ˈɡrætɪtjuːd/',
    partOfSpeech: 'n',
    meaningVi: 'Lòng biết ơn',
    exampleEn: 'Doing chores shows gratitude to our parents.',
    exampleVi: 'Làm việc nhà thể hiện lòng biết ơn đối với cha mẹ.',
    collocations: ['express gratitude', 'feel gratitude']
  },
  {
    id: '10',
    word: 'strengthen family bonds',
    phonetic: '/ˈstreŋkθn ˈfæməli bɒndz/',
    partOfSpeech: 'v phrase',
    meaningVi: 'Củng cố gắn kết gia đình',
    exampleEn: 'Sharing chores helps strengthen family bonds.',
    exampleVi: 'Chia sẻ việc nhà giúp củng cố mối gắn kết gia đình.',
    collocations: ['strengthen bonds', 'family bonds']
  },
  {
    id: '11',
    word: 'responsibility',
    phonetic: '/rɪˌspɒnsəˈbɪləti/',
    partOfSpeech: 'n',
    meaningVi: 'Trách nhiệm, bổn phận',
    exampleEn: 'Children learn to take responsibility by helping at home.',
    exampleVi: 'Trẻ em học cách chịu trách nhiệm bằng cách giúp đỡ ở nhà.',
    collocations: ['take responsibility', 'be responsible for']
  },
  {
    id: '12',
    word: 'character',
    phonetic: '/ˈkærəktə(r)/',
    partOfSpeech: 'n',
    meaningVi: 'Tính cách, nhân cách',
    exampleEn: 'Doing housework helps build good character in children.',
    exampleVi: 'Làm việc nhà giúp xây dựng nhân cách tốt cho trẻ.',
    collocations: ['build character', 'good character']
  }
];

export const DIALOGUE_GETTING_STARTED = [
  { speaker: 'Nam', text: 'Hello, Minh.', textVi: 'Chào Minh.' },
  { speaker: 'Minh', text: "Hi, Nam. How are you? I'm going to play football at our school sports field with a few friends this evening. Are you free to join us?", textVi: 'Chào Nam. Bạn khỏe không? Chiều nay mình tính đi chơi đá bóng ở sân thể thao trường với mấy bạn. Bạn có rảnh tham gia không?' },
  { speaker: 'Nam', text: "I'd love to, but I'm afraid I can't. I'm preparing dinner.", textVi: 'Thích lắm chứ, nhưng mình sợ không được rồi. Mình đang chuẩn bị bữa tối.' },
  { speaker: 'Minh', text: "Really? Doesn't your mum cook?", textVi: 'Thật sao? Mẹ bạn không nấu ăn à?' },
  { speaker: 'Nam', text: "Oh, yes. My mum usually does the cooking, but she's working late today.", textVi: 'À có chứ. Mẹ mình thường nấu ăn, nhưng hôm nay mẹ phải làm việc muộn.' },
  { speaker: 'Minh', text: 'How about your sister, Lan? Does she help with the housework?', textVi: 'Còn em gái bạn, Lan thì sao? Em ấy có giúp làm việc nhà không?' },
  { speaker: 'Nam', text: "Yes. She often helps with the cooking. But she can't help today. She's studying for her exams.", textVi: 'Có chứ. Em ấy thường giúp nấu ăn. Nhưng hôm nay em ấy không giúp được vì đang ôn thi.' },
  { speaker: 'Minh', text: "I see. I never do the cooking. It's my mother's job.", textVi: 'Ra thế. Mình chẳng bao giờ nấu ăn cả. Đó là việc của mẹ mình.' },
  { speaker: 'Nam', text: 'Really? So how do you divide the household chores in your family?', textVi: 'Thật à? Thế gia đình bạn phân chia công việc nhà như thế nào?' },
  { speaker: 'Minh', text: 'Mum is the homemaker, so she does the chores. My dad is the breadwinner; he earns money. And we, the kids, study.', textVi: 'Mẹ là người nội trợ nên mẹ làm việc nhà. Bố mình là trụ cột kiếm tiền. Còn tụi mình, lũ trẻ, chỉ học thôi.' },
  { speaker: 'Nam', text: 'Well, in my family, we divide the housework equally - Mum usually cooks and shops for groceries; Dad cleans the house and does the heavy lifting.', textVi: 'À, ở nhà mình thì chia việc nhà đều lắm - Mẹ thường nấu ăn và đi chợ; Bố dọn dẹp nhà cửa và làm việc nặng.' },
  { speaker: 'Minh', text: 'What about you and your sister?', textVi: 'Còn bạn và em gái thì sao?' },
  { speaker: 'Nam', text: 'My sister does the laundry. I do the washing-up and put out the rubbish. We also help with the cooking when our mum is busy.', textVi: 'Em gái mình giặt đồ. Mình thì rửa bát và đi đổ rác. Khi mẹ bận, hai anh em cũng giúp nấu ăn nữa.' },
  { speaker: 'Minh', text: "That sounds fair! Anyway, I have to go now. See you later.", textVi: 'Nghe công bằng đấy! Thôi, mình phải đi rồi. Hẹn gặp lại sau nhé.' },
  { speaker: 'Nam', text: 'Bye. Have fun.', textVi: 'Tạm biệt. Chơi vui nhé.' }
];

export const GETTING_STARTED_TF_QUESTIONS = [
  {
    id: 'tf1',
    statement: "1. Nam's mother is cooking now.",
    correct: false,
    explanationVi: 'Sai (False). Nam nói "I\'m preparing dinner... she\'s working late today" (Hôm nay mẹ làm muộn nên Nam đang nấu ăn).'
  },
  {
    id: 'tf2',
    statement: "2. Everybody in Nam's family does some of the housework.",
    correct: true,
    explanationVi: 'Đúng (True). Gia đình Nam phân chia công việc đều: Mẹ nấu ăn/đi chợ, Bố dọn nhà/làm việc nặng, Lan giặt đồ, Nam rửa bát/đổ rác.'
  },
  {
    id: 'tf3',
    statement: "3. The children in Minh's family don't have to do any housework.",
    correct: true,
    explanationVi: 'Đúng (True). Minh nói "Mum is the homemaker... And we, the kids, study" (Bọn mình chỉ việc học, không phải làm việc nhà).'
  }
];

export const COLLOCATION_MATCHING = [
  { verb: 'put out', noun: 'the rubbish', meaningVi: 'Đổ rác' },
  { verb: 'do', noun: 'the laundry', meaningVi: 'Giặt quần áo' },
  { verb: 'shop for', noun: 'groceries', meaningVi: 'Mua thực phẩm / tạp hóa' },
  { verb: 'do', noun: 'the heavy lifting', meaningVi: 'Làm việc nặng nhọc' },
  { verb: 'do', noun: 'the washing-up', meaningVi: 'Rửa chén bát' }
];

export const GRAMMAR_EXPLANATION: GrammarPoint = {
  title: 'Thì Hiện tại đơn vs. Hiện tại tiếp diễn (Present Simple vs. Present Continuous)',
  descriptionVi: 'Học sinh cần nắm rõ sự khác biệt giữa hành động lặp đi lặp lại / thói quen và hành động đang diễn ra tại thời điểm nói.',
  usage: [
    {
      tense: 'Present Simple (Hiện tại đơn)',
      formula: 'S + V(s/es) | S + don\'t/doesn\'t + V-bare',
      keywords: ['usually', 'always', 'often', 'sometimes', 'every day', 'twice a week'],
      exampleEn: 'My mother cooks every day.',
      exampleVi: 'Mẹ tôi nấu ăn mỗi ngày (thói quen, hành động định kỳ).'
    },
    {
      tense: 'Present Continuous (Hiện tại tiếp diễn)',
      formula: 'S + am/is/are + V-ing',
      keywords: ['now', 'at the moment', 'today', 'currently', 'Look!', 'Listen!'],
      exampleEn: 'My mother isn\'t cooking now; she is working late.',
      exampleVi: 'Bây giờ mẹ tôi không nấu ăn; mẹ đang làm việc muộn (xảy ra lúc nói/thời điểm hiện tại).'
    }
  ],
  notes: [
    'Không dùng thì hiện tại tiếp diễn với động từ chỉ trạng thái (Stative Verbs) như: like, love, need, want, know, agree, believe, understand.',
    'Chủ ngữ số ít đi với is/does/s-es; chủ ngữ số nhiều đi với are/do/V-bare.'
  ]
};

export const PRONUNCIATION_SOUNDS = [
  { sound: '/br/', words: ['breadwinner', 'breakfast', 'brown', 'brush', 'brain', 'bread'] },
  { sound: '/kr/', words: ['crash', 'crane', 'cream', 'create'] },
  { sound: '/tr/', words: ['track', 'tree', 'train', 'trash', 'tread'] }
];

export const READING_QUESTIONS: ExerciseQuestion[] = [
  {
    id: 'rq1',
    question: '1. What do most people think about housework?',
    options: [
      'A. It is fun and exciting for children.',
      'B. It is boring and is the responsibility of wives and mothers only.',
      'C. It should be done by school teachers.',
      'D. It is easier than doing homework.'
    ],
    correctAnswer: 'B. It is boring and is the responsibility of wives and mothers only.',
    explanationVi: 'Đoạn 1 nêu: "Most people think that housework is boring and is the responsibility of wives and mothers only."'
  },
  {
    id: 'rq2',
    question: "2. Why don't many parents make their children do housework?",
    options: [
      'A. Because children are lazy.',
      'B. Because they want children to have more time to play or study.',
      'C. Because housework is dangerous.',
      'D. Because parents prefer doing it alone.'
    ],
    correctAnswer: 'B. Because they want children to have more time to play or study.',
    explanationVi: 'Đoạn 1 nêu: "Many parents don\'t ask their children to do housework so that they have more time to play or study."'
  },
  {
    id: 'rq3',
    question: '3. What are some important life skills children can learn when doing housework?',
    options: [
      'A. Cooking, cleaning the house, doing the laundry, taking care of others.',
      'B. Driving cars, operating heavy machinery.',
      'C. Earning money, managing big companies.',
      'D. Playing video games and football.'
    ],
    correctAnswer: 'A. Cooking, cleaning the house, doing the laundry, taking care of others.',
    explanationVi: 'Đoạn 2 liệt kê: Doing the laundry, cleaning the house, taking care of others.'
  },
  {
    id: 'rq4',
    question: '4. What do children learn as they finish their household tasks?',
    options: [
      'A. How to ask for more pocket money.',
      'B. They learn to take responsibility.',
      'C. They learn how to avoid hard work.',
      'D. They learn to criticize others.'
    ],
    correctAnswer: 'B. They learn to take responsibility.',
    explanationVi: 'Đoạn 2 ghi: "Sharing housework also helps young people learn to take responsibility."'
  },
  {
    id: 'rq5',
    question: '5. Why does sharing housework strengthen family bonds?',
    options: [
      'A. Because parents give money to children.',
      'B. Because children learn to appreciate parents\' hard work and create special moments together.',
      'C. Because families spend less money buying goods.',
      'D. Because it replaces school exams.'
    ],
    correctAnswer: 'B. Because children learn to appreciate parents\' hard work and create special moments together.',
    explanationVi: 'Đoạn 3 ghi: "learn to appreciate all the hard work their parents do... creating special moments between children and parents."'
  }
];

export const LOOKING_BACK_GRAMMAR_ERRORS = [
  {
    sentence: "1. I'm writing to you to tell you how much I'm wanting to see you.",
    errorWord: "I'm wanting",
    correction: "I want",
    reasonVi: "'want' là động từ chỉ trạng thái (stative verb), không chia thì hiện tại tiếp diễn."
  },
  {
    sentence: "2. Jack is away on business, so now I look after his dog.",
    errorWord: "look",
    correction: "am looking",
    reasonVi: "Có 'now' chỉ hành động đang diễn ra tạm thời ở hiện tại -> am looking after."
  },
  {
    sentence: "3. Nam's often looking untidy.",
    errorWord: "is often looking",
    correction: "often looks",
    reasonVi: "Diễn tả thói quen/đặc điểm có từ chỉ tần suất 'often' -> dùng Hiện tại đơn 'often looks'."
  },
  {
    sentence: "4. She can't answer the phone now. She cooks dinner.",
    errorWord: "cooks",
    correction: "is cooking",
    reasonVi: "Có 'now' và ngữ cảnh không nghe máy được -> đang nấu ăn -> is cooking."
  },
  {
    sentence: "5. Excuse me, do you read the newspaper? Could I borrow it?",
    errorWord: "do you read",
    correction: "are you reading",
    reasonVi: "Hỏi xem đối phương có 'đang đọc' tờ báo không để mượn -> are you reading."
  },
  {
    sentence: "6. What are your family doing in the evenings?",
    errorWord: "are ... doing",
    correction: "does ... do",
    reasonVi: "Hỏi về thói quen vào các buổi tối 'in the evenings' -> dùng Hiện tại đơn."
  }
];
