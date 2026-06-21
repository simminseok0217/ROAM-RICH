// 대한민국 5대 도시 여행 데이터베이스 및 예산 연산 엔진

const TRAVEL_DATABASE = {
  destinations: {
    seoul: {
      name: "서울",
      styles: {
        luxury: {
          styleName: "호캉스·쉼표형",
          hotel: { name: "시그니엘 서울", costPerNight: 850000, desc: "롯데월드타워 초고층 객실, 초특급 시티뷰와 세련된 프라이빗 서비스" },
          days: [
            {
              day: 1,
              theme: "하늘 위에서의 첫 번째 휴식",
              activities: [
                { name: "살롱 드 시그니엘 라운지", cost: 0, desc: "전망 좋은 라운지에서 커피와 쿠키, 저녁 샴페인 무료 이용" },
                { name: "시그니엘 실내 수영장 & 사우나", cost: 0, desc: "초고층 뷰를 감상할 수 있는 수영장 및 사우나 이용" }
              ],
              dining: [
                { name: "STAY (시그니엘 서울 81F)", mealType: "디너", costPerPerson: 250000, desc: "야경을 곁들인 최고급 프렌치 파인다이닝 코스" }
              ]
            },
            {
              day: 2,
              theme: "지친 나를 깨우는 웰니스 케어",
              activities: [
                { name: "설화수 스파 도산", cost: 350000, desc: "도산공원 플래그십 스토어의 시그니처 100분 한방 바디 테라피" },
                { name: "하우스 오브 디올 청담 쇼핑", cost: 0, desc: "청담 명품거리 산책 및 감각적인 부티크 구경" }
              ],
              dining: [
                { name: "정식당 청담", mealType: "런치", costPerPerson: 180000, desc: "독창적인 미쉐린 2스타 현대 한식 다이닝" },
                { name: "카페 디올 청담", mealType: "디저트", costPerPerson: 50000, desc: "피에르 에르메의 고급 디저트와 럭셔리 티타임" },
                { name: "조선 팰리스 1914 라운지앤바", mealType: "디너", costPerPerson: 120000, desc: "화려한 야경 속 재즈 라이브 공연과 시그니처 칵테일 & 플레이트" }
              ]
            },
            {
              day: 3,
              theme: "남은 여운을 즐기는 스카이 뷰",
              activities: [
                { name: "롯데월드타워 서울스카이", cost: 29000, desc: "전망대에서 드넓은 서울의 전경을 조망하며 여행 마무리" }
              ],
              dining: [
                { name: "벽제갈비 방이본점", mealType: "런치", costPerPerson: 100000, desc: "최상급 명품 한우 생갈비와 평양냉면" }
              ]
            }
          ]
        },
        budget: {
          styleName: "가성비·알뜰신잡형",
          hotel: { name: "토요코인 서울 영등포", costPerNight: 75000, desc: "가성비 극강의 비즈니스 호텔, 깔끔하고 알찬 조식 무료 제공" },
          days: [
            {
              day: 1,
              theme: "서울의 역사 속으로 도보 여행",
              activities: [
                { name: "경복궁 & 광화문 광장", cost: 3000, desc: "조선의 법궁 산책 및 수문장 교대식 관람" },
                { name: "대한민국역사박물관 황토마루 전망대", cost: 0, desc: "경복궁이 한눈에 내려다보이는 숨겨진 무료 뷰 포인트" }
              ],
              dining: [
                { name: "통인시장 엽전도시락", mealType: "런치", costPerPerson: 10000, desc: "엽전으로 내 취향대로 골라 담는 전통시장 먹거리 체험" },
                { name: "경복궁 수제비/손칼국수", mealType: "디너", costPerPerson: 9000, desc: "따뜻하고 든든하게 즐기는 동네 노포 칼국수" }
              ]
            },
            {
              day: 2,
              theme: "감성과 지식이 공존하는 도심 숲",
              activities: [
                { name: "국립중앙박물관 & 한글박물관", cost: 0, desc: "대한민국 대표 박물관 무료 관람 및 사유의 방 사색" },
                { name: "용산가족공원 피크닉", cost: 0, desc: "용산 미군기지 옆 넓은 잔디밭 산책과 휴식" }
              ],
              dining: [
                { name: "용산 아이파크몰 푸드코트", mealType: "런치", costPerPerson: 13000, desc: "다양한 가성비 맛집들이 모여 있어 취향대로 선택 가능" },
                { name: "남대문 갈치조림 골목", mealType: "디너", costPerPerson: 12000, desc: "양은 냄비에 자작하게 졸여 나오는 중독성 강한 매콤 갈치조림" }
              ]
            },
            {
              day: 3,
              theme: "과거와 현재의 트렌드가 만나는 길",
              activities: [
                { name: "인사동 쌈지길 & 익선동 한옥마을", cost: 0, desc: "아기자기한 수공예 상점들과 예쁜 골목길 걷기" }
              ],
              dining: [
                { name: "익선동 가성비 만두 창화당", mealType: "런치", costPerPerson: 12000, desc: "바삭한 지짐만두와 새콤달콤한 쫄면 조합" }
              ]
            }
          ]
        },
        active: {
          styleName: "열정·대장정형",
          hotel: { name: "L7 명동 바이 롯데", costPerNight: 180000, desc: "명동역 바로 앞, 대중교통 접근성이 뛰어난 트렌디 4성급 호텔" },
          days: [
            {
              day: 1,
              theme: "한양도성과 성곽길 정복",
              activities: [
                { name: "낙산공원 & 이화벽화마을", cost: 0, desc: "성곽길을 따라 걸으며 서울 시내 풍경 눈에 담기" },
                { name: "N서울타워 전망대 & 케이블카", cost: 21000, desc: "남산 케이블카를 타고 올라 서울의 일몰과 야경 감상" }
              ],
              dining: [
                { name: "명동교자 본점", mealType: "런치", costPerPerson: 11000, desc: "마늘김치가 매력적인 미쉐린 빕구르망 칼국수와 만두" },
                { name: "남산 산채비빔밥/왕돈까스", mealType: "디너", costPerPerson: 14000, desc: "남산 투어 후 푸짐하게 먹는 추억의 왕돈까스" }
              ]
            },
            {
              day: 2,
              theme: "쇼핑과 문화의 숨 가쁜 도심 횡단",
              activities: [
                { name: "서울시립미술관 서소문본점", cost: 0, desc: "감각적인 현대 미술 무료 기획 전시 관람" },
                { name: "여의도 더현대 서울 쇼핑", cost: 0, desc: "트렌디한 팝업 스토어 투어 및 실내 정원 산책" },
                { name: "여의도 한강공원 이랜드크루즈", cost: 25000, desc: "유람선을 타며 한강 다리의 불빛과 서울 야경 감상" }
              ],
              dining: [
                { name: "더현대 서울 지하 맛집가", mealType: "런치", costPerPerson: 18000, desc: "전국의 유명 맛집 분점들이 모인 프리미엄 식음관" },
                { name: "한강 즉석 라면 & 치맥", mealType: "디너", costPerPerson: 20000, desc: "한강 둔치에서 돗자리를 펴고 즐기는 로컬 소울 푸드" }
              ]
            },
            {
              day: 3,
              theme: "강남 랜드마크 정복",
              activities: [
                { name: "코엑스 별마당 도서관 & 아쿠아리움", cost: 33000, desc: "화려한 도서관 포토존 구경 및 대형 아쿠아리움 투어" }
              ],
              dining: [
                { name: "코엑스 딤딤섬", mealType: "런치", costPerPerson: 25000, desc: "육즙이 팡팡 터지는 소룡포와 하가우, 광둥식 오리구이" }
              ]
            }
          ]
        },
        instagram: {
          styleName: "📸 인스타·감성샷형",
          hotel: { name: "라이즈 오토그래프 컬렉션 홍대", costPerNight: 260000, desc: "홍대 한복판, 트렌디하고 예술적인 감각이 가득한 디자인 호텔" },
          days: [
            {
              day: 1,
              theme: "성수동 감성과 팝업 스토어 투어",
              activities: [
                { name: "성수동 연무장길 골목 투어", cost: 0, desc: "브랜드 팝업 스토어 및 힙한 플래그십 스토어 사냥" },
                { name: "디올 성수 외관 인증샷", cost: 0, desc: "유럽풍의 화려한 외관 앞에서 인생샷 한 컷 남기기" }
              ],
              dining: [
                { name: "성수동 쵸이다이닝", mealType: "런치", costPerPerson: 18000, desc: "아기자기한 플레이팅의 후토마끼와 마제소바 맛집" },
                { name: "성수 옹근달/대형 베이커리 카페", mealType: "디저트", costPerPerson: 15000, desc: "시그니처 디저트와 독특한 루프탑 인테리어가 예쁜 곳" },
                { name: "성수 스케줄 성수", mealType: "디너", costPerPerson: 35000, desc: "유럽식 정원 인테리어와 화려한 조명 속 다이닝 & 와인" }
              ]
            },
            {
              day: 2,
              theme: "한남동의 감각적인 문화 산책",
              activities: [
                { name: "리움미술관 기획전", cost: 18000, desc: "한국 현대 미술의 정수와 힙한 전시 인증샷 촬영" },
                { name: "한남동 쇼룸 골목 투어", cost: 0, desc: "이미스, 마르디 메크르디 등 국내 핫 아이웨어/패션 브랜드 쇼룸 구경" }
              ],
              dining: [
                { name: "파이프그라운드 한남", mealType: "런치", costPerPerson: 22000, desc: "옥수수 피자로 유명한 힙한 지하 빈티지 피자집" },
                { name: "한남 사유(SAYOO) 카페", mealType: "디저트", costPerPerson: 12000, desc: "벽돌 빌딩을 배경으로 한 루프탑 포토존으로 유명한 카페" },
                { name: "한남 한방통닭", mealType: "디너", costPerPerson: 23000, desc: "유명 연예인들의 성지, 참나무 참숯향 가득한 한방 통닭구이" }
              ]
            },
            {
              day: 3,
              theme: "경의선 숲길과 아기자기한 연남동",
              activities: [
                { name: "연남동 네컷사진 & 소품숍 투어", cost: 8000, desc: "귀여운 편집숍들과 소품숍을 돌며 추억 인증샷 남기기" }
              ],
              dining: [
                { name: "연남 소이연남", mealType: "런치", costPerPerson: 15000, desc: "태국 현지 야시장 느낌의 찐하고 부드러운 갈비국수" }
              ]
            }
          ]
        },
        foodie: {
          styleName: "🍳 로컬·식도락형",
          hotel: { name: "글래드 마포", costPerNight: 150000, desc: "공덕역 직결, 주변에 갈매기살, 족발 골목 등 식도락 투어에 최적인 위치" },
          days: [
            {
              day: 1,
              theme: "백년가게 노포와 중독적인 매운맛",
              activities: [
                { name: "공덕 족발/전골목 산책", cost: 0, desc: "고소한 기름 냄새와 노포 감성의 골목 탐방" }
              ],
              dining: [
                { name: "을지면옥 또는 우래옥", mealType: "런치", costPerPerson: 16000, desc: "서울 평양냉면의 정수를 맛볼 수 있는 유서 깊은 맛집" },
                { name: "마포 진짜원조최대포", mealType: "디너", costPerPerson: 25000, desc: "불향 가득한 돼지갈비와 시원한 열무국수가 있는 대를 이은 노포" }
              ]
            },
            {
              day: 2,
              theme: "활기찬 전통시장과 트렌디한 야시장",
              activities: [
                { name: "동묘 구제시장 구경", cost: 0, desc: "독특한 레트로 물건들과 사람 사는 냄새 가득한 시장 구경" },
                { name: "광장시장 먹거리 도장깨기", cost: 30000, desc: "육회, 녹두빈대떡, 마약김밥을 가판대에서 실시간으로 사 먹는 투어" }
              ],
              dining: [
                { name: "신당동 우육미", mealType: "런치", costPerPerson: 35000, desc: "짚불구이 우대갈비를 고급스럽게 구워주는 핫플레이스" },
                { name: "창신동 매운족발", mealType: "디너", costPerPerson: 20000, desc: "알싸하고 화끈한 석쇠 매운 양념 족발과 주먹밥 조합" }
              ]
            },
            {
              day: 3,
              theme: "기분 좋은 서촌 골목 빵지순례",
              activities: [
                { name: "서촌 통인동 빵집 투어", cost: 20000, desc: "효자베이커리, 스코프(scoff) 등 줄 서서 먹는 디저트 털기" }
              ],
              dining: [
                { name: "부하곰탕 또는 토속촌 삼계탕", mealType: "런치", costPerPerson: 20000, desc: "진하고 걸쭉한 국물이 일품인 서울 최고의 삼계탕 노포" }
              ]
            }
          ]
        }
      }
    },
    busan: {
      name: "부산",
      styles: {
        luxury: {
          styleName: "호캉스·쉼표형",
          hotel: { name: "시그니엘 부산", costPerNight: 450000, desc: "해운대 바다를 마주한 인피니티 풀과 최고급 웰니스 사우나 서비스" },
          days: [
            {
              day: 1,
              theme: "푸른 해운대 바다와의 첫 만남",
              activities: [
                { name: "살롱 드 시그니엘 부산 라운지", cost: 0, desc: "오션뷰를 감상하며 다과와 이브닝 샴페인 무료 이용" },
                { name: "시그니엘 부산 오션뷰 야외 인피니티 풀", cost: 0, desc: "부산 앞바다와 이어지는 듯한 환상적인 온수 풀 야외 수영" }
              ],
              dining: [
                { name: "차오란 (시그니엘 부산 3F)", mealType: "디너", costPerPerson: 180000, desc: "화려한 1920년대 상하이 감성의 미쉐린 가이드 모던 광둥식 다이닝" }
              ]
            },
            {
              day: 2,
              theme: "화려한 영도 바다와 감성 스파",
              activities: [
                { name: "리트릿 시그니엘 스파 부산", cost: 250000, desc: "해운대 파도 소리를 들으며 몸의 순환을 돕는 오가닉 테라피" },
                { name: "해운대 해변열차 (캡슐)", cost: 35000, desc: "미포에서 청사포까지 스카이캡슐을 타고 바라보는 한적한 바다 풍경" }
              ],
              dining: [
                { name: "해운대 소문난암소갈비", mealType: "런치", costPerPerson: 70000, desc: "부드러운 한우 갈비와 쫄깃한 감자사리가 예술인 부산 대표 갈비집" },
                { name: "해운대 파크하얏트 다이닝룸", mealType: "디너", costPerPerson: 150000, desc: "광안대교의 화려한 조명이 한눈에 보이는 창가 석에서의 스테이크 코스" }
              ]
            },
            {
              day: 3,
              theme: "파도와 차 한 잔의 여유",
              activities: [
                { name: "해운대 동백섬 산책", cost: 0, desc: "누리마루와 해안 산책로를 걸으며 아침 바다 공기 마시기" }
              ],
              dining: [
                { name: "금수복국 해운대본점", mealType: "런치", costPerPerson: 25000, desc: "뚝배기에 보글보글 끓여 나오는 시원하고 맑은 은복국과 복튀김" }
              ]
            }
          ]
        },
        budget: {
          styleName: "가성비·알뜰신잡형",
          hotel: { name: "광안리 하운드 호텔", costPerNight: 80000, desc: "광안리 해변 도보 2분, 가성비 좋은 오션뷰 루프탑을 보유한 호텔" },
          days: [
            {
              day: 1,
              theme: "영도 흰여울문화마을과 원도심 산책",
              activities: [
                { name: "흰여울문화마을", cost: 0, desc: "바닷가 가파른 절벽 위에 알록달록 늘어선 골목길 걷기" },
                { name: "남포동 국제시장 & BIFF 광장", cost: 0, desc: "영화의 거리와 먹거리 가득한 부산의 정겨운 원도심 구경" }
              ],
              dining: [
                { name: "영도 신기산업/가성비 카페", mealType: "런치", costPerPerson: 6000, desc: "오래된 공장을 개조해 영도 앞바다와 부산대교를 조망하는 가성비 카페" },
                { name: "이재모피자 남포본점", mealType: "디너", costPerPerson: 18000, desc: "국산 임실치즈가 듬뿍 들어가 부산 현지인들이 줄 서서 먹는 피자" }
              ]
            },
            {
              day: 2,
              theme: "푸른 바다와 고즈넉한 사찰",
              activities: [
                { name: "해동용궁사", cost: 0, desc: "기암괴석 위에 파도가 부딪히는 절경을 지닌 수상 법당 사찰 무료 관람" },
                { name: "송정해수욕장 걷기", cost: 0, desc: "서퍼들의 성지인 해변을 따라 모래사장 맨발 걷기" }
              ],
              dining: [
                { name: "송정 명품물회", mealType: "런치", costPerPerson: 20000, desc: "매콤새콤하고 싱싱한 잡어회가 듬뿍 담긴 살얼음 물회" },
                { name: "민락수변공원 밀레니엄회센터", mealType: "디너", costPerPerson: 25000, desc: "회센터에서 가성비 있게 활어회를 썰어 포장해 숙소나 수변공원에서 즐기기" }
              ]
            },
            {
              day: 3,
              theme: "광안대교를 품으며 마무리",
              activities: [
                { name: "광안리 해수욕장 포토존", cost: 0, desc: "안녕, 광안리 레터링 조형물과 광안대교를 배경으로 기념사진 촬영" }
              ],
              dining: [
                { name: "수영돼지국밥", mealType: "런치", costPerPerson: 9500, desc: "맑고 개운한 국물에 부드러운 수육이 가득한 백종원 3대천왕 맛집" }
              ]
            }
          ]
        },
        active: {
          styleName: "열정·대장정형",
          hotel: { name: "아반도 호텔 부산역", costPerNight: 95000, desc: "부산역 근처로 KTX 하차 후 이동 및 관광 명소 버스 접근성 최상" },
          days: [
            {
              day: 1,
              theme: "감천마을과 서구 랜드마크 돌파",
              activities: [
                { name: "감천문화마을", cost: 0, desc: "부산의 마추픽추, 어린 왕자 포토존에서 줄 서서 인생샷 남기기" },
                { name: "송도해상케이블카 (크리스탈)", cost: 22000, desc: "바닥이 유리로 된 케이블카를 타고 바다 상공을 가르며 송도 스카이워크 걷기" }
              ],
              dining: [
                { name: "부산 보수동 책방골목 우진식당", mealType: "런치", costPerPerson: 8000, desc: "양푼이 보리밥과 바삭한 파전으로 간단하고 든든하게 한 끼" },
                { name: "자갈치시장 생선구이 정식", mealType: "디너", costPerPerson: 15000, desc: "연탄불에 노릇하게 구워 바삭하고 촉촉한 생선구이 모둠" }
              ]
            },
            {
              day: 2,
              theme: "해운대 액티비티 총망라",
              activities: [
                { name: "해운대 블루라인파크 해변열차", cost: 12000, desc: "미포-송정 해안선 전 노선을 낭만적인 열차를 타고 왕복" },
                { name: "부산 롯데월드 어드벤처", cost: 47000, desc: "오시리아 관광단지 내 스릴 넘치는 자이언트 스플래쉬 탑승" },
                { name: "더베이101 요트 투어 (야간)", cost: 30000, desc: "밤하늘을 배경으로 광안대교 앞에서 불꽃놀이와 인생 야경 샷 촬영" }
              ],
              dining: [
                { name: "해운대 해목", mealType: "런치", costPerPerson: 40000, desc: "특제 소스를 발라 숯불에 구운 나고야식 명품 장어덮밥(히츠마부시)" },
                { name: "수영 팔도시장 닭발/곱창", mealType: "디너", costPerPerson: 20000, desc: "로컬 야시장에서 불향 나는 곱창구이와 매콤한 안주로 에너지 충전" }
              ]
            },
            {
              day: 3,
              theme: "부산의 중심, 전포동 탐방",
              activities: [
                { name: "서면 전포카페거리 쇼핑", cost: 0, desc: "오래된 철물 공구 상가 골목 사이사이에 숨은 힙한 소품숍 투어" }
              ],
              dining: [
                { name: "신발원 (부산역 앞)", mealType: "런치", costPerPerson: 12000, desc: "차이나타운 최고의 만두 맛집, 육즙 가득한 군만두와 시원한 콩국" }
              ]
            }
          ]
        },
        instagram: {
          styleName: "📸 인스타·감성샷형",
          hotel: { name: "영도 라발스 호텔", costPerNight: 160000, desc: "영도 바다와 자갈치 시장, 부산대교가 통유리로 내려다보이는 파노라마 뷰 맛집 호텔" },
          days: [
            {
              day: 1,
              theme: "영도의 항구 감성과 바다 정원",
              activities: [
                { name: "흰여울해안터널 포토존", cost: 0, desc: "어두운 터널 내부에서 바다를 배경으로 실루엣 인생샷 건지기" },
                { name: "영도 피아크(P.ARK)", cost: 10000, desc: "선박을 모티브로 지어진 초대형 오션뷰 복합문화공간에서 시원한 풍경 감상" }
              ],
              dining: [
                { name: "신기숲 카페 영도", mealType: "런치", costPerPerson: 8000, desc: "나무 숲으로 둘러싸여 조용하고 차분한 자연 채광 맛집 카페" },
                { name: "영도 삼진어묵 본점 베이커리", mealType: "디저트", costPerPerson: 10000, desc: "수십 가지의 신기한 어묵 베이커리를 골라 먹는 재미" },
                { name: "영도 포장마차거리", mealType: "디너", costPerPerson: 25000, desc: "바닷가 선착장 바로 앞에 줄지어 선 포장마차에서 랍스터/해산물과 소주 한 잔" }
              ]
            },
            {
              day: 2,
              theme: "광안리 감성과 프라이빗 요트",
              activities: [
                { name: "수영강 밀락더마켓", cost: 0, desc: "광안대교를 실내 계단형 스탠드에서 바라볼 수 있는 트렌디한 야시장 복합공간" },
                { name: "요트탈래 광안리 요트투어", cost: 25000, desc: "바다 한가운데에서 광안대교를 손에 쥐듯 찍을 수 있는 선셋 럭셔리 요트 세일링" }
              ],
              dining: [
                { name: "광안리 톤쇼우", mealType: "런치", costPerPerson: 18000, desc: "핑크빛 육즙이 가득한 숯불 향 버크셔K 돈카츠 (웨이팅 극악 핫플)" },
                { name: "민락동 초필살돼지구이", mealType: "디너", costPerPerson: 22000, desc: "벌집 껍데기로 유명하여 소셜미디어를 뒤흔든 바삭 쫄깃 껍데기 전문점" }
              ]
            },
            {
              day: 3,
              theme: "해운대의 세련된 골목",
              activities: [
                { name: "해리단길 투어", cost: 0, desc: "옛 해운대 역사 뒷골목, 주택을 개조한 아기자기한 상점가 골목길 투어" }
              ],
              dining: [
                { name: "해리단길 로우앤드스윗", mealType: "런치", costPerPerson: 15000, desc: "유럽 노천카페 감성의 테라스에서 마시는 플랫화이트와 구움과자" }
              ]
            }
          ]
        },
        foodie: {
          styleName: "🍳 로컬·식도락형",
          hotel: { name: "센텀프리미어호텔", costPerNight: 110000, desc: "센텀시티 내 위치, 수영강과 벡스코 인근 맛집 탐방에 매우 용이" },
          days: [
            {
              day: 1,
              theme: "원조 부산 밀면과 깡통시장 야시장",
              activities: [
                { name: "보수동 책방골목 탐방", cost: 0, desc: "헌책방 특유의 종이 냄새를 맡으며 골목길 거닐기" }
              ],
              dining: [
                { name: "초량 초량밀면", mealType: "런치", costPerPerson: 8500, desc: "살얼음이 동동 뜬 한방 육수 물밀면과 크고 꽉 찬 왕만두" },
                { name: "부평깡통시장 야시장 먹거리", mealType: "디너", costPerPerson: 25000, desc: "이가네 3대천왕 떡볶이, 납작만두, 비빔당면, 씨앗호떡 쓸어 담기" }
              ]
            },
            {
              day: 2,
              theme: "자갈치 회 투어와 수영동 노포 곱창",
              activities: [
                { name: "송도 구름산책로 걸어보기", cost: 0, desc: "유리 바닥 아래로 몰아치는 성난 파도를 보며 소화시키기" }
              ],
              dining: [
                { name: "자갈치시장 백화양곱창", mealType: "런치", costPerPerson: 35000, desc: "연탄불 석쇠에 구워 먹는 50년 전통의 부산 양곱창 원조 성지" },
                { name: "남포동 18번완당집", mealType: "디저트", costPerPerson: 9000, desc: "얇은 만두피가 구름처럼 스르륵 넘어가는 부산식 완당" },
                { name: "연산동 시골통돼지볶음", mealType: "디너", costPerPerson: 12000, desc: "김치찌개와는 또 다른, 솥에 자작하게 볶아 밥에 비벼 먹는 김치제육볶음" }
              ]
            },
            {
              day: 3,
              theme: "부산 아침의 시원한 해장국",
              activities: [
                { name: "민락 민락항 방파제 산책", cost: 0, desc: "빨간 등대를 배경으로 부산항의 잔잔한 아침 바다 느끼기" }
              ],
              dining: [
                { name: "해운대 속씨원한대구탕", mealType: "런치", costPerPerson: 13000, desc: "크고 뽀얀 대구 살과 속을 확 풀어주는 투명하고 칼칼한 대구탕 육수" }
              ]
            }
          ]
        }
      }
    },
    jeju: {
      name: "제주도",
      styles: {
        luxury: {
          styleName: "호캉스·쉼표형",
          hotel: { name: "파르나스 호텔 제주", costPerNight: 500000, desc: "중문 단지 위치, 국내 최장 110m 바다 밀착 인피니티 풀을 자랑하는 럭셔리 호텔" },
          days: [
            {
              day: 1,
              theme: "남쪽 제주의 따뜻한 에메랄드빛 바다",
              activities: [
                { name: "파르나스 에스추어리 야외 온수풀", cost: 0, desc: "바다와 맞닿아 있는 듯한 초대형 야외 온수 풀에서 인생 오션뷰 수영" }
              ],
              dining: [
                { name: "콘페티 (파르나스 제주)", mealType: "디너", costPerPerson: 140000, desc: "랍스터, 프라임 우대갈비, 신선한 제주 해산물이 가득한 럭셔리 뷔페" }
              ]
            },
            {
              day: 2,
              theme: "오설록 다도 체험과 숲속 웰니스",
              activities: [
                { name: "오설록 티스톤 프리미엄 다도 클래스", cost: 35000, desc: "차 숲을 바라보며 깊이 있는 명상과 함께 다도를 배우는 향긋한 시간" },
                { name: "더 클리프 중문 라운지", cost: 20000, desc: "이국적인 발리풍 인테리어 야외 베드에서 파도와 디제잉 음악 감상" }
              ],
              dining: [
                { name: "중문 숙성도", mealType: "런치", costPerPerson: 45000, desc: "교차 숙성법으로 육즙을 가두어 구워주는 제주 최고의 흑돼지 전문점" },
                { name: "신라호텔 제주 바당", mealType: "디너", costPerPerson: 160000, desc: "제주 신라호텔 로비 라운지 라이브 연주 속 시그니처 멜론빙수 또는 다이닝" }
              ]
            },
            {
              day: 3,
              theme: "억새길과 푸른 숲의 위로",
              activities: [
                { name: "사려니숲길 데크 산책", cost: 0, desc: "쭉쭉 뻗은 삼나무 숲속에서 맑은 공기와 피톤치드를 한껏 마시기" }
              ],
              dining: [
                { name: "춘심이네 본점", mealType: "런치", costPerPerson: 50000, desc: "상다리가 부러지도록 나오는 초대형 통갈치구이와 낚시 갈치조림 전문점" }
              ]
            }
          ]
        },
        budget: {
          styleName: "가성비·알뜰신잡형",
          hotel: { name: "플레이스 캠프 제주", costPerNight: 65000, desc: "성산일출봉 근처, 홀로 여행객 및 가성비 여행자를 위한 힙한 디자인 호텔" },
          days: [
            {
              day: 1,
              theme: "성산의 웅장한 아침과 광치기 해변",
              activities: [
                { name: "성산일출봉 정상 정복", cost: 5000, desc: "세계자연유산 성산일출봉에 올라 탁 트인 성산 바다 감상" },
                { name: "광치기해변 해안선 걷기", cost: 0, desc: "초록색 이끼가 낀 독특한 지형과 성산일출봉 뷰 감상" }
              ],
              dining: [
                { name: "성산 가시식당", mealType: "런치", costPerPerson: 10000, desc: "제주 현지인 노포, 구수한 돼지 육수의 몸국과 두루치기 정식" },
                { name: "성산 맛나식당", mealType: "디너", costPerPerson: 14000, desc: "줄 서서 먹는 달콤 짭조름한 가성비 최고의 갈치/고등어 섞어조림" }
              ]
            },
            {
              day: 2,
              theme: "우도 당일치기 가성비 자전거 여행",
              activities: [
                { name: "성산포항 우도 도선 선박", cost: 10500, desc: "도선을 타고 우도로 향하는 기분 좋은 바닷바람 탑승" },
                { name: "우도 전기자전거 대여", cost: 15000, desc: "시원한 바람을 가르며 우도 해안도로 한 바퀴 돌기" }
              ],
              dining: [
                { name: "우도 하하호호 버거", mealType: "런치", costPerPerson: 15000, desc: "두툼한 수제 패티와 우도 마늘/땅콩 소스가 어우러진 수제버거" },
                { name: "동문시장 야시장 먹거리", mealType: "디너", costPerPerson: 20000, desc: "제주 시내 복귀 후 랍스터 마요, 전복김밥, 흑돼지 말이 꼬치 탐방" }
              ]
            },
            {
              day: 3,
              theme: "제주 원도심 역사 걷기",
              activities: [
                { name: "관덕정 & 목관아", cost: 1500, desc: "제주의 옛 행정 중심지 한옥을 거닐며 전통미 감상" }
              ],
              dining: [
                { name: "자매국수 본점", mealType: "런치", costPerPerson: 10000, desc: "진한 고기 육수에 쫄깃한 치자 중면과 큼직한 돔베고기 고명" }
              ]
            }
          ]
        },
        active: {
          styleName: "열정·대장정형",
          hotel: { name: "벨룸 리조트 서귀포", costPerNight: 220000, desc: "서귀포 중산간 위치, 넓고 안락하여 한라산 등반 후 휴식에 제격" },
          days: [
            {
              day: 1,
              theme: "서귀포 오름과 웅장한 폭포 정복",
              activities: [
                { name: "군산오름 전망대 하이킹", cost: 0, desc: "서귀포 남쪽 바다와 산방산이 한눈에 파노라마처럼 펼쳐지는 오름" },
                { name: "천지연폭포 & 새연교", cost: 2000, desc: "밤하늘에 부서지는 폭포 물줄기와 아름다운 돛대 모양의 다리 걷기" }
              ],
              dining: [
                { name: "올레시장 우정회센타", mealType: "런치", costPerPerson: 25000, desc: "싱싱한 갈치회, 고등어회, 딱새우회를 실속 모둠으로 즐기기" },
                { name: "서귀포 쌍둥이횟집", mealType: "디너", costPerPerson: 45000, desc: "다양한 곁들임찬(스끼다시)과 신선한 자연산 모둠회 코스" }
              ]
            },
            {
              day: 2,
              theme: "민족의 영산 한라산 성판악 정복",
              activities: [
                { name: "한라산 국립공원 (백록담 코스)", cost: 0, desc: "성판악 대피소를 거쳐 백록담 정상 등반 왕복 8~9시간의 열정 도전" }
              ],
              dining: [
                { name: "한라산 김밥 & 컵라면", mealType: "런치", costPerPerson: 8000, desc: "등반 중 진달래밭 대피소에서 먹는 인생 최고의 사발면과 꼬마김밥" },
                { name: "돈사돈 본점", mealType: "디너", costPerPerson: 35000, desc: "장시간 한라산 등반 피로를 싹 날려주는 멜젓 콕 찍어 먹는 흑돼지 근고기구이" }
              ]
            },
            {
              day: 3,
              theme: "액티브한 쇠소깍 카약 체험",
              activities: [
                { name: "쇠소깍 전통 조각배 카약", cost: 10000, desc: "맑고 푸른 민물과 바닷물이 만나는 기암괴석 계곡 사이에서 노 저어 타기" }
              ],
              dining: [
                { name: "서귀포 네거리식당", mealType: "런치", costPerPerson: 20000, desc: "칼칼하고 뽀얀 생갈치국과 통통하고 매콤한 갈치조림" }
              ]
            }
          ]
        },
        instagram: {
          styleName: "📸 인스타·감성샷형",
          hotel: { name: "어라운드폴리 제주", costPerNight: 280000, desc: "중산간의 이국적인 에어스트림 및 독채 펜션, 캠핑 감성이 살아있는 핫플 감성 숙소" },
          days: [
            {
              day: 1,
              theme: "애월 한담해안산책로와 감성 카페",
              activities: [
                { name: "애월 카페거리 소품숍 투어", cost: 0, desc: "랜디스도넛 포토존 앞에서 도넛 모형을 쥐고 시그니처 샷 찍기" },
                { name: "새별오름 나홀로나무", cost: 0, desc: "드넓은 초원 한가운데 홀로 서 있는 나무를 배경으로 동화 같은 사진 연출" }
              ],
              dining: [
                { name: "애월 피즈버거", mealType: "런치", costPerPerson: 16000, desc: "미국 하이틴 감성의 네온사인 아래에서 갓 구운 수제 패티 버거와 쉐이크" },
                { name: "애월 몽상드애월", mealType: "디저트", costPerPerson: 10000, desc: "거울 벽면을 통해 애월 바다의 황홀한 노을이 반사되어 보이는 감성 카페" },
                { name: "제주 우진해장국", mealType: "디너", costPerPerson: 11000, desc: "걸쭉하고 고소해 중독성 있는 고사리육개장 (웨이팅 필수 핫플레이스)" }
              ]
            },
            {
              day: 2,
              theme: "안돌오름 비밀의 숲과 동쪽 구좌 투어",
              activities: [
                { name: "구좌 비밀의숲", cost: 3000, desc: "편백나무 사이사이로 쏟아지는 아침 이슬 햇살 햇살 숲속 포토존" },
                { name: "구좌 평대리 해안로 드라이브", cost: 0, desc: "에메랄드빛 해변길을 따라 창문 열고 오션 브리즈 감상" }
              ],
              dining: [
                { name: "평대리 평대성게국수", mealType: "런치", costPerPerson: 15000, desc: "성게가 한 움큼 올라가 시원하고 고소한 국수와 바삭한 군소전" },
                { name: "구좌 카페 레이어드 제주", mealType: "디저트", costPerPerson: 12000, desc: "동화 속 영국의 예쁜 정원 베이커리 숍을 그대로 옮겨놓은 듯한 스콘 맛집" },
                { name: "세화 명진전복", mealType: "디너", costPerPerson: 25000, desc: "지글지글 돌솥에 전복 내장 밥을 비벼 누룽지까지 긁어먹는 전복돌솥밥 맛집" }
              ]
            },
            {
              day: 3,
              theme: "서귀포 무지개 해안도로",
              activities: [
                { name: "도두동 무지개 해안도로", cost: 0, desc: "알록달록 무지개색 돌 방파제 위에 서서 제주 바다를 등지고 걷는 뒷모습 컷" }
              ],
              dining: [
                { name: "카페 노티드 제주 애월", mealType: "런치", costPerPerson: 12000, desc: "제주 야자수 정원 속에서 귀여운 슈가 베어와 먹는 촉촉한 도넛 클래스" }
              ]
            }
          ]
        },
        foodie: {
          styleName: "🍳 로컬·식도락형",
          hotel: { name: "신라스테이 플러스 이호테우", costPerNight: 160000, desc: "제주 시내 및 이호테우 해변과 가까워 노포 해장국집 탐방에 유리한 신축 호텔" },
          days: [
            {
              day: 1,
              theme: "공항 주변 찐 로컬 해장국과 서문시장",
              activities: [
                { name: "이호테우 등대 산책", cost: 0, desc: "목마 모양의 빨갛고 하얀 두 등대 앞에서 바닷바람 맞기" }
              ],
              dining: [
                { name: "은희네해장국 본점", mealType: "런치", costPerPerson: 11000, desc: "다진 양념과 당면, 소고기가 듬뿍 들어간 칼칼하고 묵직한 제주식 해장국" },
                { name: "늘봄흑돼지", mealType: "디너", costPerPerson: 30000, desc: "멜젓을 숯불에 끓여 찍어 먹는 쫀득쫀득한 제주 흑돼지 오겹살" }
              ]
            },
            {
              day: 2,
              theme: "동쪽 구좌의 참맛과 함덕 바다 미식",
              activities: [
                { name: "함덕 서우봉 둘레길 산책", cost: 0, desc: "유채꽃과 야자수가 어우러진 해안 산책길을 걸으며 소화 촉진" }
              ],
              dining: [
                { name: "구좌 웅스키친", mealType: "런치", costPerPerson: 18000, desc: "구좌읍 당근으로 만든 당근 소스와 육즙 가득한 한우 함박스테이크" },
                { name: "함덕 델문도 카페", mealType: "디저트", costPerPerson: 12000, desc: "에메랄드 바다 위에 떠 있는 듯한 해변 테라스에서 맛보는 단팥빵과 커피" },
                { name: "세화리 연미정", mealType: "디너", costPerPerson: 22000, desc: "로컬들이 해장하러 찾는 개운하고 담백한 전복 가마솥 밥과 고등어구이" }
              ]
            },
            {
              day: 3,
              theme: "부드러운 고기국수와 돔베고기",
              activities: [
                { name: "제주 동문시장 쇼핑", cost: 10000, desc: "오메기떡과 황금향, 제주 전복 소시지 등 선물용 간식 구매" }
              ],
              dining: [
                { name: "올래국수", mealType: "런치", costPerPerson: 10000, desc: "오직 고기국수 단일 메뉴로 승부하는 두툼하고 담백한 고기 국수의 끝판왕" }
              ]
            }
          ]
        }
      }
    },
    gangneung: {
      name: "강릉",
      styles: {
        luxury: {
          styleName: "호캉스·쉼표형",
          hotel: { name: "씨마크 호텔 (SEAMARQ)", costPerNight: 600000, desc: "세계적인 건축가 리처드 마이어가 설계한 경포대 동해 밀착 5성급 럭셔리 호텔" },
          days: [
            {
              day: 1,
              theme: "오션뷰의 압도적인 아침과 힐링 인피니티 풀",
              activities: [
                { name: "씨마크 인피니티 풀", cost: 0, desc: "동해 바다 수평선과 연결된 따뜻한 야외 온수 풀에서의 온전한 쉼" }
              ],
              dining: [
                { name: "씨마크 더 레스토랑 디너", mealType: "디너", costPerPerson: 120000, desc: "강원도 동해의 신선한 로컬 수산물과 계절 재료를 녹여낸 프리미엄 파인 다이닝" }
              ]
            },
            {
              day: 2,
              theme: "고즈넉한 선교장과 온천 힐링 테라피",
              activities: [
                { name: "씨마크 써멀 스파 & 사우나", cost: 0, desc: "천연 온천수 목욕과 솔숲 향 가득한 야외 노천탕 힐링" },
                { name: "강릉 선교장", cost: 5000, desc: "300년 전통 사대부 한옥 가옥 골목과 소나무 숲길 걷기" }
              ],
              dining: [
                { name: "초당 고분희할머니 순두부", mealType: "런치", costPerPerson: 15000, desc: "몽글몽글 뽀얀 오리지널 초당 순두부 백반과 고소한 메밀전" },
                { name: "경포 영진피쉬맨 대게코스", mealType: "디너", costPerPerson: 100000, desc: "개별 프라이빗 룸에서 대게 코스와 참돔 활어회를 정갈하게 제공하는 맛집" }
              ]
            },
            {
              day: 3,
              theme: "솔바람과 은은한 티타임",
              activities: [
                { name: "경포 가시연습지", cost: 0, desc: "잔잔한 경포호수와 연꽃, 억새풀 사이를 거닐며 사색하기" }
              ],
              dining: [
                { name: "안목해변 엘빈 카페", mealType: "런치", costPerPerson: 15000, desc: "오션뷰 루프탑에서 동해 바다를 바라보며 달콤한 시그니처 딸기 타르트 조각" }
              ]
            }
          ]
        },
        budget: {
          styleName: "가성비·알뜰신잡형",
          hotel: { name: "강릉 세인트존스 호텔", costPerNight: 90000, desc: "경포 해변 바로 앞, 가성비 패키지 프로모션이 훌륭한 대형 리조트형 호텔" },
          days: [
            {
              day: 1,
              theme: "중앙시장 먹거리 투어와 해안로 걷기",
              activities: [
                { name: "강릉 중앙시장", cost: 0, desc: "닭강정, 수제 어묵 고로케, 삼겹살 말이 등 시장 구석구석 구경" },
                { name: "송정 해변 솔숲길", cost: 0, desc: "바닷바람을 막아주는 울창한 소나무 숲길 무료 걷기" }
              ],
              dining: [
                { name: "중앙시장 광덕식당", mealType: "런치", costPerPerson: 9000, desc: "70년 전통 시장 노포, 뽀얗고 끈적하게 잘 우러난 뜨끈한 머리고기 국밥" },
                { name: "강릉 배니닭강정", mealType: "디너", costPerPerson: 11000, desc: "시장에서 한 상자 포장해 숙소에서 시원한 캔맥주와 파티 즐기기" }
              ]
            },
            {
              day: 2,
              theme: "허균·허난설헌 유적지와 바다 열차 구경",
              activities: [
                { name: "허균 허난설헌 기념공원", cost: 0, desc: "아름드리 소나무 군락지 산책과 최초의 한글소설 저자 생가 터 관람" },
                { name: "정동진역", cost: 0, desc: "기차가 멈춰 서는 세계에서 바다와 가장 가까운 플랫폼 구경" }
              ],
              dining: [
                { name: "정동진 등명맛집", mealType: "런치", costPerPerson: 15000, desc: "얼큰하고 진한 해물뚝배기와 섭(자연산 홍합)국" },
                { name: "강릉 이모네생선찜", mealType: "디너", costPerPerson: 22000, desc: "가오리살이 푸짐하고 보들보들 부드러운 매콤 짭짤 생선 모둠 찜" }
              ]
            },
            {
              day: 3,
              theme: "은은한 에스프레소 향",
              activities: [
                { name: "안목 커피거리", cost: 0, desc: "바다 위에 떠 있는 노란 커피잔 모양 조형물과 해변 기념촬영" }
              ],
              dining: [
                { name: "초당 동화가든", mealType: "런치", costPerPerson: 13000, desc: "식신로드 소개, 칼칼하고 불향 가득한 짬뽕 국물에 몽글한 순두부를 말아먹는 짬뽕순두부" }
              ]
            }
          ]
        },
        active: {
          styleName: "열정·대장정형",
          hotel: { name: "스카이베이 호텔 경포", costPerNight: 120000, desc: "경포호와 동해바다 사이에 웅장하게 서 있는 랜드마크 4성급 호텔" },
          days: [
            {
              day: 1,
              theme: "경포 바다 액티비티 돌파",
              activities: [
                { name: "경포해변 사륜바이크 대여", cost: 20000, desc: "시원한 바닷바람을 뚫고 오토바이를 운전하며 스트레스 타파" },
                { name: "강릉 하슬라아트월드", cost: 17000, desc: "자연 지형을 활용해 예술 조형물을 쌓아 올린 감성 사진 성지 미술관" }
              ],
              dining: [
                { name: "경포 초당 토박이할머니순두부", mealType: "런치", costPerPerson: 11000, desc: "두부 전골과 모두부로 든든히 먹고 단백질 급속 충전" },
                { name: "주문진 수산시장", mealType: "디너", costPerPerson: 35000, desc: "파도가 출렁이는 주문진 항구 포장마차나 활어 센터에서 즐기는 가성비 횟집" }
              ]
            },
            {
              day: 2,
              theme: "대관령 양떼목장 등반과 정동진 레일바이크",
              activities: [
                { name: "대관령 삼양 라운드힐", cost: 12000, desc: "풍력발전기가 돌아가는 푸른 초원에 올라 양 떼 건초 주기 체험" },
                { name: "정동진 레일바이크", cost: 15000, desc: "철길을 굴러가며 정동진 바로 옆 파도를 스릴 있게 밟는 4인용 자전거" }
              ],
              dining: [
                { name: "대관령 횡계 칼국수", mealType: "런치", costPerPerson: 10000, desc: "추운 바람을 이겨내 줄 진하고 구수한 황태 장칼국수" },
                { name: "강릉 엄지네포장마차 꼬막밥", mealType: "디너", costPerPerson: 20000, desc: "고소한 참기름과 매콤한 고추가 들어간 원조 꼬막무침비빔밥과 육사시미" }
              ]
            },
            {
              day: 3,
              theme: "강릉 바다 향 커피 마스터",
              activities: [
                { name: "안목해안도로 짚라인", cost: 20000, desc: "바다 위 와이어에 대롱대롱 매달려 시원하게 날아오르는 바다 상공 비행" }
              ],
              dining: [
                { name: "오죽헌 소나무막국수", mealType: "런치", costPerPerson: 10000, desc: "살얼음 동동 메밀 막국수와 쫄깃하고 담백한 수육 한 접시" }
              ]
            }
          ]
        },
        instagram: {
          styleName: "📸 인스타·감성샷형",
          hotel: { name: "강릉 비비앤율 독채", costPerNight: 350000, desc: "주택을 개조한 자쿠지 감성 숙소, 실내 따뜻한 스파와 원목 인테리어 포토존" },
          days: [
            {
              day: 1,
              theme: "주문진 방사제 인생샷과 힙플레이스",
              activities: [
                { name: "주문진 영진해변 도깨비촬영지", cost: 0, desc: "파도가 치는 방사제 끝에 서서 빨간 목도리와 메밀꽃을 든 연출 샷 찍기" },
                { name: "주문진 BTS버스정류장", cost: 0, desc: "방탄소년단 앨범 자켓 촬영지로 유명한 바닷가 버스쉘터 기념촬영" }
              ],
              dining: [
                { name: "주문진 청시행 수제버거", mealType: "런치", costPerPerson: 16000, desc: "청춘 시작 행진, 서퍼들의 힙한 모래사장 인테리어 속 통새우 버거" },
                { name: "사천 해변 곳;", mealType: "디저트", costPerPerson: 12000, desc: "하늘로 뻗어 있는 천국의 계단 포토존으로 유명한 대형 오션뷰 카페" },
                { name: "강릉 엄지네포장마차 본점", mealType: "디너", costPerPerson: 18000, desc: "소셜 미디어를 장악한 동그랗게 펼쳐진 영롱한 꼬막무침비빔밥 비주얼 맛집" }
              ]
            },
            {
              day: 2,
              theme: "초당두부의 트렌디한 변신과 아르떼뮤지엄",
              activities: [
                { name: "강릉 아르떼뮤지엄", cost: 17000, desc: "몰입형 미디어아트를 배경으로 화려한 빛 속에서 환상적인 실루엣 인증샷" },
                { name: "강릉 경포호 자전거", cost: 5000, desc: "클래식한 바구니 자전거를 빌려 호수 공원 한 바퀴 인생 샷 남기기" }
              ],
              dining: [
                { name: "초당 퓨전 다이닝 초당애", mealType: "런치", costPerPerson: 18000, desc: "깔끔하고 세련된 인테리어에서 즐기는 짬뽕갈비탕과 크림 두부 파스타" },
                { name: "초당 순두부젤라또 본점", mealType: "디저트", costPerPerson: 6000, desc: "이탈리아 젤라또 기계에 초당두부를 넣어 고소하고 달콤 쫀득한 시그니처 젤라또" },
                { name: "안목 힙한 타코 펍", mealType: "디너", costPerPerson: 22000, desc: "네온 조명 가득한 펍 스타일 식당에서 즐기는 멕시칸 타코와 맥주" }
              ]
            },
            {
              day: 3,
              theme: "커피 거장과의 조우",
              activities: [
                { name: "강릉 오죽헌", cost: 3000, desc: "까마귀 대나무 숲길 사이로 새어 나오는 동양적인 햇살 인증샷" }
              ],
              dining: [
                { name: "보헤미안 박이추 커피공장", mealType: "런치", costPerPerson: 15000, desc: "대한민국 1세대 바리스타 박이추 장인의 드립 커피와 갓 구운 토스트" }
              ]
            }
          ]
        },
        foodie: {
          styleName: "🍳 로컬·식도락형",
          hotel: { name: "홍씨호텔 강릉", costPerNight: 85000, desc: "강릉 교동 짬뽕거리 근처 위치, 침구가 깔끔하고 아침 가벼운 샌드위치 조식 가성비 우수" },
          days: [
            {
              day: 1,
              theme: "원조 강릉 장칼국수와 짬뽕의 강렬함",
              activities: [
                { name: "강릉 중앙시장 닭강정", cost: 0, desc: "고소한 닭 튀기는 가마솥 구경과 어묵 튀김 시식" }
              ],
              dining: [
                { name: "벌집 장칼국수", mealType: "런치", costPerPerson: 9000, desc: "고추장을 베이스로 걸쭉하고 칼칼하게 끓여낸 강릉 로컬 대표 장칼국수" },
                { name: "교동반점 본점", mealType: "디너", costPerPerson: 10000, desc: "홍합살과 고기 고명이 듬뿍 올라간 매우 찐하고 자극적인 마성의 짬뽕국물" }
              ]
            },
            {
              day: 2,
              theme: "강릉 바다의 싱싱함과 명물 감자 옹심이",
              activities: [
                { name: "주문진 수산시장", cost: 0, desc: "갓 잡아 올린 펄떡이는 물고기들과 아침 경매 활기 넘치는 소리 감상" }
              ],
              dining: [
                { name: "강릉 감자옹심이 감나무집", mealType: "런치", costPerPerson: 10000, desc: "강원도 토종 감자를 강판에 갈아 새알처럼 빚은 쫀득 쫄깃한 식감의 옹심이국" },
                { name: "강릉 툇마루 커피", mealType: "디저트", costPerPerson: 7000, desc: "차가운 우유에 흑임자 크림, 에스프레소가 섞여 젓지 않고 마시는 웨이팅 극악의 시그니처 커피" },
                { name: "주문진 실비생선구이", mealType: "디너", costPerPerson: 20000, desc: "기름기가 쫙 빠져 담백하고 속이 꽉 찬 꽁치, 임연수어, 열갱이 생선구이" }
              ]
            },
            {
              day: 3,
              theme: "오리지널 초당 순두부 아침 식사",
              activities: [
                { name: "초당 순두부마을", cost: 10000, desc: "두부 짤 때 나오는 연한 콩비지 한 봉지씩 공짜로 얻어오기" }
              ],
              dining: [
                { name: "원조초당순두부", mealType: "런치", costPerPerson: 12000, desc: "간수로 제주 바닷물을 활용한 4대째 전통을 이어오는 고소한 순두부 정식" }
              ]
            }
          ]
        }
      }
    },
    gyeongju: {
      name: "경주",
      styles: {
        luxury: {
          styleName: "호캉스·쉼표형",
          hotel: { name: "라한셀렉트 경주", costPerNight: 280000, desc: "보문관광단지 호수 앞에 위치하여 잔잔한 레이크 뷰와 프리미엄 실내외 수영장 시설을 갖춘 호텔" },
          days: [
            {
              day: 1,
              theme: "아름다운 보문호수의 물결과 온전한 휴식",
              activities: [
                { name: "라한셀렉트 경주 북카페", cost: 0, desc: "경주 보문호수가 보이는 조용한 북카페에서 나만을 위한 독서 타임" },
                { name: "라한셀렉트 야외 수영장", cost: 0, desc: "보문호 솔숲 바람을 맞으며 온수 온수 풀에서 수영하기" }
              ],
              dining: [
                { name: "더플레이트 뷔페", mealType: "디너", costPerPerson: 85000, desc: "호수를 바라보는 탁 트인 통유리창 속에서 즐기는 시그니처 호텔 디너 뷔페" }
              ]
            },
            {
              day: 2,
              theme: "경주의 역사 힐링 클래스와 궁궐 야경",
              activities: [
                { name: "국립경주박물관", cost: 0, desc: "신라 금관의 광채와 부처님의 은은한 미소를 조용히 해설과 함께 관람" },
                { name: "동궁과 월지 야경", cost: 3000, desc: "야경이 호수에 완벽히 투영되는 신라 별궁터 안압지 산책" }
              ],
              dining: [
                { name: "경주 요석궁 1779", mealType: "런치", costPerPerson: 69000, desc: "경주 최부자집 반가 요리의 전통을 이어온 고품격 한정식 코스" },
                { name: "경주 다솔 카페", mealType: "디저트", costPerPerson: 15000, desc: "천년 세월 한옥 마당 툇마루에서 즐기는 프리미엄 솔잎차와 전통 약과" },
                { name: "경주 함양집 본점", mealType: "디너", costPerPerson: 25000, desc: "90년 전통, 시원하고 달콤 고소한 시그니처 한우물회와 석쇠불고기" }
              ]
            },
            {
              day: 3,
              theme: "오래된 고궁의 고요함",
              activities: [
                { name: "불국사 & 석굴암", cost: 10000, desc: "아침 일찍 한적한 불국사 청운교 백운교 계단을 걸으며 통일신라 건축 미학 감상" }
              ],
              dining: [
                { name: "경주 보문 맷돌순두부", mealType: "런치", costPerPerson: 14000, desc: "맷돌로 갈아 단단하고 구수한 해물 순두부찌개와 꽁치구이 정식" }
              ]
            }
          ]
        },
        budget: {
          styleName: "가성비·알뜰신잡형",
          hotel: { name: "경주 지지 투어리스트 호텔", costPerNight: 70000, desc: "경주 시내 고속버스터미널 도보 2분, 황리단길까지 도보 이동이 가능한 사통팔달 가성비 호텔" },
          days: [
            {
              day: 1,
              theme: "경주 황리단길과 대릉원 도보 투어",
              activities: [
                { name: "대릉원 & 천마총", cost: 3000, desc: "거대한 고분들 사이를 걸어보고 천마총 내부의 신라 유물 모형 관람" },
                { name: "첨성대 & 계림 숲", cost: 0, desc: "동양 최고의 천문대 첨성대와 김알지 신화가 깃든 울창한 계림 숲 무료 도보 여행" }
              ],
              dining: [
                { name: "경주원조콩국", mealType: "런치", costPerPerson: 8000, desc: "따뜻하고 고소한 콩국에 찹쌀도넛 고명을 적셔 먹는 경주 명물 가성비 아침/점심 식사" },
                { name: "황리단길 황남만두", mealType: "디너", costPerPerson: 11000, desc: "얇고 쫄깃한 피의 찐만두와 얼큰한 쫄면 조합" }
              ]
            },
            {
              day: 2,
              theme: "분황사 청보리밭과 월정교 야경",
              activities: [
                { name: "분황사 & 황룡사지 터", cost: 2000, desc: "신라시대 여왕의 원찰 분황사 관람 및 드넓은 역사 터 걷기" },
                { name: "월정교 야경", cost: 0, desc: "화려하게 불을 밝힌 신라의 아름다운 목조 다리 내부 걸어서 통과하기" }
              ],
              dining: [
                { name: "경주 명동쫄면", mealType: "런치", costPerPerson: 9000, desc: "백종원 3대천왕 맛집, 국물이 푸짐하고 쑥갓 향이 향긋한 따뜻한 온쫄면" },
                { name: "성동시장 우엉김밥", mealType: "디너", costPerPerson: 12000, desc: "시장 뷔페식 한식 밥상과 쫀득 달콤하고 짭짤한 우엉조림이 가득 올라간 명물 우엉김밥" }
              ]
            },
            {
              day: 3,
              theme: "첨성대 핑크뮬리 들판",
              activities: [
                { name: "경주 황남빵 본점", cost: 10000, desc: "경주 최고의 기념품, 팥앙금이 가득 들어간 뜨끈뜨끈한 황남빵 직접 구매" }
              ],
              dining: [
                { name: "교리김밥 탑동점", mealType: "런치", costPerPerson: 11000, desc: "지단이 터질 듯이 가득 차 고소하고 짭조름한 경주 최고 명물 계란 김밥" }
              ]
            }
          ]
        },
        active: {
          styleName: "열정·대장정형",
          hotel: { name: "코오롱 호텔 경주", costPerNight: 110000, desc: "불국사 인근 위치, 대형 사우나와 야외 골프장을 갖추어 도보 하이킹 후 꿀잠 자기 좋은 곳" },
          days: [
            {
              day: 1,
              theme: "경주 도심 역사 도장깨기",
              activities: [
                { name: "경주 대릉원 자전거 대여", cost: 8000, desc: "대릉원 후문 상가에서 자전거를 렌트해 황리단길, 계림, 첨성대 신나게 질주" },
                { name: "동궁과 월지 야간답사", cost: 3000, desc: "밤낮을 가리지 않고 꽉 차게 걷는 신라 왕궁 코스 정복" }
              ],
              dining: [
                { name: "황남밀면", mealType: "런치", costPerPerson: 10000, desc: "가오리회 고명이 올라간 매콤새콤하고 시원한 경주식 밀면" },
                { name: "경주 토함혜 갈비찜", mealType: "디너", costPerPerson: 20000, desc: "매콤한 갈비찜과 청국장, 보리밥 삼합 구성으로 에너지를 빠르게 채워주는 맛집" }
              ]
            },
            {
              day: 2,
              theme: "토함산 종주와 불국사 정복",
              activities: [
                { name: "토함산 등산", cost: 0, desc: "불국사를 기점으로 석굴암을 거쳐 토함산 정상까지 오르는 등산 루트" },
                { name: "경주월드 어드벤처", cost: 48000, desc: "90도 직하강 스릴의 최강 드라켄 및 토네이도 어트랙션 무한 탑승 도전" }
              ],
              dining: [
                { name: "불국사 뜰안에 떡갈비", mealType: "런치", costPerPerson: 18000, desc: "두툼한 소고기 수제 석쇠 떡갈비 정식과 구수한 된장찌개" },
                { name: "경주 보문한우", mealType: "디너", costPerPerson: 40000, desc: "보문관광단지 정육식당에서 합리적으로 한우 부위를 구워 즐기기" }
              ]
            },
            {
              day: 3,
              theme: "경주 엑스포 대공원 타워 정복",
              activities: [
                { name: "경주엑스포 대공원", cost: 12000, desc: "황룡사 9층 목탑을 음각화한 경주타워에 오르고 아름다운 한옥 미술관 관람" }
              ],
              dining: [
                { name: "보문 물레방아 수제비", mealType: "런치", costPerPerson: 12000, desc: "얼큰하게 끓인 민물새우 매운탕 수제비" }
              ]
            }
          ]
        },
        instagram: {
          styleName: "📸 인스타·감성샷형",
          hotel: { name: "소요 소하 스테이", costPerNight: 320000, desc: "황리단길 골목 안, 대나무 정원과 한옥 지붕 아래 현대적 노천 자쿠지를 갖춘 최고 핫플 감성 한옥스테이" },
          days: [
            {
              day: 1,
              theme: "황리단길 감성 투어와 한옥 지붕뷰 인증샷",
              activities: [
                { name: "대릉원 사진관", cost: 30000, desc: "아날로그 흑백 필름 사진으로 옛 경주의 복고 감성을 기록하기" },
                { name: "대릉원 돌담길", cost: 0, desc: "돌담길 옆 푸른 고분을 등지고 봄/가을 감성 가득한 데일리룩 연출" }
              ],
              dining: [
                { name: "황리단길 료코 RYOKO", mealType: "런치", costPerPerson: 18000, desc: "안심카츠와 동글동글 료무라이스 비주얼이 최고인 퓨전 일식 주택 맛집" },
                { name: "황리단길 올리브 Olive", mealType: "디저트", costPerPerson: 12000, desc: "새하얀 야외 포토존 벽면 앞에서 시그니처 구움과자 접시를 들고 인생 샷 촬영" },
                { name: "황리단길 온천집", mealType: "디너", costPerPerson: 25000, desc: "온천 김이 모락모락 나는 정원 조명 속 일본 교토 감성의 편백 찜 샤브샤브" }
              ]
            },
            {
              day: 2,
              theme: "월정교의 웅장함과 황룡원 포토 스팟",
              activities: [
                { name: "황룡원 도로 포토 스팟", cost: 0, desc: "현대식 도로 끝에 웅장하게 서 있는 황룡사 복원탑을 배경으로 인스타 핫 스폿 인생샷 촬영" },
                { name: "월정교 징검다리 야경", cost: 0, desc: "강을 건너는 징검다리 한가운데 서서 황금빛으로 빛나는 월정교와 그 반영을 예술적으로 포착" }
              ],
              dining: [
                { name: "황리단길 시즈닝 Seasoning", mealType: "런치", costPerPerson: 16000, desc: "한옥 마당 구석구석 햇살 가득한 곳에서 먹는 매콤 크림 쉬림프 파스타" },
                { name: "경주 미실 카페", mealType: "디저트", costPerPerson: 10000, desc: "루프탑 텐트 침대에 누워 한옥 기와지붕 라인을 바라보는 감성 카페" },
                { name: "황리단길 소바카게", mealType: "디너", costPerPerson: 15000, desc: "아기자기한 바 테이블 인테리어의 정통 마제소바 전문점" }
              ]
            },
            {
              day: 3,
              theme: "분황사 코스모스 밭",
              activities: [
                { name: "경주 교촌마을 한복 대여", cost: 15000, desc: "알록달록 아름다운 한복을 차려입고 신라 귀족이 된 듯 한옥 대문 포즈 샷 촬영" }
              ],
              dining: [
                { name: "황리단길 십원빵 본점", mealType: "런치", costPerPerson: 10000, desc: "모짜렐라 치즈가 실타래처럼 늘어나는 갓 구운 십원빵과 에이드 세트" }
              ]
            }
          ]
        },
        foodie: {
          styleName: "🍳 로컬·식도락형",
          hotel: { name: "경주 슈가 펜션", costPerNight: 90000, desc: "보문단지 초입 위치, 사장님의 친절함과 가벼운 바비큐 무한 패키지가 가성비 훌륭한 펜션" },
          days: [
            {
              day: 1,
              theme: "경주 최고의 노포 해장국과 한우 갈비살",
              activities: [
                { name: "성동시장 먹거리 골목", cost: 0, desc: "우엉조림 냄새 가득한 시장 분식 가판대 구경" }
              ],
              dining: [
                { name: "경주 팔우정 해장국", mealType: "런치", costPerPerson: 8500, desc: "해장국 거리에 남은 유서 깊은 노포. 묵과 콩나물이 들어간 독특한 신라식 묵해장국" },
                { name: "경주 영양숯불갈비", mealType: "디너", costPerPerson: 35000, desc: "50년 전통, 즉석에서 마늘 소스를 듬뿍 묻혀 석쇠에 구워 먹는 최고의 한우 갈비살 노포" }
              ]
            },
            {
              day: 2,
              theme: "경주 쌈밥 정식의 웅장함과 아침 해장",
              activities: [
                { name: "경주 교촌 한옥마을 떡매치기", cost: 10000, desc: "전통 떡매치기를 직접 참관하고 갓 묻혀낸 쫀득한 인절미 냠냠 맛보기" }
              ],
              dining: [
                { name: "경주 삼포쌈밥", mealType: "런치", costPerPerson: 18000, desc: "상다리가 부러지게 펼쳐지는 직화 제육볶음과 수십 가지 제주 유기농 쌈 정식" },
                { name: "황남빵 & 찰보리빵 본점", mealType: "디저트", costPerPerson: 15000, desc: "최영화빵, 단석가 찰보리빵 본점 등 원조 브랜드 골고루 부수기" },
                { name: "경주 아화전통국수", mealType: "디너", costPerPerson: 10000, desc: "쫄깃한 중면에 진한 멸치 육수, 아삭한 육전 고명이 올라간 가성비 최강 국수" }
              ]
            },
            {
              day: 3,
              theme: "경주 최부자집 내림음식의 맛",
              activities: [
                { name: "교촌 법주 시음", cost: 5000, desc: "경주 최씨 가문에서 빚어온 중요무형문화재 교동법주 시음" }
              ],
              dining: [
                { name: "경주 요석궁 1779 런치", mealType: "런치", costPerPerson: 69000, desc: "품격 있게 대접받는 느낌을 자아내는 경주 전통 반가 한정식 밥상" }
              ]
            }
          ]
        }
      }
    }
  },
  companions: {
    solo: { name: "혼자", roomMultiplier: 1.0, count: 1, text: "나홀로 여행객 맞춤형 1인 1실 조용하고 사색하기 좋은 힐링 모드" },
    couple: { name: "연인과 함께", roomMultiplier: 1.0, count: 2, text: "로맨틱한 감성과 예쁜 인증샷, 둘만의 아늑한 침실이 있는 데이트 모드" },
    friends: { name: "친구들과 함께", roomMultiplier: 1.0, count: 3, text: "수다 가득한 우정 여행을 위한 트윈 침실, 신나는 액티비티 모드" },
    family: { name: "부모님/가족과 함께", roomMultiplier: 2.0, count: 4, text: "편안한 침대 추가 및 이동 동선을 최소화하는 편안하고 안락한 효도 패키지 모드" }
  },
  assetTips: {
    luxury: [
      "호텔 예약 시 무료 회원가입을 통해 공식 홈페이지(Official)에서 다이렉트 예약 혜택(식음업장 할인, 룸 업그레이드 등)이 있는지 먼저 조회해보세요.",
      "식사비 가중치가 높은 파인다이닝은 신용카드 바우처 또는 L.포인트 등을 호텔 현장에서 사용하시면 지출 체감을 크게 줄일 수 있습니다.",
      "항공/호텔 특화 프리미엄 카드(예: 현대카드 아멕스 플래티넘 등)를 활용하여 스파 혹은 라운지 발렛 주차 무료 혜택을 꼼꼼히 챙기세요."
    ],
    budget: [
      "대중교통 비중이 높은 서울/부산 등은 코레일 패스 또는 지역 무제한 대중교통 카드를 사전 발권하여 이동 요금을 절약해보세요.",
      "전통시장(통인시장, 광장시장 등)이나 노포 식당 방문 시 지역사랑상품권 모바일 앱을 다운로드하여 5~10% 상시 할인 혜택을 챙기세요.",
      "무료 미술관 및 시립 전망대 등 공공 오픈 시설을 코스에 다수 배치하여 입장료 지출을 거의 0원에 가깝게 묶어두었습니다."
    ],
    active: [
      "경주월드, 부산 롯데월드 등 대형 액티비티 시설은 네이버 예약, 클룩(Klook) 사전 예매 및 제휴 신용카드 실적 할인을 통해 현장가 대비 최고 50%까지 절약할 수 있습니다.",
      "에너지 소모가 큰 일정인 만큼, 편의점 및 이동 간 군것질 지출을 방어하기 위해 통신사 멤버십 할인과 1+1 기획 상품을 적극 공략하세요."
    ],
    instagram: [
      "핫플레이스 편집숍과 소품숍 지출 시, 카카오페이/토스페이 등 모바일 결제 플랫폼의 게릴라 현장 캐시백 쿠폰이 발급되어 있는지 실시간 확인하세요.",
      "하루 2회 이상 예쁜 감성 카페를 방문하므로, 디저트 콤보 세트 할인 구성을 고려하고, 카페 특화 카드(카페 10~20% 할인)를 소지하면 쏠쏠한 혜택이 돌아옵니다."
    ],
    foodie: [
      "전통 노포와 재래시장은 카드 결제보다 계좌이체나 현금이 유리한 경우가 많아 현금을 소량 지참하되, 국세청 현금영수증 등록을 꼭 챙기세요.",
      "미식가의 맛집 대기가 긴 매장은 모바일 웨이팅 앱(캐치테이블, 테이블링)의 예약 서비스를 미리 확인하여 불필요한 대기 시간을 아끼세요."
    ]
  }
};

