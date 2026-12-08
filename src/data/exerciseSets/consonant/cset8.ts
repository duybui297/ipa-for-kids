import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 08 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_8: PracticeExamSet = {
  id: 308,
  title: 'Bộ Đề Phụ Âm 08: Thể thao & Hành động',
  subtitle: 'Phụ âm /p/ /b/ /t/ /d/ (đầu) · /p/ /b/ /k/ /ɡ/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Sports & Actions',
  icon: '⚽',
  description: 'Luyện phụ âm /p/ /b/ /t/ /d/ (đầu) · /p/ /b/ /k/ /ɡ/ (cuối) qua chủ đề thể thao & hành động. Phiên âm giọng Anh, theo bộ đề Word số 08.',
  exercise1: [
    {
      id: 1,
      wordA: 'pig',
      ipaA: '/pɪɡ/',
      meaningA: 'con heo',
      wordB: 'big',
      ipaB: '/bɪɡ/',
      meaningB: 'to lớn',
      targetAudioWord: 'pig',
      correctChoice: 'A',
      explanation: "Cô đọc 'pig' /pɪɡ/ có âm đầu /p/. Còn 'big' /bɪɡ/ có âm đầu /b/."
    },
    {
      id: 2,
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
      id: 3,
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
      id: 4,
      wordA: 'write',
      ipaA: '/raɪt/',
      meaningA: 'viết',
      wordB: 'ride',
      ipaB: '/raɪd/',
      meaningB: 'đi xe',
      targetAudioWord: 'ride',
      correctChoice: 'B',
      explanation: "Cô đọc 'ride' /raɪd/ có âm cuối /d/. Còn 'write' /raɪt/ có âm cuối /t/."
    },
    {
      id: 5,
      wordA: 'cab',
      ipaA: '/kæb/',
      meaningA: 'xe taxi',
      wordB: 'cap',
      ipaB: '/kæp/',
      meaningB: 'mũ lưỡi trai',
      targetAudioWord: 'cab',
      correctChoice: 'A',
      explanation: "Cô đọc 'cab' /kæb/ có âm cuối /b/. Còn 'cap' /kæp/ có âm cuối /p/."
    },
    {
      id: 6,
      wordA: 'bear',
      ipaA: '/beə/',
      meaningA: 'con gấu',
      wordB: 'pear',
      ipaB: '/peə/',
      meaningB: 'quả lê',
      targetAudioWord: 'pear',
      correctChoice: 'B',
      explanation: "Cô đọc 'pear' /peə/ có âm đầu /p/. Còn 'bear' /beə/ có âm đầu /b/."
    },
    {
      id: 7,
      wordA: 'pick',
      ipaA: '/pɪk/',
      meaningA: 'nhặt / chọn',
      wordB: 'pig',
      ipaB: '/pɪɡ/',
      meaningB: 'con heo',
      targetAudioWord: 'pig',
      correctChoice: 'B',
      explanation: "Cô đọc 'pig' /pɪɡ/ có âm cuối /ɡ/. Còn 'pick' /pɪk/ có âm cuối /k/."
    },
    {
      id: 8,
      wordA: 'duck',
      ipaA: '/dʌk/',
      meaningA: 'con vịt',
      wordB: 'dug',
      ipaB: '/dʌɡ/',
      meaningB: 'đã đào',
      targetAudioWord: 'dug',
      correctChoice: 'B',
      explanation: "Cô đọc 'dug' /dʌɡ/ có âm cuối /ɡ/. Còn 'duck' /dʌk/ có âm cuối /k/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'grab', ipa: '/ɡræb/', meaning: 'chộp lấy', symbol: '/b/ (cuối)' },
    { id: 'B', word: 'flag', ipa: '/flæɡ/', meaning: 'lá cờ', symbol: '/ɡ/ (cuối)' },
    { id: 'C', word: 'team', ipa: '/tiːm/', meaning: 'đội', symbol: '/t/ (đầu)' },
    { id: 'D', word: 'bat', ipa: '/bæt/', meaning: 'con dơi / cây gậy', symbol: '/b/ (đầu)' },
    { id: 'E', word: 'kick', ipa: '/kɪk/', meaning: 'đá', symbol: '/k/ (cuối)' },
    { id: 'F', word: 'dribble', ipa: '/ˈdrɪbl̩/', meaning: 'dẫn bóng', symbol: '/d/ (đầu)' },
    { id: 'G', word: 'hop', ipa: '/hɒp/', meaning: 'nhảy lò cò', symbol: '/p/ (cuối)' },
    { id: 'H', word: 'pool', ipa: '/puːl/', meaning: 'hồ bơi', symbol: '/p/ (đầu)' }
  ],
  exercise2Symbols: [
    { symbol: '/p/ (đầu)', targetWordId: 'H', word: 'pool', explanation: "Âm /p/ là âm đầu của từ 'pool' /puːl/: hai môi bật hơi, cổ không rung." },
    { symbol: '/b/ (đầu)', targetWordId: 'D', word: 'bat', explanation: "Âm /b/ là âm đầu của từ 'bat' /bæt/: hai môi bật hơi, cổ rung." },
    { symbol: '/t/ (đầu)', targetWordId: 'C', word: 'team', explanation: "Âm /t/ là âm đầu của từ 'team' /tiːm/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (đầu)', targetWordId: 'F', word: 'dribble', explanation: "Âm /d/ là âm đầu của từ 'dribble' /ˈdrɪbl̩/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." },
    { symbol: '/p/ (cuối)', targetWordId: 'G', word: 'hop', explanation: "Âm /p/ là âm cuối của từ 'hop' /hɒp/: hai môi bật hơi, cổ không rung." },
    { symbol: '/b/ (cuối)', targetWordId: 'A', word: 'grab', explanation: "Âm /b/ là âm cuối của từ 'grab' /ɡræb/: hai môi bật hơi, cổ rung." },
    { symbol: '/k/ (cuối)', targetWordId: 'E', word: 'kick', explanation: "Âm /k/ là âm cuối của từ 'kick' /kɪk/: cuống lưỡi chạm vòm mềm rồi bật, cổ không rung." },
    { symbol: '/ɡ/ (cuối)', targetWordId: 'B', word: 'flag', explanation: "Âm /ɡ/ là âm cuối của từ 'flag' /flæɡ/: cuống lưỡi chạm vòm mềm rồi bật, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /p/, /b/, /t/, /d/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'play', ipa: '/pleɪ/', targetSymbol: '/p/', meaning: 'chơi' },
      { word: 'tennis', ipa: '/ˈtenɪs/', targetSymbol: '/t/', meaning: 'quần vợt' },
      { word: 'track', ipa: '/træk/', targetSymbol: '/t/', meaning: 'đường ray / đường chạy' },
      { word: 'pitch', ipa: '/pɪtʃ/', targetSymbol: '/p/', meaning: 'sân bóng' },
      { word: 'ball', ipa: '/bɔːl/', targetSymbol: '/b/', meaning: 'quả bóng' },
      { word: 'bike', ipa: '/baɪk/', targetSymbol: '/b/', meaning: 'xe đạp' },
      { word: 'dive', ipa: '/daɪv/', targetSymbol: '/d/', meaning: 'lặn' },
      { word: 'team', ipa: '/tiːm/', targetSymbol: '/t/', meaning: 'đội' },
      { word: 'pool', ipa: '/puːl/', targetSymbol: '/p/', meaning: 'hồ bơi' },
      { word: 'bat', ipa: '/bæt/', targetSymbol: '/b/', meaning: 'con dơi / cây gậy' },
      { word: 'dance', ipa: '/dɑːns/', targetSymbol: '/d/', meaning: 'nhảy múa' },
      { word: 'dribble', ipa: '/ˈdrɪbl̩/', targetSymbol: '/d/', meaning: 'dẫn bóng' }
    ],
    houses: [
      { symbol: '/p/', soundName: 'âm đầu', words: ['pool', 'play', 'pitch'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/b/', soundName: 'âm đầu', words: ['ball', 'bat', 'bike'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/t/', soundName: 'âm đầu', words: ['team', 'tennis', 'track'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/d/', soundName: 'âm đầu', words: ['dive', 'dance', 'dribble'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /p/, /b/, /k/, /ɡ/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'tag', ipa: '/tæɡ/', targetSymbol: '/ɡ/', meaning: 'trò đuổi bắt / nhãn' },
      { word: 'kick', ipa: '/kɪk/', targetSymbol: '/k/', meaning: 'đá' },
      { word: 'drag', ipa: '/dræɡ/', targetSymbol: '/ɡ/', meaning: 'kéo lê' },
      { word: 'club', ipa: '/klʌb/', targetSymbol: '/b/', meaning: 'câu lạc bộ' },
      { word: 'scrub', ipa: '/skrʌb/', targetSymbol: '/b/', meaning: 'cọ rửa' },
      { word: 'hop', ipa: '/hɒp/', targetSymbol: '/p/', meaning: 'nhảy lò cò' },
      { word: 'skip', ipa: '/skɪp/', targetSymbol: '/p/', meaning: 'nhảy dây' },
      { word: 'jump', ipa: '/dʒʌmp/', targetSymbol: '/p/', meaning: 'nhảy' },
      { word: 'walk', ipa: '/wɔːk/', targetSymbol: '/k/', meaning: 'đi bộ' },
      { word: 'flag', ipa: '/flæɡ/', targetSymbol: '/ɡ/', meaning: 'lá cờ' },
      { word: 'grab', ipa: '/ɡræb/', targetSymbol: '/b/', meaning: 'chộp lấy' },
      { word: 'block', ipa: '/blɒk/', targetSymbol: '/k/', meaning: 'khối gỗ' }
    ],
    houses: [
      { symbol: '/p/', soundName: 'âm cuối', words: ['jump', 'skip', 'hop'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/b/', soundName: 'âm cuối', words: ['club', 'grab', 'scrub'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/k/', soundName: 'âm cuối', words: ['kick', 'walk', 'block'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/ɡ/', soundName: 'âm cuối', words: ['flag', 'tag', 'drag'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'tennis',
      templateIpa: '/ˈ_enɪs/',
      meaning: 'quần vợt',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'B',
      fullIpa: '/ˈtenɪs/',
      explanation: "Từ 'tennis' đọc là /ˈtenɪs/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 2,
      word: 'bike',
      templateIpa: '/_aɪk/',
      meaning: 'xe đạp',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'A',
      fullIpa: '/baɪk/',
      explanation: "Từ 'bike' đọc là /baɪk/, âm còn thiếu là /b/ (hai môi bật hơi, cổ rung), nên chọn b."
    },
    {
      id: 3,
      word: 'drag',
      templateIpa: '/dræ_/',
      meaning: 'kéo lê',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'A',
      fullIpa: '/dræɡ/',
      explanation: "Từ 'drag' đọc là /dræɡ/, âm còn thiếu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung), nên chọn ɡ."
    },
    {
      id: 4,
      word: 'walk',
      templateIpa: '/wɔː_/',
      meaning: 'đi bộ',
      choiceA: 'k',
      choiceB: 'ɡ',
      correctChoice: 'A',
      fullIpa: '/wɔːk/',
      explanation: "Từ 'walk' đọc là /wɔːk/, âm còn thiếu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung), nên chọn k."
    },
    {
      id: 5,
      word: 'dive',
      templateIpa: '/_aɪv/',
      meaning: 'lặn',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'A',
      fullIpa: '/daɪv/',
      explanation: "Từ 'dive' đọc là /daɪv/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 6,
      word: 'hop',
      templateIpa: '/hɒ_/',
      meaning: 'nhảy lò cò',
      choiceA: 'p',
      choiceB: 'b',
      correctChoice: 'A',
      fullIpa: '/hɒp/',
      explanation: "Từ 'hop' đọc là /hɒp/, âm còn thiếu là /p/ (hai môi bật hơi, cổ không rung), nên chọn p."
    },
    {
      id: 7,
      word: 'grab',
      templateIpa: '/ɡræ_/',
      meaning: 'chộp lấy',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'A',
      fullIpa: '/ɡræb/',
      explanation: "Từ 'grab' đọc là /ɡræb/, âm còn thiếu là /b/ (hai môi bật hơi, cổ rung), nên chọn b."
    },
    {
      id: 8,
      word: 'play',
      templateIpa: '/_leɪ/',
      meaning: 'chơi',
      choiceA: 'p',
      choiceB: 'b',
      correctChoice: 'A',
      fullIpa: '/pleɪ/',
      explanation: "Từ 'play' đọc là /pleɪ/, âm còn thiếu là /p/ (hai môi bật hơi, cổ không rung), nên chọn p."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'tennis', ipa: '/ˈtenɪs/', vowelSound: '/t/', meaning: 'quần vợt' },
        { letter: 'B', word: 'dance', ipa: '/dɑːns/', vowelSound: '/d/', meaning: 'nhảy múa' },
        { letter: 'C', word: 'team', ipa: '/tiːm/', vowelSound: '/t/', meaning: 'đội' },
        { letter: 'D', word: 'track', ipa: '/træk/', vowelSound: '/t/', meaning: 'đường ray / đường chạy' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'dance' có âm đầu /d/. Còn tennis, team, track đều có âm đầu /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'walk', ipa: '/wɔːk/', vowelSound: '/k/', meaning: 'đi bộ' },
        { letter: 'B', word: 'block', ipa: '/blɒk/', vowelSound: '/k/', meaning: 'khối gỗ' },
        { letter: 'C', word: 'drag', ipa: '/dræɡ/', vowelSound: '/ɡ/', meaning: 'kéo lê' },
        { letter: 'D', word: 'kick', ipa: '/kɪk/', vowelSound: '/k/', meaning: 'đá' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'drag' có âm cuối /ɡ/. Còn walk, block, kick đều có âm cuối /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'bike', ipa: '/baɪk/', vowelSound: '/b/', meaning: 'xe đạp' },
        { letter: 'B', word: 'ball', ipa: '/bɔːl/', vowelSound: '/b/', meaning: 'quả bóng' },
        { letter: 'C', word: 'bat', ipa: '/bæt/', vowelSound: '/b/', meaning: 'con dơi / cây gậy' },
        { letter: 'D', word: 'play', ipa: '/pleɪ/', vowelSound: '/p/', meaning: 'chơi' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'play' có âm đầu /p/. Còn bike, ball, bat đều có âm đầu /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'drag', ipa: '/dræɡ/', vowelSound: '/ɡ/', meaning: 'kéo lê' },
        { letter: 'B', word: 'walk', ipa: '/wɔːk/', vowelSound: '/k/', meaning: 'đi bộ' },
        { letter: 'C', word: 'flag', ipa: '/flæɡ/', vowelSound: '/ɡ/', meaning: 'lá cờ' },
        { letter: 'D', word: 'tag', ipa: '/tæɡ/', vowelSound: '/ɡ/', meaning: 'trò đuổi bắt / nhãn' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'walk' có âm cuối /k/. Còn drag, flag, tag đều có âm cuối /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 5,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'jump', ipa: '/dʒʌmp/', vowelSound: '/p/', meaning: 'nhảy' },
        { letter: 'B', word: 'hop', ipa: '/hɒp/', vowelSound: '/p/', meaning: 'nhảy lò cò' },
        { letter: 'C', word: 'scrub', ipa: '/skrʌb/', vowelSound: '/b/', meaning: 'cọ rửa' },
        { letter: 'D', word: 'skip', ipa: '/skɪp/', vowelSound: '/p/', meaning: 'nhảy dây' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'scrub' có âm cuối /b/. Còn jump, hop, skip đều có âm cuối /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'hop', ipa: '/hɒp/', vowelSound: '/p/', meaning: 'nhảy lò cò' },
        { letter: 'B', word: 'grab', ipa: '/ɡræb/', vowelSound: '/b/', meaning: 'chộp lấy' },
        { letter: 'C', word: 'scrub', ipa: '/skrʌb/', vowelSound: '/b/', meaning: 'cọ rửa' },
        { letter: 'D', word: 'club', ipa: '/klʌb/', vowelSound: '/b/', meaning: 'câu lạc bộ' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'hop' có âm cuối /p/. Còn grab, scrub, club đều có âm cuối /b/ (hai môi bật hơi, cổ rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm đầu',
      spokenWord: 'team',
      wordMeaning: 'đội',
      fullIpa: '/tiːm/',
      targetSymbol: '/t/',
      choiceA: '/k/',
      choiceB: '/t/',
      choiceC: '/d/',
      correctChoice: 'B',
      explanation: "Từ 'team' phát âm là /tiːm/, âm đầu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'bat',
      wordMeaning: 'con dơi / cây gậy',
      fullIpa: '/bæt/',
      targetSymbol: '/b/',
      choiceA: '/t/',
      choiceB: '/b/',
      choiceC: '/p/',
      correctChoice: 'B',
      explanation: "Từ 'bat' phát âm là /bæt/, âm đầu là /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      spokenWord: 'ball',
      wordMeaning: 'quả bóng',
      fullIpa: '/bɔːl/',
      targetSymbol: '/b/',
      choiceA: '/k/',
      choiceB: '/p/',
      choiceC: '/b/',
      correctChoice: 'C',
      explanation: "Từ 'ball' phát âm là /bɔːl/, âm đầu là /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'tag',
      wordMeaning: 'trò đuổi bắt / nhãn',
      fullIpa: '/tæɡ/',
      targetSymbol: '/ɡ/',
      choiceA: '/ɡ/',
      choiceB: '/d/',
      choiceC: '/k/',
      correctChoice: 'A',
      explanation: "Từ 'tag' phát âm là /tæɡ/, âm cuối là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'pitch',
      wordMeaning: 'sân bóng',
      fullIpa: '/pɪtʃ/',
      targetSymbol: '/p/',
      choiceA: '/p/',
      choiceB: '/k/',
      choiceC: '/b/',
      correctChoice: 'A',
      explanation: "Từ 'pitch' phát âm là /pɪtʃ/, âm đầu là /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      spokenWord: 'jump',
      wordMeaning: 'nhảy',
      fullIpa: '/dʒʌmp/',
      targetSymbol: '/p/',
      choiceA: '/b/',
      choiceB: '/t/',
      choiceC: '/p/',
      correctChoice: 'C',
      explanation: "Từ 'jump' phát âm là /dʒʌmp/, âm cuối là /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 7,
      position: 'âm cuối',
      spokenWord: 'flag',
      wordMeaning: 'lá cờ',
      fullIpa: '/flæɡ/',
      targetSymbol: '/ɡ/',
      choiceA: '/k/',
      choiceB: '/ɡ/',
      choiceC: '/t/',
      correctChoice: 'B',
      explanation: "Từ 'flag' phát âm là /flæɡ/, âm cuối là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'club',
      wordMeaning: 'câu lạc bộ',
      fullIpa: '/klʌb/',
      targetSymbol: '/b/',
      choiceA: '/p/',
      choiceB: '/d/',
      choiceC: '/b/',
      correctChoice: 'C',
      explanation: "Từ 'club' phát âm là /klʌb/, âm cuối là /b/ (hai môi bật hơi, cổ rung)."
    }
  ]
};
