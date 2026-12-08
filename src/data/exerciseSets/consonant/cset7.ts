import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 07 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_7: PracticeExamSet = {
  id: 307,
  title: 'Bộ Đề Phụ Âm 07: Thời tiết & Mùa',
  subtitle: 'Phụ âm /θ/ /ð/ (trong từ) · /t/ /d/ /s/ /z/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Weather & Seasons',
  icon: '🌦️',
  description: 'Luyện phụ âm /θ/ /ð/ (trong từ) · /t/ /d/ /s/ /z/ (cuối) qua chủ đề thời tiết & mùa. Phiên âm giọng Anh, theo bộ đề Word số 07.',
  exercise1: [
    {
      id: 1,
      wordA: 'breathe',
      ipaA: '/briːð/',
      meaningA: 'thở',
      wordB: 'breath',
      ipaB: '/breθ/',
      meaningB: 'hơi thở',
      targetAudioWord: 'breathe',
      correctChoice: 'A',
      explanation: "Cô đọc 'breathe' /briːð/ có âm cuối /iːð/. Còn 'breath' /breθ/ có âm cuối /eθ/."
    },
    {
      id: 2,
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
      id: 3,
      wordA: 'sick',
      ipaA: '/sɪk/',
      meaningA: 'bị ốm',
      wordB: 'thick',
      ipaB: '/θɪk/',
      meaningB: 'dày',
      targetAudioWord: 'thick',
      correctChoice: 'B',
      explanation: "Cô đọc 'thick' /θɪk/ có âm đầu /θ/. Còn 'sick' /sɪk/ có âm đầu /s/."
    },
    {
      id: 4,
      wordA: 'thank',
      ipaA: '/θæŋk/',
      meaningA: 'cảm ơn',
      wordB: 'sank',
      ipaB: '/sæŋk/',
      meaningB: 'đã chìm',
      targetAudioWord: 'sank',
      correctChoice: 'B',
      explanation: "Cô đọc 'sank' /sæŋk/ có âm đầu /s/. Còn 'thank' /θæŋk/ có âm đầu /θ/."
    },
    {
      id: 5,
      wordA: 'bet',
      ipaA: '/bet/',
      meaningA: 'đánh cược',
      wordB: 'bed',
      ipaB: '/bed/',
      meaningB: 'cái giường',
      targetAudioWord: 'bet',
      correctChoice: 'A',
      explanation: "Cô đọc 'bet' /bet/ có âm cuối /t/. Còn 'bed' /bed/ có âm cuối /d/."
    },
    {
      id: 6,
      wordA: 'had',
      ipaA: '/hæd/',
      meaningA: 'đã có',
      wordB: 'hat',
      ipaB: '/hæt/',
      meaningB: 'cái mũ',
      targetAudioWord: 'hat',
      correctChoice: 'B',
      explanation: "Cô đọc 'hat' /hæt/ có âm cuối /t/. Còn 'had' /hæd/ có âm cuối /d/."
    },
    {
      id: 7,
      wordA: 'buzz',
      ipaA: '/bʌz/',
      meaningA: 'tiếng vo ve',
      wordB: 'bus',
      ipaB: '/bʌs/',
      meaningB: 'xe buýt',
      targetAudioWord: 'bus',
      correctChoice: 'B',
      explanation: "Cô đọc 'bus' /bʌs/ có âm cuối /s/. Còn 'buzz' /bʌz/ có âm cuối /z/."
    },
    {
      id: 8,
      wordA: 'face',
      ipaA: '/feɪs/',
      meaningA: 'khuôn mặt',
      wordB: 'phase',
      ipaB: '/feɪz/',
      meaningB: 'giai đoạn',
      targetAudioWord: 'face',
      correctChoice: 'A',
      explanation: "Cô đọc 'face' /feɪs/ có âm cuối /s/. Còn 'phase' /feɪz/ có âm cuối /z/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'hot', ipa: '/hɒt/', meaning: 'nóng', symbol: '/t/ (cuối)' },
    { id: 'B', word: 'southern', ipa: '/ˈsʌðən/', meaning: 'thuộc phía nam', symbol: '/ð/ (trong từ)' },
    { id: 'C', word: 'cloud', ipa: '/klaʊd/', meaning: 'đám mây', symbol: '/d/ (cuối)' },
    { id: 'D', word: 'ice', ipa: '/aɪs/', meaning: 'nước đá', symbol: '/s/ (cuối)' },
    { id: 'E', word: 'north', ipa: '/nɔːθ/', meaning: 'phía bắc', symbol: '/θ/ (trong từ)' },
    { id: 'F', word: 'freeze', ipa: '/friːz/', meaning: 'đóng băng', symbol: '/z/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/θ/ (trong từ)', targetWordId: 'E', word: 'north', explanation: "Âm /θ/ có trong từ 'north' /nɔːθ/: lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung." },
    { symbol: '/ð/ (trong từ)', targetWordId: 'B', word: 'southern', explanation: "Âm /ð/ có trong từ 'southern' /ˈsʌðən/: lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung." },
    { symbol: '/t/ (cuối)', targetWordId: 'A', word: 'hot', explanation: "Âm /t/ là âm cuối của từ 'hot' /hɒt/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (cuối)', targetWordId: 'C', word: 'cloud', explanation: "Âm /d/ là âm cuối của từ 'cloud' /klaʊd/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." },
    { symbol: '/s/ (cuối)', targetWordId: 'D', word: 'ice', explanation: "Âm /s/ là âm cuối của từ 'ice' /aɪs/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/z/ (cuối)', targetWordId: 'F', word: 'freeze', explanation: "Âm /z/ là âm cuối của từ 'freeze' /friːz/: hơi đi qua kẽ răng, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 2 ngôi nhà /θ/, /ð/ (âm trong từ)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm trong từ). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'northern', ipa: '/ˈnɔːðən/', targetSymbol: '/ð/', meaning: 'thuộc phía bắc' },
      { word: 'north', ipa: '/nɔːθ/', targetSymbol: '/θ/', meaning: 'phía bắc' },
      { word: 'thunder', ipa: '/ˈθʌndə/', targetSymbol: '/θ/', meaning: 'sấm' },
      { word: 'south', ipa: '/saʊθ/', targetSymbol: '/θ/', meaning: 'phía nam' },
      { word: 'weather', ipa: '/ˈweðə/', targetSymbol: '/ð/', meaning: 'thời tiết' },
      { word: 'southern', ipa: '/ˈsʌðən/', targetSymbol: '/ð/', meaning: 'thuộc phía nam' }
    ],
    houses: [
      { symbol: '/θ/', soundName: 'âm trong từ', words: ['thunder', 'north', 'south'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ð/', soundName: 'âm trong từ', words: ['weather', 'northern', 'southern'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /t/, /d/, /s/, /z/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'breeze', ipa: '/briːz/', targetSymbol: '/z/', meaning: 'làn gió nhẹ' },
      { word: 'freeze', ipa: '/friːz/', targetSymbol: '/z/', meaning: 'đóng băng' },
      { word: 'grass', ipa: '/ɡrɑːs/', targetSymbol: '/s/', meaning: 'cỏ' },
      { word: 'house', ipa: '/haʊs/', targetSymbol: '/s/', meaning: 'ngôi nhà' },
      { word: 'wind', ipa: '/wɪnd/', targetSymbol: '/d/', meaning: 'gió' },
      { word: 'ice', ipa: '/aɪs/', targetSymbol: '/s/', meaning: 'nước đá' },
      { word: 'light', ipa: '/laɪt/', targetSymbol: '/t/', meaning: 'ánh sáng / đèn' },
      { word: 'cold', ipa: '/kəʊld/', targetSymbol: '/d/', meaning: 'lạnh' },
      { word: 'skies', ipa: '/skaɪz/', targetSymbol: '/z/', meaning: 'bầu trời' },
      { word: 'cloud', ipa: '/klaʊd/', targetSymbol: '/d/', meaning: 'đám mây' },
      { word: 'hot', ipa: '/hɒt/', targetSymbol: '/t/', meaning: 'nóng' },
      { word: 'wet', ipa: '/wet/', targetSymbol: '/t/', meaning: 'ướt' }
    ],
    houses: [
      { symbol: '/t/', soundName: 'âm cuối', words: ['hot', 'wet', 'light'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/d/', soundName: 'âm cuối', words: ['cloud', 'wind', 'cold'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/s/', soundName: 'âm cuối', words: ['ice', 'house', 'grass'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/z/', soundName: 'âm cuối', words: ['breeze', 'freeze', 'skies'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'cold',
      templateIpa: '/kəʊl_/',
      meaning: 'lạnh',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'B',
      fullIpa: '/kəʊld/',
      explanation: "Từ 'cold' đọc là /kəʊld/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 2,
      word: 'northern',
      templateIpa: '/ˈnɔː_ən/',
      meaning: 'thuộc phía bắc',
      choiceA: 'θ',
      choiceB: 'ð',
      correctChoice: 'B',
      fullIpa: '/ˈnɔːðən/',
      explanation: "Từ 'northern' đọc là /ˈnɔːðən/, âm còn thiếu là /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung), nên chọn ð."
    },
    {
      id: 3,
      word: 'light',
      templateIpa: '/laɪ_/',
      meaning: 'ánh sáng / đèn',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'A',
      fullIpa: '/laɪt/',
      explanation: "Từ 'light' đọc là /laɪt/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 4,
      word: 'south',
      templateIpa: '/saʊ_/',
      meaning: 'phía nam',
      choiceA: 'θ',
      choiceB: 'ð',
      correctChoice: 'A',
      fullIpa: '/saʊθ/',
      explanation: "Từ 'south' đọc là /saʊθ/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 5,
      word: 'north',
      templateIpa: '/nɔː_/',
      meaning: 'phía bắc',
      choiceA: 'ð',
      choiceB: 'θ',
      correctChoice: 'B',
      fullIpa: '/nɔːθ/',
      explanation: "Từ 'north' đọc là /nɔːθ/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 6,
      word: 'cloud',
      templateIpa: '/klaʊ_/',
      meaning: 'đám mây',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'A',
      fullIpa: '/klaʊd/',
      explanation: "Từ 'cloud' đọc là /klaʊd/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 7,
      word: 'house',
      templateIpa: '/haʊ_/',
      meaning: 'ngôi nhà',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'A',
      fullIpa: '/haʊs/',
      explanation: "Từ 'house' đọc là /haʊs/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 8,
      word: 'breeze',
      templateIpa: '/briː_/',
      meaning: 'làn gió nhẹ',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'B',
      fullIpa: '/briːz/',
      explanation: "Từ 'breeze' đọc là /briːz/, âm còn thiếu là /z/ (hơi đi qua kẽ răng, cổ rung), nên chọn z."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'wet', ipa: '/wet/', vowelSound: '/t/', meaning: 'ướt' },
        { letter: 'B', word: 'cold', ipa: '/kəʊld/', vowelSound: '/d/', meaning: 'lạnh' },
        { letter: 'C', word: 'hot', ipa: '/hɒt/', vowelSound: '/t/', meaning: 'nóng' },
        { letter: 'D', word: 'light', ipa: '/laɪt/', vowelSound: '/t/', meaning: 'ánh sáng / đèn' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'cold' có âm cuối /d/. Còn wet, hot, light đều có âm cuối /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'thunder', ipa: '/ˈθʌndə/', vowelSound: '/θ/', meaning: 'sấm' },
        { letter: 'B', word: 'weather', ipa: '/ˈweðə/', vowelSound: '/ð/', meaning: 'thời tiết' },
        { letter: 'C', word: 'southern', ipa: '/ˈsʌðən/', vowelSound: '/ð/', meaning: 'thuộc phía nam' },
        { letter: 'D', word: 'northern', ipa: '/ˈnɔːðən/', vowelSound: '/ð/', meaning: 'thuộc phía bắc' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'thunder' có âm /θ/. Còn weather, southern, northern đều có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'skies', ipa: '/skaɪz/', vowelSound: '/z/', meaning: 'bầu trời' },
        { letter: 'B', word: 'breeze', ipa: '/briːz/', vowelSound: '/z/', meaning: 'làn gió nhẹ' },
        { letter: 'C', word: 'freeze', ipa: '/friːz/', vowelSound: '/z/', meaning: 'đóng băng' },
        { letter: 'D', word: 'grass', ipa: '/ɡrɑːs/', vowelSound: '/s/', meaning: 'cỏ' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'grass' có âm cuối /s/. Còn skies, breeze, freeze đều có âm cuối /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'breeze', ipa: '/briːz/', vowelSound: '/z/', meaning: 'làn gió nhẹ' },
        { letter: 'B', word: 'grass', ipa: '/ɡrɑːs/', vowelSound: '/s/', meaning: 'cỏ' },
        { letter: 'C', word: 'ice', ipa: '/aɪs/', vowelSound: '/s/', meaning: 'nước đá' },
        { letter: 'D', word: 'house', ipa: '/haʊs/', vowelSound: '/s/', meaning: 'ngôi nhà' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'breeze' có âm cuối /z/. Còn grass, ice, house đều có âm cuối /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'thunder', ipa: '/ˈθʌndə/', vowelSound: '/θ/', meaning: 'sấm' },
        { letter: 'B', word: 'south', ipa: '/saʊθ/', vowelSound: '/θ/', meaning: 'phía nam' },
        { letter: 'C', word: 'north', ipa: '/nɔːθ/', vowelSound: '/θ/', meaning: 'phía bắc' },
        { letter: 'D', word: 'northern', ipa: '/ˈnɔːðən/', vowelSound: '/ð/', meaning: 'thuộc phía bắc' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'northern' có âm /ð/. Còn thunder, south, north đều có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'cold', ipa: '/kəʊld/', vowelSound: '/d/', meaning: 'lạnh' },
        { letter: 'B', word: 'wind', ipa: '/wɪnd/', vowelSound: '/d/', meaning: 'gió' },
        { letter: 'C', word: 'hot', ipa: '/hɒt/', vowelSound: '/t/', meaning: 'nóng' },
        { letter: 'D', word: 'cloud', ipa: '/klaʊd/', vowelSound: '/d/', meaning: 'đám mây' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'hot' có âm cuối /t/. Còn cold, wind, cloud đều có âm cuối /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm cuối',
      spokenWord: 'wind',
      wordMeaning: 'gió',
      fullIpa: '/wɪnd/',
      targetSymbol: '/d/',
      choiceA: '/d/',
      choiceB: '/t/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: "Từ 'wind' phát âm là /wɪnd/, âm cuối là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 2,
      position: 'âm trong từ',
      spokenWord: 'weather',
      wordMeaning: 'thời tiết',
      fullIpa: '/ˈweðə/',
      targetSymbol: '/ð/',
      choiceA: '/ð/',
      choiceB: '/θ/',
      choiceC: '/z/',
      correctChoice: 'A',
      explanation: "Từ 'weather' phát âm là /ˈweðə/, có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      spokenWord: 'freeze',
      wordMeaning: 'đóng băng',
      fullIpa: '/friːz/',
      targetSymbol: '/z/',
      choiceA: '/t/',
      choiceB: '/s/',
      choiceC: '/z/',
      correctChoice: 'C',
      explanation: "Từ 'freeze' phát âm là /friːz/, âm cuối là /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'hot',
      wordMeaning: 'nóng',
      fullIpa: '/hɒt/',
      targetSymbol: '/t/',
      choiceA: '/z/',
      choiceB: '/d/',
      choiceC: '/t/',
      correctChoice: 'C',
      explanation: "Từ 'hot' phát âm là /hɒt/, âm cuối là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm trong từ',
      spokenWord: 'southern',
      wordMeaning: 'thuộc phía nam',
      fullIpa: '/ˈsʌðən/',
      targetSymbol: '/ð/',
      choiceA: '/θ/',
      choiceB: '/ð/',
      choiceC: '/z/',
      correctChoice: 'B',
      explanation: "Từ 'southern' phát âm là /ˈsʌðən/, có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      spokenWord: 'grass',
      wordMeaning: 'cỏ',
      fullIpa: '/ɡrɑːs/',
      targetSymbol: '/s/',
      choiceA: '/z/',
      choiceB: '/s/',
      choiceC: '/d/',
      correctChoice: 'B',
      explanation: "Từ 'grass' phát âm là /ɡrɑːs/, âm cuối là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 7,
      position: 'âm trong từ',
      spokenWord: 'thunder',
      wordMeaning: 'sấm',
      fullIpa: '/ˈθʌndə/',
      targetSymbol: '/θ/',
      choiceA: '/θ/',
      choiceB: '/ð/',
      choiceC: '/t/',
      correctChoice: 'A',
      explanation: "Từ 'thunder' phát âm là /ˈθʌndə/, có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'ice',
      wordMeaning: 'nước đá',
      fullIpa: '/aɪs/',
      targetSymbol: '/s/',
      choiceA: '/z/',
      choiceB: '/t/',
      choiceC: '/s/',
      correctChoice: 'C',
      explanation: "Từ 'ice' phát âm là /aɪs/, âm cuối là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    }
  ]
};
