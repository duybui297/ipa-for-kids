import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 14 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_14: PracticeExamSet = {
  id: 314,
  title: 'Bộ Đề Phụ Âm 14: Thiên nhiên & Khu vườn',
  subtitle: 'Phụ âm /f/ /v/ /s/ /z/ (đầu) · /n/ /ŋ/ /t/ /d/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Nature & Garden',
  icon: '🌻',
  description: 'Luyện phụ âm /f/ /v/ /s/ /z/ (đầu) · /n/ /ŋ/ /t/ /d/ (cuối) qua chủ đề thiên nhiên & khu vườn. Phiên âm giọng Anh, theo bộ đề Word số 14.',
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
      targetAudioWord: 'leave',
      correctChoice: 'B',
      explanation: "Cô đọc 'leave' /liːv/ có âm cuối /v/. Còn 'leaf' /liːf/ có âm cuối /f/."
    },
    {
      id: 3,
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
      id: 4,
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
      id: 5,
      wordA: 'rang',
      ipaA: '/ræŋ/',
      meaningA: 'đã reo',
      wordB: 'ran',
      ipaB: '/ræn/',
      meaningB: 'đã chạy',
      targetAudioWord: 'rang',
      correctChoice: 'A',
      explanation: "Cô đọc 'rang' /ræŋ/ có âm cuối /ŋ/. Còn 'ran' /ræn/ có âm cuối /n/."
    },
    {
      id: 6,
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
      id: 7,
      wordA: 'hat',
      ipaA: '/hæt/',
      meaningA: 'cái mũ',
      wordB: 'had',
      ipaB: '/hæd/',
      meaningB: 'đã có',
      targetAudioWord: 'hat',
      correctChoice: 'A',
      explanation: "Cô đọc 'hat' /hæt/ có âm cuối /t/. Còn 'had' /hæd/ có âm cuối /d/."
    },
    {
      id: 8,
      wordA: 'write',
      ipaA: '/raɪt/',
      meaningA: 'viết',
      wordB: 'ride',
      ipaB: '/raɪd/',
      meaningB: 'đi xe',
      targetAudioWord: 'ride',
      correctChoice: 'B',
      explanation: "Cô đọc 'ride' /raɪd/ có âm cuối /d/. Còn 'write' /raɪt/ có âm cuối /t/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'zoo', ipa: '/zuː/', meaning: 'sở thú', symbol: '/z/ (đầu)' },
    { id: 'B', word: 'valley', ipa: '/ˈvæli/', meaning: 'thung lũng', symbol: '/v/ (đầu)' },
    { id: 'C', word: 'plant', ipa: '/plɑːnt/', meaning: 'cây trồng', symbol: '/t/ (cuối)' },
    { id: 'D', word: 'sky', ipa: '/skaɪ/', meaning: 'bầu trời', symbol: '/s/ (đầu)' },
    { id: 'E', word: 'wood', ipa: '/wʊd/', meaning: 'gỗ / khu rừng nhỏ', symbol: '/d/ (cuối)' },
    { id: 'F', word: 'wing', ipa: '/wɪŋ/', meaning: 'cánh', symbol: '/ŋ/ (cuối)' },
    { id: 'G', word: 'flower', ipa: '/ˈflaʊə/', meaning: 'bông hoa', symbol: '/f/ (đầu)' },
    { id: 'H', word: 'rain', ipa: '/reɪn/', meaning: 'mưa', symbol: '/n/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/f/ (đầu)', targetWordId: 'G', word: 'flower', explanation: "Âm /f/ là âm đầu của từ 'flower' /ˈflaʊə/: răng trên chạm môi dưới, cổ không rung." },
    { symbol: '/v/ (đầu)', targetWordId: 'B', word: 'valley', explanation: "Âm /v/ là âm đầu của từ 'valley' /ˈvæli/: răng trên chạm môi dưới, cổ rung." },
    { symbol: '/s/ (đầu)', targetWordId: 'D', word: 'sky', explanation: "Âm /s/ là âm đầu của từ 'sky' /skaɪ/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/z/ (đầu)', targetWordId: 'A', word: 'zoo', explanation: "Âm /z/ là âm đầu của từ 'zoo' /zuː/: hơi đi qua kẽ răng, cổ rung." },
    { symbol: '/n/ (cuối)', targetWordId: 'H', word: 'rain', explanation: "Âm /n/ là âm cuối của từ 'rain' /reɪn/: đầu lưỡi chạm lợi, hơi đi qua mũi." },
    { symbol: '/ŋ/ (cuối)', targetWordId: 'F', word: 'wing', explanation: "Âm /ŋ/ là âm cuối của từ 'wing' /wɪŋ/: cuống lưỡi chạm vòm mềm, hơi đi qua mũi." },
    { symbol: '/t/ (cuối)', targetWordId: 'C', word: 'plant', explanation: "Âm /t/ là âm cuối của từ 'plant' /plɑːnt/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (cuối)', targetWordId: 'E', word: 'wood', explanation: "Âm /d/ là âm cuối của từ 'wood' /wʊd/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /f/, /v/, /s/, /z/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'valley', ipa: '/ˈvæli/', targetSymbol: '/v/', meaning: 'thung lũng' },
      { word: 'sun', ipa: '/sʌn/', targetSymbol: '/s/', meaning: 'mặt trời' },
      { word: 'fruit', ipa: '/fruːt/', targetSymbol: '/f/', meaning: 'trái cây' },
      { word: 'forest', ipa: '/ˈfɒrɪst/', targetSymbol: '/f/', meaning: 'khu rừng' },
      { word: 'zip', ipa: '/zɪp/', targetSymbol: '/z/', meaning: 'khóa kéo' },
      { word: 'soil', ipa: '/sɔɪl/', targetSymbol: '/s/', meaning: 'đất trồng' },
      { word: 'vine', ipa: '/vaɪn/', targetSymbol: '/v/', meaning: 'cây nho / dây leo' },
      { word: 'sky', ipa: '/skaɪ/', targetSymbol: '/s/', meaning: 'bầu trời' },
      { word: 'zebra', ipa: '/ˈzebrə/', targetSymbol: '/z/', meaning: 'ngựa vằn' },
      { word: 'flower', ipa: '/ˈflaʊə/', targetSymbol: '/f/', meaning: 'bông hoa' },
      { word: 'volcano', ipa: '/vɒlˈkeɪnəʊ/', targetSymbol: '/v/', meaning: 'núi lửa' },
      { word: 'zoo', ipa: '/zuː/', targetSymbol: '/z/', meaning: 'sở thú' }
    ],
    houses: [
      { symbol: '/f/', soundName: 'âm đầu', words: ['flower', 'forest', 'fruit'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/v/', soundName: 'âm đầu', words: ['vine', 'valley', 'volcano'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/s/', soundName: 'âm đầu', words: ['sun', 'sky', 'soil'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/z/', soundName: 'âm đầu', words: ['zoo', 'zebra', 'zip'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /n/, /ŋ/, /t/, /d/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'root', ipa: '/ruːt/', targetSymbol: '/t/', meaning: 'rễ cây' },
      { word: 'carrot', ipa: '/ˈkærət/', targetSymbol: '/t/', meaning: 'củ cà rốt' },
      { word: 'rain', ipa: '/reɪn/', targetSymbol: '/n/', meaning: 'mưa' },
      { word: 'pond', ipa: '/pɒnd/', targetSymbol: '/d/', meaning: 'cái ao' },
      { word: 'moon', ipa: '/muːn/', targetSymbol: '/n/', meaning: 'mặt trăng' },
      { word: 'stone', ipa: '/stəʊn/', targetSymbol: '/n/', meaning: 'hòn đá' },
      { word: 'wing', ipa: '/wɪŋ/', targetSymbol: '/ŋ/', meaning: 'cánh' },
      { word: 'seed', ipa: '/siːd/', targetSymbol: '/d/', meaning: 'hạt giống' },
      { word: 'swing', ipa: '/swɪŋ/', targetSymbol: '/ŋ/', meaning: 'xích đu' },
      { word: 'plant', ipa: '/plɑːnt/', targetSymbol: '/t/', meaning: 'cây trồng' },
      { word: 'spring', ipa: '/sprɪŋ/', targetSymbol: '/ŋ/', meaning: 'mùa xuân' },
      { word: 'wood', ipa: '/wʊd/', targetSymbol: '/d/', meaning: 'gỗ / khu rừng nhỏ' }
    ],
    houses: [
      { symbol: '/n/', soundName: 'âm cuối', words: ['rain', 'moon', 'stone'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ŋ/', soundName: 'âm cuối', words: ['spring', 'wing', 'swing'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/t/', soundName: 'âm cuối', words: ['plant', 'root', 'carrot'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/d/', soundName: 'âm cuối', words: ['seed', 'pond', 'wood'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'wood',
      templateIpa: '/wʊ_/',
      meaning: 'gỗ / khu rừng nhỏ',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'A',
      fullIpa: '/wʊd/',
      explanation: "Từ 'wood' đọc là /wʊd/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 2,
      word: 'flower',
      templateIpa: '/ˈ_laʊə/',
      meaning: 'bông hoa',
      choiceA: 'v',
      choiceB: 'f',
      correctChoice: 'B',
      fullIpa: '/ˈflaʊə/',
      explanation: "Từ 'flower' đọc là /ˈflaʊə/, âm còn thiếu là /f/ (răng trên chạm môi dưới, cổ không rung), nên chọn f."
    },
    {
      id: 3,
      word: 'spring',
      templateIpa: '/sprɪ_/',
      meaning: 'mùa xuân',
      choiceA: 'ŋ',
      choiceB: 'n',
      correctChoice: 'A',
      fullIpa: '/sprɪŋ/',
      explanation: "Từ 'spring' đọc là /sprɪŋ/, âm còn thiếu là /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi), nên chọn ŋ."
    },
    {
      id: 4,
      word: 'soil',
      templateIpa: '/_ɔɪl/',
      meaning: 'đất trồng',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'A',
      fullIpa: '/sɔɪl/',
      explanation: "Từ 'soil' đọc là /sɔɪl/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 5,
      word: 'zip',
      templateIpa: '/_ɪp/',
      meaning: 'khóa kéo',
      choiceA: 'z',
      choiceB: 's',
      correctChoice: 'A',
      fullIpa: '/zɪp/',
      explanation: "Từ 'zip' đọc là /zɪp/, âm còn thiếu là /z/ (hơi đi qua kẽ răng, cổ rung), nên chọn z."
    },
    {
      id: 6,
      word: 'plant',
      templateIpa: '/plɑːn_/',
      meaning: 'cây trồng',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'A',
      fullIpa: '/plɑːnt/',
      explanation: "Từ 'plant' đọc là /plɑːnt/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 7,
      word: 'volcano',
      templateIpa: '/_ɒlˈkeɪnəʊ/',
      meaning: 'núi lửa',
      choiceA: 'v',
      choiceB: 'f',
      correctChoice: 'A',
      fullIpa: '/vɒlˈkeɪnəʊ/',
      explanation: "Từ 'volcano' đọc là /vɒlˈkeɪnəʊ/, âm còn thiếu là /v/ (răng trên chạm môi dưới, cổ rung), nên chọn v."
    },
    {
      id: 8,
      word: 'moon',
      templateIpa: '/muː_/',
      meaning: 'mặt trăng',
      choiceA: 'n',
      choiceB: 'ŋ',
      correctChoice: 'A',
      fullIpa: '/muːn/',
      explanation: "Từ 'moon' đọc là /muːn/, âm còn thiếu là /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi), nên chọn n."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'soil', ipa: '/sɔɪl/', vowelSound: '/s/', meaning: 'đất trồng' },
        { letter: 'B', word: 'zip', ipa: '/zɪp/', vowelSound: '/z/', meaning: 'khóa kéo' },
        { letter: 'C', word: 'zoo', ipa: '/zuː/', vowelSound: '/z/', meaning: 'sở thú' },
        { letter: 'D', word: 'zebra', ipa: '/ˈzebrə/', vowelSound: '/z/', meaning: 'ngựa vằn' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'soil' có âm đầu /s/. Còn zip, zoo, zebra đều có âm đầu /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'root', ipa: '/ruːt/', vowelSound: '/t/', meaning: 'rễ cây' },
        { letter: 'B', word: 'plant', ipa: '/plɑːnt/', vowelSound: '/t/', meaning: 'cây trồng' },
        { letter: 'C', word: 'carrot', ipa: '/ˈkærət/', vowelSound: '/t/', meaning: 'củ cà rốt' },
        { letter: 'D', word: 'seed', ipa: '/siːd/', vowelSound: '/d/', meaning: 'hạt giống' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'seed' có âm cuối /d/. Còn root, plant, carrot đều có âm cuối /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'spring', ipa: '/sprɪŋ/', vowelSound: '/ŋ/', meaning: 'mùa xuân' },
        { letter: 'B', word: 'moon', ipa: '/muːn/', vowelSound: '/n/', meaning: 'mặt trăng' },
        { letter: 'C', word: 'stone', ipa: '/stəʊn/', vowelSound: '/n/', meaning: 'hòn đá' },
        { letter: 'D', word: 'rain', ipa: '/reɪn/', vowelSound: '/n/', meaning: 'mưa' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'spring' có âm cuối /ŋ/. Còn moon, stone, rain đều có âm cuối /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi)."
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'wing', ipa: '/wɪŋ/', vowelSound: '/ŋ/', meaning: 'cánh' },
        { letter: 'B', word: 'spring', ipa: '/sprɪŋ/', vowelSound: '/ŋ/', meaning: 'mùa xuân' },
        { letter: 'C', word: 'swing', ipa: '/swɪŋ/', vowelSound: '/ŋ/', meaning: 'xích đu' },
        { letter: 'D', word: 'rain', ipa: '/reɪn/', vowelSound: '/n/', meaning: 'mưa' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'rain' có âm cuối /n/. Còn wing, spring, swing đều có âm cuối /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi)."
    },
    {
      id: 5,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'fruit', ipa: '/fruːt/', vowelSound: '/f/', meaning: 'trái cây' },
        { letter: 'B', word: 'valley', ipa: '/ˈvæli/', vowelSound: '/v/', meaning: 'thung lũng' },
        { letter: 'C', word: 'forest', ipa: '/ˈfɒrɪst/', vowelSound: '/f/', meaning: 'khu rừng' },
        { letter: 'D', word: 'flower', ipa: '/ˈflaʊə/', vowelSound: '/f/', meaning: 'bông hoa' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'valley' có âm đầu /v/. Còn fruit, forest, flower đều có âm đầu /f/ (răng trên chạm môi dưới, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'pond', ipa: '/pɒnd/', vowelSound: '/d/', meaning: 'cái ao' },
        { letter: 'B', word: 'root', ipa: '/ruːt/', vowelSound: '/t/', meaning: 'rễ cây' },
        { letter: 'C', word: 'seed', ipa: '/siːd/', vowelSound: '/d/', meaning: 'hạt giống' },
        { letter: 'D', word: 'wood', ipa: '/wʊd/', vowelSound: '/d/', meaning: 'gỗ / khu rừng nhỏ' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'root' có âm cuối /t/. Còn pond, seed, wood đều có âm cuối /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm cuối',
      spokenWord: 'carrot',
      wordMeaning: 'củ cà rốt',
      fullIpa: '/ˈkærət/',
      targetSymbol: '/t/',
      choiceA: '/d/',
      choiceB: '/f/',
      choiceC: '/t/',
      correctChoice: 'C',
      explanation: "Từ 'carrot' phát âm là /ˈkærət/, âm cuối là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      spokenWord: 'rain',
      wordMeaning: 'mưa',
      fullIpa: '/reɪn/',
      targetSymbol: '/n/',
      choiceA: '/ŋ/',
      choiceB: '/z/',
      choiceC: '/n/',
      correctChoice: 'C',
      explanation: "Từ 'rain' phát âm là /reɪn/, âm cuối là /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi)."
    },
    {
      id: 3,
      position: 'âm đầu',
      spokenWord: 'sky',
      wordMeaning: 'bầu trời',
      fullIpa: '/skaɪ/',
      targetSymbol: '/s/',
      choiceA: '/z/',
      choiceB: '/n/',
      choiceC: '/s/',
      correctChoice: 'C',
      explanation: "Từ 'sky' phát âm là /skaɪ/, âm đầu là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      spokenWord: 'zebra',
      wordMeaning: 'ngựa vằn',
      fullIpa: '/ˈzebrə/',
      targetSymbol: '/z/',
      choiceA: '/z/',
      choiceB: '/f/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: "Từ 'zebra' phát âm là /ˈzebrə/, âm đầu là /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'vine',
      wordMeaning: 'cây nho / dây leo',
      fullIpa: '/vaɪn/',
      targetSymbol: '/v/',
      choiceA: '/f/',
      choiceB: '/d/',
      choiceC: '/v/',
      correctChoice: 'C',
      explanation: "Từ 'vine' phát âm là /vaɪn/, âm đầu là /v/ (răng trên chạm môi dưới, cổ rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'zoo',
      wordMeaning: 'sở thú',
      fullIpa: '/zuː/',
      targetSymbol: '/z/',
      choiceA: '/s/',
      choiceB: '/z/',
      choiceC: '/n/',
      correctChoice: 'B',
      explanation: "Từ 'zoo' phát âm là /zuː/, âm đầu là /z/ (hơi đi qua kẽ răng, cổ rung)."
    },
    {
      id: 7,
      position: 'âm đầu',
      spokenWord: 'forest',
      wordMeaning: 'khu rừng',
      fullIpa: '/ˈfɒrɪst/',
      targetSymbol: '/f/',
      choiceA: '/ŋ/',
      choiceB: '/f/',
      choiceC: '/v/',
      correctChoice: 'B',
      explanation: "Từ 'forest' phát âm là /ˈfɒrɪst/, âm đầu là /f/ (răng trên chạm môi dưới, cổ không rung)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'seed',
      wordMeaning: 'hạt giống',
      fullIpa: '/siːd/',
      targetSymbol: '/d/',
      choiceA: '/d/',
      choiceB: '/t/',
      choiceC: '/f/',
      correctChoice: 'A',
      explanation: "Từ 'seed' phát âm là /siːd/, âm cuối là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    }
  ]
};
