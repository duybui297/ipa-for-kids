import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 09 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_9: PracticeExamSet = {
  id: 309,
  title: 'Bộ Đề Phụ Âm 09: Giao thông & Du lịch',
  subtitle: 'Phụ âm /tʃ/ /dʒ/ /f/ /v/ (đầu) · /s/ /z/ /n/ /ŋ/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Transport & Travel',
  icon: '🚌',
  description: 'Luyện phụ âm /tʃ/ /dʒ/ /f/ /v/ (đầu) · /s/ /z/ /n/ /ŋ/ (cuối) qua chủ đề giao thông & du lịch. Phiên âm giọng Anh, theo bộ đề Word số 09.',
  exercise1: [
    {
      id: 1,
      wordA: 'joke',
      ipaA: '/dʒəʊk/',
      meaningA: 'trò đùa',
      wordB: 'choke',
      ipaB: '/tʃəʊk/',
      meaningB: 'nghẹn',
      targetAudioWord: 'choke',
      correctChoice: 'B',
      explanation: "Cô đọc 'choke' /tʃəʊk/ có âm đầu /tʃ/. Còn 'joke' /dʒəʊk/ có âm đầu /dʒ/."
    },
    {
      id: 2,
      wordA: 'chunk',
      ipaA: '/tʃʌŋk/',
      meaningA: 'miếng to',
      wordB: 'junk',
      ipaB: '/dʒʌŋk/',
      meaningB: 'đồ bỏ đi',
      targetAudioWord: 'chunk',
      correctChoice: 'A',
      explanation: "Cô đọc 'chunk' /tʃʌŋk/ có âm đầu /tʃ/. Còn 'junk' /dʒʌŋk/ có âm đầu /dʒ/."
    },
    {
      id: 3,
      wordA: 'leave',
      ipaA: '/liːv/',
      meaningA: 'rời đi',
      wordB: 'leaf',
      ipaB: '/liːf/',
      meaningB: 'chiếc lá',
      targetAudioWord: 'leave',
      correctChoice: 'A',
      explanation: "Cô đọc 'leave' /liːv/ có âm cuối /v/. Còn 'leaf' /liːf/ có âm cuối /f/."
    },
    {
      id: 4,
      wordA: 'save',
      ipaA: '/seɪv/',
      meaningA: 'cứu / tiết kiệm',
      wordB: 'safe',
      ipaB: '/seɪf/',
      meaningB: 'an toàn',
      targetAudioWord: 'safe',
      correctChoice: 'B',
      explanation: "Cô đọc 'safe' /seɪf/ có âm cuối /f/. Còn 'save' /seɪv/ có âm cuối /v/."
    },
    {
      id: 5,
      wordA: 'price',
      ipaA: '/praɪs/',
      meaningA: 'giá tiền',
      wordB: 'prize',
      ipaB: '/praɪz/',
      meaningB: 'giải thưởng',
      targetAudioWord: 'price',
      correctChoice: 'A',
      explanation: "Cô đọc 'price' /praɪs/ có âm cuối /s/. Còn 'prize' /praɪz/ có âm cuối /z/."
    },
    {
      id: 6,
      wordA: 'rice',
      ipaA: '/raɪs/',
      meaningA: 'cơm / gạo',
      wordB: 'rise',
      ipaB: '/raɪz/',
      meaningB: 'mọc lên',
      targetAudioWord: 'rice',
      correctChoice: 'A',
      explanation: "Cô đọc 'rice' /raɪs/ có âm cuối /s/. Còn 'rise' /raɪz/ có âm cuối /z/."
    },
    {
      id: 7,
      wordA: 'win',
      ipaA: '/wɪn/',
      meaningA: 'chiến thắng',
      wordB: 'wing',
      ipaB: '/wɪŋ/',
      meaningB: 'cánh',
      targetAudioWord: 'wing',
      correctChoice: 'B',
      explanation: "Cô đọc 'wing' /wɪŋ/ có âm cuối /ŋ/. Còn 'win' /wɪn/ có âm cuối /n/."
    },
    {
      id: 8,
      wordA: 'thin',
      ipaA: '/θɪn/',
      meaningA: 'mỏng / gầy',
      wordB: 'thing',
      ipaB: '/θɪŋ/',
      meaningB: 'đồ vật',
      targetAudioWord: 'thing',
      correctChoice: 'B',
      explanation: "Cô đọc 'thing' /θɪŋ/ có âm cuối /ŋ/. Còn 'thin' /θɪn/ có âm cuối /n/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'chair', ipa: '/tʃeə/', meaning: 'cái ghế', symbol: '/tʃ/ (đầu)' },
    { id: 'B', word: 'ring', ipa: '/rɪŋ/', meaning: 'chiếc nhẫn / reo', symbol: '/ŋ/ (cuối)' },
    { id: 'C', word: 'fly', ipa: '/flaɪ/', meaning: 'bay', symbol: '/f/ (đầu)' },
    { id: 'D', word: 'cross', ipa: '/krɒs/', meaning: 'dấu nhân / băng qua', symbol: '/s/ (cuối)' },
    { id: 'E', word: 'visit', ipa: '/ˈvɪzɪt/', meaning: 'thăm', symbol: '/v/ (đầu)' },
    { id: 'F', word: 'journey', ipa: '/ˈdʒɜːni/', meaning: 'chuyến đi', symbol: '/dʒ/ (đầu)' },
    { id: 'G', word: 'wheels', ipa: '/wiːlz/', meaning: 'bánh xe', symbol: '/z/ (cuối)' },
    { id: 'H', word: 'sign', ipa: '/saɪn/', meaning: 'biển báo', symbol: '/n/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/tʃ/ (đầu)', targetWordId: 'A', word: 'chair', explanation: 'Âm /tʃ/ là âm đầu của từ \'chair\' /tʃeə/: bật hơi như "ch", cổ không rung.' },
    { symbol: '/dʒ/ (đầu)', targetWordId: 'F', word: 'journey', explanation: 'Âm /dʒ/ là âm đầu của từ \'journey\' /ˈdʒɜːni/: bật hơi như "ch" nhưng cổ rung.' },
    { symbol: '/f/ (đầu)', targetWordId: 'C', word: 'fly', explanation: "Âm /f/ là âm đầu của từ 'fly' /flaɪ/: răng trên chạm môi dưới, cổ không rung." },
    { symbol: '/v/ (đầu)', targetWordId: 'E', word: 'visit', explanation: "Âm /v/ là âm đầu của từ 'visit' /ˈvɪzɪt/: răng trên chạm môi dưới, cổ rung." },
    { symbol: '/s/ (cuối)', targetWordId: 'D', word: 'cross', explanation: "Âm /s/ là âm cuối của từ 'cross' /krɒs/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/z/ (cuối)', targetWordId: 'G', word: 'wheels', explanation: "Âm /z/ là âm cuối của từ 'wheels' /wiːlz/: hơi đi qua kẽ răng, cổ rung." },
    { symbol: '/n/ (cuối)', targetWordId: 'H', word: 'sign', explanation: "Âm /n/ là âm cuối của từ 'sign' /saɪn/: đầu lưỡi chạm lợi, hơi đi qua mũi." },
    { symbol: '/ŋ/ (cuối)', targetWordId: 'B', word: 'ring', explanation: "Âm /ŋ/ là âm cuối của từ 'ring' /rɪŋ/: cuống lưỡi chạm vòm mềm, hơi đi qua mũi." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /tʃ/, /dʒ/, /f/, /v/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'jet', ipa: '/dʒet/', targetSymbol: '/dʒ/', meaning: 'máy bay phản lực' },
      { word: 'fly', ipa: '/flaɪ/', targetSymbol: '/f/', meaning: 'bay' },
      { word: 'flight', ipa: '/flaɪt/', targetSymbol: '/f/', meaning: 'chuyến bay' },
      { word: 'van', ipa: '/væn/', targetSymbol: '/v/', meaning: 'xe tải nhỏ' },
      { word: 'visit', ipa: '/ˈvɪzɪt/', targetSymbol: '/v/', meaning: 'thăm' },
      { word: 'jeep', ipa: '/dʒiːp/', targetSymbol: '/dʒ/', meaning: 'xe jeep' },
      { word: 'journey', ipa: '/ˈdʒɜːni/', targetSymbol: '/dʒ/', meaning: 'chuyến đi' },
      { word: 'vehicle', ipa: '/ˈviːəkl̩/', targetSymbol: '/v/', meaning: 'phương tiện' },
      { word: 'change', ipa: '/tʃeɪndʒ/', targetSymbol: '/tʃ/', meaning: 'thay đổi / tiền thừa' },
      { word: 'cheap', ipa: '/tʃiːp/', targetSymbol: '/tʃ/', meaning: 'rẻ' },
      { word: 'ferry', ipa: '/ˈferi/', targetSymbol: '/f/', meaning: 'phà' },
      { word: 'chair', ipa: '/tʃeə/', targetSymbol: '/tʃ/', meaning: 'cái ghế' }
    ],
    houses: [
      { symbol: '/tʃ/', soundName: 'âm đầu', words: ['change', 'cheap', 'chair'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/dʒ/', soundName: 'âm đầu', words: ['jeep', 'jet', 'journey'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/f/', soundName: 'âm đầu', words: ['ferry', 'flight', 'fly'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/v/', soundName: 'âm đầu', words: ['van', 'vehicle', 'visit'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /s/, /z/, /n/, /ŋ/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'engine', ipa: '/ˈendʒɪn/', targetSymbol: '/n/', meaning: 'động cơ' },
      { word: 'wheels', ipa: '/wiːlz/', targetSymbol: '/z/', meaning: 'bánh xe' },
      { word: 'parking', ipa: '/ˈpɑːkɪŋ/', targetSymbol: '/ŋ/', meaning: 'bãi đỗ xe' },
      { word: 'plane', ipa: '/pleɪn/', targetSymbol: '/n/', meaning: 'máy bay' },
      { word: 'trains', ipa: '/treɪnz/', targetSymbol: '/z/', meaning: 'những đoàn tàu' },
      { word: 'sign', ipa: '/saɪn/', targetSymbol: '/n/', meaning: 'biển báo' },
      { word: 'bus', ipa: '/bʌs/', targetSymbol: '/s/', meaning: 'xe buýt' },
      { word: 'cars', ipa: '/kɑːz/', targetSymbol: '/z/', meaning: 'những chiếc ô tô' },
      { word: 'pass', ipa: '/pɑːs/', targetSymbol: '/s/', meaning: 'chuyền bóng / đi qua' },
      { word: 'ring', ipa: '/rɪŋ/', targetSymbol: '/ŋ/', meaning: 'chiếc nhẫn / reo' },
      { word: 'cross', ipa: '/krɒs/', targetSymbol: '/s/', meaning: 'dấu nhân / băng qua' },
      { word: 'driving', ipa: '/ˈdraɪvɪŋ/', targetSymbol: '/ŋ/', meaning: 'lái xe' }
    ],
    houses: [
      { symbol: '/s/', soundName: 'âm cuối', words: ['bus', 'cross', 'pass'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/z/', soundName: 'âm cuối', words: ['cars', 'wheels', 'trains'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/n/', soundName: 'âm cuối', words: ['plane', 'sign', 'engine'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/ŋ/', soundName: 'âm cuối', words: ['parking', 'driving', 'ring'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'jeep',
      templateIpa: '/_iːp/',
      meaning: 'xe jeep',
      choiceA: 'tʃ',
      choiceB: 'dʒ',
      correctChoice: 'B',
      fullIpa: '/dʒiːp/',
      explanation: 'Từ \'jeep\' đọc là /dʒiːp/, âm còn thiếu là /dʒ/ (bật hơi như "ch" nhưng cổ rung), nên chọn dʒ.'
    },
    {
      id: 2,
      word: 'change',
      templateIpa: '/_eɪndʒ/',
      meaning: 'thay đổi / tiền thừa',
      choiceA: 'dʒ',
      choiceB: 'tʃ',
      correctChoice: 'B',
      fullIpa: '/tʃeɪndʒ/',
      explanation: 'Từ \'change\' đọc là /tʃeɪndʒ/, âm còn thiếu là /tʃ/ (bật hơi như "ch", cổ không rung), nên chọn tʃ.'
    },
    {
      id: 3,
      word: 'visit',
      templateIpa: '/ˈ_ɪzɪt/',
      meaning: 'thăm',
      choiceA: 'f',
      choiceB: 'v',
      correctChoice: 'B',
      fullIpa: '/ˈvɪzɪt/',
      explanation: "Từ 'visit' đọc là /ˈvɪzɪt/, âm còn thiếu là /v/ (răng trên chạm môi dưới, cổ rung), nên chọn v."
    },
    {
      id: 4,
      word: 'wheels',
      templateIpa: '/wiːl_/',
      meaning: 'bánh xe',
      choiceA: 'z',
      choiceB: 's',
      correctChoice: 'A',
      fullIpa: '/wiːlz/',
      explanation: "Từ 'wheels' đọc là /wiːlz/, âm còn thiếu là /z/ (hơi đi qua kẽ răng, cổ rung), nên chọn z."
    },
    {
      id: 5,
      word: 'flight',
      templateIpa: '/_laɪt/',
      meaning: 'chuyến bay',
      choiceA: 'v',
      choiceB: 'f',
      correctChoice: 'B',
      fullIpa: '/flaɪt/',
      explanation: "Từ 'flight' đọc là /flaɪt/, âm còn thiếu là /f/ (răng trên chạm môi dưới, cổ không rung), nên chọn f."
    },
    {
      id: 6,
      word: 'engine',
      templateIpa: '/ˈendʒɪ_/',
      meaning: 'động cơ',
      choiceA: 'n',
      choiceB: 'ŋ',
      correctChoice: 'A',
      fullIpa: '/ˈendʒɪn/',
      explanation: "Từ 'engine' đọc là /ˈendʒɪn/, âm còn thiếu là /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi), nên chọn n."
    },
    {
      id: 7,
      word: 'driving',
      templateIpa: '/ˈdraɪvɪ_/',
      meaning: 'lái xe',
      choiceA: 'n',
      choiceB: 'ŋ',
      correctChoice: 'B',
      fullIpa: '/ˈdraɪvɪŋ/',
      explanation: "Từ 'driving' đọc là /ˈdraɪvɪŋ/, âm còn thiếu là /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi), nên chọn ŋ."
    },
    {
      id: 8,
      word: 'pass',
      templateIpa: '/pɑː_/',
      meaning: 'chuyền bóng / đi qua',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'A',
      fullIpa: '/pɑːs/',
      explanation: "Từ 'pass' đọc là /pɑːs/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'trains', ipa: '/treɪnz/', vowelSound: '/z/', meaning: 'những đoàn tàu' },
        { letter: 'B', word: 'wheels', ipa: '/wiːlz/', vowelSound: '/z/', meaning: 'bánh xe' },
        { letter: 'C', word: 'pass', ipa: '/pɑːs/', vowelSound: '/s/', meaning: 'chuyền bóng / đi qua' },
        { letter: 'D', word: 'cars', ipa: '/kɑːz/', vowelSound: '/z/', meaning: 'những chiếc ô tô' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'pass' có âm cuối /s/. Còn trains, wheels, cars đều có âm cuối /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'van', ipa: '/væn/', vowelSound: '/v/', meaning: 'xe tải nhỏ' },
        { letter: 'B', word: 'ferry', ipa: '/ˈferi/', vowelSound: '/f/', meaning: 'phà' },
        { letter: 'C', word: 'fly', ipa: '/flaɪ/', vowelSound: '/f/', meaning: 'bay' },
        { letter: 'D', word: 'flight', ipa: '/flaɪt/', vowelSound: '/f/', meaning: 'chuyến bay' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'van' có âm đầu /v/. Còn ferry, fly, flight đều có âm đầu /f/ (răng trên chạm môi dưới, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'chair', ipa: '/tʃeə/', vowelSound: '/tʃ/', meaning: 'cái ghế' },
        { letter: 'B', word: 'cheap', ipa: '/tʃiːp/', vowelSound: '/tʃ/', meaning: 'rẻ' },
        { letter: 'C', word: 'change', ipa: '/tʃeɪndʒ/', vowelSound: '/tʃ/', meaning: 'thay đổi / tiền thừa' },
        { letter: 'D', word: 'jet', ipa: '/dʒet/', vowelSound: '/dʒ/', meaning: 'máy bay phản lực' }
      ],
      correctChoice: 'D',
      explanation: 'Đáp án đúng là D: \'jet\' có âm đầu /dʒ/. Còn chair, cheap, change đều có âm đầu /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'pass', ipa: '/pɑːs/', vowelSound: '/s/', meaning: 'chuyền bóng / đi qua' },
        { letter: 'B', word: 'wheels', ipa: '/wiːlz/', vowelSound: '/z/', meaning: 'bánh xe' },
        { letter: 'C', word: 'bus', ipa: '/bʌs/', vowelSound: '/s/', meaning: 'xe buýt' },
        { letter: 'D', word: 'cross', ipa: '/krɒs/', vowelSound: '/s/', meaning: 'dấu nhân / băng qua' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'wheels' có âm cuối /z/. Còn pass, bus, cross đều có âm cuối /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'van', ipa: '/væn/', vowelSound: '/v/', meaning: 'xe tải nhỏ' },
        { letter: 'B', word: 'visit', ipa: '/ˈvɪzɪt/', vowelSound: '/v/', meaning: 'thăm' },
        { letter: 'C', word: 'fly', ipa: '/flaɪ/', vowelSound: '/f/', meaning: 'bay' },
        { letter: 'D', word: 'vehicle', ipa: '/ˈviːəkl̩/', vowelSound: '/v/', meaning: 'phương tiện' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'fly' có âm đầu /f/. Còn van, visit, vehicle đều có âm đầu /v/ (răng trên chạm môi dưới, cổ rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'jeep', ipa: '/dʒiːp/', vowelSound: '/dʒ/', meaning: 'xe jeep' },
        { letter: 'B', word: 'jet', ipa: '/dʒet/', vowelSound: '/dʒ/', meaning: 'máy bay phản lực' },
        { letter: 'C', word: 'cheap', ipa: '/tʃiːp/', vowelSound: '/tʃ/', meaning: 'rẻ' },
        { letter: 'D', word: 'journey', ipa: '/ˈdʒɜːni/', vowelSound: '/dʒ/', meaning: 'chuyến đi' }
      ],
      correctChoice: 'C',
      explanation: 'Đáp án đúng là C: \'cheap\' có âm đầu /tʃ/. Còn jeep, jet, journey đều có âm đầu /dʒ/ (bật hơi như "ch" nhưng cổ rung).'
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm đầu',
      spokenWord: 'ferry',
      wordMeaning: 'phà',
      fullIpa: '/ˈferi/',
      targetSymbol: '/f/',
      choiceA: '/f/',
      choiceB: '/v/',
      choiceC: '/ŋ/',
      correctChoice: 'A',
      explanation: "Từ 'ferry' phát âm là /ˈferi/, âm đầu là /f/ (răng trên chạm môi dưới, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      spokenWord: 'bus',
      wordMeaning: 'xe buýt',
      fullIpa: '/bʌs/',
      targetSymbol: '/s/',
      choiceA: '/s/',
      choiceB: '/v/',
      choiceC: '/z/',
      correctChoice: 'A',
      explanation: "Từ 'bus' phát âm là /bʌs/, âm cuối là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      spokenWord: 'ring',
      wordMeaning: 'chiếc nhẫn / reo',
      fullIpa: '/rɪŋ/',
      targetSymbol: '/ŋ/',
      choiceA: '/ŋ/',
      choiceB: '/n/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: "Từ 'ring' phát âm là /rɪŋ/, âm cuối là /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'parking',
      wordMeaning: 'bãi đỗ xe',
      fullIpa: '/ˈpɑːkɪŋ/',
      targetSymbol: '/ŋ/',
      choiceA: '/n/',
      choiceB: '/s/',
      choiceC: '/ŋ/',
      correctChoice: 'C',
      explanation: "Từ 'parking' phát âm là /ˈpɑːkɪŋ/, âm cuối là /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi)."
    },
    {
      id: 5,
      position: 'âm cuối',
      spokenWord: 'sign',
      wordMeaning: 'biển báo',
      fullIpa: '/saɪn/',
      targetSymbol: '/n/',
      choiceA: '/n/',
      choiceB: '/ŋ/',
      choiceC: '/v/',
      correctChoice: 'A',
      explanation: "Từ 'sign' phát âm là /saɪn/, âm cuối là /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'journey',
      wordMeaning: 'chuyến đi',
      fullIpa: '/ˈdʒɜːni/',
      targetSymbol: '/dʒ/',
      choiceA: '/z/',
      choiceB: '/tʃ/',
      choiceC: '/dʒ/',
      correctChoice: 'C',
      explanation: 'Từ \'journey\' phát âm là /ˈdʒɜːni/, âm đầu là /dʒ/ (bật hơi như "ch" nhưng cổ rung).'
    },
    {
      id: 7,
      position: 'âm cuối',
      spokenWord: 'plane',
      wordMeaning: 'máy bay',
      fullIpa: '/pleɪn/',
      targetSymbol: '/n/',
      choiceA: '/n/',
      choiceB: '/ŋ/',
      choiceC: '/v/',
      correctChoice: 'A',
      explanation: "Từ 'plane' phát âm là /pleɪn/, âm cuối là /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'cross',
      wordMeaning: 'dấu nhân / băng qua',
      fullIpa: '/krɒs/',
      targetSymbol: '/s/',
      choiceA: '/s/',
      choiceB: '/z/',
      choiceC: '/tʃ/',
      correctChoice: 'A',
      explanation: "Từ 'cross' phát âm là /krɒs/, âm cuối là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    }
  ]
};
