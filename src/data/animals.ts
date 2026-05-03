import { Animal } from '../types';

export const animals: Animal[] = [
  // Gangwon
  {
    id: 'goat',
    name: '산양',
    species: '포유류',
    region: ['gangwon'],
    habitat: '험한 바위산, 절벽',
    features: '험준한 지형에서도 잘 움직이는 굽을 가짐',
    intro: '안녕! 나는 깎아지른 듯한 바위산의 주인, 산양이야.',
    description: '강원도의 험준한 산악 지형은 내가 살기에 아주 완벽한 곳이지.',
    environmentalMessage: '우리의 서식지가 파괴되지 않게 산을 아껴줘!',
    status: 'endangered',
    image: 'https://images.unsplash.com/photo-1547407139-3c921a66005c?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'bear',
    name: '반달가슴곰',
    species: '포유류',
    region: ['gangwon'],
    habitat: '깊은 산림',
    features: '가슴에 선명한 V자 모양의 흰색 털',
    intro: '반가워! 가슴에 반달을 품고 사는 곰이야.',
    description: '강원도의 깊은 숲속에서 도토리를 먹으며 평화롭게 살고 있어.',
    environmentalMessage: '숲이 깊고 울창할수록 우리 곰 가족은 더 행복해져.',
    status: 'endangered',
    image: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?auto=format&fit=crop&q=80&w=400'
  },
  // Jeolla
  {
    id: 'otter',
    name: '수달',
    species: '포유류',
    region: ['jeolla'],
    habitat: '깨끗한 하천, 습지',
    features: '물고기를 잡기에 최적화된 유선형 몸매',
    intro: '안녕! 나는 깨끗한 물에서 사는 귀요미 수달이야.',
    description: '이 지역은 물이 맑고 물고기가 많아서 내가 살기 정말 좋아!',
    environmentalMessage: '하천이 더러워지면 내가 살 곳이 사라져버려...',
    status: 'vulnerable',
    image: 'https://images.unsplash.com/photo-1591905368403-9d414dd03977?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'jindo',
    name: '진돗개',
    species: '포유류 (천연기념물)',
    region: ['jeolla'],
    habitat: '마을, 민가',
    features: '충성심이 강하고 영리한 한국의 대표 개',
    intro: '멍멍! 나는 한 번 맺은 인연은 절대 잊지 않는 진돗개야.',
    description: '전라도 진도에서 온 나의 충성심은 이곳 사람들의 의리를 닮았지.',
    environmentalMessage: '토종 동물들을 사랑하고 아껴주는 마음을 잊지 마!',
    status: 'stable',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=400'
  },
  // Gyeongsang
  {
    id: 'cat',
    name: '삵',
    species: '포유류',
    region: ['gyeongsang'],
    habitat: '낮은 산림, 하천 근처',
    features: '이마에 흰 점무늬와 날렵한 사냥 기술',
    intro: '깜짝 놀랐지? 나는 숲속의 작은 맹수, 삵이야.',
    description: '경남의 울창한 숲은 사냥하기에 더없이 좋은 곳이야.',
    environmentalMessage: '생태계의 균형을 위해 나 같은 상위 포식자도 꼭 필요해.',
    status: 'endangered',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'donggyeong',
    name: '동경개',
    species: '포유류 (천연기념물)',
    region: ['gyeongsang'],
    habitat: '마을 (경주)',
    features: '꼬리가 아주 짧거나 없는 것이 특징',
    intro: '안녕! 나는 신라 시대부터 경주를 지켜온 동경개야.',
    description: '나의 짧은 꼬리는 예부터 상서로운 상징이었단다.',
    environmentalMessage: '역사와 함께해온 우리 토종견들의 가치를 기억해줘.',
    status: 'vulnerable',
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=400'
  },
  // Chungcheong
  {
    id: 'frog',
    name: '무당개구리',
    species: '양서류',
    region: ['chungcheong'],
    habitat: '산속 연못, 계곡',
    features: '배 부분의 화려하고 붉은 무늬',
    intro: '안녕! 나는 화려한 옷을 즐겨 입는 무당개구리야.',
    description: '충청도의 맑은 물가에서 폴짝폴짝 뛰어놀며 살고 있어.',
    environmentalMessage: '습지가 사라지면 우리 개구리들의 노랫소리도 들을 수 없어.',
    status: 'stable',
    image: 'https://images.unsplash.com/photo-1559174895-3ca100344f6f?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'lizard',
    name: '표범장지뱀',
    species: '파충류',
    region: ['chungcheong'],
    habitat: '강가 모래벌판',
    features: '몸에 표범처럼 멋진 점무늬',
    intro: '반가워! 나는 모래 위를 빠르게 달리는 표범장지뱀이야.',
    description: '충청도 강변의 모래사장은 내가 일광욕하기 가장 좋아하는 곳이야.',
    environmentalMessage: '강변의 모래가 파헤쳐지지 않게 지켜줘!',
    status: 'endangered',
    image: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?auto=format&fit=crop&q=80&w=400'
  },
  // Jeju
  {
    id: 'jejudog',
    name: '제주개',
    species: '포유류',
    region: ['jeju'],
    habitat: '제주도 전역',
    features: '제주 환경에 적응된 다부진 체격과 강인함',
    intro: '혼저옵서예! 나는 푸른 바다의 섬 제주를 지키는 제주개야.',
    description: '나는 바람과 돌이 많은 이 섬에서 수천 년을 살아왔어.',
    environmentalMessage: '섬의 고유한 생태계를 깨뜨리지 말아줘!',
    status: 'vulnerable',
    image: 'https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'pitta',
    name: '팔색조',
    species: '조류',
    region: ['jeju'],
    habitat: '상록수림',
    features: '여덟 가지 화려한 깃털 색깔',
    intro: '안녕하세요! 숲속의 무지개라고 불리는 팔색조입니다.',
    description: '제주의 울창한 숲은 제가 여름을 보내기에 가장 아름다운 곳이죠.',
    environmentalMessage: '아름다운 새들이 계속 찾아올 수 있도록 숲을 보호해주세요.',
    status: 'endangered',
    image: 'https://images.unsplash.com/photo-1610664921890-eb8582ca33ed?auto=format&fit=crop&q=80&w=400'
  },
  // Random National
  {
    id: 'waterdeer',
    name: '고라니',
    species: '포유류',
    region: ['national'],
    habitat: '저지대 산골짜기, 들판',
    features: '뿔 대신 있는 긴 송곳니 (수컷)',
    intro: '깜짝이야! 나는 어디선가 갑자기 튀어나오는 고라니이야.',
    description: '대한민국 어디서든 나를 만날 수 있을 거야. 조심해서 다녀!',
    environmentalMessage: '우리가 길로 나가지 않아도 되게 서식지를 연결해줘.',
    status: 'stable',
    image: 'https://images.unsplash.com/photo-1605092676920-8ac5ae40c2c8?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'boar',
    name: '멧돼지',
    species: '포유류',
    region: ['national', 'gyeongnam'],
    habitat: '산악 지역',
    features: '단단한 엄니와 저돌적인 성격',
    intro: '부르릉! 나는 산속의 거침없는 대장, 멧돼지다!',
    description: '인간과 가까운 곳에서도 살지만, 먼저 화나게 하지는 마!',
    environmentalMessage: '서로의 영역을 존중하며 평화롭게 살고 싶어.',
    status: 'stable',
    image: 'https://images.unsplash.com/photo-1564349683136-77e08bef1ed1?auto=format&fit=crop&q=80&w=400'
  }
];
