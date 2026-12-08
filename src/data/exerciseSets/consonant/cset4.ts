import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 04 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_4: PracticeExamSet = {
  id: 304,
  title: 'Bộ Đề Phụ Âm 04: Trường học',
  subtitle: 'Phụ âm /k/ /ɡ/ /t/ /d/ (đầu) · /k/ /t/ /d/ (cuối)',
  badge: 'Phụ âm',
  topic: 'School & Study',
  icon: '🏫',
  description: 'Luyện phụ âm /k/ /ɡ/ /t/ /d/ (đầu) · /k/ /t/ /d/ (cuối) qua chủ đề trường học. Phiên âm giọng Anh, theo bộ đề Word số 04.',
  exercise1: [
    {
      id: 1,
      wordA: 'coat',
      ipaA: '/kəʊt/',
      meaningA: 'áo khoác',
      wordB: 'goat',
      ipaB: '/ɡəʊt/',
      meaningB: 'con dê',
      targetAudioWord: 'coat',
      correctChoice: 'A',
      explanation: "Cô đọc 'coat' /kəʊt/ có âm đầu /k/. Còn 'goat' /ɡəʊt/ có âm đầu /ɡ/."
    },
    {
      id: 2,
      wordA: 'glass',
      ipaA: '/ɡlɑːs/',
      meaningA: 'cái cốc thủy tinh',
      wordB: 'class',
      ipaB: '/klɑːs/',
      meaningB: 'lớp học',
      targetAudioWord: 'class',
      correctChoice: 'B',
      explanation: "Cô đọc 'class' /klɑːs/ có âm đầu /k/. Còn 'glass' /ɡlɑːs/ có âm đầu /ɡ/."
    },
    {
      id: 3,
      wordA: 'seat',
      ipaA: '/siːt/',
      meaningA: 'chỗ ngồi',
      wordB: 'seed',
      ipaB: '/siːd/',
      meaningB: 'hạt giống',
      targetAudioWord: 'seed',
      correctChoice: 'B',
      explanation: "Cô đọc 'seed' /siːd/ có âm cuối /d/. Còn 'seat' /siːt/ có âm cuối /t/."
    },
    {
      id: 4,
      wordA: 'time',
      ipaA: '/taɪm/',
      meaningA: 'thời gian',
      wordB: 'dime',
      ipaB: '/daɪm/',
      meaningB: 'đồng 10 xu',
      targetAudioWord: 'time',
      correctChoice: 'A',
      explanation: "Cô đọc 'time' /taɪm/ có âm đầu /t/. Còn 'dime' /daɪm/ có âm đầu /d/."
    },
    {
      id: 5,
      wordA: 'cape',
      ipaA: '/keɪp/',
      meaningA: 'áo choàng',
      wordB: 'tape',
      ipaB: '/teɪp/',
      meaningB: 'băng dính',
      targetAudioWord: 'tape',
      correctChoice: 'B',
      explanation: "Cô đọc 'tape' /teɪp/ có âm đầu /t/. Còn 'cape' /keɪp/ có âm đầu /k/."
    },
    {
      id: 6,
      wordA: 'bat',
      ipaA: '/bæt/',
      meaningA: 'con dơi / cây gậy',
      wordB: 'back',
      ipaB: '/bæk/',
      meaningB: 'phía sau / lưng',
      targetAudioWord: 'back',
      correctChoice: 'B',
      explanation: "Cô đọc 'back' /bæk/ có âm cuối /k/. Còn 'bat' /bæt/ có âm cuối /t/."
    },
    {
      id: 7,
      wordA: 'tie',
      ipaA: '/taɪ/',
      meaningA: 'cà vạt',
      wordB: 'die',
      ipaB: '/daɪ/',
      meaningB: 'chết',
      targetAudioWord: 'die',
      correctChoice: 'B',
      explanation: "Cô đọc 'die' /daɪ/ có âm đầu /d/. Còn 'tie' /taɪ/ có âm đầu /t/."
    },
    {
      id: 8,
      wordA: 'bet',
      ipaA: '/bet/',
      meaningA: 'đánh cược',
      wordB: 'bed',
      ipaB: '/bed/',
      meaningB: 'cái giường',
      targetAudioWord: 'bed',
      correctChoice: 'B',
      explanation: "Cô đọc 'bed' /bed/ có âm cuối /d/. Còn 'bet' /bet/ có âm cuối /t/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'board', ipa: '/bɔːd/', meaning: 'cái bảng', symbol: '/d/ (cuối)' },
    { id: 'B', word: 'write', ipa: '/raɪt/', meaning: 'viết', symbol: '/t/ (cuối)' },
    { id: 'C', word: 'table', ipa: '/ˈteɪbl̩/', meaning: 'cái bàn', symbol: '/t/ (đầu)' },
    { id: 'D', word: 'class', ipa: '/klɑːs/', meaning: 'lớp học', symbol: '/k/ (đầu)' },
    { id: 'E', word: 'chalk', ipa: '/tʃɔːk/', meaning: 'phấn viết bảng', symbol: '/k/ (cuối)' },
    { id: 'F', word: 'game', ipa: '/ɡeɪm/', meaning: 'trò chơi', symbol: '/ɡ/ (đầu)' },
    { id: 'G', word: 'drawing', ipa: '/ˈdrɔːɪŋ/', meaning: 'bức vẽ', symbol: '/d/ (đầu)' }
  ],
  exercise2Symbols: [
    { symbol: '/k/ (đầu)', targetWordId: 'D', word: 'class', explanation: "Âm /k/ là âm đầu của từ 'class' /klɑːs/: cuống lưỡi chạm vòm mềm rồi bật, cổ không rung." },
    { symbol: '/ɡ/ (đầu)', targetWordId: 'F', word: 'game', explanation: "Âm /ɡ/ là âm đầu của từ 'game' /ɡeɪm/: cuống lưỡi chạm vòm mềm rồi bật, cổ rung." },
    { symbol: '/t/ (đầu)', targetWordId: 'C', word: 'table', explanation: "Âm /t/ là âm đầu của từ 'table' /ˈteɪbl̩/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (đầu)', targetWordId: 'G', word: 'drawing', explanation: "Âm /d/ là âm đầu của từ 'drawing' /ˈdrɔːɪŋ/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." },
    { symbol: '/k/ (cuối)', targetWordId: 'E', word: 'chalk', explanation: "Âm /k/ là âm cuối của từ 'chalk' /tʃɔːk/: cuống lưỡi chạm vòm mềm rồi bật, cổ không rung." },
    { symbol: '/t/ (cuối)', targetWordId: 'B', word: 'write', explanation: "Âm /t/ là âm cuối của từ 'write' /raɪt/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (cuối)', targetWordId: 'A', word: 'board', explanation: "Âm /d/ là âm cuối của từ 'board' /bɔːd/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /k/, /ɡ/, /t/, /d/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'desk', ipa: '/desk/', targetSymbol: '/d/', meaning: 'bàn học' },
      { word: 'glue', ipa: '/ɡluː/', targetSymbol: '/ɡ/', meaning: 'keo dán' },
      { word: 'table', ipa: '/ˈteɪbl̩/', targetSymbol: '/t/', meaning: 'cái bàn' },
      { word: 'test', ipa: '/test/', targetSymbol: '/t/', meaning: 'bài kiểm tra' },
      { word: 'crayon', ipa: '/ˈkreɪɒn/', targetSymbol: '/k/', meaning: 'bút sáp màu' },
      { word: 'dictionary', ipa: '/ˈdɪkʃənri/', targetSymbol: '/d/', meaning: 'từ điển' },
      { word: 'grade', ipa: '/ɡreɪd/', targetSymbol: '/ɡ/', meaning: 'điểm / lớp' },
      { word: 'class', ipa: '/klɑːs/', targetSymbol: '/k/', meaning: 'lớp học' },
      { word: 'computer', ipa: '/kəmˈpjuːtə/', targetSymbol: '/k/', meaning: 'máy tính' },
      { word: 'teacher', ipa: '/ˈtiːtʃə/', targetSymbol: '/t/', meaning: 'giáo viên' },
      { word: 'game', ipa: '/ɡeɪm/', targetSymbol: '/ɡ/', meaning: 'trò chơi' },
      { word: 'drawing', ipa: '/ˈdrɔːɪŋ/', targetSymbol: '/d/', meaning: 'bức vẽ' }
    ],
    houses: [
      { symbol: '/k/', soundName: 'âm đầu', words: ['class', 'crayon', 'computer'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ɡ/', soundName: 'âm đầu', words: ['glue', 'game', 'grade'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/t/', soundName: 'âm đầu', words: ['table', 'teacher', 'test'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/d/', soundName: 'âm đầu', words: ['desk', 'drawing', 'dictionary'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 3 ngôi nhà /k/, /t/, /d/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'chalk', ipa: '/tʃɔːk/', targetSymbol: '/k/', meaning: 'phấn viết bảng' },
      { word: 'ink', ipa: '/ɪŋk/', targetSymbol: '/k/', meaning: 'mực' },
      { word: 'write', ipa: '/raɪt/', targetSymbol: '/t/', meaning: 'viết' },
      { word: 'sit', ipa: '/sɪt/', targetSymbol: '/t/', meaning: 'ngồi' },
      { word: 'word', ipa: '/wɜːd/', targetSymbol: '/d/', meaning: 'từ' },
      { word: 'paint', ipa: '/peɪnt/', targetSymbol: '/t/', meaning: 'sơn / tô màu' },
      { word: 'board', ipa: '/bɔːd/', targetSymbol: '/d/', meaning: 'cái bảng' },
      { word: 'read', ipa: '/riːd/', targetSymbol: '/d/', meaning: 'đọc' },
      { word: 'book', ipa: '/bʊk/', targetSymbol: '/k/', meaning: 'quyển sách' }
    ],
    houses: [
      { symbol: '/k/', soundName: 'âm cuối', words: ['book', 'chalk', 'ink'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/t/', soundName: 'âm cuối', words: ['write', 'sit', 'paint'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/d/', soundName: 'âm cuối', words: ['board', 'read', 'word'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'desk',
      templateIpa: '/_esk/',
      meaning: 'bàn học',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'A',
      fullIpa: '/desk/',
      explanation: "Từ 'desk' đọc là /desk/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 2,
      word: 'read',
      templateIpa: '/riː_/',
      meaning: 'đọc',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'B',
      fullIpa: '/riːd/',
      explanation: "Từ 'read' đọc là /riːd/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 3,
      word: 'write',
      templateIpa: '/raɪ_/',
      meaning: 'viết',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'B',
      fullIpa: '/raɪt/',
      explanation: "Từ 'write' đọc là /raɪt/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 4,
      word: 'class',
      templateIpa: '/_lɑːs/',
      meaning: 'lớp học',
      choiceA: 'k',
      choiceB: 'ɡ',
      correctChoice: 'A',
      fullIpa: '/klɑːs/',
      explanation: "Từ 'class' đọc là /klɑːs/, âm còn thiếu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung), nên chọn k."
    },
    {
      id: 5,
      word: 'glue',
      templateIpa: '/_luː/',
      meaning: 'keo dán',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'A',
      fullIpa: '/ɡluː/',
      explanation: "Từ 'glue' đọc là /ɡluː/, âm còn thiếu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung), nên chọn ɡ."
    },
    {
      id: 6,
      word: 'book',
      templateIpa: '/bʊ_/',
      meaning: 'quyển sách',
      choiceA: 't',
      choiceB: 'k',
      correctChoice: 'B',
      fullIpa: '/bʊk/',
      explanation: "Từ 'book' đọc là /bʊk/, âm còn thiếu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung), nên chọn k."
    },
    {
      id: 7,
      word: 'game',
      templateIpa: '/_eɪm/',
      meaning: 'trò chơi',
      choiceA: 'k',
      choiceB: 'ɡ',
      correctChoice: 'B',
      fullIpa: '/ɡeɪm/',
      explanation: "Từ 'game' đọc là /ɡeɪm/, âm còn thiếu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung), nên chọn ɡ."
    },
    {
      id: 8,
      word: 'teacher',
      templateIpa: '/ˈ_iːtʃə/',
      meaning: 'giáo viên',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'B',
      fullIpa: '/ˈtiːtʃə/',
      explanation: "Từ 'teacher' đọc là /ˈtiːtʃə/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'paint', ipa: '/peɪnt/', vowelSound: '/t/', meaning: 'sơn / tô màu' },
        { letter: 'B', word: 'write', ipa: '/raɪt/', vowelSound: '/t/', meaning: 'viết' },
        { letter: 'C', word: 'read', ipa: '/riːd/', vowelSound: '/d/', meaning: 'đọc' },
        { letter: 'D', word: 'sit', ipa: '/sɪt/', vowelSound: '/t/', meaning: 'ngồi' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'read' có âm cuối /d/. Còn paint, write, sit đều có âm cuối /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'class', ipa: '/klɑːs/', vowelSound: '/k/', meaning: 'lớp học' },
        { letter: 'B', word: 'computer', ipa: '/kəmˈpjuːtə/', vowelSound: '/k/', meaning: 'máy tính' },
        { letter: 'C', word: 'game', ipa: '/ɡeɪm/', vowelSound: '/ɡ/', meaning: 'trò chơi' },
        { letter: 'D', word: 'crayon', ipa: '/ˈkreɪɒn/', vowelSound: '/k/', meaning: 'bút sáp màu' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'game' có âm đầu /ɡ/. Còn class, computer, crayon đều có âm đầu /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'teacher', ipa: '/ˈtiːtʃə/', vowelSound: '/t/', meaning: 'giáo viên' },
        { letter: 'B', word: 'table', ipa: '/ˈteɪbl̩/', vowelSound: '/t/', meaning: 'cái bàn' },
        { letter: 'C', word: 'drawing', ipa: '/ˈdrɔːɪŋ/', vowelSound: '/d/', meaning: 'bức vẽ' },
        { letter: 'D', word: 'test', ipa: '/test/', vowelSound: '/t/', meaning: 'bài kiểm tra' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'drawing' có âm đầu /d/. Còn teacher, table, test đều có âm đầu /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'read', ipa: '/riːd/', vowelSound: '/d/', meaning: 'đọc' },
        { letter: 'B', word: 'write', ipa: '/raɪt/', vowelSound: '/t/', meaning: 'viết' },
        { letter: 'C', word: 'board', ipa: '/bɔːd/', vowelSound: '/d/', meaning: 'cái bảng' },
        { letter: 'D', word: 'word', ipa: '/wɜːd/', vowelSound: '/d/', meaning: 'từ' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'write' có âm cuối /t/. Còn read, board, word đều có âm cuối /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 5,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'book', ipa: '/bʊk/', vowelSound: '/k/', meaning: 'quyển sách' },
        { letter: 'B', word: 'write', ipa: '/raɪt/', vowelSound: '/t/', meaning: 'viết' },
        { letter: 'C', word: 'ink', ipa: '/ɪŋk/', vowelSound: '/k/', meaning: 'mực' },
        { letter: 'D', word: 'chalk', ipa: '/tʃɔːk/', vowelSound: '/k/', meaning: 'phấn viết bảng' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'write' có âm cuối /t/. Còn book, ink, chalk đều có âm cuối /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'table', ipa: '/ˈteɪbl̩/', vowelSound: '/t/', meaning: 'cái bàn' },
        { letter: 'B', word: 'drawing', ipa: '/ˈdrɔːɪŋ/', vowelSound: '/d/', meaning: 'bức vẽ' },
        { letter: 'C', word: 'desk', ipa: '/desk/', vowelSound: '/d/', meaning: 'bàn học' },
        { letter: 'D', word: 'dictionary', ipa: '/ˈdɪkʃənri/', vowelSound: '/d/', meaning: 'từ điển' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'table' có âm đầu /t/. Còn drawing, desk, dictionary đều có âm đầu /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm đầu',
      spokenWord: 'crayon',
      wordMeaning: 'bút sáp màu',
      fullIpa: '/ˈkreɪɒn/',
      targetSymbol: '/k/',
      choiceA: '/t/',
      choiceB: '/ɡ/',
      choiceC: '/k/',
      correctChoice: 'C',
      explanation: "Từ 'crayon' phát âm là /ˈkreɪɒn/, âm đầu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'dictionary',
      wordMeaning: 'từ điển',
      fullIpa: '/ˈdɪkʃənri/',
      targetSymbol: '/d/',
      choiceA: '/d/',
      choiceB: '/t/',
      choiceC: '/k/',
      correctChoice: 'A',
      explanation: "Từ 'dictionary' phát âm là /ˈdɪkʃənri/, âm đầu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      spokenWord: 'word',
      wordMeaning: 'từ',
      fullIpa: '/wɜːd/',
      targetSymbol: '/d/',
      choiceA: '/k/',
      choiceB: '/t/',
      choiceC: '/d/',
      correctChoice: 'C',
      explanation: "Từ 'word' phát âm là /wɜːd/, âm cuối là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      spokenWord: 'computer',
      wordMeaning: 'máy tính',
      fullIpa: '/kəmˈpjuːtə/',
      targetSymbol: '/k/',
      choiceA: '/ɡ/',
      choiceB: '/t/',
      choiceC: '/k/',
      correctChoice: 'C',
      explanation: "Từ 'computer' phát âm là /kəmˈpjuːtə/, âm đầu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'grade',
      wordMeaning: 'điểm / lớp',
      fullIpa: '/ɡreɪd/',
      targetSymbol: '/ɡ/',
      choiceA: '/t/',
      choiceB: '/ɡ/',
      choiceC: '/k/',
      correctChoice: 'B',
      explanation: "Từ 'grade' phát âm là /ɡreɪd/, âm đầu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      spokenWord: 'paint',
      wordMeaning: 'sơn / tô màu',
      fullIpa: '/peɪnt/',
      targetSymbol: '/t/',
      choiceA: '/t/',
      choiceB: '/d/',
      choiceC: '/ɡ/',
      correctChoice: 'A',
      explanation: "Từ 'paint' phát âm là /peɪnt/, âm cuối là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 7,
      position: 'âm đầu',
      spokenWord: 'test',
      wordMeaning: 'bài kiểm tra',
      fullIpa: '/test/',
      targetSymbol: '/t/',
      choiceA: '/t/',
      choiceB: '/d/',
      choiceC: '/ɡ/',
      correctChoice: 'A',
      explanation: "Từ 'test' phát âm là /test/, âm đầu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'sit',
      wordMeaning: 'ngồi',
      fullIpa: '/sɪt/',
      targetSymbol: '/t/',
      choiceA: '/d/',
      choiceB: '/t/',
      choiceC: '/ɡ/',
      correctChoice: 'B',
      explanation: "Từ 'sit' phát âm là /sɪt/, âm cuối là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    }
  ]
};
