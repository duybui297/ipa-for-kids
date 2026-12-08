import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 05 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_5: PracticeExamSet = {
  id: 305,
  title: 'Bộ Đề Phụ Âm 05: Cơ thể & Sức khỏe',
  subtitle: 'Phụ âm /θ/ /s/ (trong từ) · /n/ /ŋ/ /k/ /ɡ/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Body & Health',
  icon: '💪',
  description: 'Luyện phụ âm /θ/ /s/ (trong từ) · /n/ /ŋ/ /k/ /ɡ/ (cuối) qua chủ đề cơ thể & sức khỏe. Phiên âm giọng Anh, theo bộ đề Word số 05.',
  exercise1: [
    {
      id: 1,
      wordA: 'pass',
      ipaA: '/pɑːs/',
      meaningA: 'chuyền bóng / đi qua',
      wordB: 'path',
      ipaB: '/pɑːθ/',
      meaningB: 'lối đi',
      targetAudioWord: 'pass',
      correctChoice: 'A',
      explanation: "Cô đọc 'pass' /pɑːs/ có âm cuối /s/. Còn 'path' /pɑːθ/ có âm cuối /θ/."
    },
    {
      id: 2,
      wordA: 'sink',
      ipaA: '/sɪŋk/',
      meaningA: 'bồn rửa',
      wordB: 'think',
      ipaB: '/θɪŋk/',
      meaningB: 'suy nghĩ',
      targetAudioWord: 'think',
      correctChoice: 'B',
      explanation: "Cô đọc 'think' /θɪŋk/ có âm đầu /θ/. Còn 'sink' /sɪŋk/ có âm đầu /s/."
    },
    {
      id: 3,
      wordA: 'clothe',
      ipaA: '/kləʊð/',
      meaningA: 'mặc quần áo cho',
      wordB: 'cloth',
      ipaB: '/klɒθ/',
      meaningB: 'mảnh vải',
      targetAudioWord: 'clothe',
      correctChoice: 'A',
      explanation: "Cô đọc 'clothe' /kləʊð/ có âm cuối /əʊð/. Còn 'cloth' /klɒθ/ có âm cuối /ɒθ/."
    },
    {
      id: 4,
      wordA: 'bath',
      ipaA: '/bɑːθ/',
      meaningA: 'bồn tắm',
      wordB: 'bathe',
      ipaB: '/beɪð/',
      meaningB: 'tắm',
      targetAudioWord: 'bathe',
      correctChoice: 'B',
      explanation: "Cô đọc 'bathe' /beɪð/ có âm cuối /eɪð/. Còn 'bath' /bɑːθ/ có âm cuối /ɑːθ/."
    },
    {
      id: 5,
      wordA: 'sung',
      ipaA: '/sʌŋ/',
      meaningA: 'đã hát',
      wordB: 'son',
      ipaB: '/sʌn/',
      meaningB: 'con trai',
      targetAudioWord: 'son',
      correctChoice: 'B',
      explanation: "Cô đọc 'son' /sʌn/ có âm cuối /n/. Còn 'sung' /sʌŋ/ có âm cuối /ŋ/."
    },
    {
      id: 6,
      wordA: 'ban',
      ipaA: '/bæn/',
      meaningA: 'cấm',
      wordB: 'bang',
      ipaB: '/bæŋ/',
      meaningB: 'tiếng nổ đùng',
      targetAudioWord: 'bang',
      correctChoice: 'B',
      explanation: "Cô đọc 'bang' /bæŋ/ có âm cuối /ŋ/. Còn 'ban' /bæn/ có âm cuối /n/."
    },
    {
      id: 7,
      wordA: 'class',
      ipaA: '/klɑːs/',
      meaningA: 'lớp học',
      wordB: 'glass',
      ipaB: '/ɡlɑːs/',
      meaningB: 'cái cốc thủy tinh',
      targetAudioWord: 'glass',
      correctChoice: 'B',
      explanation: "Cô đọc 'glass' /ɡlɑːs/ có âm đầu /ɡ/. Còn 'class' /klɑːs/ có âm đầu /k/."
    },
    {
      id: 8,
      wordA: 'clue',
      ipaA: '/kluː/',
      meaningA: 'manh mối',
      wordB: 'glue',
      ipaB: '/ɡluː/',
      meaningB: 'keo dán',
      targetAudioWord: 'glue',
      correctChoice: 'B',
      explanation: "Cô đọc 'glue' /ɡluː/ có âm đầu /ɡ/. Còn 'clue' /kluː/ có âm đầu /k/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'tooth', ipa: '/tuːθ/', meaning: 'cái răng', symbol: '/θ/ (trong từ)' },
    { id: 'B', word: 'lung', ipa: '/lʌŋ/', meaning: 'lá phổi', symbol: '/ŋ/ (cuối)' },
    { id: 'C', word: 'cheek', ipa: '/tʃiːk/', meaning: 'má', symbol: '/k/ (cuối)' },
    { id: 'D', word: 'brain', ipa: '/breɪn/', meaning: 'bộ não', symbol: '/n/ (cuối)' },
    { id: 'E', word: 'sneeze', ipa: '/sniːz/', meaning: 'hắt hơi', symbol: '/s/ (trong từ)' },
    { id: 'F', word: 'leg', ipa: '/leɡ/', meaning: 'cái chân', symbol: '/ɡ/ (cuối)' }
  ],
  exercise2Symbols: [
    { symbol: '/θ/ (trong từ)', targetWordId: 'A', word: 'tooth', explanation: "Âm /θ/ có trong từ 'tooth' /tuːθ/: lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung." },
    { symbol: '/s/ (trong từ)', targetWordId: 'E', word: 'sneeze', explanation: "Âm /s/ có trong từ 'sneeze' /sniːz/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/n/ (cuối)', targetWordId: 'D', word: 'brain', explanation: "Âm /n/ là âm cuối của từ 'brain' /breɪn/: đầu lưỡi chạm lợi, hơi đi qua mũi." },
    { symbol: '/ŋ/ (cuối)', targetWordId: 'B', word: 'lung', explanation: "Âm /ŋ/ là âm cuối của từ 'lung' /lʌŋ/: cuống lưỡi chạm vòm mềm, hơi đi qua mũi." },
    { symbol: '/k/ (cuối)', targetWordId: 'C', word: 'cheek', explanation: "Âm /k/ là âm cuối của từ 'cheek' /tʃiːk/: cuống lưỡi chạm vòm mềm rồi bật, cổ không rung." },
    { symbol: '/ɡ/ (cuối)', targetWordId: 'F', word: 'leg', explanation: "Âm /ɡ/ là âm cuối của từ 'leg' /leɡ/: cuống lưỡi chạm vòm mềm rồi bật, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 2 ngôi nhà /θ/, /s/ (âm trong từ)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm trong từ). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'sneeze', ipa: '/sniːz/', targetSymbol: '/s/', meaning: 'hắt hơi' },
      { word: 'skin', ipa: '/skɪn/', targetSymbol: '/s/', meaning: 'làn da' },
      { word: 'mouth', ipa: '/maʊθ/', targetSymbol: '/θ/', meaning: 'cái miệng' },
      { word: 'thumb', ipa: '/θʌm/', targetSymbol: '/θ/', meaning: 'ngón tay cái' },
      { word: 'sick', ipa: '/sɪk/', targetSymbol: '/s/', meaning: 'bị ốm' },
      { word: 'tooth', ipa: '/tuːθ/', targetSymbol: '/θ/', meaning: 'cái răng' }
    ],
    houses: [
      { symbol: '/θ/', soundName: 'âm trong từ', words: ['thumb', 'tooth', 'mouth'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/s/', soundName: 'âm trong từ', words: ['skin', 'sick', 'sneeze'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /n/, /ŋ/, /k/, /ɡ/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'leg', ipa: '/leɡ/', targetSymbol: '/ɡ/', meaning: 'cái chân' },
      { word: 'jog', ipa: '/dʒɒɡ/', targetSymbol: '/ɡ/', meaning: 'chạy bộ' },
      { word: 'neck', ipa: '/nek/', targetSymbol: '/k/', meaning: 'cái cổ' },
      { word: 'chin', ipa: '/tʃɪn/', targetSymbol: '/n/', meaning: 'cằm' },
      { word: 'cheek', ipa: '/tʃiːk/', targetSymbol: '/k/', meaning: 'má' },
      { word: 'sing', ipa: '/sɪŋ/', targetSymbol: '/ŋ/', meaning: 'hát' },
      { word: 'back', ipa: '/bæk/', targetSymbol: '/k/', meaning: 'phía sau / lưng' },
      { word: 'bone', ipa: '/bəʊn/', targetSymbol: '/n/', meaning: 'khúc xương' },
      { word: 'tongue', ipa: '/tʌŋ/', targetSymbol: '/ŋ/', meaning: 'cái lưỡi' },
      { word: 'hug', ipa: '/hʌɡ/', targetSymbol: '/ɡ/', meaning: 'ôm' },
      { word: 'brain', ipa: '/breɪn/', targetSymbol: '/n/', meaning: 'bộ não' },
      { word: 'lung', ipa: '/lʌŋ/', targetSymbol: '/ŋ/', meaning: 'lá phổi' }
    ],
    houses: [
      { symbol: '/n/', soundName: 'âm cuối', words: ['chin', 'brain', 'bone'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ŋ/', soundName: 'âm cuối', words: ['lung', 'tongue', 'sing'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/k/', soundName: 'âm cuối', words: ['back', 'neck', 'cheek'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/ɡ/', soundName: 'âm cuối', words: ['leg', 'hug', 'jog'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'skin',
      templateIpa: '/_kɪn/',
      meaning: 'làn da',
      choiceA: 'θ',
      choiceB: 's',
      correctChoice: 'B',
      fullIpa: '/skɪn/',
      explanation: "Từ 'skin' đọc là /skɪn/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 2,
      word: 'bone',
      templateIpa: '/bəʊ_/',
      meaning: 'khúc xương',
      choiceA: 'n',
      choiceB: 'ŋ',
      correctChoice: 'A',
      fullIpa: '/bəʊn/',
      explanation: "Từ 'bone' đọc là /bəʊn/, âm còn thiếu là /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi), nên chọn n."
    },
    {
      id: 3,
      word: 'sick',
      templateIpa: '/_ɪk/',
      meaning: 'bị ốm',
      choiceA: 's',
      choiceB: 'θ',
      correctChoice: 'A',
      fullIpa: '/sɪk/',
      explanation: "Từ 'sick' đọc là /sɪk/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 4,
      word: 'thumb',
      templateIpa: '/_ʌm/',
      meaning: 'ngón tay cái',
      choiceA: 's',
      choiceB: 'θ',
      correctChoice: 'B',
      fullIpa: '/θʌm/',
      explanation: "Từ 'thumb' đọc là /θʌm/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 5,
      word: 'leg',
      templateIpa: '/le_/',
      meaning: 'cái chân',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'A',
      fullIpa: '/leɡ/',
      explanation: "Từ 'leg' đọc là /leɡ/, âm còn thiếu là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung), nên chọn ɡ."
    },
    {
      id: 6,
      word: 'sing',
      templateIpa: '/sɪ_/',
      meaning: 'hát',
      choiceA: 'ŋ',
      choiceB: 'n',
      correctChoice: 'A',
      fullIpa: '/sɪŋ/',
      explanation: "Từ 'sing' đọc là /sɪŋ/, âm còn thiếu là /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi), nên chọn ŋ."
    },
    {
      id: 7,
      word: 'back',
      templateIpa: '/bæ_/',
      meaning: 'phía sau / lưng',
      choiceA: 'ɡ',
      choiceB: 'k',
      correctChoice: 'B',
      fullIpa: '/bæk/',
      explanation: "Từ 'back' đọc là /bæk/, âm còn thiếu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung), nên chọn k."
    },
    {
      id: 8,
      word: 'brain',
      templateIpa: '/breɪ_/',
      meaning: 'bộ não',
      choiceA: 'n',
      choiceB: 'ŋ',
      correctChoice: 'A',
      fullIpa: '/breɪn/',
      explanation: "Từ 'brain' đọc là /breɪn/, âm còn thiếu là /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi), nên chọn n."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'cheek', ipa: '/tʃiːk/', vowelSound: '/k/', meaning: 'má' },
        { letter: 'B', word: 'neck', ipa: '/nek/', vowelSound: '/k/', meaning: 'cái cổ' },
        { letter: 'C', word: 'back', ipa: '/bæk/', vowelSound: '/k/', meaning: 'phía sau / lưng' },
        { letter: 'D', word: 'hug', ipa: '/hʌɡ/', vowelSound: '/ɡ/', meaning: 'ôm' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'hug' có âm cuối /ɡ/. Còn cheek, neck, back đều có âm cuối /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'tongue', ipa: '/tʌŋ/', vowelSound: '/ŋ/', meaning: 'cái lưỡi' },
        { letter: 'B', word: 'chin', ipa: '/tʃɪn/', vowelSound: '/n/', meaning: 'cằm' },
        { letter: 'C', word: 'bone', ipa: '/bəʊn/', vowelSound: '/n/', meaning: 'khúc xương' },
        { letter: 'D', word: 'brain', ipa: '/breɪn/', vowelSound: '/n/', meaning: 'bộ não' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'tongue' có âm cuối /ŋ/. Còn chin, bone, brain đều có âm cuối /n/ (đầu lưỡi chạm lợi, hơi đi qua mũi)."
    },
    {
      id: 3,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'sneeze', ipa: '/sniːz/', vowelSound: '/s/', meaning: 'hắt hơi' },
        { letter: 'B', word: 'thumb', ipa: '/θʌm/', vowelSound: '/θ/', meaning: 'ngón tay cái' },
        { letter: 'C', word: 'sick', ipa: '/sɪk/', vowelSound: '/s/', meaning: 'bị ốm' },
        { letter: 'D', word: 'skin', ipa: '/skɪn/', vowelSound: '/s/', meaning: 'làn da' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'thumb' có âm /θ/. Còn sneeze, sick, skin đều có âm /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'tooth', ipa: '/tuːθ/', vowelSound: '/θ/', meaning: 'cái răng' },
        { letter: 'B', word: 'sick', ipa: '/sɪk/', vowelSound: '/s/', meaning: 'bị ốm' },
        { letter: 'C', word: 'mouth', ipa: '/maʊθ/', vowelSound: '/θ/', meaning: 'cái miệng' },
        { letter: 'D', word: 'thumb', ipa: '/θʌm/', vowelSound: '/θ/', meaning: 'ngón tay cái' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'sick' có âm /s/. Còn tooth, mouth, thumb đều có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'leg', ipa: '/leɡ/', vowelSound: '/ɡ/', meaning: 'cái chân' },
        { letter: 'B', word: 'cheek', ipa: '/tʃiːk/', vowelSound: '/k/', meaning: 'má' },
        { letter: 'C', word: 'jog', ipa: '/dʒɒɡ/', vowelSound: '/ɡ/', meaning: 'chạy bộ' },
        { letter: 'D', word: 'hug', ipa: '/hʌɡ/', vowelSound: '/ɡ/', meaning: 'ôm' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'cheek' có âm cuối /k/. Còn leg, jog, hug đều có âm cuối /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'chin', ipa: '/tʃɪn/', vowelSound: '/n/', meaning: 'cằm' },
        { letter: 'B', word: 'tongue', ipa: '/tʌŋ/', vowelSound: '/ŋ/', meaning: 'cái lưỡi' },
        { letter: 'C', word: 'sing', ipa: '/sɪŋ/', vowelSound: '/ŋ/', meaning: 'hát' },
        { letter: 'D', word: 'lung', ipa: '/lʌŋ/', vowelSound: '/ŋ/', meaning: 'lá phổi' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'chin' có âm cuối /n/. Còn tongue, sing, lung đều có âm cuối /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm cuối',
      spokenWord: 'neck',
      wordMeaning: 'cái cổ',
      fullIpa: '/nek/',
      targetSymbol: '/k/',
      choiceA: '/n/',
      choiceB: '/ɡ/',
      choiceC: '/k/',
      correctChoice: 'C',
      explanation: "Từ 'neck' phát âm là /nek/, âm cuối là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm cuối',
      spokenWord: 'jog',
      wordMeaning: 'chạy bộ',
      fullIpa: '/dʒɒɡ/',
      targetSymbol: '/ɡ/',
      choiceA: '/ŋ/',
      choiceB: '/ɡ/',
      choiceC: '/k/',
      correctChoice: 'B',
      explanation: "Từ 'jog' phát âm là /dʒɒɡ/, âm cuối là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 3,
      position: 'âm trong từ',
      spokenWord: 'sneeze',
      wordMeaning: 'hắt hơi',
      fullIpa: '/sniːz/',
      targetSymbol: '/s/',
      choiceA: '/s/',
      choiceB: '/ɡ/',
      choiceC: '/θ/',
      correctChoice: 'A',
      explanation: "Từ 'sneeze' phát âm là /sniːz/, có âm /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'hug',
      wordMeaning: 'ôm',
      fullIpa: '/hʌɡ/',
      targetSymbol: '/ɡ/',
      choiceA: '/ɡ/',
      choiceB: '/n/',
      choiceC: '/k/',
      correctChoice: 'A',
      explanation: "Từ 'hug' phát âm là /hʌɡ/, âm cuối là /ɡ/ (cuống lưỡi chạm vòm mềm rồi bật, cổ rung)."
    },
    {
      id: 5,
      position: 'âm trong từ',
      spokenWord: 'mouth',
      wordMeaning: 'cái miệng',
      fullIpa: '/maʊθ/',
      targetSymbol: '/θ/',
      choiceA: '/θ/',
      choiceB: '/ɡ/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: "Từ 'mouth' phát âm là /maʊθ/, có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      spokenWord: 'lung',
      wordMeaning: 'lá phổi',
      fullIpa: '/lʌŋ/',
      targetSymbol: '/ŋ/',
      choiceA: '/ŋ/',
      choiceB: '/k/',
      choiceC: '/n/',
      correctChoice: 'A',
      explanation: "Từ 'lung' phát âm là /lʌŋ/, âm cuối là /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi)."
    },
    {
      id: 7,
      position: 'âm cuối',
      spokenWord: 'tongue',
      wordMeaning: 'cái lưỡi',
      fullIpa: '/tʌŋ/',
      targetSymbol: '/ŋ/',
      choiceA: '/ŋ/',
      choiceB: '/s/',
      choiceC: '/n/',
      correctChoice: 'A',
      explanation: "Từ 'tongue' phát âm là /tʌŋ/, âm cuối là /ŋ/ (cuống lưỡi chạm vòm mềm, hơi đi qua mũi)."
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'cheek',
      wordMeaning: 'má',
      fullIpa: '/tʃiːk/',
      targetSymbol: '/k/',
      choiceA: '/k/',
      choiceB: '/ŋ/',
      choiceC: '/ɡ/',
      correctChoice: 'A',
      explanation: "Từ 'cheek' phát âm là /tʃiːk/, âm cuối là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    }
  ]
};
