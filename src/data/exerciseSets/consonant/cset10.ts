import { PracticeExamSet } from '../types';

// Bộ đề phụ âm 10 (sinh tự động từ tài liệu 'Bộ đề phụ âm 15 bộ').
export const CONSONANT_SET_10: PracticeExamSet = {
  id: 310,
  title: 'Bộ Đề Phụ Âm 10: Thị trấn & Địa điểm',
  subtitle: 'Phụ âm /l/ /r/ /s/ /ʃ/ (đầu) · /k/ /t/ /d/ (cuối)',
  badge: 'Phụ âm',
  topic: 'Town & Places',
  icon: '🏙️',
  description: 'Luyện phụ âm /l/ /r/ /s/ /ʃ/ (đầu) · /k/ /t/ /d/ (cuối) qua chủ đề thị trấn & địa điểm. Phiên âm giọng Anh, theo bộ đề Word số 10.',
  exercise1: [
    {
      id: 1,
      wordA: 'lead',
      ipaA: '/liːd/',
      meaningA: 'dẫn đầu',
      wordB: 'read',
      ipaB: '/riːd/',
      meaningB: 'đọc',
      targetAudioWord: 'lead',
      correctChoice: 'A',
      explanation: "Cô đọc 'lead' /liːd/ có âm đầu /l/. Còn 'read' /riːd/ có âm đầu /r/."
    },
    {
      id: 2,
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
      id: 3,
      wordA: 'save',
      ipaA: '/seɪv/',
      meaningA: 'cứu / tiết kiệm',
      wordB: 'shave',
      ipaB: '/ʃeɪv/',
      meaningB: 'cạo râu',
      targetAudioWord: 'save',
      correctChoice: 'A',
      explanation: "Cô đọc 'save' /seɪv/ có âm đầu /s/. Còn 'shave' /ʃeɪv/ có âm đầu /ʃ/."
    },
    {
      id: 4,
      wordA: 'sea',
      ipaA: '/siː/',
      meaningA: 'biển',
      wordB: 'she',
      ipaB: '/ʃiː/',
      meaningB: 'cô ấy',
      targetAudioWord: 'she',
      correctChoice: 'B',
      explanation: "Cô đọc 'she' /ʃiː/ có âm đầu /ʃ/. Còn 'sea' /siː/ có âm đầu /s/."
    },
    {
      id: 5,
      wordA: 'cape',
      ipaA: '/keɪp/',
      meaningA: 'áo choàng',
      wordB: 'tape',
      ipaB: '/teɪp/',
      meaningB: 'băng dính',
      targetAudioWord: 'tape',
      correctChoice: 'B',
      explanation: "Cô đọc 'tape' /teɪp/ có âm đầu /t/. Còn 'cape' /keɪp/ có âm đầu /k/."
    },
    {
      id: 6,
      wordA: 'bat',
      ipaA: '/bæt/',
      meaningA: 'con dơi / cây gậy',
      wordB: 'back',
      ipaB: '/bæk/',
      meaningB: 'phía sau / lưng',
      targetAudioWord: 'bat',
      correctChoice: 'A',
      explanation: "Cô đọc 'bat' /bæt/ có âm cuối /t/. Còn 'back' /bæk/ có âm cuối /k/."
    },
    {
      id: 7,
      wordA: 'seat',
      ipaA: '/siːt/',
      meaningA: 'chỗ ngồi',
      wordB: 'seed',
      ipaB: '/siːd/',
      meaningB: 'hạt giống',
      targetAudioWord: 'seat',
      correctChoice: 'A',
      explanation: "Cô đọc 'seat' /siːt/ có âm cuối /t/. Còn 'seed' /siːd/ có âm cuối /d/."
    },
    {
      id: 8,
      wordA: 'dime',
      ipaA: '/daɪm/',
      meaningA: 'đồng 10 xu',
      wordB: 'time',
      ipaB: '/taɪm/',
      meaningB: 'thời gian',
      targetAudioWord: 'dime',
      correctChoice: 'A',
      explanation: "Cô đọc 'dime' /daɪm/ có âm đầu /d/. Còn 'time' /taɪm/ có âm đầu /t/."
    }
  ],
  exercise2Words: [
    { id: 'A', word: 'playground', ipa: '/ˈpleɪɡraʊnd/', meaning: 'sân chơi', symbol: '/d/ (cuối)' },
    { id: 'B', word: 'airport', ipa: '/ˈeəpɔːt/', meaning: 'sân bay', symbol: '/t/ (cuối)' },
    { id: 'C', word: 'park', ipa: '/pɑːk/', meaning: 'công viên', symbol: '/k/ (cuối)' },
    { id: 'D', word: 'library', ipa: '/ˈlaɪbrəri/', meaning: 'thư viện', symbol: '/l/ (đầu)' },
    { id: 'E', word: 'sign', ipa: '/saɪn/', meaning: 'biển báo', symbol: '/s/ (đầu)' },
    { id: 'F', word: 'river', ipa: '/ˈrɪvə/', meaning: 'dòng sông', symbol: '/r/ (đầu)' },
    { id: 'G', word: 'shop', ipa: '/ʃɒp/', meaning: 'cửa hàng', symbol: '/ʃ/ (đầu)' }
  ],
  exercise2Symbols: [
    { symbol: '/l/ (đầu)', targetWordId: 'D', word: 'library', explanation: "Âm /l/ là âm đầu của từ 'library' /ˈlaɪbrəri/: đầu lưỡi chạm lợi trên." },
    { symbol: '/r/ (đầu)', targetWordId: 'F', word: 'river', explanation: "Âm /r/ là âm đầu của từ 'river' /ˈrɪvə/: lưỡi cong nhẹ, không chạm vòm miệng." },
    { symbol: '/s/ (đầu)', targetWordId: 'E', word: 'sign', explanation: "Âm /s/ là âm đầu của từ 'sign' /saɪn/: hơi đi qua kẽ răng, cổ không rung." },
    { symbol: '/ʃ/ (đầu)', targetWordId: 'G', word: 'shop', explanation: 'Âm /ʃ/ là âm đầu của từ \'shop\' /ʃɒp/: môi chu nhẹ, hơi ra như "sh".' },
    { symbol: '/k/ (cuối)', targetWordId: 'C', word: 'park', explanation: "Âm /k/ là âm cuối của từ 'park' /pɑːk/: cuống lưỡi chạm vòm mềm rồi bật, cổ không rung." },
    { symbol: '/t/ (cuối)', targetWordId: 'B', word: 'airport', explanation: "Âm /t/ là âm cuối của từ 'airport' /ˈeəpɔːt/: đầu lưỡi chạm lợi trên rồi bật, cổ không rung." },
    { symbol: '/d/ (cuối)', targetWordId: 'A', word: 'playground', explanation: "Âm /d/ là âm cuối của từ 'playground' /ˈpleɪɡraʊnd/: đầu lưỡi chạm lợi trên rồi bật, cổ rung." }
  ],
  exercise3a: {
    id: '3a',
    title: 'Bài 3a: Xếp từ vào 4 ngôi nhà /l/, /r/, /s/, /ʃ/ (âm đầu)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm đầu). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'street', ipa: '/striːt/', targetSymbol: '/s/', meaning: 'đường phố' },
      { word: 'lift', ipa: '/lɪft/', targetSymbol: '/l/', meaning: 'thang máy / nâng lên' },
      { word: 'lake', ipa: '/leɪk/', targetSymbol: '/l/', meaning: 'hồ nước' },
      { word: 'sign', ipa: '/saɪn/', targetSymbol: '/s/', meaning: 'biển báo' },
      { word: 'supermarket', ipa: '/ˈsuːpəmɑːkɪt/', targetSymbol: '/s/', meaning: 'siêu thị' },
      { word: 'shop', ipa: '/ʃɒp/', targetSymbol: '/ʃ/', meaning: 'cửa hàng' },
      { word: 'river', ipa: '/ˈrɪvə/', targetSymbol: '/r/', meaning: 'dòng sông' },
      { word: 'shed', ipa: '/ʃed/', targetSymbol: '/ʃ/', meaning: 'nhà kho nhỏ' },
      { word: 'restaurant', ipa: '/ˈrestrɒnt/', targetSymbol: '/r/', meaning: 'nhà hàng' },
      { word: 'shore', ipa: '/ʃɔː/', targetSymbol: '/ʃ/', meaning: 'bờ biển' },
      { word: 'library', ipa: '/ˈlaɪbrəri/', targetSymbol: '/l/', meaning: 'thư viện' },
      { word: 'road', ipa: '/rəʊd/', targetSymbol: '/r/', meaning: 'con đường' }
    ],
    houses: [
      { symbol: '/l/', soundName: 'âm đầu', words: ['library', 'lake', 'lift'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/r/', soundName: 'âm đầu', words: ['road', 'restaurant', 'river'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/s/', soundName: 'âm đầu', words: ['street', 'supermarket', 'sign'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' },
      { symbol: '/ʃ/', soundName: 'âm đầu', words: ['shop', 'shed', 'shore'], color: 'text-rose-700', borderColor: 'border-rose-300', bgLight: 'bg-rose-50' }
    ]
  },
  exercise3b: {
    id: '3b',
    title: 'Bài 3b: Xếp từ vào 3 ngôi nhà /k/, /t/, /d/ (âm cuối)',
    instruction: 'Mỗi ngôi nhà là một phụ âm (âm cuối). Bé đọc từng từ, nghe âm, rồi xếp từ vào đúng nhà (mỗi nhà đúng 3 từ).',
    allWords: [
      { word: 'block', ipa: '/blɒk/', targetSymbol: '/k/', meaning: 'khối gỗ' },
      { word: 'airport', ipa: '/ˈeəpɔːt/', targetSymbol: '/t/', meaning: 'sân bay' },
      { word: 'park', ipa: '/pɑːk/', targetSymbol: '/k/', meaning: 'công viên' },
      { word: 'pond', ipa: '/pɒnd/', targetSymbol: '/d/', meaning: 'cái ao' },
      { word: 'post', ipa: '/pəʊst/', targetSymbol: '/t/', meaning: 'bưu điện / bưu phẩm' },
      { word: 'playground', ipa: '/ˈpleɪɡraʊnd/', targetSymbol: '/d/', meaning: 'sân chơi' },
      { word: 'market', ipa: '/ˈmɑːkɪt/', targetSymbol: '/t/', meaning: 'cái chợ' },
      { word: 'bank', ipa: '/bæŋk/', targetSymbol: '/k/', meaning: 'ngân hàng' },
      { word: 'yard', ipa: '/jɑːd/', targetSymbol: '/d/', meaning: 'sân' }
    ],
    houses: [
      { symbol: '/k/', soundName: 'âm cuối', words: ['park', 'bank', 'block'], color: 'text-emerald-700', borderColor: 'border-emerald-300', bgLight: 'bg-emerald-50' },
      { symbol: '/t/', soundName: 'âm cuối', words: ['airport', 'post', 'market'], color: 'text-sky-700', borderColor: 'border-sky-300', bgLight: 'bg-sky-50' },
      { symbol: '/d/', soundName: 'âm cuối', words: ['playground', 'pond', 'yard'], color: 'text-amber-700', borderColor: 'border-amber-300', bgLight: 'bg-amber-50' }
    ]
  },
  exercise4: [
    {
      id: 1,
      word: 'road',
      templateIpa: '/_əʊd/',
      meaning: 'con đường',
      choiceA: 'r',
      choiceB: 'l',
      correctChoice: 'A',
      fullIpa: '/rəʊd/',
      explanation: "Từ 'road' đọc là /rəʊd/, âm còn thiếu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng), nên chọn r."
    },
    {
      id: 2,
      word: 'lake',
      templateIpa: '/_eɪk/',
      meaning: 'hồ nước',
      choiceA: 'r',
      choiceB: 'l',
      correctChoice: 'B',
      fullIpa: '/leɪk/',
      explanation: "Từ 'lake' đọc là /leɪk/, âm còn thiếu là /l/ (đầu lưỡi chạm lợi trên), nên chọn l."
    },
    {
      id: 3,
      word: 'river',
      templateIpa: '/ˈ_ɪvə/',
      meaning: 'dòng sông',
      choiceA: 'r',
      choiceB: 'l',
      correctChoice: 'A',
      fullIpa: '/ˈrɪvə/',
      explanation: "Từ 'river' đọc là /ˈrɪvə/, âm còn thiếu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng), nên chọn r."
    },
    {
      id: 4,
      word: 'airport',
      templateIpa: '/ˈeəpɔː_/',
      meaning: 'sân bay',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'B',
      fullIpa: '/ˈeəpɔːt/',
      explanation: "Từ 'airport' đọc là /ˈeəpɔːt/, âm còn thiếu là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung), nên chọn t."
    },
    {
      id: 5,
      word: 'shed',
      templateIpa: '/_ed/',
      meaning: 'nhà kho nhỏ',
      choiceA: 's',
      choiceB: 'ʃ',
      correctChoice: 'B',
      fullIpa: '/ʃed/',
      explanation: 'Từ \'shed\' đọc là /ʃed/, âm còn thiếu là /ʃ/ (môi chu nhẹ, hơi ra như "sh"), nên chọn ʃ.'
    },
    {
      id: 6,
      word: 'sign',
      templateIpa: '/_aɪn/',
      meaning: 'biển báo',
      choiceA: 's',
      choiceB: 'ʃ',
      correctChoice: 'A',
      fullIpa: '/saɪn/',
      explanation: "Từ 'sign' đọc là /saɪn/, âm còn thiếu là /s/ (hơi đi qua kẽ răng, cổ không rung), nên chọn s."
    },
    {
      id: 7,
      word: 'yard',
      templateIpa: '/jɑː_/',
      meaning: 'sân',
      choiceA: 'd',
      choiceB: 't',
      correctChoice: 'A',
      fullIpa: '/jɑːd/',
      explanation: "Từ 'yard' đọc là /jɑːd/, âm còn thiếu là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung), nên chọn d."
    },
    {
      id: 8,
      word: 'block',
      templateIpa: '/blɒ_/',
      meaning: 'khối gỗ',
      choiceA: 't',
      choiceB: 'k',
      correctChoice: 'B',
      fullIpa: '/blɒk/',
      explanation: "Từ 'block' đọc là /blɒk/, âm còn thiếu là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung), nên chọn k."
    }
  ],
  exercise5: [
    {
      id: 1,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'bank', ipa: '/bæŋk/', vowelSound: '/k/', meaning: 'ngân hàng' },
        { letter: 'B', word: 'airport', ipa: '/ˈeəpɔːt/', vowelSound: '/t/', meaning: 'sân bay' },
        { letter: 'C', word: 'block', ipa: '/blɒk/', vowelSound: '/k/', meaning: 'khối gỗ' },
        { letter: 'D', word: 'park', ipa: '/pɑːk/', vowelSound: '/k/', meaning: 'công viên' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'airport' có âm cuối /t/. Còn bank, block, park đều có âm cuối /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 2,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'street', ipa: '/striːt/', vowelSound: '/s/', meaning: 'đường phố' },
        { letter: 'B', word: 'sign', ipa: '/saɪn/', vowelSound: '/s/', meaning: 'biển báo' },
        { letter: 'C', word: 'shore', ipa: '/ʃɔː/', vowelSound: '/ʃ/', meaning: 'bờ biển' },
        { letter: 'D', word: 'supermarket', ipa: '/ˈsuːpəmɑːkɪt/', vowelSound: '/s/', meaning: 'siêu thị' }
      ],
      correctChoice: 'C',
      explanation: "Đáp án đúng là C: 'shore' có âm đầu /ʃ/. Còn street, sign, supermarket đều có âm đầu /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 3,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'airport', ipa: '/ˈeəpɔːt/', vowelSound: '/t/', meaning: 'sân bay' },
        { letter: 'B', word: 'pond', ipa: '/pɒnd/', vowelSound: '/d/', meaning: 'cái ao' },
        { letter: 'C', word: 'yard', ipa: '/jɑːd/', vowelSound: '/d/', meaning: 'sân' },
        { letter: 'D', word: 'playground', ipa: '/ˈpleɪɡraʊnd/', vowelSound: '/d/', meaning: 'sân chơi' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'airport' có âm cuối /t/. Còn pond, yard, playground đều có âm cuối /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 4,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'road', ipa: '/rəʊd/', vowelSound: '/r/', meaning: 'con đường' },
        { letter: 'B', word: 'lift', ipa: '/lɪft/', vowelSound: '/l/', meaning: 'thang máy / nâng lên' },
        { letter: 'C', word: 'lake', ipa: '/leɪk/', vowelSound: '/l/', meaning: 'hồ nước' },
        { letter: 'D', word: 'library', ipa: '/ˈlaɪbrəri/', vowelSound: '/l/', meaning: 'thư viện' }
      ],
      correctChoice: 'A',
      explanation: "Đáp án đúng là A: 'road' có âm đầu /r/. Còn lift, lake, library đều có âm đầu /l/ (đầu lưỡi chạm lợi trên)."
    },
    {
      id: 5,
      position: 'âm đầu',
      words: [
        { letter: 'A', word: 'shed', ipa: '/ʃed/', vowelSound: '/ʃ/', meaning: 'nhà kho nhỏ' },
        { letter: 'B', word: 'street', ipa: '/striːt/', vowelSound: '/s/', meaning: 'đường phố' },
        { letter: 'C', word: 'shop', ipa: '/ʃɒp/', vowelSound: '/ʃ/', meaning: 'cửa hàng' },
        { letter: 'D', word: 'shore', ipa: '/ʃɔː/', vowelSound: '/ʃ/', meaning: 'bờ biển' }
      ],
      correctChoice: 'B',
      explanation: 'Đáp án đúng là B: \'street\' có âm đầu /s/. Còn shed, shop, shore đều có âm đầu /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 6,
      position: 'âm cuối',
      words: [
        { letter: 'A', word: 'post', ipa: '/pəʊst/', vowelSound: '/t/', meaning: 'bưu điện / bưu phẩm' },
        { letter: 'B', word: 'yard', ipa: '/jɑːd/', vowelSound: '/d/', meaning: 'sân' },
        { letter: 'C', word: 'airport', ipa: '/ˈeəpɔːt/', vowelSound: '/t/', meaning: 'sân bay' },
        { letter: 'D', word: 'market', ipa: '/ˈmɑːkɪt/', vowelSound: '/t/', meaning: 'cái chợ' }
      ],
      correctChoice: 'B',
      explanation: "Đáp án đúng là B: 'yard' có âm cuối /d/. Còn post, airport, market đều có âm cuối /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    }
  ],
  exercise6: [
    {
      id: 1,
      position: 'âm đầu',
      spokenWord: 'restaurant',
      wordMeaning: 'nhà hàng',
      fullIpa: '/ˈrestrɒnt/',
      targetSymbol: '/r/',
      choiceA: '/l/',
      choiceB: '/r/',
      choiceC: '/k/',
      correctChoice: 'B',
      explanation: "Từ 'restaurant' phát âm là /ˈrestrɒnt/, âm đầu là /r/ (lưỡi cong nhẹ, không chạm vòm miệng)."
    },
    {
      id: 2,
      position: 'âm đầu',
      spokenWord: 'library',
      wordMeaning: 'thư viện',
      fullIpa: '/ˈlaɪbrəri/',
      targetSymbol: '/l/',
      choiceA: '/l/',
      choiceB: '/r/',
      choiceC: '/ʃ/',
      correctChoice: 'A',
      explanation: "Từ 'library' phát âm là /ˈlaɪbrəri/, âm đầu là /l/ (đầu lưỡi chạm lợi trên)."
    },
    {
      id: 3,
      position: 'âm đầu',
      spokenWord: 'street',
      wordMeaning: 'đường phố',
      fullIpa: '/striːt/',
      targetSymbol: '/s/',
      choiceA: '/ʃ/',
      choiceB: '/r/',
      choiceC: '/s/',
      correctChoice: 'C',
      explanation: "Từ 'street' phát âm là /striːt/, âm đầu là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 4,
      position: 'âm cuối',
      spokenWord: 'pond',
      wordMeaning: 'cái ao',
      fullIpa: '/pɒnd/',
      targetSymbol: '/d/',
      choiceA: '/t/',
      choiceB: '/d/',
      choiceC: '/k/',
      correctChoice: 'B',
      explanation: "Từ 'pond' phát âm là /pɒnd/, âm cuối là /d/ (đầu lưỡi chạm lợi trên rồi bật, cổ rung)."
    },
    {
      id: 5,
      position: 'âm đầu',
      spokenWord: 'supermarket',
      wordMeaning: 'siêu thị',
      fullIpa: '/ˈsuːpəmɑːkɪt/',
      targetSymbol: '/s/',
      choiceA: '/ʃ/',
      choiceB: '/s/',
      choiceC: '/t/',
      correctChoice: 'B',
      explanation: "Từ 'supermarket' phát âm là /ˈsuːpəmɑːkɪt/, âm đầu là /s/ (hơi đi qua kẽ răng, cổ không rung)."
    },
    {
      id: 6,
      position: 'âm cuối',
      spokenWord: 'park',
      wordMeaning: 'công viên',
      fullIpa: '/pɑːk/',
      targetSymbol: '/k/',
      choiceA: '/l/',
      choiceB: '/t/',
      choiceC: '/k/',
      correctChoice: 'C',
      explanation: "Từ 'park' phát âm là /pɑːk/, âm cuối là /k/ (cuống lưỡi chạm vòm mềm rồi bật, cổ không rung)."
    },
    {
      id: 7,
      position: 'âm đầu',
      spokenWord: 'shore',
      wordMeaning: 'bờ biển',
      fullIpa: '/ʃɔː/',
      targetSymbol: '/ʃ/',
      choiceA: '/r/',
      choiceB: '/s/',
      choiceC: '/ʃ/',
      correctChoice: 'C',
      explanation: 'Từ \'shore\' phát âm là /ʃɔː/, âm đầu là /ʃ/ (môi chu nhẹ, hơi ra như "sh").'
    },
    {
      id: 8,
      position: 'âm cuối',
      spokenWord: 'post',
      wordMeaning: 'bưu điện / bưu phẩm',
      fullIpa: '/pəʊst/',
      targetSymbol: '/t/',
      choiceA: '/d/',
      choiceB: '/l/',
      choiceC: '/t/',
      correctChoice: 'C',
      explanation: "Từ 'post' phát âm là /pəʊst/, âm cuối là /t/ (đầu lưỡi chạm lợi trên rồi bật, cổ không rung)."
    }
  ]
};
