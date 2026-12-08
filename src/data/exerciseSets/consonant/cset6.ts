import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 06 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_6: PracticeExamSet = {
  id: 306,
  title: 'Bộ Đề Phụ Âm 06: Quần áo & Mua sắm',
  subtitle: 'Phụ âm /ʃ/ /s/ /tʃ/ /dʒ/ (đầu) · /θ/ /ð/ (trong từ)',
  badge: 'Phụ âm',
  topic: 'Clothes & Shopping',
  icon: '👕',
  description: 'Luyện phụ âm /ʃ/ /s/ /tʃ/ /dʒ/ (đầu) · /θ/ /ð/ (trong từ) qua chủ đề quần áo & mua sắm. Phiên âm giọng Anh, theo bộ đề Word số 06.',
  exercise1: [
    {
      id: 1,
      wordA: 'she',
      ipaA: '/ʃiː/',
      meaningA: 'cô ấy',
      wordB: 'sea',
      ipaB: '/siː/',
      meaningB: 'biển',
      targetAudioWord: 'sea',
      correctChoice: 'B',
      explanation: "Cô đọc 'sea' /siː/ có âm đầu /s/. Còn 'she' /ʃiː/ có âm đầu /ʃ/."
    },
    {
      id: 2,
      wordA: 'ship',
      ipaA: '/ʃɪp/',
      meaningA: 'con tàu',
      wordB: 'sip',
      ipaB: '/sɪp/',
      meaningB: 'nhấp một ngụm',
      targetAudioWord: 'sip',
      correctChoice: 'B',
      explanation: "Cô đọc 'sip' /sɪp/ có âm đầu /s/. Còn 'ship' /ʃɪp/ có âm đầu /ʃ/."
    },
    {
      id: 3,
      wordA: 'marge',
      ipaA: '/mɑːdʒ/',
      meaningA: 'bơ thực vật',
      wordB: 'march',
      ipaB: '/mɑːtʃ/',
      meaningB: 'tháng Ba / diễu hành',
      targetAudioWord: 'march',
      correctChoice: 'B',
      explanation: "Cô đọc 'march' /mɑːtʃ/ có âm cuối /tʃ/. Còn 'marge' /mɑːdʒ/ có âm cuối /dʒ/."
    },
    {
      id: 4,
      wordA: 'chin',
      ipaA: '/tʃɪn/',
      meaningA: 'cằm',
      wordB: 'gin',
      ipaB: '/dʒɪn/',
      meaningB: 'rượu gin',
      targetAudioWord: 'gin',
      correctChoice: 'B',
      explanation: "Cô đọc 'gin' /dʒɪn/ có âm đầu /dʒ/. Còn 'chin' /tʃɪn/ có âm đầu /tʃ/."
    },
    {
      id: 5,
      wordA: 'bath',
      ipaA: '/bɑːθ/',
      meaningA: 'bồn tắm',
      wordB: 'bathe',
      ipaB: '/beɪð/',
      meaningB: 'tắm',
      targetAudioWord: 'bath',
      correctChoice: 'A',
      explanation: "Cô đọc 'bath' /bɑːθ/ có âm cuối /ɑːθ/. Còn 'bathe' /beɪð/ có âm cuối /eɪð/."
    },
    {
      id: 6,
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
      id: 7,
      wordA: 'think',
      ipaA: '/θɪŋk/',
      meaningA: 'suy nghĩ',
      wordB: 'sink',
      ipaB: '/sɪŋk/',
      meaningB: 'bồn rửa',
      targetAudioWord: 'sink',
      correctChoice: 'B',
      explanation: "Cô đọc 'sink' /sɪŋk/ có âm đầu /s/. Còn 'think' /θɪŋk/ có âm đầu /θ/."
    },
    {
      id: 8,
      wordA: 'sick',
      ipaA: '/sɪk/',
      meaningA: 'bị ốm',
      wordB: 'thick',
      ipaB: '/θɪk/',
      meaningB: 'dày',
      targetAudioWord: 'thick',
      correctChoice: 'B',
      explanation: "Cô đọc 'thick' /θɪk/ có âm đầu /θ/. Còn 'sick' /sɪk/ có âm đầu /s/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'jeans', ipa: '/dʒiːnz/', meaning: 'quần bò', symbol: '/dʒ/ (đầu)' },
    { id: 'B', word: 'thread', ipa: '/θred/', meaning: 'sợi chỉ', symbol: '/θ/ (trong từ)' },
    { id: 'C', word: 'leather', ipa: '/ˈleðə/', meaning: 'da thuộc', symbol: '/ð/ (trong từ)' },
    { id: 'D', word: 'socks', ipa: '/sɒks/', meaning: 'đôi tất', symbol: '/s/ (đầu)' },
    { id: 'E', word: 'cheap', ipa: '/tʃiːp/', meaning: 'rẻ', symbol: '/tʃ/ (đầu)' },
    { id: 'F', word: 'shoe', ipa: '/ʃuː/', meaning: 'chiếc giày', symbol: '/ʃ/ (đầu)' }
  ],
  exercise2Symbols: [
    { symbol: '/ʃ/ (đầu)', targetWordId: 'F', word: 'shoe', explanation: 'Âm /ʃ/ là âm đầu của từ \'shoe\' /ʃuː/: môi chu nhẹ, hơi ra như "sh".' },
    { symbol: '/s/ (đầu)', targetWordId: 'D', word: 'socks', explanation: "Âm /s/ là âm đầu của từ 'socks' /sɒks/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/tʃ/ (đầu)', targetWordId: 'E', word: 'cheap', explanation: 'Âm /tʃ/ là âm đầu của từ \'cheap\' /tʃiːp/: bật hơi như "ch", cổ không rung.' },
    { symbol: '/dʒ/ (đầu)', targetWordId: 'A', word: 'jeans', explanation: 'Âm /dʒ/ là âm đầu của từ \'jeans\' /dʒiːnz/: bật hơi như "ch" nhưng cổ rung.' },
    { symbol: '/θ/ (trong từ)', targetWordId: 'B', word: 'thread', explanation: "Âm /θ/ có trong từ 'thread' /θred/: lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung." },
    { symbol: '/ð/ (trong từ)', targetWordId: 'C', word: 'leather', explanation: "Âm /ð/ có trong từ 'leather' /ˈleðə/: lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /ʃ/, /s/, /tʃ/, /dʒ/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'skirt', ipa: '/skɜːt/', targetSymbol: '/s/', meaning: 'chân váy' },
      { word: 'jacket', ipa: '/ˈdʒækɪt/', targetSymbol: '/dʒ/', meaning: 'áo khoác' },
      { word: 'jumper', ipa: '/ˈdʒʌmpə/', targetSymbol: '/dʒ/', meaning: 'áo len' },
      { word: 'jeans', ipa: '/dʒiːnz/', targetSymbol: '/dʒ/', meaning: 'quần bò' },
      { word: 'cheap', ipa: '/tʃiːp/', targetSymbol: '/tʃ/', meaning: 'rẻ' },
      { word: 'chain', ipa: '/tʃeɪn/', targetSymbol: '/tʃ/', meaning: 'sợi xích' },
      { word: 'scarf', ipa: '/skɑːf/', targetSymbol: '/s/', meaning: 'khăn quàng cổ' },
      { word: 'socks', ipa: '/sɒks/', targetSymbol: '/s/', meaning: 'đôi tất' },
      { word: 'shirt', ipa: '/ʃɜːt/', targetSymbol: '/ʃ/', meaning: 'áo sơ mi' },
      { word: 'checked', ipa: '/tʃekt/', targetSymbol: '/tʃ/', meaning: 'kẻ ca rô' },
      { word: 'shoe', ipa: '/ʃuː/', targetSymbol: '/ʃ/', meaning: 'chiếc giày' },
      { word: 'shorts', ipa: '/ʃɔːts/', targetSymbol: '/ʃ/', meaning: 'quần đùi' }
    ],
    houses: [
      { symbol: '/ʃ/', soundName: 'âm đầu', words: ['shirt', 'shoe', 'shorts'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/s/', soundName: 'âm đầu', words: ['socks', 'scarf', 'skirt'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/tʃ/', soundName: 'âm đầu', words: ['cheap', 'checked', 'chain'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/dʒ/', soundName: 'âm đầu', words: ['jeans', 'jacket', 'jumper'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 2 ngôi nhà /θ/, /ð/ (âm trong từ)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm trong từ). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'thread', ipa: '/θred/', targetSymbol: '/θ/', meaning: 'sợi chỉ' },
      { word: 'clothes', ipa: '/kləʊðz/', targetSymbol: '/ð/', meaning: 'quần áo' },
      { word: 'cloth', ipa: '/klɒθ/', targetSymbol: '/θ/', meaning: 'mảnh vải' },
      { word: 'thin', ipa: '/θɪn/', targetSymbol: '/θ/', meaning: 'mỏng / gầy' },
      { word: 'smooth', ipa: '/smuːð/', targetSymbol: '/ð/', meaning: 'mịn màng' },
      { word: 'leather', ipa: '/ˈleðə/', targetSymbol: '/ð/', meaning: 'da thuộc' }
    ],
    houses: [
      { symbol: '/θ/', soundName: 'âm trong từ', words: ['cloth', 'thread', 'thin'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ð/', soundName: 'âm trong từ', words: ['clothes', 'leather', 'smooth'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'shoe',
      templateIpa: '/_uː/',
      meaning: 'chiếc giày',
      choiceA: 's',
      choiceB: 'ʃ',
      correctChoice: 'B',
      fullIpa: '/ʃuː/',
      explanation: 'Từ \'shoe\' đọc là /ʃuː/, âm còn thiếu là /ʃ/ (môi chu nhẹ, hơi ra như "sh"), nên chọn ʃ.'
    },
    {
      id: 2,
      word: 'leather',
      templateIpa: '/ˈle_ə/',
      meaning: 'da thuộc',
      choiceA: 'ð',
      choiceB: 'θ',
      correctChoice: 'A',
      fullIpa: '/ˈleðə/',
      explanation: "Từ 'leather' đọc là /ˈleðə/, âm còn thiếu là /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung), nên chọn ð."
    },
    {
      id: 3,
      word: 'skirt',
      templateIpa: '/_kɜːt/',
      meaning: 'chân váy',
      choiceA: 's',
      choiceB: 'ʃ',
      correctChoice: 'A',
      fullIpa: '/skɜːt/',
      explanation: "Từ 'skirt' đọc là /skɜːt/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 4,
      word: 'thread',
      templateIpa: '/_red/',
      meaning: 'sợi chỉ',
      choiceA: 'ð',
      choiceB: 'θ',
      correctChoice: 'B',
      fullIpa: '/θred/',
      explanation: "Từ 'thread' đọc là /θred/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 5,
      word: 'shorts',
      templateIpa: '/_ɔːts/',
      meaning: 'quần đùi',
      choiceA: 's',
      choiceB: 'ʃ',
      correctChoice: 'B',
      fullIpa: '/ʃɔːts/',
      explanation: 'Từ \'shorts\' đọc là /ʃɔːts/, âm còn thiếu là /ʃ/ (môi chu nhẹ, hơi ra như "sh"), nên chọn ʃ.'
    },
    {
      id: 6,
      word: 'checked',
      templateIpa: '/_ekt/',
      meaning: 'kẻ ca rô',
      choiceA: 'tʃ',
      choiceB: 'dʒ',
      correctChoice: 'A',
      fullIpa: '/tʃekt/',
      explanation: 'Từ \'checked\' đọc là /tʃekt/, âm còn thiếu là /tʃ/ (bật hơi như "ch", cổ không rung), nên chọn tʃ.'
    },
    {
      id: 7,
      word: 'thin',
      templateIpa: '/_ɪn/',
      meaning: 'mỏng / gầy',
      choiceA: 'θ',
      choiceB: 'ð',
      correctChoice: 'A',
      fullIpa: '/θɪn/',
      explanation: "Từ 'thin' đọc là /θɪn/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 8,
      word: 'jeans',
      templateIpa: '/_iːnz/',
      meaning: 'quần bò',
      choiceA: 'dʒ',
      choiceB: 'tʃ',
      correctChoice: 'A',
      fullIpa: '/dʒiːnz/',
      explanation: 'Từ \'jeans\' đọc là /dʒiːnz/, âm còn thiếu là /dʒ/ (bật hơi như "ch" nhưng cổ rung), nên chọn dʒ.'
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'shorts', ipa: '/ʃɔːts/', vowelSound: '/ʃ/', meaning: 'quần đùi' },
        { letter: 'B', word: 'shirt', ipa: '/ʃɜːt/', vowelSound: '/ʃ/', meaning: 'áo sơ mi' },
        { letter: 'C', word: 'skirt', ipa: '/skɜːt/', vowelSound: '/s/', meaning: 'chân váy' },
        { letter: 'D', word: 'shoe', ipa: '/ʃuː/', vowelSound: '/ʃ/', meaning: 'chiếc giày' }
      ],
      correctChoice: 'C',
      explanation: 'Đáp án đúng là C: \'skirt\' có âm đầu /s/. Còn shorts, shirt, shoe đều có âm đầu /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 2,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'smooth', ipa: '/smuːð/', vowelSound: '/ð/', meaning: 'mịn màng' },
        { letter: 'B', word: 'clothes', ipa: '/kləʊðz/', vowelSound: '/ð/', meaning: 'quần áo' },
        { letter: 'C', word: 'leather', ipa: '/ˈleðə/', vowelSound: '/ð/', meaning: 'da thuộc' },
        { letter: 'D', word: 'thread', ipa: '/θred/', vowelSound: '/θ/', meaning: 'sợi chỉ' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'thread' có âm /θ/. Còn smooth, clothes, leather đều có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 3,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'thin', ipa: '/θɪn/', vowelSound: '/θ/', meaning: 'mỏng / gầy' },
        { letter: 'B', word: 'thread', ipa: '/θred/', vowelSound: '/θ/', meaning: 'sợi chỉ' },
        { letter: 'C', word: 'cloth', ipa: '/klɒθ/', vowelSound: '/θ/', meaning: 'mảnh vải' },
        { letter: 'D', word: 'leather', ipa: '/ˈleðə/', vowelSound: '/ð/', meaning: 'da thuộc' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'leather' có âm /ð/. Còn thin, thread, cloth đều có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'shorts', ipa: '/ʃɔːts/', vowelSound: '/ʃ/', meaning: 'quần đùi' },
        { letter: 'B', word: 'socks', ipa: '/sɒks/', vowelSound: '/s/', meaning: 'đôi tất' },
        { letter: 'C', word: 'scarf', ipa: '/skɑːf/', vowelSound: '/s/', meaning: 'khăn quàng cổ' },
        { letter: 'D', word: 'skirt', ipa: '/skɜːt/', vowelSound: '/s/', meaning: 'chân váy' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'shorts' có âm đầu /ʃ/. Còn socks, scarf, skirt đều có âm đầu /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'jumper', ipa: '/ˈdʒʌmpə/', vowelSound: '/dʒ/', meaning: 'áo len' },
        { letter: 'B', word: 'jeans', ipa: '/dʒiːnz/', vowelSound: '/dʒ/', meaning: 'quần bò' },
        { letter: 'C', word: 'checked', ipa: '/tʃekt/', vowelSound: '/tʃ/', meaning: 'kẻ ca rô' },
        { letter: 'D', word: 'jacket', ipa: '/ˈdʒækɪt/', vowelSound: '/dʒ/', meaning: 'áo khoác' }
      ],
      correctChoice: 'C',
      explanation: 'Đáp án đúng là C: \'checked\' có âm đầu /tʃ/. Còn jumper, jeans, jacket đều có âm đầu /dʒ/ (bật hơi như "ch" nhưng cổ rung).'
    },
    {
      id: 6,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'checked', ipa: '/tʃekt/', vowelSound: '/tʃ/', meaning: 'kẻ ca rô' },
        { letter: 'B', word: 'chain', ipa: '/tʃeɪn/', vowelSound: '/tʃ/', meaning: 'sợi xích' },
        { letter: 'C', word: 'cheap', ipa: '/tʃiːp/', vowelSound: '/tʃ/', meaning: 'rẻ' },
        { letter: 'D', word: 'jeans', ipa: '/dʒiːnz/', vowelSound: '/dʒ/', meaning: 'quần bò' }
      ],
      correctChoice: 'D',
      explanation: 'Đáp án đúng là D: \'jeans\' có âm đầu /dʒ/. Còn checked, chain, cheap đều có âm đầu /tʃ/ (bật hơi như "ch", cổ không rung).'
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm trong từ',
      spokenWord: 'smooth',
      wordMeaning: 'mịn màng',
      fullIpa: '/smuːð/',
      targetSymbol: '/ð/',
      choiceA: '/dʒ/',
      choiceB: '/ð/',
      choiceC: '/θ/',
      correctChoice: 'B',
      explanation: "Từ 'smooth' phát âm là /smuːð/, có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'jumper',
      wordMeaning: 'áo len',
      fullIpa: '/ˈdʒʌmpə/',
      targetSymbol: '/dʒ/',
      choiceA: '/ð/',
      choiceB: '/tʃ/',
      choiceC: '/dʒ/',
      correctChoice: 'C',
      explanation: 'Từ \'jumper\' phát âm là /ˈdʒʌmpə/, âm đầu là /dʒ/ (bật hơi như "ch" nhưng cổ rung).'
    },
    {
      id: 3,
      position: 'âm trong từ',
      spokenWord: 'clothes',
      wordMeaning: 'quần áo',
      fullIpa: '/kləʊðz/',
      targetSymbol: '/ð/',
      choiceA: '/ð/',
      choiceB: '/θ/',
      choiceC: '/tʃ/',
      correctChoice: 'A',
      explanation: "Từ 'clothes' phát âm là /kləʊðz/, có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      spokenWord: 'scarf',
      wordMeaning: 'khăn quàng cổ',
      fullIpa: '/skɑːf/',
      targetSymbol: '/s/',
      choiceA: '/ʃ/',
      choiceB: '/s/',
      choiceC: '/tʃ/',
      correctChoice: 'B',
      explanation: "Từ 'scarf' phát âm là /skɑːf/, âm đầu là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'socks',
      wordMeaning: 'đôi tất',
      fullIpa: '/sɒks/',
      targetSymbol: '/s/',
      choiceA: '/θ/',
      choiceB: '/s/',
      choiceC: '/ʃ/',
      correctChoice: 'B',
      explanation: "Từ 'socks' phát âm là /sɒks/, âm đầu là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'shirt',
      wordMeaning: 'áo sơ mi',
      fullIpa: '/ʃɜːt/',
      targetSymbol: '/ʃ/',
      choiceA: '/ð/',
      choiceB: '/s/',
      choiceC: '/ʃ/',
      correctChoice: 'C',
      explanation: 'Từ \'shirt\' phát âm là /ʃɜːt/, âm đầu là /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 7,
      position: 'âm đầu',
      spokenWord: 'chain',
      wordMeaning: 'sợi xích',
      fullIpa: '/tʃeɪn/',
      targetSymbol: '/tʃ/',
      choiceA: '/s/',
      choiceB: '/tʃ/',
      choiceC: '/dʒ/',
      correctChoice: 'B',
      explanation: 'Từ \'chain\' phát âm là /tʃeɪn/, âm đầu là /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 8,
      position: 'âm trong từ',
      spokenWord: 'cloth',
      wordMeaning: 'mảnh vải',
      fullIpa: '/klɒθ/',
      targetSymbol: '/θ/',
      choiceA: '/ð/',
      choiceB: '/tʃ/',
      choiceC: '/θ/',
      correctChoice: 'C',
      explanation: "Từ 'cloth' phát âm là /klɒθ/, có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    }
  ]
};
