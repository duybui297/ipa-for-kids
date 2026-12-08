import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 01 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_1: PracticeExamSet = {
  id: 301,
  title: 'Bộ Đề Phụ Âm 01: Động vật & Thiên nhiên',
  subtitle: 'Phụ âm /s/ /ʃ/ /tʃ/ /dʒ/ (đầu) · /k/ /ɡ/ /t/ /d/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Animals & Nature',
  icon: '🐾',
  description: 'Luyện phụ âm /s/ /ʃ/ /tʃ/ /dʒ/ (đầu) · /k/ /ɡ/ /t/ /d/ (cuối) qua chủ đề động vật & thiên nhiên. Phiên âm giọng Anh, theo bộ đề Word số 01.',
  exercise1: [
    {
      id: 1,
      wordA: 'sea',
      ipaA: '/siː/',
      meaningA: 'biển',
      wordB: 'she',
      ipaB: '/ʃiː/',
      meaningB: 'cô ấy',
      targetAudioWord: 'sea',
      correctChoice: 'A',
      explanation: "Cô đọc 'sea' /siː/ có âm đầu /s/. Còn 'she' /ʃiː/ có âm đầu /ʃ/."
    },
    {
      id: 2,
      wordA: 'sip',
      ipaA: '/sɪp/',
      meaningA: 'nhấp một ngụm',
      wordB: 'ship',
      ipaB: '/ʃɪp/',
      meaningB: 'con tàu',
      targetAudioWord: 'ship',
      correctChoice: 'B',
      explanation: "Cô đọc 'ship' /ʃɪp/ có âm đầu /ʃ/. Còn 'sip' /sɪp/ có âm đầu /s/."
    },
    {
      id: 3,
      wordA: 'chin',
      ipaA: '/tʃɪn/',
      meaningA: 'cằm',
      wordB: 'gin',
      ipaB: '/dʒɪn/',
      meaningB: 'rượu gin',
      targetAudioWord: 'chin',
      correctChoice: 'A',
      explanation: "Cô đọc 'chin' /tʃɪn/ có âm đầu /tʃ/. Còn 'gin' /dʒɪn/ có âm đầu /dʒ/."
    },
    {
      id: 4,
      wordA: 'jeep',
      ipaA: '/dʒiːp/',
      meaningA: 'xe jeep',
      wordB: 'cheap',
      ipaB: '/tʃiːp/',
      meaningB: 'rẻ',
      targetAudioWord: 'cheap',
      correctChoice: 'B',
      explanation: "Cô đọc 'cheap' /tʃiːp/ có âm đầu /tʃ/. Còn 'jeep' /dʒiːp/ có âm đầu /dʒ/."
    },
    {
      id: 5,
      wordA: 'bag',
      ipaA: '/bæɡ/',
      meaningA: 'cái túi',
      wordB: 'back',
      ipaB: '/bæk/',
      meaningB: 'phía sau / lưng',
      targetAudioWord: 'back',
      correctChoice: 'B',
      explanation: "Cô đọc 'back' /bæk/ có âm cuối /k/. Còn 'bag' /bæɡ/ có âm cuối /ɡ/."
    },
    {
      id: 6,
      wordA: 'pig',
      ipaA: '/pɪɡ/',
      meaningA: 'con heo',
      wordB: 'pick',
      ipaB: '/pɪk/',
      meaningB: 'nhặt / chọn',
      targetAudioWord: 'pick',
      correctChoice: 'B',
      explanation: "Cô đọc 'pick' /pɪk/ có âm cuối /k/. Còn 'pig' /pɪɡ/ có âm cuối /ɡ/."
    },
    {
      id: 7,
      wordA: 'bed',
      ipaA: '/bed/',
      meaningA: 'cái giường',
      wordB: 'bet',
      ipaB: '/bet/',
      meaningB: 'đánh cược',
      targetAudioWord: 'bed',
      correctChoice: 'A',
      explanation: "Cô đọc 'bed' /bed/ có âm cuối /d/. Còn 'bet' /bet/ có âm cuối /t/."
    },
    {
      id: 8,
      wordA: 'hat',
      ipaA: '/hæt/',
      meaningA: 'cái mũ',
      wordB: 'had',
      ipaB: '/hæd/',
      meaningB: 'đã có',
      targetAudioWord: 'hat',
      correctChoice: 'A',
      explanation: "Cô đọc 'hat' /hæt/ có âm cuối /t/. Còn 'had' /hæd/ có âm cuối /d/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'goat', ipa: '/ɡəʊt/', meaning: 'con dê', symbol: '/t/ (cuối)' },
    { id: 'B', word: 'shell', ipa: '/ʃel/', meaning: 'vỏ sò', symbol: '/ʃ/ (đầu)' },
    { id: 'C', word: 'frog', ipa: '/frɒɡ/', meaning: 'con ếch', symbol: '/ɡ/ (cuối)' },
    { id: 'D', word: 'spider', ipa: '/ˈspaɪdə/', meaning: 'con nhện', symbol: '/s/ (đầu)' },
    { id: 'E', word: 'cheetah', ipa: '/ˈtʃiːtə/', meaning: 'con báo săn', symbol: '/tʃ/ (đầu)' },
    { id: 'F', word: 'lizard', ipa: '/ˈlɪzəd/', meaning: 'con thằn lằn', symbol: '/d/ (cuối)' },
    { id: 'G', word: 'giraffe', ipa: '/dʒɪˈrɑːf/', meaning: 'hươu cao cổ', symbol: '/dʒ/ (đầu)' },
    { id: 'H', word: 'peacock', ipa: '/ˈpiːkɒk/', meaning: 'con công', symbol: '/k/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/s/ (đầu)', targetWordId: 'D', word: 'spider', explanation: "Âm /s/ là âm đầu của từ 'spider' /ˈspaɪdə/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/ʃ/ (đầu)', targetWordId: 'B', word: 'shell', explanation: 'Âm /ʃ/ là âm đầu của từ \'shell\' /ʃel/: môi chu nhẹ, hơi ra như "sh".' },
    { symbol: '/tʃ/ (đầu)', targetWordId: 'E', word: 'cheetah', explanation: 'Âm /tʃ/ là âm đầu của từ \'cheetah\' /ˈtʃiːtə/: bật hơi như "ch", cổ không rung.' },
    { symbol: '/dʒ/ (đầu)', targetWordId: 'G', word: 'giraffe', explanation: 'Âm /dʒ/ là âm đầu của từ \'giraffe\' /dʒɪˈrɑːf/: bật hơi như "ch" nhưng cổ rung.' },
    { symbol: '/k/ (cuối)', targetWordId: 'H', word: 'peacock', explanation: "Âm /k/ là âm cuối của từ 'peacock' /ˈpiːkɒk/: cuống lưỡi chạm vòm mềm rồi bật, cổ không rung." },
    { symbol: '/ɡ/ (cuối)', targetWordId: 'C', word: 'frog', explanation: "Âm /ɡ/ là âm cuối của từ 'frog' /frɒɡ/: cuống lưỡi chạm vòm mềm rồi bật, cổ rung." },
    { symbol: '/t/ (cuối)', targetWordId: 'A', word: 'goat', explanation: "Âm /t/ là âm cuối của từ 'goat' /ɡəʊt/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (cuối)', targetWordId: 'F', word: 'lizard', explanation: "Âm /d/ là âm cuối của từ 'lizard' /ˈlɪzəd/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /s/, /ʃ/, /tʃ/, /dʒ/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'shell', ipa: '/ʃel/', targetSymbol: '/ʃ/', meaning: 'vỏ sò' },
      { word: 'shark', ipa: '/ʃɑːk/', targetSymbol: '/ʃ/', meaning: 'cá mập' },
      { word: 'snake', ipa: '/sneɪk/', targetSymbol: '/s/', meaning: 'con rắn' },
      { word: 'jellyfish', ipa: '/ˈdʒelifɪʃ/', targetSymbol: '/dʒ/', meaning: 'con sứa' },
      { word: 'seal', ipa: '/siːl/', targetSymbol: '/s/', meaning: 'con hải cẩu' },
      { word: 'giraffe', ipa: '/dʒɪˈrɑːf/', targetSymbol: '/dʒ/', meaning: 'hươu cao cổ' },
      { word: 'chick', ipa: '/tʃɪk/', targetSymbol: '/tʃ/', meaning: 'gà con' },
      { word: 'cheetah', ipa: '/ˈtʃiːtə/', targetSymbol: '/tʃ/', meaning: 'con báo săn' },
      { word: 'sheep', ipa: '/ʃiːp/', targetSymbol: '/ʃ/', meaning: 'con cừu' },
      { word: 'jaguar', ipa: '/ˈdʒæɡjuə/', targetSymbol: '/dʒ/', meaning: 'con báo đốm' },
      { word: 'chimp', ipa: '/tʃɪmp/', targetSymbol: '/tʃ/', meaning: 'con tinh tinh' },
      { word: 'spider', ipa: '/ˈspaɪdə/', targetSymbol: '/s/', meaning: 'con nhện' }
    ],
    houses: [
      { symbol: '/s/', soundName: 'âm đầu', words: ['snake', 'spider', 'seal'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ʃ/', soundName: 'âm đầu', words: ['sheep', 'shark', 'shell'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/tʃ/', soundName: 'âm đầu', words: ['chick', 'cheetah', 'chimp'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/dʒ/', soundName: 'âm đầu', words: ['giraffe', 'jellyfish', 'jaguar'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /k/, /ɡ/, /t/, /d/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'pig', ipa: '/pɪɡ/', targetSymbol: '/ɡ/', meaning: 'con heo' },
      { word: 'bat', ipa: '/bæt/', targetSymbol: '/t/', meaning: 'con dơi / cây gậy' },
      { word: 'hawk', ipa: '/hɔːk/', targetSymbol: '/k/', meaning: 'chim diều hâu' },
      { word: 'bird', ipa: '/bɜːd/', targetSymbol: '/d/', meaning: 'con chim' },
      { word: 'duck', ipa: '/dʌk/', targetSymbol: '/k/', meaning: 'con vịt' },
      { word: 'goat', ipa: '/ɡəʊt/', targetSymbol: '/t/', meaning: 'con dê' },
      { word: 'toad', ipa: '/təʊd/', targetSymbol: '/d/', meaning: 'con cóc' },
      { word: 'cat', ipa: '/kæt/', targetSymbol: '/t/', meaning: 'con mèo' },
      { word: 'lizard', ipa: '/ˈlɪzəd/', targetSymbol: '/d/', meaning: 'con thằn lằn' },
      { word: 'peacock', ipa: '/ˈpiːkɒk/', targetSymbol: '/k/', meaning: 'con công' },
      { word: 'dog', ipa: '/dɒɡ/', targetSymbol: '/ɡ/', meaning: 'con chó' },
      { word: 'frog', ipa: '/frɒɡ/', targetSymbol: '/ɡ/', meaning: 'con ếch' }
    ],
    houses: [
      { symbol: '/k/', soundName: 'âm cuối', words: ['duck', 'peacock', 'hawk'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ɡ/', soundName: 'âm cuối', words: ['dog', 'pig', 'frog'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/t/', soundName: 'âm cuối', words: ['cat', 'goat', 'bat'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/d/', soundName: 'âm cuối', words: ['bird', 'toad', 'lizard'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'cheetah',
      templateIpa: '/ˈ_iːtə/',
      meaning: 'con báo săn',
      choiceA: 'tʃ',
      choiceB: 'dʒ',
      correctChoice: 'A',
      fullIpa: '/ˈtʃiːtə/',
      explanation: 'Từ \'cheetah\' đọc là /ˈtʃiːtə/, âm còn thiếu là /tʃ/ (bật hơi như "ch", cổ không rung), nên chọn tʃ.'
    },
    {
      id: 2,
      word: 'snake',
      templateIpa: '/_neɪk/',
      meaning: 'con rắn',
      choiceA: 'ʃ',
      choiceB: 's',
      correctChoice: 'B',
      fullIpa: '/sneɪk/',
      explanation: "Từ 'snake' đọc là /sneɪk/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 3,
      word: 'sheep',
      templateIpa: '/_iːp/',
      meaning: 'con cừu',
      choiceA: 's',
      choiceB: 'ʃ',
      correctChoice: 'B',
      fullIpa: '/ʃiːp/',
      explanation: 'Từ \'sheep\' đọc là /ʃiːp/, âm còn thiếu là /ʃ/ (môi chu nhẹ, hơi ra như "sh"), nên chọn ʃ.'
    },
    {
      id: 4,
      word: 'pig',
      templateIpa: '/pɪ_/',
      meaning: 'con heo',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'A',
      fullIpa: '/pɪɡ/',
      explanation: "Từ 'pig' đọc là /pɪɡ/, âm còn thiếu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung), nên chọn ɡ."
    },
    {
      id: 5,
      word: 'jaguar',
      templateIpa: '/ˈ_æɡjuə/',
      meaning: 'con báo đốm',
      choiceA: 'tʃ',
      choiceB: 'dʒ',
      correctChoice: 'B',
      fullIpa: '/ˈdʒæɡjuə/',
      explanation: 'Từ \'jaguar\' đọc là /ˈdʒæɡjuə/, âm còn thiếu là /dʒ/ (bật hơi như "ch" nhưng cổ rung), nên chọn dʒ.'
    },
    {
      id: 6,
      word: 'cat',
      templateIpa: '/kæ_/',
      meaning: 'con mèo',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'B',
      fullIpa: '/kæt/',
      explanation: "Từ 'cat' đọc là /kæt/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 7,
      word: 'duck',
      templateIpa: '/dʌ_/',
      meaning: 'con vịt',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'B',
      fullIpa: '/dʌk/',
      explanation: "Từ 'duck' đọc là /dʌk/, âm còn thiếu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung), nên chọn k."
    },
    {
      id: 8,
      word: 'lizard',
      templateIpa: '/ˈlɪzə_/',
      meaning: 'con thằn lằn',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'B',
      fullIpa: '/ˈlɪzəd/',
      explanation: "Từ 'lizard' đọc là /ˈlɪzəd/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'spider', ipa: '/ˈspaɪdə/', vowelSound: '/s/', meaning: 'con nhện' },
        { letter: 'B', word: 'snake', ipa: '/sneɪk/', vowelSound: '/s/', meaning: 'con rắn' },
        { letter: 'C', word: 'shark', ipa: '/ʃɑːk/', vowelSound: '/ʃ/', meaning: 'cá mập' },
        { letter: 'D', word: 'seal', ipa: '/siːl/', vowelSound: '/s/', meaning: 'con hải cẩu' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'shark' có âm đầu /ʃ/. Còn spider, snake, seal đều có âm đầu /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'goat', ipa: '/ɡəʊt/', vowelSound: '/t/', meaning: 'con dê' },
        { letter: 'B', word: 'toad', ipa: '/təʊd/', vowelSound: '/d/', meaning: 'con cóc' },
        { letter: 'C', word: 'bat', ipa: '/bæt/', vowelSound: '/t/', meaning: 'con dơi / cây gậy' },
        { letter: 'D', word: 'cat', ipa: '/kæt/', vowelSound: '/t/', meaning: 'con mèo' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'toad' có âm cuối /d/. Còn goat, bat, cat đều có âm cuối /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'chick', ipa: '/tʃɪk/', vowelSound: '/tʃ/', meaning: 'gà con' },
        { letter: 'B', word: 'giraffe', ipa: '/dʒɪˈrɑːf/', vowelSound: '/dʒ/', meaning: 'hươu cao cổ' },
        { letter: 'C', word: 'chimp', ipa: '/tʃɪmp/', vowelSound: '/tʃ/', meaning: 'con tinh tinh' },
        { letter: 'D', word: 'cheetah', ipa: '/ˈtʃiːtə/', vowelSound: '/tʃ/', meaning: 'con báo săn' }
      ],
      correctChoice: 'B',
      explanation: 'Đáp án đúng là B: \'giraffe\' có âm đầu /dʒ/. Còn chick, chimp, cheetah đều có âm đầu /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'toad', ipa: '/təʊd/', vowelSound: '/d/', meaning: 'con cóc' },
        { letter: 'B', word: 'lizard', ipa: '/ˈlɪzəd/', vowelSound: '/d/', meaning: 'con thằn lằn' },
        { letter: 'C', word: 'bird', ipa: '/bɜːd/', vowelSound: '/d/', meaning: 'con chim' },
        { letter: 'D', word: 'cat', ipa: '/kæt/', vowelSound: '/t/', meaning: 'con mèo' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'cat' có âm cuối /t/. Còn toad, lizard, bird đều có âm cuối /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 5,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'frog', ipa: '/frɒɡ/', vowelSound: '/ɡ/', meaning: 'con ếch' },
        { letter: 'B', word: 'pig', ipa: '/pɪɡ/', vowelSound: '/ɡ/', meaning: 'con heo' },
        { letter: 'C', word: 'dog', ipa: '/dɒɡ/', vowelSound: '/ɡ/', meaning: 'con chó' },
        { letter: 'D', word: 'peacock', ipa: '/ˈpiːkɒk/', vowelSound: '/k/', meaning: 'con công' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'peacock' có âm cuối /k/. Còn frog, pig, dog đều có âm cuối /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'hawk', ipa: '/hɔːk/', vowelSound: '/k/', meaning: 'chim diều hâu' },
        { letter: 'B', word: 'pig', ipa: '/pɪɡ/', vowelSound: '/ɡ/', meaning: 'con heo' },
        { letter: 'C', word: 'duck', ipa: '/dʌk/', vowelSound: '/k/', meaning: 'con vịt' },
        { letter: 'D', word: 'peacock', ipa: '/ˈpiːkɒk/', vowelSound: '/k/', meaning: 'con công' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'pig' có âm cuối /ɡ/. Còn hawk, duck, peacock đều có âm cuối /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm cuối',
      spokenWord: 'bird',
      wordMeaning: 'con chim',
      fullIpa: '/bɜːd/',
      targetSymbol: '/d/',
      choiceA: '/t/',
      choiceB: '/d/',
      choiceC: '/tʃ/',
      correctChoice: 'B',
      explanation: "Từ 'bird' phát âm là /bɜːd/, âm cuối là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      spokenWord: 'toad',
      wordMeaning: 'con cóc',
      fullIpa: '/təʊd/',
      targetSymbol: '/d/',
      choiceA: '/d/',
      choiceB: '/ʃ/',
      choiceC: '/t/',
      correctChoice: 'A',
      explanation: "Từ 'toad' phát âm là /təʊd/, âm cuối là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      spokenWord: 'jellyfish',
      wordMeaning: 'con sứa',
      fullIpa: '/ˈdʒelifɪʃ/',
      targetSymbol: '/dʒ/',
      choiceA: '/tʃ/',
      choiceB: '/dʒ/',
      choiceC: '/t/',
      correctChoice: 'B',
      explanation: 'Từ \'jellyfish\' phát âm là /ˈdʒelifɪʃ/, âm đầu là /dʒ/ (bật hơi như "ch" nhưng cổ rung).'
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'peacock',
      wordMeaning: 'con công',
      fullIpa: '/ˈpiːkɒk/',
      targetSymbol: '/k/',
      choiceA: '/ɡ/',
      choiceB: '/dʒ/',
      choiceC: '/k/',
      correctChoice: 'C',
      explanation: "Từ 'peacock' phát âm là /ˈpiːkɒk/, âm cuối là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'seal',
      wordMeaning: 'con hải cẩu',
      fullIpa: '/siːl/',
      targetSymbol: '/s/',
      choiceA: '/tʃ/',
      choiceB: '/ʃ/',
      choiceC: '/s/',
      correctChoice: 'C',
      explanation: "Từ 'seal' phát âm là /siːl/, âm đầu là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'chick',
      wordMeaning: 'gà con',
      fullIpa: '/tʃɪk/',
      targetSymbol: '/tʃ/',
      choiceA: '/tʃ/',
      choiceB: '/dʒ/',
      choiceC: '/ɡ/',
      correctChoice: 'A',
      explanation: 'Từ \'chick\' phát âm là /tʃɪk/, âm đầu là /tʃ/ (bật hơi như "ch", cổ không rung).'
    },
    {
      id: 7,
      position: 'âm đầu',
      spokenWord: 'shell',
      wordMeaning: 'vỏ sò',
      fullIpa: '/ʃel/',
      targetSymbol: '/ʃ/',
      choiceA: '/tʃ/',
      choiceB: '/s/',
      choiceC: '/ʃ/',
      correctChoice: 'C',
      explanation: 'Từ \'shell\' phát âm là /ʃel/, âm đầu là /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 8,
      position: 'âm đầu',
      spokenWord: 'chimp',
      wordMeaning: 'con tinh tinh',
      fullIpa: '/tʃɪmp/',
      targetSymbol: '/tʃ/',
      choiceA: '/ɡ/',
      choiceB: '/dʒ/',
      choiceC: '/tʃ/',
      correctChoice: 'C',
      explanation: 'Từ \'chimp\' phát âm là /tʃɪmp/, âm đầu là /tʃ/ (bật hơi như "ch", cổ không rung).'
    }
  ]
};
