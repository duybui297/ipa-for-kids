import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 12 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_12: PracticeExamSet = {
  id: 312,
  title: 'Bộ Đề Phụ Âm 12: Đồ chơi & Trò chơi',
  subtitle: 'Phụ âm /k/ /ɡ/ /t/ /d/ (đầu) · /p/ /b/ /t/ /d/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Toys & Games',
  icon: '🧸',
  description: 'Luyện phụ âm /k/ /ɡ/ /t/ /d/ (đầu) · /p/ /b/ /t/ /d/ (cuối) qua chủ đề đồ chơi & trò chơi. Phiên âm giọng Anh, theo bộ đề Word số 12.',
  exercise1: [
    {
      id: 1,
      wordA: 'clue',
      ipaA: '/kluː/',
      meaningA: 'manh mối',
      wordB: 'glue',
      ipaB: '/ɡluː/',
      meaningB: 'keo dán',
      targetAudioWord: 'glue',
      correctChoice: 'B',
      explanation: "Cô đọc 'glue' /ɡluː/ có âm đầu /ɡ/. Còn 'clue' /kluː/ có âm đầu /k/."
    },
    {
      id: 2,
      wordA: 'back',
      ipaA: '/bæk/',
      meaningA: 'phía sau / lưng',
      wordB: 'bag',
      ipaB: '/bæɡ/',
      meaningB: 'cái túi',
      targetAudioWord: 'bag',
      correctChoice: 'B',
      explanation: "Cô đọc 'bag' /bæɡ/ có âm cuối /ɡ/. Còn 'back' /bæk/ có âm cuối /k/."
    },
    {
      id: 3,
      wordA: 'tie',
      ipaA: '/taɪ/',
      meaningA: 'cà vạt',
      wordB: 'die',
      ipaB: '/daɪ/',
      meaningB: 'chết',
      targetAudioWord: 'tie',
      correctChoice: 'A',
      explanation: "Cô đọc 'tie' /taɪ/ có âm đầu /t/. Còn 'die' /daɪ/ có âm đầu /d/."
    },
    {
      id: 4,
      wordA: 'bet',
      ipaA: '/bet/',
      meaningA: 'đánh cược',
      wordB: 'bed',
      ipaB: '/bed/',
      meaningB: 'cái giường',
      targetAudioWord: 'bed',
      correctChoice: 'B',
      explanation: "Cô đọc 'bed' /bed/ có âm cuối /d/. Còn 'bet' /bet/ có âm cuối /t/."
    },
    {
      id: 5,
      wordA: 'park',
      ipaA: '/pɑːk/',
      meaningA: 'công viên',
      wordB: 'bark',
      ipaB: '/bɑːk/',
      meaningB: 'sủa / vỏ cây',
      targetAudioWord: 'park',
      correctChoice: 'A',
      explanation: "Cô đọc 'park' /pɑːk/ có âm đầu /p/. Còn 'bark' /bɑːk/ có âm đầu /b/."
    },
    {
      id: 6,
      wordA: 'ban',
      ipaA: '/bæn/',
      meaningA: 'cấm',
      wordB: 'pan',
      ipaB: '/pæn/',
      meaningB: 'cái chảo',
      targetAudioWord: 'pan',
      correctChoice: 'B',
      explanation: "Cô đọc 'pan' /pæn/ có âm đầu /p/. Còn 'ban' /bæn/ có âm đầu /b/."
    },
    {
      id: 7,
      wordA: 'had',
      ipaA: '/hæd/',
      meaningA: 'đã có',
      wordB: 'hat',
      ipaB: '/hæt/',
      meaningB: 'cái mũ',
      targetAudioWord: 'had',
      correctChoice: 'A',
      explanation: "Cô đọc 'had' /hæd/ có âm cuối /d/. Còn 'hat' /hæt/ có âm cuối /t/."
    },
    {
      id: 8,
      wordA: 'ride',
      ipaA: '/raɪd/',
      meaningA: 'đi xe',
      wordB: 'write',
      ipaB: '/raɪt/',
      meaningB: 'viết',
      targetAudioWord: 'write',
      correctChoice: 'B',
      explanation: "Cô đọc 'write' /raɪt/ có âm cuối /t/. Còn 'ride' /raɪd/ có âm cuối /d/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'guitar', ipa: '/ɡɪˈtɑː/', meaning: 'đàn ghi-ta', symbol: '/ɡ/ (đầu)' },
    { id: 'B', word: 'car', ipa: '/kɑː/', meaning: 'xe ô tô', symbol: '/k/ (đầu)' },
    { id: 'C', word: 'toy', ipa: '/tɔɪ/', meaning: 'đồ chơi', symbol: '/t/ (đầu)' },
    { id: 'D', word: 'boat', ipa: '/bəʊt/', meaning: 'con thuyền', symbol: '/t/ (cuối)' },
    { id: 'E', word: 'bib', ipa: '/bɪb/', meaning: 'cái yếm', symbol: '/b/ (cuối)' },
    { id: 'F', word: 'jump', ipa: '/dʒʌmp/', meaning: 'nhảy', symbol: '/p/ (cuối)' },
    { id: 'G', word: 'doll', ipa: '/dɒl/', meaning: 'búp bê', symbol: '/d/ (đầu)' },
    { id: 'H', word: 'sled', ipa: '/sled/', meaning: 'xe trượt tuyết', symbol: '/d/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/k/ (đầu)', targetWordId: 'B', word: 'car', explanation: "Âm /k/ là âm đầu của từ 'car' /kɑː/: cuống lưỡi chạm vòm mềm rồi bật, cổ không rung." },
    { symbol: '/ɡ/ (đầu)', targetWordId: 'A', word: 'guitar', explanation: "Âm /ɡ/ là âm đầu của từ 'guitar' /ɡɪˈtɑː/: cuống lưỡi chạm vòm mềm rồi bật, cổ rung." },
    { symbol: '/t/ (đầu)', targetWordId: 'C', word: 'toy', explanation: "Âm /t/ là âm đầu của từ 'toy' /tɔɪ/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (đầu)', targetWordId: 'G', word: 'doll', explanation: "Âm /d/ là âm đầu của từ 'doll' /dɒl/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." },
    { symbol: '/p/ (cuối)', targetWordId: 'F', word: 'jump', explanation: "Âm /p/ là âm cuối của từ 'jump' /dʒʌmp/: hai môi bật hơi, cổ không rung." },
    { symbol: '/b/ (cuối)', targetWordId: 'E', word: 'bib', explanation: "Âm /b/ là âm cuối của từ 'bib' /bɪb/: hai môi bật hơi, cổ rung." },
    { symbol: '/t/ (cuối)', targetWordId: 'D', word: 'boat', explanation: "Âm /t/ là âm cuối của từ 'boat' /bəʊt/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (cuối)', targetWordId: 'H', word: 'sled', explanation: "Âm /d/ là âm cuối của từ 'sled' /sled/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /k/, /ɡ/, /t/, /d/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'ghost', ipa: '/ɡəʊst/', targetSymbol: '/ɡ/', meaning: 'con ma' },
      { word: 'teddy', ipa: '/ˈtedi/', targetSymbol: '/t/', meaning: 'gấu bông' },
      { word: 'train', ipa: '/treɪn/', targetSymbol: '/t/', meaning: 'tàu hỏa' },
      { word: 'guitar', ipa: '/ɡɪˈtɑː/', targetSymbol: '/ɡ/', meaning: 'đàn ghi-ta' },
      { word: 'cube', ipa: '/kjuːb/', targetSymbol: '/k/', meaning: 'khối lập phương' },
      { word: 'dominoes', ipa: '/ˈdɒmɪnəʊz/', targetSymbol: '/d/', meaning: 'cờ domino' },
      { word: 'doll', ipa: '/dɒl/', targetSymbol: '/d/', meaning: 'búp bê' },
      { word: 'kite', ipa: '/kaɪt/', targetSymbol: '/k/', meaning: 'con diều' },
      { word: 'toy', ipa: '/tɔɪ/', targetSymbol: '/t/', meaning: 'đồ chơi' },
      { word: 'car', ipa: '/kɑː/', targetSymbol: '/k/', meaning: 'xe ô tô' },
      { word: 'goal', ipa: '/ɡəʊl/', targetSymbol: '/ɡ/', meaning: 'bàn thắng' },
      { word: 'dice', ipa: '/daɪs/', targetSymbol: '/d/', meaning: 'xúc xắc' }
    ],
    houses: [
      { symbol: '/k/', soundName: 'âm đầu', words: ['kite', 'car', 'cube'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ɡ/', soundName: 'âm đầu', words: ['guitar', 'goal', 'ghost'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/t/', soundName: 'âm đầu', words: ['toy', 'teddy', 'train'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/d/', soundName: 'âm đầu', words: ['doll', 'dice', 'dominoes'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /p/, /b/, /t/, /d/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'club', ipa: '/klʌb/', targetSymbol: '/b/', meaning: 'câu lạc bộ' },
      { word: 'sled', ipa: '/sled/', targetSymbol: '/d/', meaning: 'xe trượt tuyết' },
      { word: 'ship', ipa: '/ʃɪp/', targetSymbol: '/p/', meaning: 'con tàu' },
      { word: 'robot', ipa: '/ˈrəʊbɒt/', targetSymbol: '/t/', meaning: 'người máy' },
      { word: 'road', ipa: '/rəʊd/', targetSymbol: '/d/', meaning: 'con đường' },
      { word: 'rocket', ipa: '/ˈrɒkɪt/', targetSymbol: '/t/', meaning: 'tên lửa' },
      { word: 'crib', ipa: '/krɪb/', targetSymbol: '/b/', meaning: 'cũi em bé' },
      { word: 'bib', ipa: '/bɪb/', targetSymbol: '/b/', meaning: 'cái yếm' },
      { word: 'jump', ipa: '/dʒʌmp/', targetSymbol: '/p/', meaning: 'nhảy' },
      { word: 'boat', ipa: '/bəʊt/', targetSymbol: '/t/', meaning: 'con thuyền' },
      { word: 'skip', ipa: '/skɪp/', targetSymbol: '/p/', meaning: 'nhảy dây' },
      { word: 'bead', ipa: '/biːd/', targetSymbol: '/d/', meaning: 'hạt cườm' }
    ],
    houses: [
      { symbol: '/p/', soundName: 'âm cuối', words: ['ship', 'jump', 'skip'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/b/', soundName: 'âm cuối', words: ['crib', 'club', 'bib'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/t/', soundName: 'âm cuối', words: ['robot', 'rocket', 'boat'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/d/', soundName: 'âm cuối', words: ['sled', 'bead', 'road'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'robot',
      templateIpa: '/ˈrəʊbɒ_/',
      meaning: 'người máy',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'B',
      fullIpa: '/ˈrəʊbɒt/',
      explanation: "Từ 'robot' đọc là /ˈrəʊbɒt/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 2,
      word: 'road',
      templateIpa: '/rəʊ_/',
      meaning: 'con đường',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'A',
      fullIpa: '/rəʊd/',
      explanation: "Từ 'road' đọc là /rəʊd/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 3,
      word: 'ghost',
      templateIpa: '/_əʊst/',
      meaning: 'con ma',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'A',
      fullIpa: '/ɡəʊst/',
      explanation: "Từ 'ghost' đọc là /ɡəʊst/, âm còn thiếu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung), nên chọn ɡ."
    },
    {
      id: 4,
      word: 'doll',
      templateIpa: '/_ɒl/',
      meaning: 'búp bê',
      choiceA: 't',
      choiceB: 'd',
      correctChoice: 'B',
      fullIpa: '/dɒl/',
      explanation: "Từ 'doll' đọc là /dɒl/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 5,
      word: 'bib',
      templateIpa: '/bɪ_/',
      meaning: 'cái yếm',
      choiceA: 'p',
      choiceB: 'b',
      correctChoice: 'B',
      fullIpa: '/bɪb/',
      explanation: "Từ 'bib' đọc là /bɪb/, âm còn thiếu là /b/ (hai môi bật hơi, cổ rung), nên chọn b."
    },
    {
      id: 6,
      word: 'ship',
      templateIpa: '/ʃɪ_/',
      meaning: 'con tàu',
      choiceA: 'p',
      choiceB: 'b',
      correctChoice: 'A',
      fullIpa: '/ʃɪp/',
      explanation: "Từ 'ship' đọc là /ʃɪp/, âm còn thiếu là /p/ (hai môi bật hơi, cổ không rung), nên chọn p."
    },
    {
      id: 7,
      word: 'toy',
      templateIpa: '/_ɔɪ/',
      meaning: 'đồ chơi',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'B',
      fullIpa: '/tɔɪ/',
      explanation: "Từ 'toy' đọc là /tɔɪ/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 8,
      word: 'cube',
      templateIpa: '/_juːb/',
      meaning: 'khối lập phương',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'B',
      fullIpa: '/kjuːb/',
      explanation: "Từ 'cube' đọc là /kjuːb/, âm còn thiếu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung), nên chọn k."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'dominoes', ipa: '/ˈdɒmɪnəʊz/', vowelSound: '/d/', meaning: 'cờ domino' },
        { letter: 'B', word: 'train', ipa: '/treɪn/', vowelSound: '/t/', meaning: 'tàu hỏa' },
        { letter: 'C', word: 'teddy', ipa: '/ˈtedi/', vowelSound: '/t/', meaning: 'gấu bông' },
        { letter: 'D', word: 'toy', ipa: '/tɔɪ/', vowelSound: '/t/', meaning: 'đồ chơi' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'dominoes' có âm đầu /d/. Còn train, teddy, toy đều có âm đầu /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'sled', ipa: '/sled/', vowelSound: '/d/', meaning: 'xe trượt tuyết' },
        { letter: 'B', word: 'boat', ipa: '/bəʊt/', vowelSound: '/t/', meaning: 'con thuyền' },
        { letter: 'C', word: 'rocket', ipa: '/ˈrɒkɪt/', vowelSound: '/t/', meaning: 'tên lửa' },
        { letter: 'D', word: 'robot', ipa: '/ˈrəʊbɒt/', vowelSound: '/t/', meaning: 'người máy' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'sled' có âm cuối /d/. Còn boat, rocket, robot đều có âm cuối /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'rocket', ipa: '/ˈrɒkɪt/', vowelSound: '/t/', meaning: 'tên lửa' },
        { letter: 'B', word: 'sled', ipa: '/sled/', vowelSound: '/d/', meaning: 'xe trượt tuyết' },
        { letter: 'C', word: 'road', ipa: '/rəʊd/', vowelSound: '/d/', meaning: 'con đường' },
        { letter: 'D', word: 'bead', ipa: '/biːd/', vowelSound: '/d/', meaning: 'hạt cườm' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'rocket' có âm cuối /t/. Còn sled, road, bead đều có âm cuối /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'jump', ipa: '/dʒʌmp/', vowelSound: '/p/', meaning: 'nhảy' },
        { letter: 'B', word: 'ship', ipa: '/ʃɪp/', vowelSound: '/p/', meaning: 'con tàu' },
        { letter: 'C', word: 'crib', ipa: '/krɪb/', vowelSound: '/b/', meaning: 'cũi em bé' },
        { letter: 'D', word: 'skip', ipa: '/skɪp/', vowelSound: '/p/', meaning: 'nhảy dây' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'crib' có âm cuối /b/. Còn jump, ship, skip đều có âm cuối /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'kite', ipa: '/kaɪt/', vowelSound: '/k/', meaning: 'con diều' },
        { letter: 'B', word: 'cube', ipa: '/kjuːb/', vowelSound: '/k/', meaning: 'khối lập phương' },
        { letter: 'C', word: 'car', ipa: '/kɑː/', vowelSound: '/k/', meaning: 'xe ô tô' },
        { letter: 'D', word: 'guitar', ipa: '/ɡɪˈtɑː/', vowelSound: '/ɡ/', meaning: 'đàn ghi-ta' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'guitar' có âm đầu /ɡ/. Còn kite, cube, car đều có âm đầu /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'dice', ipa: '/daɪs/', vowelSound: '/d/', meaning: 'xúc xắc' },
        { letter: 'B', word: 'doll', ipa: '/dɒl/', vowelSound: '/d/', meaning: 'búp bê' },
        { letter: 'C', word: 'teddy', ipa: '/ˈtedi/', vowelSound: '/t/', meaning: 'gấu bông' },
        { letter: 'D', word: 'dominoes', ipa: '/ˈdɒmɪnəʊz/', vowelSound: '/d/', meaning: 'cờ domino' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'teddy' có âm đầu /t/. Còn dice, doll, dominoes đều có âm đầu /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm cuối',
      spokenWord: 'boat',
      wordMeaning: 'con thuyền',
      fullIpa: '/bəʊt/',
      targetSymbol: '/t/',
      choiceA: '/t/',
      choiceB: '/d/',
      choiceC: '/k/',
      correctChoice: 'A',
      explanation: "Từ 'boat' phát âm là /bəʊt/, âm cuối là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'dominoes',
      wordMeaning: 'cờ domino',
      fullIpa: '/ˈdɒmɪnəʊz/',
      targetSymbol: '/d/',
      choiceA: '/t/',
      choiceB: '/b/',
      choiceC: '/d/',
      correctChoice: 'C',
      explanation: "Từ 'dominoes' phát âm là /ˈdɒmɪnəʊz/, âm đầu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      spokenWord: 'crib',
      wordMeaning: 'cũi em bé',
      fullIpa: '/krɪb/',
      targetSymbol: '/b/',
      choiceA: '/b/',
      choiceB: '/p/',
      choiceC: '/k/',
      correctChoice: 'A',
      explanation: "Từ 'crib' phát âm là /krɪb/, âm cuối là /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'jump',
      wordMeaning: 'nhảy',
      fullIpa: '/dʒʌmp/',
      targetSymbol: '/p/',
      choiceA: '/p/',
      choiceB: '/d/',
      choiceC: '/b/',
      correctChoice: 'A',
      explanation: "Từ 'jump' phát âm là /dʒʌmp/, âm cuối là /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'car',
      wordMeaning: 'xe ô tô',
      fullIpa: '/kɑː/',
      targetSymbol: '/k/',
      choiceA: '/t/',
      choiceB: '/k/',
      choiceC: '/ɡ/',
      correctChoice: 'B',
      explanation: "Từ 'car' phát âm là /kɑː/, âm đầu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'guitar',
      wordMeaning: 'đàn ghi-ta',
      fullIpa: '/ɡɪˈtɑː/',
      targetSymbol: '/ɡ/',
      choiceA: '/k/',
      choiceB: '/ɡ/',
      choiceC: '/t/',
      correctChoice: 'B',
      explanation: "Từ 'guitar' phát âm là /ɡɪˈtɑː/, âm đầu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 7,
      position: 'âm cuối',
      spokenWord: 'sled',
      wordMeaning: 'xe trượt tuyết',
      fullIpa: '/sled/',
      targetSymbol: '/d/',
      choiceA: '/d/',
      choiceB: '/ɡ/',
      choiceC: '/t/',
      correctChoice: 'A',
      explanation: "Từ 'sled' phát âm là /sled/, âm cuối là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'club',
      wordMeaning: 'câu lạc bộ',
      fullIpa: '/klʌb/',
      targetSymbol: '/b/',
      choiceA: '/p/',
      choiceB: '/b/',
      choiceC: '/k/',
      correctChoice: 'B',
      explanation: "Từ 'club' phát âm là /klʌb/, âm cuối là /b/ (hai môi bật hơi, cổ rung)."
    }
  ]
};
