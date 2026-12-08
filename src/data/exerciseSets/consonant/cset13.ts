import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 13 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_13: PracticeExamSet = {
  id: 313,
  title: 'Bộ Đề Phụ Âm 13: Thói quen hằng ngày',
  subtitle: 'Phụ âm /θ/ /ð/ (trong từ) · /ʃ/ /tʃ/ /s/ /z/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Daily Routine',
  icon: '⏰',
  description: 'Luyện phụ âm /θ/ /ð/ (trong từ) · /ʃ/ /tʃ/ /s/ /z/ (cuối) qua chủ đề thói quen hằng ngày. Phiên âm giọng Anh, theo bộ đề Word số 13.',
  exercise1: [
    {
      id: 1,
      wordA: 'than',
      ipaA: '/ðæn/',
      meaningA: 'hơn',
      wordB: 'thank',
      ipaB: '/θæŋk/',
      meaningB: 'cảm ơn',
      targetAudioWord: 'than',
      correctChoice: 'A',
      explanation: "Cô đọc 'than' /ðæn/ có âm đầu /ðæn/. Còn 'thank' /θæŋk/ có âm đầu /θæŋk/."
    },
    {
      id: 2,
      wordA: 'then',
      ipaA: '/ðen/',
      meaningA: 'sau đó',
      wordB: 'thin',
      ipaB: '/θɪn/',
      meaningB: 'mỏng / gầy',
      targetAudioWord: 'then',
      correctChoice: 'A',
      explanation: "Cô đọc 'then' /ðen/ có âm đầu /ðe/. Còn 'thin' /θɪn/ có âm đầu /θɪ/."
    },
    {
      id: 3,
      wordA: 'sank',
      ipaA: '/sæŋk/',
      meaningA: 'đã chìm',
      wordB: 'thank',
      ipaB: '/θæŋk/',
      meaningB: 'cảm ơn',
      targetAudioWord: 'sank',
      correctChoice: 'A',
      explanation: "Cô đọc 'sank' /sæŋk/ có âm đầu /s/. Còn 'thank' /θæŋk/ có âm đầu /θ/."
    },
    {
      id: 4,
      wordA: 'thumb',
      ipaA: '/θʌm/',
      meaningA: 'ngón tay cái',
      wordB: 'sum',
      ipaB: '/sʌm/',
      meaningB: 'tổng',
      targetAudioWord: 'thumb',
      correctChoice: 'A',
      explanation: "Cô đọc 'thumb' /θʌm/ có âm đầu /θ/. Còn 'sum' /sʌm/ có âm đầu /s/."
    },
    {
      id: 5,
      wordA: 'chip',
      ipaA: '/tʃɪp/',
      meaningA: 'khoai tây chiên',
      wordB: 'ship',
      ipaB: '/ʃɪp/',
      meaningB: 'con tàu',
      targetAudioWord: 'ship',
      correctChoice: 'B',
      explanation: "Cô đọc 'ship' /ʃɪp/, không có /t/ ở cuối như 'chip' /tʃɪp/."
    },
    {
      id: 6,
      wordA: 'wash',
      ipaA: '/wɒʃ/',
      meaningA: 'rửa / giặt',
      wordB: 'watch',
      ipaB: '/wɒtʃ/',
      meaningB: 'đồng hồ đeo tay / xem',
      targetAudioWord: 'wash',
      correctChoice: 'A',
      explanation: "Cô đọc 'wash' /wɒʃ/, không có /t/ ở cuối như 'watch' /wɒtʃ/."
    },
    {
      id: 7,
      wordA: 'bus',
      ipaA: '/bʌs/',
      meaningA: 'xe buýt',
      wordB: 'buzz',
      ipaB: '/bʌz/',
      meaningB: 'tiếng vo ve',
      targetAudioWord: 'buzz',
      correctChoice: 'B',
      explanation: "Cô đọc 'buzz' /bʌz/ có âm cuối /z/. Còn 'bus' /bʌs/ có âm cuối /s/."
    },
    {
      id: 8,
      wordA: 'face',
      ipaA: '/feɪs/',
      meaningA: 'khuôn mặt',
      wordB: 'phase',
      ipaB: '/feɪz/',
      meaningB: 'giai đoạn',
      targetAudioWord: 'phase',
      correctChoice: 'B',
      explanation: "Cô đọc 'phase' /feɪz/ có âm cuối /z/. Còn 'face' /feɪs/ có âm cuối /s/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'chores', ipa: '/tʃɔːz/', meaning: 'việc nhà', symbol: '/z/ (cuối)' },
    { id: 'B', word: 'wash', ipa: '/wɒʃ/', meaning: 'rửa / giặt', symbol: '/ʃ/ (cuối)' },
    { id: 'C', word: 'thirsty', ipa: '/ˈθɜːsti/', meaning: 'khát nước', symbol: '/θ/ (trong từ)' },
    { id: 'D', word: 'bus', ipa: '/bʌs/', meaning: 'xe buýt', symbol: '/s/ (cuối)' },
    { id: 'E', word: 'teach', ipa: '/tiːtʃ/', meaning: 'dạy', symbol: '/tʃ/ (cuối)' },
    { id: 'F', word: 'bathe', ipa: '/beɪð/', meaning: 'tắm', symbol: '/ð/ (trong từ)' }
  ],
  exercise2Symbols: [
    { symbol: '/θ/ (trong từ)', targetWordId: 'C', word: 'thirsty', explanation: "Âm /θ/ có trong từ 'thirsty' /ˈθɜːsti/: lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung." },
    { symbol: '/ð/ (trong từ)', targetWordId: 'F', word: 'bathe', explanation: "Âm /ð/ có trong từ 'bathe' /beɪð/: lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung." },
    { symbol: '/ʃ/ (cuối)', targetWordId: 'B', word: 'wash', explanation: 'Âm /ʃ/ là âm cuối của từ \'wash\' /wɒʃ/: môi chu nhẹ, hơi ra như "sh".' },
    { symbol: '/tʃ/ (cuối)', targetWordId: 'E', word: 'teach', explanation: 'Âm /tʃ/ là âm cuối của từ \'teach\' /tiːtʃ/: bật hơi như "ch", cổ không rung.' },
    { symbol: '/s/ (cuối)', targetWordId: 'D', word: 'bus', explanation: "Âm /s/ là âm cuối của từ 'bus' /bʌs/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/z/ (cuối)', targetWordId: 'A', word: 'chores', explanation: "Âm /z/ là âm cuối của từ 'chores' /tʃɔːz/: hơi đi qua kẽ răng, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 2 ngôi nhà /θ/, /ð/ (âm trong từ)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm trong từ). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'bathe', ipa: '/beɪð/', targetSymbol: '/ð/', meaning: 'tắm' },
      { word: 'breathe', ipa: '/briːð/', targetSymbol: '/ð/', meaning: 'thở' },
      { word: 'teeth', ipa: '/tiːθ/', targetSymbol: '/θ/', meaning: 'răng (số nhiều)' },
      { word: 'clothes', ipa: '/kləʊðz/', targetSymbol: '/ð/', meaning: 'quần áo' },
      { word: 'thirsty', ipa: '/ˈθɜːsti/', targetSymbol: '/θ/', meaning: 'khát nước' },
      { word: 'bath', ipa: '/bɑːθ/', targetSymbol: '/θ/', meaning: 'bồn tắm' }
    ],
    houses: [
      { symbol: '/θ/', soundName: 'âm trong từ', words: ['bath', 'teeth', 'thirsty'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ð/', soundName: 'âm trong từ', words: ['bathe', 'breathe', 'clothes'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /ʃ/, /tʃ/, /s/, /z/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'nose', ipa: '/nəʊz/', targetSymbol: '/z/', meaning: 'cái mũi' },
      { word: 'bus', ipa: '/bʌs/', targetSymbol: '/s/', meaning: 'xe buýt' },
      { word: 'lunch', ipa: '/lʌntʃ/', targetSymbol: '/tʃ/', meaning: 'bữa trưa' },
      { word: 'watch', ipa: '/wɒtʃ/', targetSymbol: '/tʃ/', meaning: 'đồng hồ đeo tay / xem' },
      { word: 'chores', ipa: '/tʃɔːz/', targetSymbol: '/z/', meaning: 'việc nhà' },
      { word: 'teach', ipa: '/tiːtʃ/', targetSymbol: '/tʃ/', meaning: 'dạy' },
      { word: 'wash', ipa: '/wɒʃ/', targetSymbol: '/ʃ/', meaning: 'rửa / giặt' },
      { word: 'shoes', ipa: '/ʃuːz/', targetSymbol: '/z/', meaning: 'đôi giày' },
      { word: 'dish', ipa: '/dɪʃ/', targetSymbol: '/ʃ/', meaning: 'cái đĩa / món ăn' },
      { word: 'house', ipa: '/haʊs/', targetSymbol: '/s/', meaning: 'ngôi nhà' },
      { word: 'dress', ipa: '/dres/', targetSymbol: '/s/', meaning: 'váy liền' },
      { word: 'brush', ipa: '/brʌʃ/', targetSymbol: '/ʃ/', meaning: 'bàn chải / chải' }
    ],
    houses: [
      { symbol: '/ʃ/', soundName: 'âm cuối', words: ['brush', 'wash', 'dish'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/tʃ/', soundName: 'âm cuối', words: ['watch', 'lunch', 'teach'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/s/', soundName: 'âm cuối', words: ['bus', 'dress', 'house'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/z/', soundName: 'âm cuối', words: ['nose', 'shoes', 'chores'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'breathe',
      templateIpa: '/briː_/',
      meaning: 'thở',
      choiceA: 'θ',
      choiceB: 'ð',
      correctChoice: 'B',
      fullIpa: '/briːð/',
      explanation: "Từ 'breathe' đọc là /briːð/, âm còn thiếu là /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung), nên chọn ð."
    },
    {
      id: 2,
      word: 'clothes',
      templateIpa: '/kləʊ_z/',
      meaning: 'quần áo',
      choiceA: 'θ',
      choiceB: 'ð',
      correctChoice: 'B',
      fullIpa: '/kləʊðz/',
      explanation: "Từ 'clothes' đọc là /kləʊðz/, âm còn thiếu là /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung), nên chọn ð."
    },
    {
      id: 3,
      word: 'shoes',
      templateIpa: '/ʃuː_/',
      meaning: 'đôi giày',
      choiceA: 'z',
      choiceB: 's',
      correctChoice: 'A',
      fullIpa: '/ʃuːz/',
      explanation: "Từ 'shoes' đọc là /ʃuːz/, âm còn thiếu là /z/ (hơi đi qua kẽ răng, cổ rung), nên chọn z."
    },
    {
      id: 4,
      word: 'nose',
      templateIpa: '/nəʊ_/',
      meaning: 'cái mũi',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'B',
      fullIpa: '/nəʊz/',
      explanation: "Từ 'nose' đọc là /nəʊz/, âm còn thiếu là /z/ (hơi đi qua kẽ răng, cổ rung), nên chọn z."
    },
    {
      id: 5,
      word: 'watch',
      templateIpa: '/wɒ_/',
      meaning: 'đồng hồ đeo tay / xem',
      choiceA: 'tʃ',
      choiceB: 'ʃ',
      correctChoice: 'A',
      fullIpa: '/wɒtʃ/',
      explanation: 'Từ \'watch\' đọc là /wɒtʃ/, âm còn thiếu là /tʃ/ (bật hơi như "ch", cổ không rung), nên chọn tʃ.'
    },
    {
      id: 6,
      word: 'bus',
      templateIpa: '/bʌ_/',
      meaning: 'xe buýt',
      choiceA: 'z',
      choiceB: 's',
      correctChoice: 'B',
      fullIpa: '/bʌs/',
      explanation: "Từ 'bus' đọc là /bʌs/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 7,
      word: 'teeth',
      templateIpa: '/tiː_/',
      meaning: 'răng (số nhiều)',
      choiceA: 'ð',
      choiceB: 'θ',
      correctChoice: 'B',
      fullIpa: '/tiːθ/',
      explanation: "Từ 'teeth' đọc là /tiːθ/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 8,
      word: 'dish',
      templateIpa: '/dɪ_/',
      meaning: 'cái đĩa / món ăn',
      choiceA: 'ʃ',
      choiceB: 'tʃ',
      correctChoice: 'A',
      fullIpa: '/dɪʃ/',
      explanation: 'Từ \'dish\' đọc là /dɪʃ/, âm còn thiếu là /ʃ/ (môi chu nhẹ, hơi ra như "sh"), nên chọn ʃ.'
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'brush', ipa: '/brʌʃ/', vowelSound: '/ʃ/', meaning: 'bàn chải / chải' },
        { letter: 'B', word: 'teach', ipa: '/tiːtʃ/', vowelSound: '/tʃ/', meaning: 'dạy' },
        { letter: 'C', word: 'wash', ipa: '/wɒʃ/', vowelSound: '/ʃ/', meaning: 'rửa / giặt' },
        { letter: 'D', word: 'dish', ipa: '/dɪʃ/', vowelSound: '/ʃ/', meaning: 'cái đĩa / món ăn' }
      ],
      correctChoice: 'B',
      explanation: 'Đáp án đúng là B: \'teach\' có âm cuối /tʃ/. Còn brush, wash, dish đều có âm cuối /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'house', ipa: '/haʊs/', vowelSound: '/s/', meaning: 'ngôi nhà' },
        { letter: 'B', word: 'chores', ipa: '/tʃɔːz/', vowelSound: '/z/', meaning: 'việc nhà' },
        { letter: 'C', word: 'shoes', ipa: '/ʃuːz/', vowelSound: '/z/', meaning: 'đôi giày' },
        { letter: 'D', word: 'nose', ipa: '/nəʊz/', vowelSound: '/z/', meaning: 'cái mũi' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'house' có âm cuối /s/. Còn chores, shoes, nose đều có âm cuối /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'teach', ipa: '/tiːtʃ/', vowelSound: '/tʃ/', meaning: 'dạy' },
        { letter: 'B', word: 'watch', ipa: '/wɒtʃ/', vowelSound: '/tʃ/', meaning: 'đồng hồ đeo tay / xem' },
        { letter: 'C', word: 'lunch', ipa: '/lʌntʃ/', vowelSound: '/tʃ/', meaning: 'bữa trưa' },
        { letter: 'D', word: 'dish', ipa: '/dɪʃ/', vowelSound: '/ʃ/', meaning: 'cái đĩa / món ăn' }
      ],
      correctChoice: 'D',
      explanation: 'Đáp án đúng là D: \'dish\' có âm cuối /ʃ/. Còn teach, watch, lunch đều có âm cuối /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'house', ipa: '/haʊs/', vowelSound: '/s/', meaning: 'ngôi nhà' },
        { letter: 'B', word: 'dress', ipa: '/dres/', vowelSound: '/s/', meaning: 'váy liền' },
        { letter: 'C', word: 'chores', ipa: '/tʃɔːz/', vowelSound: '/z/', meaning: 'việc nhà' },
        { letter: 'D', word: 'bus', ipa: '/bʌs/', vowelSound: '/s/', meaning: 'xe buýt' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'chores' có âm cuối /z/. Còn house, dress, bus đều có âm cuối /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'teeth', ipa: '/tiːθ/', vowelSound: '/θ/', meaning: 'răng (số nhiều)' },
        { letter: 'B', word: 'breathe', ipa: '/briːð/', vowelSound: '/ð/', meaning: 'thở' },
        { letter: 'C', word: 'clothes', ipa: '/kləʊðz/', vowelSound: '/ð/', meaning: 'quần áo' },
        { letter: 'D', word: 'bathe', ipa: '/beɪð/', vowelSound: '/ð/', meaning: 'tắm' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'teeth' có âm /θ/. Còn breathe, clothes, bathe đều có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 6,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'breathe', ipa: '/briːð/', vowelSound: '/ð/', meaning: 'thở' },
        { letter: 'B', word: 'bath', ipa: '/bɑːθ/', vowelSound: '/θ/', meaning: 'bồn tắm' },
        { letter: 'C', word: 'thirsty', ipa: '/ˈθɜːsti/', vowelSound: '/θ/', meaning: 'khát nước' },
        { letter: 'D', word: 'teeth', ipa: '/tiːθ/', vowelSound: '/θ/', meaning: 'răng (số nhiều)' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'breathe' có âm /ð/. Còn bath, thirsty, teeth đều có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm cuối',
      spokenWord: 'lunch',
      wordMeaning: 'bữa trưa',
      fullIpa: '/lʌntʃ/',
      targetSymbol: '/tʃ/',
      choiceA: '/tʃ/',
      choiceB: '/ʃ/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: 'Từ \'lunch\' phát âm là /lʌntʃ/, âm cuối là /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 2,
      position: 'âm cuối',
      spokenWord: 'teach',
      wordMeaning: 'dạy',
      fullIpa: '/tiːtʃ/',
      targetSymbol: '/tʃ/',
      choiceA: '/ʃ/',
      choiceB: '/tʃ/',
      choiceC: '/θ/',
      correctChoice: 'B',
      explanation: 'Từ \'teach\' phát âm là /tiːtʃ/, âm cuối là /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 3,
      position: 'âm trong từ',
      spokenWord: 'bath',
      wordMeaning: 'bồn tắm',
      fullIpa: '/bɑːθ/',
      targetSymbol: '/θ/',
      choiceA: '/θ/',
      choiceB: '/ð/',
      choiceC: '/z/',
      correctChoice: 'A',
      explanation: "Từ 'bath' phát âm là /bɑːθ/, có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'wash',
      wordMeaning: 'rửa / giặt',
      fullIpa: '/wɒʃ/',
      targetSymbol: '/ʃ/',
      choiceA: '/ʃ/',
      choiceB: '/tʃ/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: 'Từ \'wash\' phát âm là /wɒʃ/, âm cuối là /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 5,
      position: 'âm cuối',
      spokenWord: 'brush',
      wordMeaning: 'bàn chải / chải',
      fullIpa: '/brʌʃ/',
      targetSymbol: '/ʃ/',
      choiceA: '/z/',
      choiceB: '/ʃ/',
      choiceC: '/tʃ/',
      correctChoice: 'B',
      explanation: 'Từ \'brush\' phát âm là /brʌʃ/, âm cuối là /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 6,
      position: 'âm cuối',
      spokenWord: 'dress',
      wordMeaning: 'váy liền',
      fullIpa: '/dres/',
      targetSymbol: '/s/',
      choiceA: '/z/',
      choiceB: '/s/',
      choiceC: '/ʃ/',
      correctChoice: 'B',
      explanation: "Từ 'dress' phát âm là /dres/, âm cuối là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 7,
      position: 'âm cuối',
      spokenWord: 'chores',
      wordMeaning: 'việc nhà',
      fullIpa: '/tʃɔːz/',
      targetSymbol: '/z/',
      choiceA: '/tʃ/',
      choiceB: '/z/',
      choiceC: '/s/',
      correctChoice: 'B',
      explanation: "Từ 'chores' phát âm là /tʃɔːz/, âm cuối là /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'house',
      wordMeaning: 'ngôi nhà',
      fullIpa: '/haʊs/',
      targetSymbol: '/s/',
      choiceA: '/θ/',
      choiceB: '/z/',
      choiceC: '/s/',
      correctChoice: 'C',
      explanation: "Từ 'house' phát âm là /haʊs/, âm cuối là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    }
  ]
};
