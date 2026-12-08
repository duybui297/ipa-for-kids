import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 03 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_3: PracticeExamSet = {
  id: 303,
  title: 'Bộ Đề Phụ Âm 03: Gia đình & Nhà cửa',
  subtitle: 'Phụ âm /θ/ /ð/ (trong từ) · /l/ /r/ /p/ /b/ (đầu)',
  badge: 'Phụ âm',
  topic: 'Family & Home',
  icon: '🏠',
  description: 'Luyện phụ âm /θ/ /ð/ (trong từ) · /l/ /r/ /p/ /b/ (đầu) qua chủ đề gia đình & nhà cửa. Phiên âm giọng Anh, theo bộ đề Word số 03.',
  exercise1: [
    {
      id: 1,
      wordA: 'thank',
      ipaA: '/θæŋk/',
      meaningA: 'cảm ơn',
      wordB: 'than',
      ipaB: '/ðæn/',
      meaningB: 'hơn',
      targetAudioWord: 'thank',
      correctChoice: 'A',
      explanation: "Cô đọc 'thank' /θæŋk/ có âm đầu /θæŋk/. Còn 'than' /ðæn/ có âm đầu /ðæn/."
    },
    {
      id: 2,
      wordA: 'then',
      ipaA: '/ðen/',
      meaningA: 'sau đó',
      wordB: 'thin',
      ipaB: '/θɪn/',
      meaningB: 'mỏng / gầy',
      targetAudioWord: 'thin',
      correctChoice: 'B',
      explanation: "Cô đọc 'thin' /θɪn/ có âm đầu /θɪ/. Còn 'then' /ðen/ có âm đầu /ðe/."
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
      wordA: 'sum',
      ipaA: '/sʌm/',
      meaningA: 'tổng',
      wordB: 'thumb',
      ipaB: '/θʌm/',
      meaningB: 'ngón tay cái',
      targetAudioWord: 'sum',
      correctChoice: 'A',
      explanation: "Cô đọc 'sum' /sʌm/ có âm đầu /s/. Còn 'thumb' /θʌm/ có âm đầu /θ/."
    },
    {
      id: 5,
      wordA: 'wrong',
      ipaA: '/rɒŋ/',
      meaningA: 'sai',
      wordB: 'long',
      ipaB: '/lɒŋ/',
      meaningB: 'dài',
      targetAudioWord: 'long',
      correctChoice: 'B',
      explanation: "Cô đọc 'long' /lɒŋ/ có âm đầu /l/. Còn 'wrong' /rɒŋ/ có âm đầu /r/."
    },
    {
      id: 6,
      wordA: 'lead',
      ipaA: '/liːd/',
      meaningA: 'dẫn đầu',
      wordB: 'read',
      ipaB: '/riːd/',
      meaningB: 'đọc',
      targetAudioWord: 'read',
      correctChoice: 'B',
      explanation: "Cô đọc 'read' /riːd/ có âm đầu /r/. Còn 'lead' /liːd/ có âm đầu /l/."
    },
    {
      id: 7,
      wordA: 'pack',
      ipaA: '/pæk/',
      meaningA: 'gói / đóng gói',
      wordB: 'back',
      ipaB: '/bæk/',
      meaningB: 'phía sau / lưng',
      targetAudioWord: 'back',
      correctChoice: 'B',
      explanation: "Cô đọc 'back' /bæk/ có âm đầu /b/. Còn 'pack' /pæk/ có âm đầu /p/."
    },
    {
      id: 8,
      wordA: 'cap',
      ipaA: '/kæp/',
      meaningA: 'mũ lưỡi trai',
      wordB: 'cab',
      ipaB: '/kæb/',
      meaningB: 'xe taxi',
      targetAudioWord: 'cab',
      correctChoice: 'B',
      explanation: "Cô đọc 'cab' /kæb/ có âm cuối /b/. Còn 'cap' /kæp/ có âm cuối /p/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'bag', ipa: '/bæɡ/', meaning: 'cái túi', symbol: '/b/ (đầu)' },
    { id: 'B', word: 'light', ipa: '/laɪt/', meaning: 'ánh sáng / đèn', symbol: '/l/ (đầu)' },
    { id: 'C', word: 'roof', ipa: '/ruːf/', meaning: 'mái nhà', symbol: '/r/ (đầu)' },
    { id: 'D', word: 'three', ipa: '/θriː/', meaning: 'số ba', symbol: '/θ/ (trong từ)' },
    { id: 'E', word: 'plate', ipa: '/pleɪt/', meaning: 'cái đĩa', symbol: '/p/ (đầu)' },
    { id: 'F', word: 'mother', ipa: '/ˈmʌðə/', meaning: 'mẹ', symbol: '/ð/ (trong từ)' }
  ],
  exercise2Symbols: [
    { symbol: '/θ/ (trong từ)', targetWordId: 'D', word: 'three', explanation: "Âm /θ/ có trong từ 'three' /θriː/: lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung." },
    { symbol: '/ð/ (trong từ)', targetWordId: 'F', word: 'mother', explanation: "Âm /ð/ có trong từ 'mother' /ˈmʌðə/: lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung." },
    { symbol: '/l/ (đầu)', targetWordId: 'B', word: 'light', explanation: "Âm /l/ là âm đầu của từ 'light' /laɪt/: đầu lưỡi chạm lợi trên." },
    { symbol: '/r/ (đầu)', targetWordId: 'C', word: 'roof', explanation: "Âm /r/ là âm đầu của từ 'roof' /ruːf/: lưỡi cong nhẹ, không chạm vòm miệng." },
    { symbol: '/p/ (đầu)', targetWordId: 'E', word: 'plate', explanation: "Âm /p/ là âm đầu của từ 'plate' /pleɪt/: hai môi bật hơi, cổ không rung." },
    { symbol: '/b/ (đầu)', targetWordId: 'A', word: 'bag', explanation: "Âm /b/ là âm đầu của từ 'bag' /bæɡ/: hai môi bật hơi, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 2 ngôi nhà /θ/, /ð/ (âm trong từ)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm trong từ). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'father', ipa: '/ˈfɑːðə/', targetSymbol: '/ð/', meaning: 'bố' },
      { word: 'mother', ipa: '/ˈmʌðə/', targetSymbol: '/ð/', meaning: 'mẹ' },
      { word: 'brother', ipa: '/ˈbrʌðə/', targetSymbol: '/ð/', meaning: 'anh / em trai' },
      { word: 'birthday', ipa: '/ˈbɜːθdeɪ/', targetSymbol: '/θ/', meaning: 'sinh nhật' },
      { word: 'three', ipa: '/θriː/', targetSymbol: '/θ/', meaning: 'số ba' },
      { word: 'bath', ipa: '/bɑːθ/', targetSymbol: '/θ/', meaning: 'bồn tắm' }
    ],
    houses: [
      { symbol: '/θ/', soundName: 'âm trong từ', words: ['bath', 'birthday', 'three'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/ð/', soundName: 'âm trong từ', words: ['mother', 'father', 'brother'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 4 ngôi nhà /l/, /r/, /p/, /b/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'room', ipa: '/ruːm/', targetSymbol: '/r/', meaning: 'căn phòng' },
      { word: 'box', ipa: '/bɒks/', targetSymbol: '/b/', meaning: 'cái hộp' },
      { word: 'bed', ipa: '/bed/', targetSymbol: '/b/', meaning: 'cái giường' },
      { word: 'radio', ipa: '/ˈreɪdiəʊ/', targetSymbol: '/r/', meaning: 'đài radio' },
      { word: 'pillow', ipa: '/ˈpɪləʊ/', targetSymbol: '/p/', meaning: 'cái gối' },
      { word: 'roof', ipa: '/ruːf/', targetSymbol: '/r/', meaning: 'mái nhà' },
      { word: 'lid', ipa: '/lɪd/', targetSymbol: '/l/', meaning: 'cái nắp' },
      { word: 'pan', ipa: '/pæn/', targetSymbol: '/p/', meaning: 'cái chảo' },
      { word: 'plate', ipa: '/pleɪt/', targetSymbol: '/p/', meaning: 'cái đĩa' },
      { word: 'light', ipa: '/laɪt/', targetSymbol: '/l/', meaning: 'ánh sáng / đèn' },
      { word: 'bag', ipa: '/bæɡ/', targetSymbol: '/b/', meaning: 'cái túi' },
      { word: 'lamp', ipa: '/læmp/', targetSymbol: '/l/', meaning: 'cái đèn' }
    ],
    houses: [
      { symbol: '/l/', soundName: 'âm đầu', words: ['lamp', 'lid', 'light'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/r/', soundName: 'âm đầu', words: ['radio', 'room', 'roof'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/p/', soundName: 'âm đầu', words: ['pillow', 'plate', 'pan'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/b/', soundName: 'âm đầu', words: ['bed', 'bag', 'box'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'radio',
      templateIpa: '/ˈ_eɪdiəʊ/',
      meaning: 'đài radio',
      choiceA: 'r',
      choiceB: 'l',
      correctChoice: 'A',
      fullIpa: '/ˈreɪdiəʊ/',
      explanation: "Từ 'radio' đọc là /ˈreɪdiəʊ/, âm còn thiếu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng), nên chọn r."
    },
    {
      id: 2,
      word: 'birthday',
      templateIpa: '/ˈbɜː_deɪ/',
      meaning: 'sinh nhật',
      choiceA: 'θ',
      choiceB: 'ð',
      correctChoice: 'A',
      fullIpa: '/ˈbɜːθdeɪ/',
      explanation: "Từ 'birthday' đọc là /ˈbɜːθdeɪ/, âm còn thiếu là /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung), nên chọn θ."
    },
    {
      id: 3,
      word: 'father',
      templateIpa: '/ˈfɑː_ə/',
      meaning: 'bố',
      choiceA: 'ð',
      choiceB: 'θ',
      correctChoice: 'A',
      fullIpa: '/ˈfɑːðə/',
      explanation: "Từ 'father' đọc là /ˈfɑːðə/, âm còn thiếu là /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung), nên chọn ð."
    },
    {
      id: 4,
      word: 'box',
      templateIpa: '/_ɒks/',
      meaning: 'cái hộp',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'A',
      fullIpa: '/bɒks/',
      explanation: "Từ 'box' đọc là /bɒks/, âm còn thiếu là /b/ (hai môi bật hơi, cổ rung), nên chọn b."
    },
    {
      id: 5,
      word: 'lamp',
      templateIpa: '/_æmp/',
      meaning: 'cái đèn',
      choiceA: 'r',
      choiceB: 'l',
      correctChoice: 'B',
      fullIpa: '/læmp/',
      explanation: "Từ 'lamp' đọc là /læmp/, âm còn thiếu là /l/ (đầu lưỡi chạm lợi trên), nên chọn l."
    },
    {
      id: 6,
      word: 'mother',
      templateIpa: '/ˈmʌ_ə/',
      meaning: 'mẹ',
      choiceA: 'θ',
      choiceB: 'ð',
      correctChoice: 'B',
      fullIpa: '/ˈmʌðə/',
      explanation: "Từ 'mother' đọc là /ˈmʌðə/, âm còn thiếu là /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung), nên chọn ð."
    },
    {
      id: 7,
      word: 'pillow',
      templateIpa: '/ˈ_ɪləʊ/',
      meaning: 'cái gối',
      choiceA: 'b',
      choiceB: 'p',
      correctChoice: 'B',
      fullIpa: '/ˈpɪləʊ/',
      explanation: "Từ 'pillow' đọc là /ˈpɪləʊ/, âm còn thiếu là /p/ (hai môi bật hơi, cổ không rung), nên chọn p."
    },
    {
      id: 8,
      word: 'light',
      templateIpa: '/_aɪt/',
      meaning: 'ánh sáng / đèn',
      choiceA: 'r',
      choiceB: 'l',
      correctChoice: 'B',
      fullIpa: '/laɪt/',
      explanation: "Từ 'light' đọc là /laɪt/, âm còn thiếu là /l/ (đầu lưỡi chạm lợi trên), nên chọn l."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'bed', ipa: '/bed/', vowelSound: '/b/', meaning: 'cái giường' },
        { letter: 'B', word: 'pan', ipa: '/pæn/', vowelSound: '/p/', meaning: 'cái chảo' },
        { letter: 'C', word: 'bag', ipa: '/bæɡ/', vowelSound: '/b/', meaning: 'cái túi' },
        { letter: 'D', word: 'box', ipa: '/bɒks/', vowelSound: '/b/', meaning: 'cái hộp' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'pan' có âm đầu /p/. Còn bed, bag, box đều có âm đầu /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 2,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'three', ipa: '/θriː/', vowelSound: '/θ/', meaning: 'số ba' },
        { letter: 'B', word: 'brother', ipa: '/ˈbrʌðə/', vowelSound: '/ð/', meaning: 'anh / em trai' },
        { letter: 'C', word: 'birthday', ipa: '/ˈbɜːθdeɪ/', vowelSound: '/θ/', meaning: 'sinh nhật' },
        { letter: 'D', word: 'bath', ipa: '/bɑːθ/', vowelSound: '/θ/', meaning: 'bồn tắm' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'brother' có âm /ð/. Còn three, birthday, bath đều có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm trong từ',
      words: [
        { letter: 'A', word: 'brother', ipa: '/ˈbrʌðə/', vowelSound: '/ð/', meaning: 'anh / em trai' },
        { letter: 'B', word: 'father', ipa: '/ˈfɑːðə/', vowelSound: '/ð/', meaning: 'bố' },
        { letter: 'C', word: 'mother', ipa: '/ˈmʌðə/', vowelSound: '/ð/', meaning: 'mẹ' },
        { letter: 'D', word: 'birthday', ipa: '/ˈbɜːθdeɪ/', vowelSound: '/θ/', meaning: 'sinh nhật' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'birthday' có âm /θ/. Còn brother, father, mother đều có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'lamp', ipa: '/læmp/', vowelSound: '/l/', meaning: 'cái đèn' },
        { letter: 'B', word: 'radio', ipa: '/ˈreɪdiəʊ/', vowelSound: '/r/', meaning: 'đài radio' },
        { letter: 'C', word: 'roof', ipa: '/ruːf/', vowelSound: '/r/', meaning: 'mái nhà' },
        { letter: 'D', word: 'room', ipa: '/ruːm/', vowelSound: '/r/', meaning: 'căn phòng' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'lamp' có âm đầu /l/. Còn radio, roof, room đều có âm đầu /r/ (lưỡi cong nhẹ, không chạm vòm miệng)."
    },
    {
      id: 5,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'lid', ipa: '/lɪd/', vowelSound: '/l/', meaning: 'cái nắp' },
        { letter: 'B', word: 'light', ipa: '/laɪt/', vowelSound: '/l/', meaning: 'ánh sáng / đèn' },
        { letter: 'C', word: 'lamp', ipa: '/læmp/', vowelSound: '/l/', meaning: 'cái đèn' },
        { letter: 'D', word: 'room', ipa: '/ruːm/', vowelSound: '/r/', meaning: 'căn phòng' }
      ],
      correctChoice: 'D',
      explanation: "Đáp án đúng là D: 'room' có âm đầu /r/. Còn lid, light, lamp đều có âm đầu /l/ (đầu lưỡi chạm lợi trên)."
    },
    {
      id: 6,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'bed', ipa: '/bed/', vowelSound: '/b/', meaning: 'cái giường' },
        { letter: 'B', word: 'pillow', ipa: '/ˈpɪləʊ/', vowelSound: '/p/', meaning: 'cái gối' },
        { letter: 'C', word: 'plate', ipa: '/pleɪt/', vowelSound: '/p/', meaning: 'cái đĩa' },
        { letter: 'D', word: 'pan', ipa: '/pæn/', vowelSound: '/p/', meaning: 'cái chảo' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'bed' có âm đầu /b/. Còn pillow, plate, pan đều có âm đầu /p/ (hai môi bật hơi, cổ không rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm đầu',
      spokenWord: 'pan',
      wordMeaning: 'cái chảo',
      fullIpa: '/pæn/',
      targetSymbol: '/p/',
      choiceA: '/r/',
      choiceB: '/p/',
      choiceC: '/b/',
      correctChoice: 'B',
      explanation: "Từ 'pan' phát âm là /pæn/, âm đầu là /p/ (hai môi bật hơi, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'room',
      wordMeaning: 'căn phòng',
      fullIpa: '/ruːm/',
      targetSymbol: '/r/',
      choiceA: '/l/',
      choiceB: '/b/',
      choiceC: '/r/',
      correctChoice: 'C',
      explanation: "Từ 'room' phát âm là /ruːm/, âm đầu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng)."
    },
    {
      id: 3,
      position: 'âm trong từ',
      spokenWord: 'brother',
      wordMeaning: 'anh / em trai',
      fullIpa: '/ˈbrʌðə/',
      targetSymbol: '/ð/',
      choiceA: '/ð/',
      choiceB: '/l/',
      choiceC: '/θ/',
      correctChoice: 'A',
      explanation: "Từ 'brother' phát âm là /ˈbrʌðə/, có âm /ð/ (lưỡi đặt giữa hai hàm răng như /θ/ nhưng cổ rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      spokenWord: 'roof',
      wordMeaning: 'mái nhà',
      fullIpa: '/ruːf/',
      targetSymbol: '/r/',
      choiceA: '/r/',
      choiceB: '/l/',
      choiceC: '/b/',
      correctChoice: 'A',
      explanation: "Từ 'roof' phát âm là /ruːf/, âm đầu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng)."
    },
    {
      id: 5,
      position: 'âm trong từ',
      spokenWord: 'bath',
      wordMeaning: 'bồn tắm',
      fullIpa: '/bɑːθ/',
      targetSymbol: '/θ/',
      choiceA: '/l/',
      choiceB: '/ð/',
      choiceC: '/θ/',
      correctChoice: 'C',
      explanation: "Từ 'bath' phát âm là /bɑːθ/, có âm /θ/ (lưỡi đặt giữa hai hàm răng, thổi hơi, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm đầu',
      spokenWord: 'bag',
      wordMeaning: 'cái túi',
      fullIpa: '/bæɡ/',
      targetSymbol: '/b/',
      choiceA: '/l/',
      choiceB: '/p/',
      choiceC: '/b/',
      correctChoice: 'C',
      explanation: "Từ 'bag' phát âm là /bæɡ/, âm đầu là /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 7,
      position: 'âm đầu',
      spokenWord: 'bed',
      wordMeaning: 'cái giường',
      fullIpa: '/bed/',
      targetSymbol: '/b/',
      choiceA: '/p/',
      choiceB: '/b/',
      choiceC: '/r/',
      correctChoice: 'B',
      explanation: "Từ 'bed' phát âm là /bed/, âm đầu là /b/ (hai môi bật hơi, cổ rung)."
    },
    {
      id: 8,
      position: 'âm đầu',
      spokenWord: 'plate',
      wordMeaning: 'cái đĩa',
      fullIpa: '/pleɪt/',
      targetSymbol: '/p/',
      choiceA: '/r/',
      choiceB: '/p/',
      choiceC: '/b/',
      correctChoice: 'B',
      explanation: "Từ 'plate' phát âm là /pleɪt/, âm đầu là /p/ (hai môi bật hơi, cổ không rung)."
    }
  ]
};
