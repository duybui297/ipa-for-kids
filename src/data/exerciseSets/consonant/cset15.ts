import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 15 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_15: PracticeExamSet = {
  id: 315,
  title: 'Bộ Đề Phụ Âm 15: Đuôi -s, -es, -ed',
  subtitle: 'Phụ âm /s/ /z/ /ɪz/ (cuối) · /t/ /d/ /ɪd/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Endings -s / -es / -ed',
  icon: '✏️',
  description: 'Luyện phụ âm /s/ /z/ /ɪz/ (cuối) · /t/ /d/ /ɪd/ (cuối) qua chủ đề đuôi -s, -es, -ed. Phiên âm giọng Anh, theo bộ đề Word số 15.',
  exercise1: [
    {
      id: 1,
      wordA: 'box',
      ipaA: '/bɒks/',
      meaningA: 'cái hộp',
      wordB: 'boxes',
      ipaB: '/ˈbɒksɪz/',
      meaningB: 'những cái hộp',
      targetAudioWord: 'boxes',
      correctChoice: 'B',
      explanation: "Cô đọc 'boxes' /ˈbɒksɪz/, có thêm /ɪz/ ở cuối. Còn 'box' /bɒks/ thì không có."
    },
    {
      id: 2,
      wordA: 'buses',
      ipaA: '/ˈbʌsɪz/',
      meaningA: 'những chiếc xe buýt',
      wordB: 'bus',
      ipaB: '/bʌs/',
      meaningB: 'xe buýt',
      targetAudioWord: 'bus',
      correctChoice: 'B',
      explanation: "Cô đọc 'bus' /bʌs/, không có /ɪz/ ở cuối như 'buses' /ˈbʌsɪz/."
    },
    {
      id: 3,
      wordA: 'watch',
      ipaA: '/wɒtʃ/',
      meaningA: 'đồng hồ đeo tay / xem',
      wordB: 'watches',
      ipaB: '/ˈwɒtʃɪz/',
      meaningB: 'những chiếc đồng hồ',
      targetAudioWord: 'watch',
      correctChoice: 'A',
      explanation: "Cô đọc 'watch' /wɒtʃ/, không có /ɪz/ ở cuối như 'watches' /ˈwɒtʃɪz/."
    },
    {
      id: 4,
      wordA: 'books',
      ipaA: '/bʊks/',
      meaningA: 'những quyển sách',
      wordB: 'book',
      ipaB: '/bʊk/',
      meaningB: 'quyển sách',
      targetAudioWord: 'book',
      correctChoice: 'B',
      explanation: "Cô đọc 'book' /bʊk/, không có /s/ ở cuối như 'books' /bʊks/."
    },
    {
      id: 5,
      wordA: 'want',
      ipaA: '/wɒnt/',
      meaningA: 'muốn',
      wordB: 'wanted',
      ipaB: '/ˈwɒntɪd/',
      meaningB: 'đã muốn',
      targetAudioWord: 'want',
      correctChoice: 'A',
      explanation: "Cô đọc 'want' /wɒnt/, không có /ɪd/ ở cuối như 'wanted' /ˈwɒntɪd/."
    },
    {
      id: 6,
      wordA: 'help',
      ipaA: '/help/',
      meaningA: 'giúp đỡ',
      wordB: 'helped',
      ipaB: '/helpt/',
      meaningB: 'đã giúp đỡ',
      targetAudioWord: 'helped',
      correctChoice: 'B',
      explanation: "Cô đọc 'helped' /helpt/, có thêm /t/ ở cuối. Còn 'help' /help/ thì không có."
    },
    {
      id: 7,
      wordA: 'opened',
      ipaA: '/ˈəʊpənd/',
      meaningA: 'đã mở',
      wordB: 'open',
      ipaB: '/ˈəʊpən/',
      meaningB: 'mở',
      targetAudioWord: 'open',
      correctChoice: 'B',
      explanation: "Cô đọc 'open' /ˈəʊpən/, không có /d/ ở cuối như 'opened' /ˈəʊpənd/."
    },
    {
      id: 8,
      wordA: 'needed',
      ipaA: '/ˈniːdɪd/',
      meaningA: 'đã cần',
      wordB: 'need',
      ipaB: '/niːd/',
      meaningB: 'cần',
      targetAudioWord: 'needed',
      correctChoice: 'A',
      explanation: "Cô đọc 'needed' /ˈniːdɪd/, có thêm /ɪd/ ở cuối. Còn 'need' /niːd/ thì không có."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'walked', ipa: '/wɔːkt/', meaning: 'đã đi bộ', symbol: '/t/ (cuối)' },
    { id: 'B', word: 'needed', ipa: '/ˈniːdɪd/', meaning: 'đã cần', symbol: '/ɪd/ (cuối)' },
    { id: 'C', word: 'opened', ipa: '/ˈəʊpənd/', meaning: 'đã mở', symbol: '/d/ (cuối)' },
    { id: 'D', word: 'hats', ipa: '/hæts/', meaning: 'những cái mũ', symbol: '/s/ (cuối)' },
    { id: 'E', word: 'buses', ipa: '/ˈbʌsɪz/', meaning: 'những chiếc xe buýt', symbol: '/ɪz/ (cuối)' },
    { id: 'F', word: 'pens', ipa: '/penz/', meaning: 'những cây bút', symbol: '/z/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/s/ (cuối)', targetWordId: 'D', word: 'hats', explanation: "Âm /s/ là âm cuối của từ 'hats' /hæts/: đuôi -s đọc /s/ sau âm vô thanh (cổ không rung)." },
    { symbol: '/z/ (cuối)', targetWordId: 'F', word: 'pens', explanation: "Âm /z/ là âm cuối của từ 'pens' /penz/: đuôi -s đọc /z/ sau âm hữu thanh (cổ rung)." },
    { symbol: '/ɪz/ (cuối)', targetWordId: 'E', word: 'buses', explanation: "Âm /ɪz/ là âm cuối của từ 'buses' /ˈbʌsɪz/: đuôi -es đọc /ɪz/ sau các âm /s/ /z/ /ʃ/ /tʃ/ /dʒ/." },
    { symbol: '/t/ (cuối)', targetWordId: 'A', word: 'walked', explanation: "Âm /t/ là âm cuối của từ 'walked' /wɔːkt/: đuôi -ed đọc /t/ sau âm vô thanh." },
    { symbol: '/d/ (cuối)', targetWordId: 'C', word: 'opened', explanation: "Âm /d/ là âm cuối của từ 'opened' /ˈəʊpənd/: đuôi -ed đọc /d/ sau âm hữu thanh." },
    { symbol: '/ɪd/ (cuối)', targetWordId: 'B', word: 'needed', explanation: "Âm /ɪd/ là âm cuối của từ 'needed' /ˈniːdɪd/: đuôi -ed đọc /ɪd/ sau âm /t/ /d/." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 3 ngôi nhà /s/, /z/, /ɪz/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'cats', ipa: '/kæts/', targetSymbol: '/s/', meaning: 'những con mèo' },
      { word: 'bags', ipa: '/bæɡz/', targetSymbol: '/z/', meaning: 'những cái túi' },
      { word: 'pens', ipa: '/penz/', targetSymbol: '/z/', meaning: 'những cây bút' },
      { word: 'dogs', ipa: '/dɒɡz/', targetSymbol: '/z/', meaning: 'những con chó' },
      { word: 'buses', ipa: '/ˈbʌsɪz/', targetSymbol: '/ɪz/', meaning: 'những chiếc xe buýt' },
      { word: 'watches', ipa: '/ˈwɒtʃɪz/', targetSymbol: '/ɪz/', meaning: 'những chiếc đồng hồ' },
      { word: 'books', ipa: '/bʊks/', targetSymbol: '/s/', meaning: 'những quyển sách' },
      { word: 'boxes', ipa: '/ˈbɒksɪz/', targetSymbol: '/ɪz/', meaning: 'những cái hộp' },
      { word: 'hats', ipa: '/hæts/', targetSymbol: '/s/', meaning: 'những cái mũ' }
    ],
    houses: [
      { symbol: '/s/', soundName: 'âm cuối', words: ['cats', 'books', 'hats'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/z/', soundName: 'âm cuối', words: ['dogs', 'bags', 'pens'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/ɪz/', soundName: 'âm cuối', words: ['boxes', 'buses', 'watches'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 3 ngôi nhà /t/, /d/, /ɪd/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'wanted', ipa: '/ˈwɒntɪd/', targetSymbol: '/ɪd/', meaning: 'đã muốn' },
      { word: 'cleaned', ipa: '/kliːnd/', targetSymbol: '/d/', meaning: 'đã dọn sạch' },
      { word: 'played', ipa: '/pleɪd/', targetSymbol: '/d/', meaning: 'đã chơi' },
      { word: 'jumped', ipa: '/dʒʌmpt/', targetSymbol: '/t/', meaning: 'đã nhảy' },
      { word: 'opened', ipa: '/ˈəʊpənd/', targetSymbol: '/d/', meaning: 'đã mở' },
      { word: 'needed', ipa: '/ˈniːdɪd/', targetSymbol: '/ɪd/', meaning: 'đã cần' },
      { word: 'walked', ipa: '/wɔːkt/', targetSymbol: '/t/', meaning: 'đã đi bộ' },
      { word: 'helped', ipa: '/helpt/', targetSymbol: '/t/', meaning: 'đã giúp đỡ' },
      { word: 'painted', ipa: '/ˈpeɪntɪd/', targetSymbol: '/ɪd/', meaning: 'đã sơn' }
    ],
    houses: [
      { symbol: '/t/', soundName: 'âm cuối', words: ['walked', 'jumped', 'helped'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/d/', soundName: 'âm cuối', words: ['played', 'opened', 'cleaned'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/ɪd/', soundName: 'âm cuối', words: ['wanted', 'needed', 'painted'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'buses',
      templateIpa: '/ˈbʌs_/',
      meaning: 'những chiếc xe buýt',
      choiceA: 'ɪz',
      choiceB: 'z',
      correctChoice: 'A',
      fullIpa: '/ˈbʌsɪz/',
      explanation: "Từ 'buses' đọc là /ˈbʌsɪz/, âm còn thiếu là /ɪz/ (đuôi -es đọc /ɪz/ sau các âm /s/ /z/ /ʃ/ /tʃ/ /dʒ/), nên chọn ɪz."
    },
    {
      id: 2,
      word: 'walked',
      templateIpa: '/wɔːk_/',
      meaning: 'đã đi bộ',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'A',
      fullIpa: '/wɔːkt/',
      explanation: "Từ 'walked' đọc là /wɔːkt/, âm còn thiếu là /t/ (đuôi -ed đọc /t/ sau âm vô thanh), nên chọn t."
    },
    {
      id: 3,
      word: 'dogs',
      templateIpa: '/dɒɡ_/',
      meaning: 'những con chó',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'B',
      fullIpa: '/dɒɡz/',
      explanation: "Từ 'dogs' đọc là /dɒɡz/, âm còn thiếu là /z/ (đuôi -s đọc /z/ sau âm hữu thanh (cổ rung)), nên chọn z."
    },
    {
      id: 4,
      word: 'cleaned',
      templateIpa: '/kliːn_/',
      meaning: 'đã dọn sạch',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'A',
      fullIpa: '/kliːnd/',
      explanation: "Từ 'cleaned' đọc là /kliːnd/, âm còn thiếu là /d/ (đuôi -ed đọc /d/ sau âm hữu thanh), nên chọn d."
    },
    {
      id: 5,
      word: 'wanted',
      templateIpa: '/ˈwɒnt_/',
      meaning: 'đã muốn',
      choiceA: 'd',
      choiceB: 'ɪd',
      correctChoice: 'B',
      fullIpa: '/ˈwɒntɪd/',
      explanation: "Từ 'wanted' đọc là /ˈwɒntɪd/, âm còn thiếu là /ɪd/ (đuôi -ed đọc /ɪd/ sau âm /t/ /d/), nên chọn ɪd."
    },
    {
      id: 6,
      word: 'helped',
      templateIpa: '/help_/',
      meaning: 'đã giúp đỡ',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'A',
      fullIpa: '/helpt/',
      explanation: "Từ 'helped' đọc là /helpt/, âm còn thiếu là /t/ (đuôi -ed đọc /t/ sau âm vô thanh), nên chọn t."
    },
    {
      id: 7,
      word: 'books',
      templateIpa: '/bʊk_/',
      meaning: 'những quyển sách',
      choiceA: 'z',
      choiceB: 's',
      correctChoice: 'B',
      fullIpa: '/bʊks/',
      explanation: "Từ 'books' đọc là /bʊks/, âm còn thiếu là /s/ (đuôi -s đọc /s/ sau âm vô thanh (cổ không rung)), nên chọn s."
    },
    {
      id: 8,
      word: 'pens',
      templateIpa: '/pen_/',
      meaning: 'những cây bút',
      choiceA: 's',
      choiceB: 'z',
      correctChoice: 'B',
      fullIpa: '/penz/',
      explanation: "Từ 'pens' đọc là /penz/, âm còn thiếu là /z/ (đuôi -s đọc /z/ sau âm hữu thanh (cổ rung)), nên chọn z."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'watches', ipa: '/ˈwɒtʃɪz/', vowelSound: '/ɪz/', meaning: 'những chiếc đồng hồ' },
        { letter: 'B', word: 'boxes', ipa: '/ˈbɒksɪz/', vowelSound: '/ɪz/', meaning: 'những cái hộp' },
        { letter: 'C', word: 'dogs', ipa: '/dɒɡz/', vowelSound: '/z/', meaning: 'những con chó' },
        { letter: 'D', word: 'buses', ipa: '/ˈbʌsɪz/', vowelSound: '/ɪz/', meaning: 'những chiếc xe buýt' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'dogs' có âm cuối /z/. Còn watches, boxes, buses đều có âm cuối /ɪz/ (đuôi -es đọc /ɪz/ sau các âm /s/ /z/ /ʃ/ /tʃ/ /dʒ/)."
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'books', ipa: '/bʊks/', vowelSound: '/s/', meaning: 'những quyển sách' },
        { letter: 'B', word: 'pens', ipa: '/penz/', vowelSound: '/z/', meaning: 'những cây bút' },
        { letter: 'C', word: 'bags', ipa: '/bæɡz/', vowelSound: '/z/', meaning: 'những cái túi' },
        { letter: 'D', word: 'dogs', ipa: '/dɒɡz/', vowelSound: '/z/', meaning: 'những con chó' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'books' có âm cuối /s/. Còn pens, bags, dogs đều có âm cuối /z/ (đuôi -s đọc /z/ sau âm hữu thanh (cổ rung))."
    },
    {
      id: 3,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'wanted', ipa: '/ˈwɒntɪd/', vowelSound: '/ɪd/', meaning: 'đã muốn' },
        { letter: 'B', word: 'played', ipa: '/pleɪd/', vowelSound: '/d/', meaning: 'đã chơi' },
        { letter: 'C', word: 'needed', ipa: '/ˈniːdɪd/', vowelSound: '/ɪd/', meaning: 'đã cần' },
        { letter: 'D', word: 'painted', ipa: '/ˈpeɪntɪd/', vowelSound: '/ɪd/', meaning: 'đã sơn' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'played' có âm cuối /d/. Còn wanted, needed, painted đều có âm cuối /ɪd/ (đuôi -ed đọc /ɪd/ sau âm /t/ /d/)."
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'books', ipa: '/bʊks/', vowelSound: '/s/', meaning: 'những quyển sách' },
        { letter: 'B', word: 'bags', ipa: '/bæɡz/', vowelSound: '/z/', meaning: 'những cái túi' },
        { letter: 'C', word: 'cats', ipa: '/kæts/', vowelSound: '/s/', meaning: 'những con mèo' },
        { letter: 'D', word: 'hats', ipa: '/hæts/', vowelSound: '/s/', meaning: 'những cái mũ' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'bags' có âm cuối /z/. Còn books, cats, hats đều có âm cuối /s/ (đuôi -s đọc /s/ sau âm vô thanh (cổ không rung))."
    },
    {
      id: 5,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'walked', ipa: '/wɔːkt/', vowelSound: '/t/', meaning: 'đã đi bộ' },
        { letter: 'B', word: 'helped', ipa: '/helpt/', vowelSound: '/t/', meaning: 'đã giúp đỡ' },
        { letter: 'C', word: 'cleaned', ipa: '/kliːnd/', vowelSound: '/d/', meaning: 'đã dọn sạch' },
        { letter: 'D', word: 'jumped', ipa: '/dʒʌmpt/', vowelSound: '/t/', meaning: 'đã nhảy' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'cleaned' có âm cuối /d/. Còn walked, helped, jumped đều có âm cuối /t/ (đuôi -ed đọc /t/ sau âm vô thanh)."
    },
    {
      id: 6,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'cleaned', ipa: '/kliːnd/', vowelSound: '/d/', meaning: 'đã dọn sạch' },
        { letter: 'B', word: 'played', ipa: '/pleɪd/', vowelSound: '/d/', meaning: 'đã chơi' },
        { letter: 'C', word: 'helped', ipa: '/helpt/', vowelSound: '/t/', meaning: 'đã giúp đỡ' },
        { letter: 'D', word: 'opened', ipa: '/ˈəʊpənd/', vowelSound: '/d/', meaning: 'đã mở' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'helped' có âm cuối /t/. Còn cleaned, played, opened đều có âm cuối /d/ (đuôi -ed đọc /d/ sau âm hữu thanh)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm cuối',
      spokenWord: 'watches',
      wordMeaning: 'những chiếc đồng hồ',
      fullIpa: '/ˈwɒtʃɪz/',
      targetSymbol: '/ɪz/',
      choiceA: '/z/',
      choiceB: '/s/',
      choiceC: '/ɪz/',
      correctChoice: 'C',
      explanation: "Từ 'watches' phát âm là /ˈwɒtʃɪz/, âm cuối là /ɪz/ (đuôi -es đọc /ɪz/ sau các âm /s/ /z/ /ʃ/ /tʃ/ /dʒ/)."
    },
    {
      id: 2,
      position: 'âm cuối',
      spokenWord: 'cats',
      wordMeaning: 'những con mèo',
      fullIpa: '/kæts/',
      targetSymbol: '/s/',
      choiceA: '/ɪz/',
      choiceB: '/s/',
      choiceC: '/z/',
      correctChoice: 'B',
      explanation: "Từ 'cats' phát âm là /kæts/, âm cuối là /s/ (đuôi -s đọc /s/ sau âm vô thanh (cổ không rung))."
    },
    {
      id: 3,
      position: 'âm cuối',
      spokenWord: 'painted',
      wordMeaning: 'đã sơn',
      fullIpa: '/ˈpeɪntɪd/',
      targetSymbol: '/ɪd/',
      choiceA: '/z/',
      choiceB: '/ɪd/',
      choiceC: '/d/',
      correctChoice: 'B',
      explanation: "Từ 'painted' phát âm là /ˈpeɪntɪd/, âm cuối là /ɪd/ (đuôi -ed đọc /ɪd/ sau âm /t/ /d/)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'jumped',
      wordMeaning: 'đã nhảy',
      fullIpa: '/dʒʌmpt/',
      targetSymbol: '/t/',
      choiceA: '/ɪz/',
      choiceB: '/t/',
      choiceC: '/d/',
      correctChoice: 'B',
      explanation: "Từ 'jumped' phát âm là /dʒʌmpt/, âm cuối là /t/ (đuôi -ed đọc /t/ sau âm vô thanh)."
    },
    {
      id: 5,
      position: 'âm cuối',
      spokenWord: 'boxes',
      wordMeaning: 'những cái hộp',
      fullIpa: '/ˈbɒksɪz/',
      targetSymbol: '/ɪz/',
      choiceA: '/z/',
      choiceB: '/ɪd/',
      choiceC: '/ɪz/',
      correctChoice: 'C',
      explanation: "Từ 'boxes' phát âm là /ˈbɒksɪz/, âm cuối là /ɪz/ (đuôi -es đọc /ɪz/ sau các âm /s/ /z/ /ʃ/ /tʃ/ /dʒ/)."
    },
    {
      id: 6,
      position: 'âm cuối',
      spokenWord: 'hats',
      wordMeaning: 'những cái mũ',
      fullIpa: '/hæts/',
      targetSymbol: '/s/',
      choiceA: '/z/',
      choiceB: '/ɪz/',
      choiceC: '/s/',
      correctChoice: 'C',
      explanation: "Từ 'hats' phát âm là /hæts/, âm cuối là /s/ (đuôi -s đọc /s/ sau âm vô thanh (cổ không rung))."
    },
    {
      id: 7,
      position: 'âm cuối',
      spokenWord: 'opened',
      wordMeaning: 'đã mở',
      fullIpa: '/ˈəʊpənd/',
      targetSymbol: '/d/',
      choiceA: '/t/',
      choiceB: '/s/',
      choiceC: '/d/',
      correctChoice: 'C',
      explanation: "Từ 'opened' phát âm là /ˈəʊpənd/, âm cuối là /d/ (đuôi -ed đọc /d/ sau âm hữu thanh)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'bags',
      wordMeaning: 'những cái túi',
      fullIpa: '/bæɡz/',
      targetSymbol: '/z/',
      choiceA: '/t/',
      choiceB: '/s/',
      choiceC: '/z/',
      correctChoice: 'C',
      explanation: "Từ 'bags' phát âm là /bæɡz/, âm cuối là /z/ (đuôi -s đọc /z/ sau âm hữu thanh (cổ rung))."
    }
  ]
};
