import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 02 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_2: PracticeExamSet = {
  id: 302,
  title: 'Bộ Đề Phụ Âm 02: Đồ ăn & Nhà bếp',
  subtitle: 'Phụ âm /f/ /v/ /p/ /b/ (đầu) · /s/ /z/ /ʃ/ /tʃ/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Food & Kitchen',
  icon: '🍕',
  description: 'Luyện phụ âm /f/ /v/ /p/ /b/ (đầu) · /s/ /z/ /ʃ/ /tʃ/ (cuối) qua chủ đề đồ ăn & nhà bếp. Phiên âm giọng Anh, theo bộ đề Word số 02.',
  exercise1: [
    {
      id: 1,
      wordA: 'fine',
      ipaA: '/faɪn/',
      meaningA: 'khỏe / tốt',
      wordB: 'vine',
      ipaB: '/vaɪn/',
      meaningB: 'cây nho / dây leo',
      targetAudioWord: 'vine',
      correctChoice: 'B',
      explanation: "Cô đọc 'vine' /vaɪn/ có âm đầu /v/. Còn 'fine' /faɪn/ có âm đầu /f/."
    },
    {
      id: 2,
      wordA: 'leaf',
      ipaA: '/liːf/',
      meaningA: 'chiếc lá',
      wordB: 'leave',
      ipaB: '/liːv/',
      meaningB: 'rời đi',
      targetAudioWord: 'leaf',
      correctChoice: 'A',
      explanation: "Cô đọc 'leaf' /liːf/ có âm cuối /f/. Còn 'leave' /liːv/ có âm cuối /v/."
    },
    {
      id: 3,
      wordA: 'pig',
      ipaA: '/pɪɡ/',
      meaningA: 'con heo',
      wordB: 'big',
      ipaB: '/bɪɡ/',
      meaningB: 'to lớn',
      targetAudioWord: 'big',
      correctChoice: 'B',
      explanation: "Cô đọc 'big' /bɪɡ/ có âm đầu /b/. Còn 'pig' /pɪɡ/ có âm đầu /p/."
    },
    {
      id: 4,
      wordA: 'back',
      ipaA: '/bæk/',
      meaningA: 'phía sau / lưng',
      wordB: 'pack',
      ipaB: '/pæk/',
      meaningB: 'gói / đóng gói',
      targetAudioWord: 'pack',
      correctChoice: 'B',
      explanation: "Cô đọc 'pack' /pæk/ có âm đầu /p/. Còn 'back' /bæk/ có âm đầu /b/."
    },
    {
      id: 5,
      wordA: 'phase',
      ipaA: '/feɪz/',
      meaningA: 'giai đoạn',
      wordB: 'face',
      ipaB: '/feɪs/',
      meaningB: 'khuôn mặt',
      targetAudioWord: 'face',
      correctChoice: 'B',
      explanation: "Cô đọc 'face' /feɪs/ có âm cuối /s/. Còn 'phase' /feɪz/ có âm cuối /z/."
    },
    {
      id: 6,
      wordA: 'prize',
      ipaA: '/praɪz/',
      meaningA: 'giải thưởng',
      wordB: 'price',
      ipaB: '/praɪs/',
      meaningB: 'giá tiền',
      targetAudioWord: 'price',
      correctChoice: 'B',
      explanation: "Cô đọc 'price' /praɪs/ có âm cuối /s/. Còn 'prize' /praɪz/ có âm cuối /z/."
    },
    {
      id: 7,
      wordA: 'cheap',
      ipaA: '/tʃiːp/',
      meaningA: 'rẻ',
      wordB: 'sheep',
      ipaB: '/ʃiːp/',
      meaningB: 'con cừu',
      targetAudioWord: 'cheap',
      correctChoice: 'A',
      explanation: "Cô đọc 'cheap' /tʃiːp/, có thêm /t/ ở cuối. Còn 'sheep' /ʃiːp/ thì không có."
    },
    {
      id: 8,
      wordA: 'ship',
      ipaA: '/ʃɪp/',
      meaningA: 'con tàu',
      wordB: 'chip',
      ipaB: '/tʃɪp/',
      meaningB: 'khoai tây chiên',
      targetAudioWord: 'chip',
      correctChoice: 'B',
      explanation: "Cô đọc 'chip' /tʃɪp/, có thêm /t/ ở cuối. Còn 'ship' /ʃɪp/ thì không có."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'lunch', ipa: '/lʌntʃ/', meaning: 'bữa trưa', symbol: '/tʃ/ (cuối)' },
    { id: 'B', word: 'fruit', ipa: '/fruːt/', meaning: 'trái cây', symbol: '/f/ (đầu)' },
    { id: 'C', word: 'juice', ipa: '/dʒuːs/', meaning: 'nước ép', symbol: '/s/ (cuối)' },
    { id: 'D', word: 'banana', ipa: '/bəˈnɑːnə/', meaning: 'quả chuối', symbol: '/b/ (đầu)' },
    { id: 'E', word: 'vanilla', ipa: '/vəˈnɪlə/', meaning: 'vani', symbol: '/v/ (đầu)' },
    { id: 'F', word: 'cheese', ipa: '/tʃiːz/', meaning: 'phô mai', symbol: '/z/ (cuối)' },
    { id: 'G', word: 'pasta', ipa: '/ˈpæstə/', meaning: 'mì Ý', symbol: '/p/ (đầu)' },
    { id: 'H', word: 'dish', ipa: '/dɪʃ/', meaning: 'cái đĩa / món ăn', symbol: '/ʃ/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/f/ (đầu)', targetWordId: 'B', word: 'fruit', explanation: "Âm /f/ là âm đầu của từ 'fruit' /fruːt/: răng trên chạm môi dưới, cổ không rung." },
    { symbol: '/v/ (đầu)', targetWordId: 'E', word: 'vanilla', explanation: "Âm /v/ là âm đầu của từ 'vanilla' /vəˈnɪlə/: răng trên chạm môi dưới, cổ rung." },
    { symbol: '/p/ (đầu)', targetWordId: 'G', word: 'pasta', explanation: "Âm /p/ là âm đầu của từ 'pasta' /ˈpæstə/: hai môi bật hơi, cổ không rung." },
    { symbol: '/b/ (đầu)', targetWordId: 'D', word: 'banana', explanation: "Âm /b/ là âm đầu của từ 'banana' /bəˈnɑːnə/: hai môi bật hơi, cổ rung." },
    { symbol: '/s/ (cuối)', targetWordId: 'C', word: 'juice', explanation: "Âm /s/ là âm cuối của từ 'juice' /dʒuːs/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/z/ (cuối)', targetWordId: 'F', word: 'cheese', explanation: "Âm /z/ là âm cuối của từ 'cheese' /tʃiːz/: hơi đi qua kẽ răng, cổ rung." },
    { symbol: '/ʃ/ (cuối)', targetWordId: 'H', word: 'dish', explanation: 'Âm /ʃ/ là âm cuối của từ \'dish\' /dɪʃ/: môi chu nhẹ, hơi ra như "sh".' },
    { symbol: '/tʃ/ (cuối)', targetWordId: 'A', word: 'lunch', explanation: 'Âm /tʃ/ là âm cuối của từ \'lunch\' /lʌntʃ/: bật hơi như "ch", cổ không rung.' }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /f/, /v/, /p/, /b/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'veg', ipa: '/vedʒ/', targetSymbol: '/v/', meaning: 'rau củ' },
      { word: 'pizza', ipa: '/ˈpiːtsə/', targetSymbol: '/p/', meaning: 'bánh pizza' },
      { word: 'bread', ipa: '/bred/', targetSymbol: '/b/', meaning: 'bánh mì' },
      { word: 'vanilla', ipa: '/vəˈnɪlə/', targetSymbol: '/v/', meaning: 'vani' },
      { word: 'fork', ipa: '/fɔːk/', targetSymbol: '/f/', meaning: 'cái nĩa' },
      { word: 'pie', ipa: '/paɪ/', targetSymbol: '/p/', meaning: 'bánh nướng nhân' },
      { word: 'banana', ipa: '/bəˈnɑːnə/', targetSymbol: '/b/', meaning: 'quả chuối' },
      { word: 'fish', ipa: '/fɪʃ/', targetSymbol: '/f/', meaning: 'con cá' },
      { word: 'pasta', ipa: '/ˈpæstə/', targetSymbol: '/p/', meaning: 'mì Ý' },
      { word: 'vinegar', ipa: '/ˈvɪnɪɡə/', targetSymbol: '/v/', meaning: 'giấm' },
      { word: 'fruit', ipa: '/fruːt/', targetSymbol: '/f/', meaning: 'trái cây' },
      { word: 'butter', ipa: '/ˈbʌtə/', targetSymbol: '/b/', meaning: 'bơ' }
    ],
    houses: [
      { symbol: '/f/', soundName: 'âm đầu', words: ['fish', 'fork', 'fruit'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/v/', soundName: 'âm đầu', words: ['vinegar', 'vanilla', 'veg'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/p/', soundName: 'âm đầu', words: ['pizza', 'pie', 'pasta'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/b/', soundName: 'âm đầu', words: ['bread', 'banana', 'butter'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /s/, /z/, /ʃ/, /tʃ/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'rice', ipa: '/raɪs/', targetSymbol: '/s/', meaning: 'cơm / gạo' },
      { word: 'lunch', ipa: '/lʌntʃ/', targetSymbol: '/tʃ/', meaning: 'bữa trưa' },
      { word: 'cheese', ipa: '/tʃiːz/', targetSymbol: '/z/', meaning: 'phô mai' },
      { word: 'beans', ipa: '/biːnz/', targetSymbol: '/z/', meaning: 'hạt đậu' },
      { word: 'juice', ipa: '/dʒuːs/', targetSymbol: '/s/', meaning: 'nước ép' },
      { word: 'dish', ipa: '/dɪʃ/', targetSymbol: '/ʃ/', meaning: 'cái đĩa / món ăn' },
      { word: 'peach', ipa: '/piːtʃ/', targetSymbol: '/tʃ/', meaning: 'quả đào' },
      { word: 'sauce', ipa: '/sɔːs/', targetSymbol: '/s/', meaning: 'nước sốt' },
      { word: 'fresh', ipa: '/freʃ/', targetSymbol: '/ʃ/', meaning: 'tươi' },
      { word: 'munch', ipa: '/mʌntʃ/', targetSymbol: '/tʃ/', meaning: 'nhai nhóp nhép' },
      { word: 'radish', ipa: '/ˈrædɪʃ/', targetSymbol: '/ʃ/', meaning: 'củ cải đỏ' },
      { word: 'peas', ipa: '/piːz/', targetSymbol: '/z/', meaning: 'hạt đậu Hà Lan' }
    ],
    houses: [
      { symbol: '/s/', soundName: 'âm cuối', words: ['rice', 'juice', 'sauce'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/z/', soundName: 'âm cuối', words: ['peas', 'cheese', 'beans'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/ʃ/', soundName: 'âm cuối', words: ['dish', 'radish', 'fresh'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/tʃ/', soundName: 'âm cuối', words: ['lunch', 'peach', 'munch'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'rice',
      templateIpa: '/raɪ_/',
      meaning: 'cơm / gạo',
      choiceA: 'z',
      choiceB: 's',
      correctChoice: 'B',
      fullIpa: '/raɪs/',
      explanation: "Từ 'rice' đọc là /raɪs/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 2,
      word: 'fresh',
      templateIpa: '/fre_/',
      meaning: 'tươi',
      choiceA: 'tʃ',
      choiceB: 'ʃ',
      correctChoice: 'B',
      fullIpa: '/freʃ/',
      explanation: 'Từ \'fresh\' đọc là /freʃ/, âm còn thiếu là /ʃ/ (môi chu nhẹ, hơi ra như "sh"), nên chọn ʃ.'
    },
    {
      id: 3,
      word: 'pasta',
      templateIpa: '/ˈ_æstə/',
      meaning: 'mì Ý',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'B',
      fullIpa: '/ˈpæstə/',
      explanation: "Từ 'pasta' đọc là /ˈpæstə/, âm còn thiếu là /p/ (hai môi bật hơi, cổ không rung), nên chọn p."
    },
    {
      id: 4,
      word: 'cheese',
      templateIpa: '/tʃiː_/',
      meaning: 'phô mai',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'B',
      fullIpa: '/tʃiːz/',
      explanation: "Từ 'cheese' đọc là /tʃiːz/, âm còn thiếu là /z/ (hơi đi qua kẽ răng, cổ rung), nên chọn z."
    },
    {
      id: 5,
      word: 'lunch',
      templateIpa: '/lʌn_/',
      meaning: 'bữa trưa',
      choiceA: 'ʃ',
      choiceB: 'tʃ',
      correctChoice: 'B',
      fullIpa: '/lʌntʃ/',
      explanation: 'Từ \'lunch\' đọc là /lʌntʃ/, âm còn thiếu là /tʃ/ (bật hơi như "ch", cổ không rung), nên chọn tʃ.'
    },
    {
      id: 6,
      word: 'butter',
      templateIpa: '/ˈ_ʌtə/',
      meaning: 'bơ',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'A',
      fullIpa: '/ˈbʌtə/',
      explanation: "Từ 'butter' đọc là /ˈbʌtə/, âm còn thiếu là /b/ (hai môi bật hơi, cổ rung), nên chọn b."
    },
    {
      id: 7,
      word: 'vinegar',
      templateIpa: '/ˈ_ɪnɪɡə/',
      meaning: 'giấm',
      choiceA: 'f',
      choiceB: 'v',
      correctChoice: 'B',
      fullIpa: '/ˈvɪnɪɡə/',
      explanation: "Từ 'vinegar' đọc là /ˈvɪnɪɡə/, âm còn thiếu là /v/ (răng trên chạm môi dưới, cổ rung), nên chọn v."
    },
    {
      id: 8,
      word: 'fruit',
      templateIpa: '/_ruːt/',
      meaning: 'trái cây',
      choiceA: 'f',
      choiceB: 'v',
      correctChoice: 'A',
      fullIpa: '/fruːt/',
      explanation: "Từ 'fruit' đọc là /fruːt/, âm còn thiếu là /f/ (răng trên chạm môi dưới, cổ không rung), nên chọn f."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'rice', ipa: '/raɪs/', vowelSound: '/s/', meaning: 'cơm / gạo' },
        { letter: 'B', word: 'sauce', ipa: '/sɔːs/', vowelSound: '/s/', meaning: 'nước sốt' },
        { letter: 'C', word: 'juice', ipa: '/dʒuːs/', vowelSound: '/s/', meaning: 'nước ép' },
        { letter: 'D', word: 'cheese', ipa: '/tʃiːz/', vowelSound: '/z/', meaning: 'phô mai' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'cheese' có âm cuối /z/. Còn rice, sauce, juice đều có âm cuối /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'radish', ipa: '/ˈrædɪʃ/', vowelSound: '/ʃ/', meaning: 'củ cải đỏ' },
        { letter: 'B', word: 'lunch', ipa: '/lʌntʃ/', vowelSound: '/tʃ/', meaning: 'bữa trưa' },
        { letter: 'C', word: 'peach', ipa: '/piːtʃ/', vowelSound: '/tʃ/', meaning: 'quả đào' },
        { letter: 'D', word: 'munch', ipa: '/mʌntʃ/', vowelSound: '/tʃ/', meaning: 'nhai nhóp nhép' }
      ],
      correctChoice: 'A',
      explanation: 'Đáp án đúng là A: \'radish\' có âm cuối /ʃ/. Còn lunch, peach, munch đều có âm cuối /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 3,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'butter', ipa: '/ˈbʌtə/', vowelSound: '/b/', meaning: 'bơ' },
        { letter: 'B', word: 'pasta', ipa: '/ˈpæstə/', vowelSound: '/p/', meaning: 'mì Ý' },
        { letter: 'C', word: 'pie', ipa: '/paɪ/', vowelSound: '/p/', meaning: 'bánh nướng nhân' },
        { letter: 'D', word: 'pizza', ipa: '/ˈpiːtsə/', vowelSound: '/p/', meaning: 'bánh pizza' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'butter' có âm đầu /b/. Còn pasta, pie, pizza đều có âm đầu /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'pizza', ipa: '/ˈpiːtsə/', vowelSound: '/p/', meaning: 'bánh pizza' },
        { letter: 'B', word: 'bread', ipa: '/bred/', vowelSound: '/b/', meaning: 'bánh mì' },
        { letter: 'C', word: 'banana', ipa: '/bəˈnɑːnə/', vowelSound: '/b/', meaning: 'quả chuối' },
        { letter: 'D', word: 'butter', ipa: '/ˈbʌtə/', vowelSound: '/b/', meaning: 'bơ' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'pizza' có âm đầu /p/. Còn bread, banana, butter đều có âm đầu /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'fruit', ipa: '/fruːt/', vowelSound: '/f/', meaning: 'trái cây' },
        { letter: 'B', word: 'fork', ipa: '/fɔːk/', vowelSound: '/f/', meaning: 'cái nĩa' },
        { letter: 'C', word: 'vinegar', ipa: '/ˈvɪnɪɡə/', vowelSound: '/v/', meaning: 'giấm' },
        { letter: 'D', word: 'fish', ipa: '/fɪʃ/', vowelSound: '/f/', meaning: 'con cá' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'vinegar' có âm đầu /v/. Còn fruit, fork, fish đều có âm đầu /f/ (răng trên chạm môi dưới, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'vanilla', ipa: '/vəˈnɪlə/', vowelSound: '/v/', meaning: 'vani' },
        { letter: 'B', word: 'vinegar', ipa: '/ˈvɪnɪɡə/', vowelSound: '/v/', meaning: 'giấm' },
        { letter: 'C', word: 'fork', ipa: '/fɔːk/', vowelSound: '/f/', meaning: 'cái nĩa' },
        { letter: 'D', word: 'veg', ipa: '/vedʒ/', vowelSound: '/v/', meaning: 'rau củ' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'fork' có âm đầu /f/. Còn vanilla, vinegar, veg đều có âm đầu /v/ (răng trên chạm môi dưới, cổ rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm đầu',
      spokenWord: 'fish',
      wordMeaning: 'con cá',
      fullIpa: '/fɪʃ/',
      targetSymbol: '/f/',
      choiceA: '/v/',
      choiceB: '/f/',
      choiceC: '/s/',
      correctChoice: 'B',
      explanation: "Từ 'fish' phát âm là /fɪʃ/, âm đầu là /f/ (răng trên chạm môi dưới, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'fork',
      wordMeaning: 'cái nĩa',
      fullIpa: '/fɔːk/',
      targetSymbol: '/f/',
      choiceA: '/z/',
      choiceB: '/v/',
      choiceC: '/f/',
      correctChoice: 'C',
      explanation: "Từ 'fork' phát âm là /fɔːk/, âm đầu là /f/ (răng trên chạm môi dưới, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      spokenWord: 'banana',
      wordMeaning: 'quả chuối',
      fullIpa: '/bəˈnɑːnə/',
      targetSymbol: '/b/',
      choiceA: '/v/',
      choiceB: '/p/',
      choiceC: '/b/',
      correctChoice: 'C',
      explanation: "Từ 'banana' phát âm là /bəˈnɑːnə/, âm đầu là /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'dish',
      wordMeaning: 'cái đĩa / món ăn',
      fullIpa: '/dɪʃ/',
      targetSymbol: '/ʃ/',
      choiceA: '/ʃ/',
      choiceB: '/z/',
      choiceC: '/tʃ/',
      correctChoice: 'A',
      explanation: 'Từ \'dish\' phát âm là /dɪʃ/, âm cuối là /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'veg',
      wordMeaning: 'rau củ',
      fullIpa: '/vedʒ/',
      targetSymbol: '/v/',
      choiceA: '/f/',
      choiceB: '/v/',
      choiceC: '/tʃ/',
      correctChoice: 'B',
      explanation: "Từ 'veg' phát âm là /vedʒ/, âm đầu là /v/ (răng trên chạm môi dưới, cổ rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'vanilla',
      wordMeaning: 'vani',
      fullIpa: '/vəˈnɪlə/',
      targetSymbol: '/v/',
      choiceA: '/v/',
      choiceB: '/f/',
      choiceC: '/ʃ/',
      correctChoice: 'A',
      explanation: "Từ 'vanilla' phát âm là /vəˈnɪlə/, âm đầu là /v/ (răng trên chạm môi dưới, cổ rung)."
    },
    {
      id: 7,
      position: 'âm đầu',
      spokenWord: 'pizza',
      wordMeaning: 'bánh pizza',
      fullIpa: '/ˈpiːtsə/',
      targetSymbol: '/p/',
      choiceA: '/p/',
      choiceB: '/b/',
      choiceC: '/f/',
      correctChoice: 'A',
      explanation: "Từ 'pizza' phát âm là /ˈpiːtsə/, âm đầu là /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'beans',
      wordMeaning: 'hạt đậu',
      fullIpa: '/biːnz/',
      targetSymbol: '/z/',
      choiceA: '/z/',
      choiceB: '/ʃ/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: "Từ 'beans' phát âm là /biːnz/, âm cuối là /z/ (hơi đi qua kẽ răng, cổ rung)."
    }
  ]
};
