import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 11 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_11: PracticeExamSet = {
  id: 311,
  title: 'Bộ Đề Phụ Âm 11: Màu sắc & Con số',
  subtitle: 'Phụ âm /θ/ /s/ (trong từ) · /l/ /r/ /p/ /b/ (đầu)',
  badge: 'Phụ âm',
  topic: 'Colours & Numbers',
  icon: '🎨',
  description: 'Luyện phụ âm /θ/ /s/ (trong từ) · /l/ /r/ /p/ /b/ (đầu) qua chủ đề màu sắc & con số. Phiên âm giọng Anh, theo bộ đề Word số 11.',
  exercise1: [
    {
      id: 1,
      wordA: 'think',
      ipaA: '/θɪŋk/',
      meaningA: 'suy nghĩ',
      wordB: 'sink',
      ipaB: '/sɪŋk/',
      meaningB: 'bồn rửa',
      targetAudioWord: 'think',
      correctChoice: 'A',
      explanation: "Cô đọc 'think' /θɪŋk/ có âm đầu /θ/. Còn 'sink' /sɪŋk/ có âm đầu /s/."
    },
    {
      id: 2,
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
      id: 3,
      wordA: 'bathe',
      ipaA: '/beɪð/',
      meaningA: 'tắm',
      wordB: 'bath',
      ipaB: '/bɑːθ/',
      meaningB: 'bồn tắm',
      targetAudioWord: 'bathe',
      correctChoice: 'A',
      explanation: "Cô đọc 'bathe' /beɪð/ có âm cuối /eɪð/. Còn 'bath' /bɑːθ/ có âm cuối /ɑːθ/."
    },
    {
      id: 4,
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
      id: 5,
      wordA: 'glass',
      ipaA: '/ɡlɑːs/',
      meaningA: 'cái cốc thủy tinh',
      wordB: 'grass',
      ipaB: '/ɡrɑːs/',
      meaningB: 'cỏ',
      targetAudioWord: 'grass',
      correctChoice: 'B',
      explanation: "Cô đọc 'grass' /ɡrɑːs/ có âm /r/. Còn 'glass' /ɡlɑːs/ có âm /l/."
    },
    {
      id: 6,
      wordA: 'fly',
      ipaA: '/flaɪ/',
      meaningA: 'bay',
      wordB: 'fry',
      ipaB: '/fraɪ/',
      meaningB: 'chiên',
      targetAudioWord: 'fry',
      correctChoice: 'B',
      explanation: "Cô đọc 'fry' /fraɪ/ có âm /r/. Còn 'fly' /flaɪ/ có âm /l/."
    },
    {
      id: 7,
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
      id: 8,
      wordA: 'park',
      ipaA: '/pɑːk/',
      meaningA: 'công viên',
      wordB: 'bark',
      ipaB: '/bɑːk/',
      meaningB: 'sủa / vỏ cây',
      targetAudioWord: 'bark',
      correctChoice: 'B',
      explanation: "Cô đọc 'bark' /bɑːk/ có âm đầu /b/. Còn 'park' /pɑːk/ có âm đầu /p/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'lime', ipa: '/laɪm/', meaning: 'quả chanh xanh', symbol: '/l/ (đầu)' },
    { id: 'B', word: 'thirty', ipa: '/ˈθɜːti/', meaning: 'số ba mươi', symbol: '/θ/ (trong từ)' },
    { id: 'C', word: 'black', ipa: '/blæk/', meaning: 'màu đen', symbol: '/b/ (đầu)' },
    { id: 'D', word: 'silver', ipa: '/ˈsɪlvə/', meaning: 'màu bạc', symbol: '/s/ (trong từ)' },
    { id: 'E', word: 'pink', ipa: '/pɪŋk/', meaning: 'màu hồng', symbol: '/p/ (đầu)' },
    { id: 'F', word: 'red', ipa: '/red/', meaning: 'màu đỏ', symbol: '/r/ (đầu)' }
  ],
  exercise2Symbols: [
    { symbol: '/θ/ (trong từ)', targetWordId: 'B', word: 'thirty', explanation: "Âm /θ/ có trong từ 'thirty' /ˈθɜːti/: lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung." },
    { symbol: '/s/ (trong từ)', targetWordId: 'D', word: 'silver', explanation: "Âm /s/ có trong từ 'silver' /ˈsɪlvə/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/l/ (đầu)', targetWordId: 'A', word: 'lime', explanation: "Âm /l/ là âm đầu của từ 'lime' /laɪm/: đầu lưỡi chạm lợi trên." },
    { symbol: '/r/ (đầu)', targetWordId: 'F', word: 'red', explanation: "Âm /r/ là âm đầu của từ 'red' /red/: lưỡi cong nhẹ, không chạm vòm miệng." },
    { symbol: '/p/ (đầu)', targetWordId: 'E', word: 'pink', explanation: "Âm /p/ là âm đầu của từ 'pink' /pɪŋk/: hai môi bật hơi, cổ không rung." },
    { symbol: '/b/ (đầu)', targetWordId: 'C', word: 'black', explanation: "Âm /b/ là âm đầu của từ 'black' /blæk/: hai môi bật hơi, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 2 ngôi nhà /θ/, /s/ (âm trong từ)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm trong từ). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'seven', ipa: '/ˈsevn̩/', targetSymbol: '/s/', meaning: 'số bảy' },
      { word: 'silver', ipa: '/ˈsɪlvə/', targetSymbol: '/s/', meaning: 'màu bạc' },
      { word: 'thirteen', ipa: '/θɜːˈtiːn/', targetSymbol: '/θ/', meaning: 'số mười ba' },
      { word: 'seventy', ipa: '/ˈsevnti/', targetSymbol: '/s/', meaning: 'số bảy mươi' },
      { word: 'three', ipa: '/θriː/', targetSymbol: '/θ/', meaning: 'số ba' },
      { word: 'thirty', ipa: '/ˈθɜːti/', targetSymbol: '/θ/', meaning: 'số ba mươi' }
    ],
    houses: [
      { symbol: '/θ/', soundName: 'âm trong từ', words: ['three', 'thirteen', 'thirty'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/s/', soundName: 'âm trong từ', words: ['seven', 'silver', 'seventy'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /l/, /r/, /p/, /b/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'lilac', ipa: '/ˈlaɪlək/', targetSymbol: '/l/', meaning: 'màu tím nhạt' },
      { word: 'rainbow', ipa: '/ˈreɪnbəʊ/', targetSymbol: '/r/', meaning: 'cầu vồng' },
      { word: 'brown', ipa: '/braʊn/', targetSymbol: '/b/', meaning: 'màu nâu' },
      { word: 'pink', ipa: '/pɪŋk/', targetSymbol: '/p/', meaning: 'màu hồng' },
      { word: 'purple', ipa: '/ˈpɜːpl̩/', targetSymbol: '/p/', meaning: 'màu tím' },
      { word: 'blue', ipa: '/bluː/', targetSymbol: '/b/', meaning: 'màu xanh dương' },
      { word: 'rose', ipa: '/rəʊz/', targetSymbol: '/r/', meaning: 'hoa hồng' },
      { word: 'lemon', ipa: '/ˈlemən/', targetSymbol: '/l/', meaning: 'quả chanh vàng' },
      { word: 'red', ipa: '/red/', targetSymbol: '/r/', meaning: 'màu đỏ' },
      { word: 'lime', ipa: '/laɪm/', targetSymbol: '/l/', meaning: 'quả chanh xanh' },
      { word: 'pale', ipa: '/peɪl/', targetSymbol: '/p/', meaning: 'nhợt nhạt' },
      { word: 'black', ipa: '/blæk/', targetSymbol: '/b/', meaning: 'màu đen' }
    ],
    houses: [
      { symbol: '/l/', soundName: 'âm đầu', words: ['lime', 'lilac', 'lemon'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/r/', soundName: 'âm đầu', words: ['red', 'rainbow', 'rose'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/p/', soundName: 'âm đầu', words: ['pink', 'purple', 'pale'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/b/', soundName: 'âm đầu', words: ['blue', 'black', 'brown'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'seven',
      templateIpa: '/ˈ_evn̩/',
      meaning: 'số bảy',
      choiceA: 's',
      choiceB: 'θ',
      correctChoice: 'A',
      fullIpa: '/ˈsevn̩/',
      explanation: "Từ 'seven' đọc là /ˈsevn̩/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 2,
      word: 'three',
      templateIpa: '/_riː/',
      meaning: 'số ba',
      choiceA: 'θ',
      choiceB: 's',
      correctChoice: 'A',
      fullIpa: '/θriː/',
      explanation: "Từ 'three' đọc là /θriː/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 3,
      word: 'lemon',
      templateIpa: '/ˈ_emən/',
      meaning: 'quả chanh vàng',
      choiceA: 'r',
      choiceB: 'l',
      correctChoice: 'B',
      fullIpa: '/ˈlemən/',
      explanation: "Từ 'lemon' đọc là /ˈlemən/, âm còn thiếu là /l/ (đầu lưỡi chạm lợi trên), nên chọn l."
    },
    {
      id: 4,
      word: 'pink',
      templateIpa: '/_ɪŋk/',
      meaning: 'màu hồng',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'B',
      fullIpa: '/pɪŋk/',
      explanation: "Từ 'pink' đọc là /pɪŋk/, âm còn thiếu là /p/ (hai môi bật hơi, cổ không rung), nên chọn p."
    },
    {
      id: 5,
      word: 'lime',
      templateIpa: '/_aɪm/',
      meaning: 'quả chanh xanh',
      choiceA: 'l',
      choiceB: 'r',
      correctChoice: 'A',
      fullIpa: '/laɪm/',
      explanation: "Từ 'lime' đọc là /laɪm/, âm còn thiếu là /l/ (đầu lưỡi chạm lợi trên), nên chọn l."
    },
    {
      id: 6,
      word: 'thirteen',
      templateIpa: '/_ɜːˈtiːn/',
      meaning: 'số mười ba',
      choiceA: 's',
      choiceB: 'θ',
      correctChoice: 'B',
      fullIpa: '/θɜːˈtiːn/',
      explanation: "Từ 'thirteen' đọc là /θɜːˈtiːn/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 7,
      word: 'black',
      templateIpa: '/_læk/',
      meaning: 'màu đen',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'A',
      fullIpa: '/blæk/',
      explanation: "Từ 'black' đọc là /blæk/, âm còn thiếu là /b/ (hai môi bật hơi, cổ rung), nên chọn b."
    },
    {
      id: 8,
      word: 'rainbow',
      templateIpa: '/ˈ_eɪnbəʊ/',
      meaning: 'cầu vồng',
      choiceA: 'l',
      choiceB: 'r',
      correctChoice: 'B',
      fullIpa: '/ˈreɪnbəʊ/',
      explanation: "Từ 'rainbow' đọc là /ˈreɪnbəʊ/, âm còn thiếu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng), nên chọn r."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'black', ipa: '/blæk/', vowelSound: '/b/', meaning: 'màu đen' },
        { letter: 'B', word: 'brown', ipa: '/braʊn/', vowelSound: '/b/', meaning: 'màu nâu' },
        { letter: 'C', word: 'purple', ipa: '/ˈpɜːpl̩/', vowelSound: '/p/', meaning: 'màu tím' },
        { letter: 'D', word: 'blue', ipa: '/bluː/', vowelSound: '/b/', meaning: 'màu xanh dương' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'purple' có âm đầu /p/. Còn black, brown, blue đều có âm đầu /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'red', ipa: '/red/', vowelSound: '/r/', meaning: 'màu đỏ' },
        { letter: 'B', word: 'rainbow', ipa: '/ˈreɪnbəʊ/', vowelSound: '/r/', meaning: 'cầu vồng' },
        { letter: 'C', word: 'rose', ipa: '/rəʊz/', vowelSound: '/r/', meaning: 'hoa hồng' },
        { letter: 'D', word: 'lemon', ipa: '/ˈlemən/', vowelSound: '/l/', meaning: 'quả chanh vàng' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'lemon' có âm đầu /l/. Còn red, rainbow, rose đều có âm đầu /r/ (lưỡi cong nhẹ, không chạm vòm miệng)."
    },
    {
      id: 3,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'purple', ipa: '/ˈpɜːpl̩/', vowelSound: '/p/', meaning: 'màu tím' },
        { letter: 'B', word: 'pale', ipa: '/peɪl/', vowelSound: '/p/', meaning: 'nhợt nhạt' },
        { letter: 'C', word: 'pink', ipa: '/pɪŋk/', vowelSound: '/p/', meaning: 'màu hồng' },
        { letter: 'D', word: 'brown', ipa: '/braʊn/', vowelSound: '/b/', meaning: 'màu nâu' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'brown' có âm đầu /b/. Còn purple, pale, pink đều có âm đầu /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'seventy', ipa: '/ˈsevnti/', vowelSound: '/s/', meaning: 'số bảy mươi' },
        { letter: 'B', word: 'seven', ipa: '/ˈsevn̩/', vowelSound: '/s/', meaning: 'số bảy' },
        { letter: 'C', word: 'silver', ipa: '/ˈsɪlvə/', vowelSound: '/s/', meaning: 'màu bạc' },
        { letter: 'D', word: 'thirty', ipa: '/ˈθɜːti/', vowelSound: '/θ/', meaning: 'số ba mươi' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'thirty' có âm /θ/. Còn seventy, seven, silver đều có âm /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 5,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'thirteen', ipa: '/θɜːˈtiːn/', vowelSound: '/θ/', meaning: 'số mười ba' },
        { letter: 'B', word: 'silver', ipa: '/ˈsɪlvə/', vowelSound: '/s/', meaning: 'màu bạc' },
        { letter: 'C', word: 'thirty', ipa: '/ˈθɜːti/', vowelSound: '/θ/', meaning: 'số ba mươi' },
        { letter: 'D', word: 'three', ipa: '/θriː/', vowelSound: '/θ/', meaning: 'số ba' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'silver' có âm /s/. Còn thirteen, thirty, three đều có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'lime', ipa: '/laɪm/', vowelSound: '/l/', meaning: 'quả chanh xanh' },
        { letter: 'B', word: 'lemon', ipa: '/ˈlemən/', vowelSound: '/l/', meaning: 'quả chanh vàng' },
        { letter: 'C', word: 'lilac', ipa: '/ˈlaɪlək/', vowelSound: '/l/', meaning: 'màu tím nhạt' },
        { letter: 'D', word: 'rainbow', ipa: '/ˈreɪnbəʊ/', vowelSound: '/r/', meaning: 'cầu vồng' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'rainbow' có âm đầu /r/. Còn lime, lemon, lilac đều có âm đầu /l/ (đầu lưỡi chạm lợi trên)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm đầu',
      spokenWord: 'blue',
      wordMeaning: 'màu xanh dương',
      fullIpa: '/bluː/',
      targetSymbol: '/b/',
      choiceA: '/p/',
      choiceB: '/r/',
      choiceC: '/b/',
      correctChoice: 'C',
      explanation: "Từ 'blue' phát âm là /bluː/, âm đầu là /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'pale',
      wordMeaning: 'nhợt nhạt',
      fullIpa: '/peɪl/',
      targetSymbol: '/p/',
      choiceA: '/b/',
      choiceB: '/l/',
      choiceC: '/p/',
      correctChoice: 'C',
      explanation: "Từ 'pale' phát âm là /peɪl/, âm đầu là /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm đầu',
      spokenWord: 'lilac',
      wordMeaning: 'màu tím nhạt',
      fullIpa: '/ˈlaɪlək/',
      targetSymbol: '/l/',
      choiceA: '/p/',
      choiceB: '/r/',
      choiceC: '/l/',
      correctChoice: 'C',
      explanation: "Từ 'lilac' phát âm là /ˈlaɪlək/, âm đầu là /l/ (đầu lưỡi chạm lợi trên)."
    },
    {
      id: 4,
      position: 'âm đầu',
      spokenWord: 'red',
      wordMeaning: 'màu đỏ',
      fullIpa: '/red/',
      targetSymbol: '/r/',
      choiceA: '/r/',
      choiceB: '/l/',
      choiceC: '/p/',
      correctChoice: 'A',
      explanation: "Từ 'red' phát âm là /red/, âm đầu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng)."
    },
    {
      id: 5,
      position: 'âm trong từ',
      spokenWord: 'thirty',
      wordMeaning: 'số ba mươi',
      fullIpa: '/ˈθɜːti/',
      targetSymbol: '/θ/',
      choiceA: '/θ/',
      choiceB: '/l/',
      choiceC: '/s/',
      correctChoice: 'A',
      explanation: "Từ 'thirty' phát âm là /ˈθɜːti/, có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'rose',
      wordMeaning: 'hoa hồng',
      fullIpa: '/rəʊz/',
      targetSymbol: '/r/',
      choiceA: '/r/',
      choiceB: '/l/',
      choiceC: '/θ/',
      correctChoice: 'A',
      explanation: "Từ 'rose' phát âm là /rəʊz/, âm đầu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng)."
    },
    {
      id: 7,
      position: 'âm trong từ',
      spokenWord: 'seventy',
      wordMeaning: 'số bảy mươi',
      fullIpa: '/ˈsevnti/',
      targetSymbol: '/s/',
      choiceA: '/r/',
      choiceB: '/θ/',
      choiceC: '/s/',
      correctChoice: 'C',
      explanation: "Từ 'seventy' phát âm là /ˈsevnti/, có âm /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 8,
      position: 'âm đầu',
      spokenWord: 'brown',
      wordMeaning: 'màu nâu',
      fullIpa: '/braʊn/',
      targetSymbol: '/b/',
      choiceA: '/p/',
      choiceB: '/b/',
      choiceC: '/l/',
      correctChoice: 'B',
      explanation: "Từ 'brown' phát âm là /braʊn/, âm đầu là /b/ (hai môi bật hơi, cổ rung)."
    }
  ]
};