// 동적 예산 계산기 함수
function calculateBudget(destinationId, styleId, companionId, durationDays) {
  const dest = TRAVEL_DATABASE.destinations[destinationId];
  if (!dest) return null;
  const style = dest.styles[styleId];
  if (!style) return null;
  const companion = TRAVEL_DATABASE.companions[companionId];
  if (!companion) return null;

  const peopleCount = companion.count;
  const roomMultiplier = companion.roomMultiplier;
  const nights = durationDays - 1;

  // 1. 숙박비 계산
  const hotelBase = style.hotel.costPerNight;
  const totalHotelCost = hotelBase * roomMultiplier * nights;

  // 2. 일자별 식음료 및 액티비티 비용 합산
  let totalDiningCost = 0;
  let totalActivityCost = 0;
  const items = [];

  // 필요한 일수만큼만 데이터를 가져옴
  const activeDays = style.days.slice(0, durationDays);

  activeDays.forEach(dayInfo => {
    // 식음료
    dayInfo.dining.forEach(dine => {
      const singleMealCost = dine.costPerPerson * peopleCount;
      totalDiningCost += singleMealCost;
      items.push({
        day: dayInfo.day,
        category: "식비",
        name: `${dine.name} (${dine.mealType})`,
        cost: singleMealCost,
        note: `1인당 ${dine.costPerPerson.toLocaleString()}원 × ${peopleCount}인`
      });
    });

    // 액티비티
    dayInfo.activities.forEach(act => {
      const isPersonalExperience = act.cost > 20000 || act.name.includes("스파") || act.name.includes("한복") || act.name.includes("사진관") || act.name.includes("엑스포") || act.name.includes("케이블카") || act.name.includes("블루라인") || act.name.includes("요트") || act.name.includes("아쿠아리움") || act.name.includes("티스톤");
      const costForGroup = isPersonalExperience ? (act.cost * peopleCount) : act.cost;

      totalActivityCost += costForGroup;
      items.push({
        day: dayInfo.day,
        category: "관광/웰니스",
        name: act.name,
        cost: costForGroup,
        note: isPersonalExperience ? `1인당 ${act.cost.toLocaleString()}원 × ${peopleCount}인` : `그룹 고정비용`
      });
    });
  });

  // 3. 교통비 & 기타 경비 추정 (여행 스타일에 따라 다름)
  let transportBaseCost = 15000; // 기본 일당 교통비
  if (styleId === "luxury") transportBaseCost = 40000; // 택시 또는 프리미엄 렌터카
  if (styleId === "budget") transportBaseCost = 8000; // 버스/지하철 중심
  if (destinationId === "jeju") transportBaseCost = 30000; // 제주 렌터카 필수

  const totalTransportCost = transportBaseCost * durationDays * peopleCount;
  items.push({
    day: "전체",
    category: "교통비",
    name: destinationId === "jeju" ? "제주 렌터카 & 연료비" : "로컬 교통비 (지하철/택시)",
    cost: totalTransportCost,
    note: `스타일 가중치 반영 × ${peopleCount}인`
  });

  // 4. 총합 예산
  const totalCost = totalHotelCost + totalDiningCost + totalActivityCost + totalTransportCost;

  return {
    hotel: {
      name: style.hotel.name,
      cost: totalHotelCost,
      note: `${style.hotel.name} | 1박 ${hotelBase.toLocaleString()}원 × ${nights}박`
    },
    diningCost: totalDiningCost,
    activityCost: totalActivityCost,
    transportCost: totalTransportCost,
    totalCost: totalCost,
    details: items,
    itinerary: activeDays,
    tips: TRAVEL_DATABASE.assetTips[styleId]
  };
}
