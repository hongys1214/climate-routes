/*
  기후변화·재난에 따른 섬나라 이주 경로 — 전시 지도의 선 하나 = 웹 페이지 하나 = QR 하나
  ─────────────────────────────────────────────
  QR 주소:  사이트주소/#경로id   (예: .../#marshall-springdale)

  COUNTRIES : 출발 국가 정보
    color   : 지도 범례 색
    intro   : 첫 페이지 (같은 나라의 모든 경로에 똑같이 쓰임)
    closing : 마지막 페이지에 강조되어 나오는 한 줄 (경로에 closing을 넣으면 그 경로만 바뀜)
  ROUTES    : 선 하나씩
    type    : permanent(영구 이주, 실선) temporary(임시 노동 이주, 파선) disaster(재난 이주, 점선) domestic(국내 이주)
    stops   : 거쳐 가는 지점 (위도 lat, 경도 lng)
    legs    : stops 사이 구간마다 하나씩 — mode: plane ship boat bus truck car train walk
    outro   : 마지막 페이지
  ※ 공개 자료를 바탕으로 한 글입니다. 전시 전에 수치·출처를 꼭 확인해 주세요.
*/
window.COUNTRIES = {
  marshall: { name: "마셜 제도", color: "#e8423f", cause: "해수면 상승",
    intro: { title: "태평양의 진주", text: "29개의 환초와 5개의 섬으로 이루어진 마셜 제도는 땅 대부분이 해수면으로부터 2m가 되지 않습니다. 수도 마주로 역시 만조와 폭풍 해일이 몰려올 때마다 바닷물이 도로와 집으로 밀려듭니다." },
    closing: "태평양의 진주가 다시 빛날 수 있도록, 이 여정에 함께해주시겠습니까?" },
  kiribati: { name: "키리바시", color: "#c48a62", cause: "해수면 상승 · 식수 염분화",
    intro: { title: "해가 가장 먼저 뜨는 나라", text: "세계에서 가장 먼저 새해를 맞는 나라 키리바시. 수도 타라와는 폭이 수백 미터에 불과한 산호섬 위에 있습니다. 바닷물이 지하수로 스며들면서 마실 물과 농사지을 땅이 함께 줄어들고 있습니다." },
    closing: "키리바시의 해가 내일도 떠오를 수 있도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  tuvalu: { name: "투발루", color: "#b45ad0", cause: "해수면 상승",
    intro: { title: "여덟 섬이 함께 선 나라", text: "'투발루'는 '여덟이 함께 서 있다'는 뜻입니다. 아홉 개의 산호섬에 약 1만 1천 명이 살고 있지만, 가장 높은 곳도 해발 5m가 되지 않습니다. 만조 때면 바닷물이 땅 밑에서 솟아올라 텃밭과 우물을 짜게 만듭니다." },
    closing: "투발루의 여덟 섬이 계속 함께 서 있을 수 있도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  vanuatu: { name: "바누아투", color: "#f29a2e", cause: "사이클론 · 화산",
    intro: { title: "영원한 우리 땅", text: "'바누아투'는 '영원한 우리 땅'이라는 뜻입니다. 그러나 이 땅은 세계에서 자연재해 위험이 가장 높은 곳으로 꼽힙니다. 2015년 사이클론 팸, 2023년 사흘 간격으로 몰아친 사이클론 주디와 케빈이 집과 밭을 거듭 무너뜨렸습니다." },
    closing: "바누아투가 이름처럼 영원한 땅으로 남을 수 있도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  solomon: { name: "솔로몬 제도", color: "#1db394", cause: "해수면 상승 · 해안 침식",
    intro: { title: "천 개의 섬", text: "솔로몬 제도는 천 개 가까운 섬으로 이루어진 나라입니다. 그중 사람이 살지 않던 작은 섬 다섯 개가 이미 바다에 잠겨 사라졌고, 마을이 있는 섬들도 해안이 조금씩 깎여 나가고 있습니다." },
    closing: "더 이상 솔로몬 제도의 섬이 사라지지 않도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  samoa: { name: "사모아", color: "#4f8ef0", cause: "사이클론 · 쓰나미",
    intro: { title: "폴리네시아의 요람", text: "폴리네시아 문화의 요람으로 불리는 사모아. 사모아인 대부분은 해안 가까이에 살고 있습니다. 2009년 쓰나미와 2012년 사이클론 에반은 해안 마을과 도로, 수도 아피아의 시가지를 크게 할퀴고 지나갔습니다." },
    closing: "폴리네시아의 요람이 계속 이어질 수 있도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  tonga: { name: "통가", color: "#e0559f", cause: "화산 폭발 · 쓰나미 · 사이클론",
    intro: { title: "우정의 섬", text: "통가는 '우정의 섬'이라는 별명을 가진 나라입니다. 2022년 1월, 앞바다의 해저 화산이 폭발하며 쓰나미가 섬들을 덮쳤고, 화산재가 식수와 밭을 뒤덮었습니다. 사이클론 피해 역시 해마다 커지고 있습니다." },
    closing: "우정의 섬 통가에 다시 평온이 찾아올 수 있도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  seychelles: { name: "세이셸", color: "#4fb447", cause: "해안 침식 · 산호 백화",
    intro: { title: "인도양의 보석", text: "115개의 섬으로 이루어진 세이셸은 '인도양의 보석'이라 불립니다. 하지만 사람과 도로, 공항 대부분이 큰 섬 마헤의 좁은 해안 평지에 모여 있어 해수면 상승과 해안 침식에 특히 취약합니다." },
    closing: "인도양의 보석이 빛을 잃지 않도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  fiji: { name: "피지", color: "#8cc63f", cause: "해수면 상승 · 해안 침식",
    intro: { title: "330개 섬의 나라", text: "330여 개의 섬으로 이루어진 피지는 기후변화 때문에 마을 전체를 옮기는 '계획 이주'를 국가 정책으로 시작한 나라입니다. 정부는 이주가 필요한 해안 마을을 수십 곳으로 보고 있습니다." },
    closing: "피지의 마을들이 더 이상 고향을 떠나지 않아도 되도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  bahamas: { name: "바하마", color: "#29b6d6", cause: "허리케인",
    intro: { title: "얕은 바다의 섬들", text: "'바하마'는 스페인어로 '얕은 바다'에서 온 이름입니다. 2019년 9월, 5등급 허리케인 도리안이 아바코와 그랜드바하마를 덮쳤습니다. 폭풍은 하루 넘게 섬 위에 머무르며 집과 마을을 부쉈고, 수천 명이 한꺼번에 섬을 떠나야 했습니다." },
    closing: "바하마의 얕은 바다가 다시 고요해질 수 있도록 앞으로의 여정을 지켜봐주시겠습니까?" },
  maldives: { name: "몰디브", color: "#8fb3d9", cause: "쓰나미",
    intro: { title: "인도양의 진주 목걸이", text: "천 개가 넘는 산호섬이 목걸이처럼 이어진 몰디브는 국토 대부분이 해발 1m 안팎입니다. 2004년 인도양 쓰나미는 바다가 섬을 한순간에 삼킬 수 있다는 사실을 보여 주었습니다." },
    closing: "몰디브의 진주 목걸이가 끊어지지 않도록 앞으로의 여정을 지켜봐주시겠습니까?" }
};

const MAJURO = { name: "마주로, 마셜 제도", lat: 7.09, lng: 171.38 };
const HONOLULU = { name: "호놀룰루, 하와이", lat: 21.32, lng: -157.92 };

window.ROUTES = [
  /* ── 마셜 제도 (마주로) ── */
  { id: "marshall-honolulu", country: "marshall", type: "permanent",
    title: "마주로에서 호놀룰루로", place: "마셜 제도 마주로 → 미국 하와이 호놀룰루",
    stops: [MAJURO, HONOLULU],
    legs: [{ mode: "plane", title: "무비자의 경계 너머", text: "마셜 제도와 미국은 1986년 '자유연합협정'을 체결했습니다. 이 협정 덕분에 마셜 제도인들은 비자 없이 미국에 들어가 살고 일할 수 있었습니다. 하와이는 많은 마셜 제도인들이 머무르고 있는 장소 중 하나입니다." }],
    outro: { title: "치료와 일자리를 찾아", text: "호놀룰루에는 병원 치료와 일자리, 자녀의 교육을 위해 이주해 온 마셜 제도인들이 많습니다. 하지만 '이주민'에 불과하기에 제대로 된 복지와 의료 시설을 누리지 못하고 있습니다." },
    sources: ["Compact of Free Association (1986)"] },

  { id: "marshall-la", country: "marshall", type: "permanent",
    title: "마주로에서 로스앤젤레스로", place: "마셜 제도 마주로 → 호놀룰루 → 미국 로스앤젤레스",
    stops: [MAJURO, HONOLULU, { name: "로스앤젤레스, 미국", lat: 33.94, lng: -118.41 }],
    legs: [
      { mode: "plane", title: "하와이를 거쳐", text: "마셜 제도에서 미국 본토로 가는 길은 대개 호놀룰루를 거칩니다. 마주로에서 하와이로 가는 길만 해도 다섯 시간 가까이 걸리기 때문입니다." },
      { mode: "plane", title: "태평양을 건너 본토로", text: "자유연합협정 덕분에 마셜 제도인들은 미국 어디서든 살고 일할 수 있습니다. 남부 캘리포니아에도 교회를 중심으로 모인 마셜 제도인 공동체가 형성되어 있습니다." }],
    outro: { title: "대도시 속 작은 섬", text: "섬의 언어와 노래, 잔치 문화는 교회와 공동체 모임을 통해 지속되고 있습니다. 그러나 비싼 집값과 의료 및 복지에 대한 접근성 문제는 이주민들의 새로운 시련으로서 계속되고 있습니다." },
    sources: ["Compact of Free Association (1986)"] },

  { id: "marshall-seattle", country: "marshall", type: "permanent",
    title: "마주로에서 시애틀로", place: "마셜 제도 마주로 → 호놀룰루 → 미국 시애틀",
    stops: [MAJURO, HONOLULU, { name: "시애틀, 미국", lat: 47.45, lng: -122.31 }],
    legs: [
      { mode: "plane", title: "하와이를 거쳐", text: "북쪽으로 향하는 마셜 제도인들도 먼저 호놀룰루에 내립니다. 가방 안에는 먼저 떠난 가족에게 전할 말린 생선과 판다누스 잎으로 엮은 공예품이 담겨 있습니다." },
      { mode: "plane", title: "비 내리는 북서부로", text: "워싱턴주에는 마셜 제도인들의 공동체가 여러 곳 있습니다. 먼저 정착한 친척을 따라 가족 구성원이 하나둘 뒤따르며 지금의 공동체가 완성되었습니다." }],
    outro: { title: "추운 대도시로", text: "온도도 언어도 낯선 곳이지만, 섬을 떠난 사람들은 송금으로 고향에 남겨진 가족을 돕습니다. 이주는 섬에 남은 사람들의 삶을 지키는 방법으로 사용되기도 합니다." },
    sources: ["Compact of Free Association (1986)"] },

  { id: "marshall-springdale", country: "marshall", type: "permanent",
    title: "마주로에서 스프링데일로", place: "마셜 제도 마주로 → 호놀룰루 → 미국 아칸소 스프링데일",
    stops: [MAJURO, HONOLULU, { name: "스프링데일, 아칸소", lat: 36.19, lng: -94.13 }],
    legs: [
      { mode: "plane", title: "하와이를 거쳐", text: "바다로 둘러싸인 섬에서 출발한 비행기는 먼저 호놀룰루에 내립니다. 이곳에서 다시 바다가 보이지 않는 미국 한가운데로 향하는 긴 여정이 시작됩니다." },
      { mode: "plane", title: "고향을 떠난 사람들을 찾아", text: "아칸소주 스프링데일에는 미국 본토에서 가장 큰 마셜 제도인 공동체가 형성되어 있습니다. 1980년대 말, 닭고기 가공 공장에 일자리를 찾아 이주한 사람들이 시작이었습니다." }],
    outro: { title: "내륙의 작은 마셜", text: "이곳에는 마셜 제도 영사관과 마셜어 교회가 있고, 수업 역시 마셜어 통역과 함께 진행됩니다. 바다에서 가장 먼 곳에 마셜 제도의 분신이 생긴 셈입니다. 하지만 결코 진정한 마셜 제도를 대체할 수는 없을 것입니다." },
    sources: ["Compact of Free Association (1986)", "Consulate General of the Marshall Islands, Springdale"] },

  { id: "marshall-enid", country: "marshall", type: "permanent",
    title: "마주로에서 이니드로", place: "마셜 제도 마주로 → 호놀룰루 → 미국 오클라호마 이니드",
    stops: [MAJURO, HONOLULU, { name: "오클라호마시티, 미국", lat: 35.39, lng: -97.6 }, { name: "이니드, 오클라호마", lat: 36.4, lng: -97.88 }],
    legs: [
      { mode: "plane", title: "하와이를 거쳐", text: "마주로를 떠난 비행기는 먼저 호놀룰루에 내립니다. 미국 본토 깊숙한 곳까지 가려면 이곳에서 비행기를 몇 번 더 갈아타야 합니다." },
      { mode: "plane", title: "대평원으로", text: "오클라호마는 바다 같은 밀밭이 펼쳐진 곳입니다. 마셜 제도인들은 이곳의 공장과 농장에서 많은 일자리를 얻었습니다." },
      { mode: "car", title: "차를 타고", text: "공항에서 이니드까지는 차로 두 시간쯤 걸립니다. 먼저 자리 잡은 가족과 교회 공동체가 새로 온 사람들을 맞이하기 위해 공항에 방문하기도 합니다." }],
    outro: { title: "가족의 부름", text: "이니드의 마셜 제도인 공동체 역시 친척 혹은 가족의 부름을 받고 하나둘 이주해오며 그 규모가 커졌습니다. 기후 이주는 대개 한 번의 이주가 아니라 오랜 시간에 걸친 가족의 이동입니다." },
    sources: ["Compact of Free Association (1986)"] },

  { id: "marshall-sydney", country: "marshall", type: "permanent",
    title: "마주로에서 시드니로", place: "마셜 제도 마주로 → 호주 시드니",
    stops: [MAJURO, { name: "시드니, 호주", lat: -33.94, lng: 151.18 }],
    legs: [{ mode: "plane", title: "남쪽으로 향하는 길", text: "대부분의 마셜 제도인들이 미국으로 향하지만, 공부와 일을 위해 남반구의 호주를 택하는 사람들도 있습니다. 미국과 달리 이 길에는 비자와 서류가 필요합니다." }],
    outro: { title: "섬에 남은 사람들", text: "모두가 떠나는 것은 아닙니다. 콰잘레인 환초의 에베예섬처럼, 좁은 섬에 사람들이 몰려 살며 방파제를 쌓고 버티는 곳도 있습니다. 떠나는 사람도, 남는 사람도 모두 마셜 제도를 지키고 있습니다." },
    sources: ["마셜 제도 국가적응계획 (National Adaptation Plan)"] },

  /* ── 키리바시 (타라와) ── */
  { id: "kiribati-brisbane", country: "kiribati", type: "permanent",
    title: "타라와에서 브리즈번으로", place: "키리바시 타라와 → 호주 브리즈번",
    stops: [{ name: "타라와, 키리바시", lat: 1.38, lng: 173.15 }, { name: "브리즈번, 호주", lat: -27.47, lng: 153.03 }],
    legs: [{ mode: "plane", title: "추첨으로 열리는 문", text: "2024년 호주는 '태평양 참여 비자'를 만들었습니다. 키리바시인들은 해마다 추첨을 통해 가족과 함께 호주에 영주할 기회를 얻습니다. 고향을 떠날 수 있는 기회마저 운에 맡겨진 셈입니다." }],
    outro: { title: "피지에 사 둔 땅", text: "2014년 키리바시 정부는 피지 바누아레부섬에 약 20제곱킬로미터의 땅을 샀습니다. 식량을 기르고, 언젠가는 국민이 옮겨 갈 수도 있는 마지막 '보험'이었습니다." },
    sources: ["호주 내무부, Pacific Engagement Visa (2024)"] },

  { id: "kiribati-auckland", country: "kiribati", type: "permanent",
    title: "타라와에서 오클랜드로", place: "키리바시 타라와 → 뉴질랜드 오클랜드",
    stops: [{ name: "타라와, 키리바시", lat: 1.38, lng: 173.15 }, { name: "오클랜드, 뉴질랜드", lat: -37.01, lng: 174.79 }],
    legs: [{ mode: "plane", title: "기후 난민은 존재하는가", text: "키리바시인 이오아네 테이티오타는 뉴질랜드에 '기후 난민' 지위를 신청했지만 거절당하고 2015년 추방되었습니다. 2020년 유엔 인권위원회는 기후 위기로 생명이 위협받는 곳으로 사람을 돌려보내서는 안 된다는 원칙을 처음으로 밝혔습니다." }],
    outro: { title: "1년에 75명", text: "지금 키리바시인들이 뉴질랜드로 이주하는 주된 통로는 해마다 추첨으로 정해지는 '태평양 접근 비자'입니다. 키리바시에 배정된 자리는 1년에 단 75명뿐입니다." },
    sources: ["UN Human Rights Committee, Teitiota v. New Zealand (2020)", "뉴질랜드 이민국, Pacific Access Category"] },

  /* ── 투발루 (푸나푸티) ── */
  { id: "tuvalu-sydney", country: "tuvalu", type: "permanent",
    title: "푸나푸티에서 시드니로", place: "투발루 푸나푸티 → 호주 시드니",
    stops: [{ name: "푸나푸티, 투발루", lat: -8.52, lng: 179.19 }, { name: "시드니, 호주", lat: -33.94, lng: 151.18 }],
    legs: [{ mode: "plane", title: "팔레필리 연합", text: "2023년 투발루와 호주는 '팔레필리 연합' 조약을 체결했습니다. 기후변화를 이유로 해마다 최대 280명의 투발루인이 호주에 정착할 수 있도록 한, 세계 최초의 협정으로 꼽힙니다." }],
    outro: { title: "떠나는 것과 남는 것", text: "투발루 정부는 땅이 사라져도 나라는 남는다며 국경과 문화를 디지털로 보존하는 작업을 시작했습니다. 이주는 끝이 아니라, 나라를 지키는 또 다른 방법이 되어 가고 있습니다." },
    sources: ["호주 외교통상부, Australia–Tuvalu Falepili Union (2023)"] },

  { id: "tuvalu-auckland", country: "tuvalu", type: "permanent",
    title: "푸나푸티에서 오클랜드로", place: "투발루 푸나푸티 → 뉴질랜드 오클랜드",
    stops: [{ name: "푸나푸티, 투발루", lat: -8.52, lng: 179.19 }, { name: "오클랜드, 뉴질랜드", lat: -37.01, lng: 174.79 }],
    legs: [{ mode: "plane", title: "먼저 떠난 이웃을 따라", text: "뉴질랜드에는 투발루 밖에서 가장 큰 투발루인 공동체가 형성되어 있습니다. 해마다 75명의 투발루인이 추첨을 통해 '태평양 접근 비자'로 이주할 수 있습니다." }],
    outro: { title: "섬 안에서의 이동", text: "투발루 안에서도 사람들은 움직이고 있습니다. 바깥 섬 나누마가와 나누메아에서 수도 푸나푸티로 사람이 몰리고, 정부는 바다를 메워 더 높은 땅을 새로 만들고 있습니다." },
    sources: ["뉴질랜드 이민국, Pacific Access Category", "Tuvalu Coastal Adaptation Project (TCAP)"] },

  /* ── 바누아투 (포트빌라) ── */
  { id: "vanuatu-brisbane", country: "vanuatu", type: "permanent",
    title: "포트빌라에서 브리즈번으로", place: "바누아투 포트빌라 → 호주 브리즈번",
    stops: [{ name: "포트빌라, 바누아투", lat: -17.74, lng: 168.32 }, { name: "브리즈번, 호주", lat: -27.47, lng: 153.03 }],
    legs: [{ mode: "plane", title: "가장 가까운 대륙으로", text: "포트빌라에서 브리즈번까지는 비행기로 세 시간 남짓 걸립니다. 사이클론으로 집과 밭을 잃은 뒤, 일자리와 새로운 삶을 찾아 호주로 향하는 바누아투인들이 늘고 있습니다." }],
    outro: { title: "작은 나라의 큰 질문", text: "바누아투는 기후변화에 대한 국가의 책임을 국제사법재판소에 묻는 일에 앞장섰습니다. 2025년 재판소는 국가들에게 기후 피해를 막을 법적 의무가 있다는 권고적 의견을 내놓았습니다." },
    sources: ["International Court of Justice, Advisory Opinion on Climate Change (2025)"] },

  { id: "vanuatu-auckland-rse", country: "vanuatu", type: "temporary",
    title: "포트빌라에서 오클랜드로 (계절 노동)", place: "바누아투 포트빌라 → 뉴질랜드 오클랜드",
    stops: [{ name: "포트빌라, 바누아투", lat: -17.74, lng: 168.32 }, { name: "오클랜드, 뉴질랜드", lat: -37.01, lng: 174.79 }],
    legs: [{ mode: "plane", title: "돌아오기 위해 떠나는 길", text: "뉴질랜드의 '인정 계절 고용주(RSE)' 제도는 태평양 사람들이 몇 달 동안 과수원과 포도밭에서 일하고 돌아오도록 합니다. 바누아투는 이 제도로 가장 많은 노동자를 보내는 나라 중 하나입니다." }],
    outro: { title: "섬으로 돌아오는 돈", text: "계절 노동자들이 보낸 돈은 사이클론에 무너진 집을 다시 짓고 아이들의 학비를 내는 데 쓰입니다. 잠시 떠나는 이주가 고향을 다시 일으키는 힘이 되고 있습니다." },
    sources: ["뉴질랜드 이민국, Recognised Seasonal Employer scheme"] },

  { id: "vanuatu-ambae", country: "vanuatu", type: "domestic",
    title: "암배섬에서 루간빌로", place: "바누아투 암배섬 → 에스피리투산토섬 루간빌",
    stops: [{ name: "암배섬, 바누아투", lat: -15.38, lng: 167.83 }, { name: "루간빌, 에스피리투산토", lat: -15.52, lng: 167.18 }],
    legs: [{ mode: "ship", title: "섬 전체가 떠난 날", text: "2017년과 2018년, 암배섬의 마나로 화산이 거듭 분출했습니다. 화산재와 산성비가 밭과 물탱크를 뒤덮자 정부는 주민 전체에게 대피 명령을 내렸고, 1만 명이 넘는 사람들이 배를 타고 이웃 섬으로 건너갔습니다." }],
    outro: { title: "국경을 넘지 않는 이주", text: "많은 암배섬 주민들이 에스피리투산토섬의 루간빌 주변에 새로 자리를 잡았습니다. 재난으로 집을 떠나는 사람 대부분은 나라 밖이 아니라 같은 나라의 다른 섬으로 향합니다." },
    sources: ["IOM Vanuatu, Ambae evacuation (2018)"] },

  /* ── 솔로몬 제도 (호니아라) ── */
  { id: "solomon-brisbane", country: "solomon", type: "permanent",
    title: "호니아라에서 브리즈번으로", place: "솔로몬 제도 호니아라 → 호주 브리즈번",
    stops: [{ name: "호니아라, 솔로몬 제도", lat: -9.43, lng: 159.96 }, { name: "브리즈번, 호주", lat: -27.47, lng: 153.03 }],
    legs: [{ mode: "plane", title: "산호해를 건너", text: "호니아라에서 브리즈번까지는 산호해를 가로지르는 세 시간 남짓의 비행입니다. 태평양 노동 이동 제도(PALM)와 새로운 영주 비자로 호주에 오는 솔로몬 제도인들이 늘고 있습니다." }],
    outro: { title: "마을을 언덕 위로", text: "솔로몬 제도 안에서도 해안 마을들이 높은 땅으로 옮겨 가고 있습니다. 초이슐주의 주도 타로는 도시 전체를 본섬으로 옮기는 계획을 세우기도 했습니다." },
    sources: ["Albert et al., Environmental Research Letters (2016)", "호주 정부, PALM scheme"] },

  /* ── 사모아 (아피아) ── */
  { id: "samoa-auckland", country: "samoa", type: "permanent",
    title: "아피아에서 오클랜드로", place: "사모아 아피아 → 뉴질랜드 오클랜드",
    stops: [{ name: "아피아, 사모아", lat: -13.83, lng: -171.76 }, { name: "오클랜드, 뉴질랜드", lat: -37.01, lng: 174.79 }],
    legs: [{ mode: "plane", title: "날짜변경선을 넘어", text: "아피아에서 오클랜드로 향하는 비행기는 날짜변경선을 넘습니다. 뉴질랜드는 '사모아 쿼터'를 통해 해마다 최대 1,100명의 사모아인에게 영주권을 주고 있습니다." }],
    outro: { title: "오클랜드 속 사모아", text: "오클랜드는 사모아 밖에서 사모아인이 가장 많이 사는 도시 중 하나입니다. 이곳의 가족들이 보내는 돈은 재난 뒤 고향을 다시 세우는 힘이 되고 있습니다." },
    sources: ["뉴질랜드 이민국, Samoan Quota"] },

  { id: "samoa-sydney", country: "samoa", type: "permanent",
    title: "아피아에서 시드니로", place: "사모아 아피아 → 호주 시드니",
    stops: [{ name: "아피아, 사모아", lat: -13.83, lng: -171.76 }, { name: "시드니, 호주", lat: -33.94, lng: 151.18 }],
    legs: [{ mode: "plane", title: "더 먼 서쪽으로", text: "시드니로 향하는 사모아인 중에는 뉴질랜드 시민권을 얻은 뒤 다시 호주로 옮겨 가는 이들도 많습니다. 이주는 한 번에 끝나지 않고 여러 나라를 거치기도 합니다." }],
    outro: { title: "흩어져도 하나인 가족", text: "사모아의 대가족 '아이가'는 바다 건너 여러 나라에 흩어져 있어도 장례와 결혼 때마다 다시 모입니다. 기후 이주는 가족의 지도를 점점 더 넓혀 가고 있습니다." },
    sources: ["호주 내무부, Pacific Engagement Visa (2024)"] },

  /* ── 통가 (누쿠알로파) ── */
  { id: "tonga-auckland", country: "tonga", type: "permanent",
    title: "누쿠알로파에서 오클랜드로", place: "통가 누쿠알로파 → 뉴질랜드 오클랜드",
    stops: [{ name: "누쿠알로파, 통가", lat: -21.14, lng: -175.2 }, { name: "오클랜드, 뉴질랜드", lat: -37.01, lng: 174.79 }],
    legs: [{ mode: "plane", title: "화산재가 걷힌 뒤", text: "2022년 화산 폭발 뒤, 활주로의 화산재를 치우고 나서야 구호 비행기가 내릴 수 있었습니다. 뉴질랜드는 '태평양 접근 비자'로 해마다 통가인 250명에게 영주의 길을 열어 두고 있습니다." }],
    outro: { title: "섬 밖의 통가", text: "통가인은 나라 안보다 나라 밖에 더 많이 산다는 말이 있을 만큼 해외 공동체가 큽니다. 재난이 닥칠 때마다 오클랜드의 가족들이 가장 먼저 도움의 손길을 보냅니다." },
    sources: ["뉴질랜드 이민국, Pacific Access Category"] },

  { id: "tonga-sydney", country: "tonga", type: "permanent",
    title: "누쿠알로파에서 시드니로", place: "통가 누쿠알로파 → 호주 시드니",
    stops: [{ name: "누쿠알로파, 통가", lat: -21.14, lng: -175.2 }, { name: "시드니, 호주", lat: -33.94, lng: 151.18 }],
    legs: [{ mode: "plane", title: "일하러 가는 길", text: "호주의 태평양 노동 이동 제도(PALM)를 통해 많은 통가인이 농장과 육류 가공 공장에서 일하고 있습니다. 몇 해를 일하고 돌아오는 사람도, 그대로 정착하는 사람도 있습니다." }],
    outro: { title: "송금으로 버티는 나라", text: "통가는 국민소득에서 해외 송금이 차지하는 비중이 세계에서 가장 높은 나라 중 하나입니다. 떠난 사람들의 땀이 남은 사람들의 재난 복구를 떠받치고 있습니다." },
    sources: ["World Bank, Remittance data", "호주 정부, PALM scheme"] },

  /* ── 세이셸 (빅토리아) ── */
  { id: "seychelles-london", country: "seychelles", type: "permanent",
    title: "빅토리아에서 런던으로", place: "세이셸 빅토리아 → 영국 런던",
    stops: [{ name: "빅토리아, 세이셸", lat: -4.62, lng: 55.45 }, { name: "런던, 영국", lat: 51.47, lng: -0.45 }],
    legs: [{ mode: "plane", title: "옛 식민 본국으로", text: "세이셸은 1976년 영국으로부터 독립했습니다. 언어와 제도로 이어진 오랜 인연 때문에 영국에는 큰 세이셸인 공동체가 형성되어 있습니다." }],
    outro: { title: "하얗게 변한 바다", text: "1998년과 2016년, 뜨거워진 바다는 세이셸의 산호초를 하얗게 죽였습니다. 산호초는 파도를 막아 주는 방파제이자 어부들의 일터였습니다." },
    sources: ["Seychelles Islands Foundation, 산호 백화 조사"] },

  { id: "seychelles-toronto", country: "seychelles", type: "permanent",
    title: "빅토리아에서 토론토로", place: "세이셸 빅토리아 → 캐나다 토론토",
    stops: [{ name: "빅토리아, 세이셸", lat: -4.62, lng: 55.45 }, { name: "토론토, 캐나다", lat: 43.68, lng: -79.63 }],
    legs: [{ mode: "plane", title: "지구 반대편으로", text: "세이셸에서 캐나다까지는 비행기를 갈아타며 하루가 넘게 걸립니다. 전시 지도에서도 이 선은 지도 왼쪽 끝에서 끊겼다가 오른쪽 끝에서 다시 이어질 만큼 먼 길입니다." }],
    outro: { title: "두 언어 사이에서", text: "세이셸인들은 크레올어와 영어, 프랑스어를 함께 사용합니다. 두 언어를 쓰는 캐나다는 세이셸인들이 비교적 쉽게 적응할 수 있는 곳이기도 합니다." },
    sources: [] },

  { id: "seychelles-johannesburg", country: "seychelles", type: "permanent",
    title: "빅토리아에서 요하네스버그로", place: "세이셸 빅토리아 → 남아프리카공화국 요하네스버그",
    stops: [{ name: "빅토리아, 세이셸", lat: -4.62, lng: 55.45 }, { name: "요하네스버그, 남아공", lat: -26.14, lng: 28.25 }],
    legs: [{ mode: "plane", title: "가장 가까운 대도시", text: "요하네스버그는 세이셸에서 가장 가까운 아프리카 대륙의 대도시입니다. 공부와 일, 치료를 위해 이곳을 오가는 세이셸인들이 많습니다." }],
    outro: { title: "바다를 지키는 약속", text: "2018년 세이셸은 나라 빚 일부를 탕감받는 대신 바다의 30%를 보호구역으로 지정하는 협약을 맺었습니다. 떠나는 것만큼 지키는 일도 중요하기 때문입니다." },
    sources: ["The Nature Conservancy, Seychelles debt-for-nature swap (2018)"] },

  { id: "seychelles-maputo", country: "seychelles", type: "permanent",
    title: "빅토리아에서 마푸투로", place: "세이셸 빅토리아 → 요하네스버그 → 모잠비크 마푸투",
    stops: [{ name: "빅토리아, 세이셸", lat: -4.62, lng: 55.45 }, { name: "요하네스버그, 남아공", lat: -26.14, lng: 28.25 }, { name: "마푸투, 모잠비크", lat: -25.92, lng: 32.57 }],
    legs: [
      { mode: "plane", title: "대륙으로", text: "모잠비크로 가는 길은 대개 요하네스버그를 거칩니다. 인도양을 사이에 둔 두 나라는 같은 바다의 사이클론과 해수면 상승을 함께 겪고 있습니다." },
      { mode: "bus", title: "국경을 넘는 버스", text: "요하네스버그에서 마푸투까지는 국경을 넘는 장거리 버스로 여덟 시간 남짓 걸립니다." }],
    outro: { title: "안전하지 않은 피난처", text: "모잠비크 역시 2019년 사이클론 이다이로 큰 피해를 입었습니다. 기후 이주민이 도착한 곳조차 또 다른 기후 위험 앞에 놓여 있습니다." },
    sources: ["UN OCHA, Cyclone Idai (2019)"] },

  { id: "seychelles-perth", country: "seychelles", type: "permanent",
    title: "빅토리아에서 퍼스로", place: "세이셸 빅토리아 → 호주 퍼스",
    stops: [{ name: "빅토리아, 세이셸", lat: -4.62, lng: 55.45 }, { name: "퍼스, 호주", lat: -31.94, lng: 115.97 }],
    legs: [{ mode: "plane", title: "인도양을 가로질러", text: "세이셸에서 인도양을 건너면 호주 서쪽 끝의 퍼스에 닿습니다. 퍼스에는 일찍부터 자리 잡은 세이셸인 공동체가 있습니다." }],
    outro: { title: "같은 바다의 양 끝", text: "인도양 양 끝에 사는 세이셸인들은 같은 바다가 뜨거워지는 것을 함께 지켜보고 있습니다. 떠난 사람과 남은 사람 모두에게 바다는 여전히 고향입니다." },
    sources: [] },

  /* ── 피지 (국내 계획 이주) ── */
  { id: "fiji-relocation", country: "fiji", type: "domestic",
    title: "피지 마을의 계획 이주", place: "피지 바누아레부 해안 마을 → 내륙의 새 마을",
    stops: [{ name: "부니도골로아 옛 마을 (해안)", lat: -16.43, lng: 179.88 }, { name: "케나니 새 마을 (내륙)", lat: -16.415, lng: 179.86 }],
    legs: [{ mode: "walk", title: "2km를 옮기는 데 걸린 시간", text: "2014년 바누아레부섬의 부니도골로아 마을은 바닷물에 잠기는 해안을 떠나 2km쯤 떨어진 언덕 위 새 마을로 옮겨 갔습니다. 기후변화 때문에 정부와 함께 마을 전체를 옮긴 피지의 첫 사례입니다." }],
    outro: { title: "조상의 땅을 떠난다는 것", text: "지금까지 피지에서는 여섯 마을이 이렇게 옮겨 갔습니다. 같은 마을이나 이웃 마을이 가진 땅으로 옮겨야 하기에, 땅과 조상의 무덤을 떠나는 결정은 공동체 전체의 긴 논의 끝에 내려집니다." },
    sources: ["피지 정부, Planned Relocation Guidelines (2018)"] },

  /* ── 바하마 (허리케인 도리안) ── */
  { id: "bahamas-abaco-nassau", country: "bahamas", type: "disaster",
    title: "아바코에서 나소로", place: "바하마 아바코 → 나소 (국내)",
    stops: [{ name: "마시하버, 아바코", lat: 26.54, lng: -77.06 }, { name: "나소, 뉴프로비던스", lat: 25.04, lng: -77.35 }],
    legs: [{ mode: "ship", title: "무너진 섬을 떠나는 배", text: "도리안이 지나간 뒤 아바코의 마을들은 폐허가 되었습니다. 수천 명의 바하마인들이 배와 비행기를 타고 수도 나소로 대피했습니다." }],
    outro: { title: "임시 대피소에서의 긴 시간", text: "나소로 온 사람들 중 많은 수가 대피소와 친척 집에서 몇 달, 길게는 몇 년을 지냈습니다. 재난은 하루 만에 지나가도, 집을 잃은 시간은 오래 이어집니다." },
    sources: ["IOM Bahamas, Hurricane Dorian displacement (2019)"] },

  { id: "bahamas-grandbahama-nassau", country: "bahamas", type: "disaster",
    title: "그랜드바하마에서 나소로", place: "바하마 그랜드바하마 → 나소 (국내)",
    stops: [{ name: "프리포트, 그랜드바하마", lat: 26.53, lng: -78.7 }, { name: "나소, 뉴프로비던스", lat: 25.04, lng: -77.35 }],
    legs: [{ mode: "plane", title: "하루 넘게 머문 폭풍", text: "도리안은 그랜드바하마 위에서 하루 넘게 거의 움직이지 않았습니다. 섬의 동쪽이 물에 잠기고 공항마저 침수되었고, 공항이 복구된 뒤에야 사람들은 비행기로 나소에 건너갈 수 있었습니다." }],
    outro: { title: "다시 돌아갈 수 있을까", text: "많은 사람들이 섬으로 돌아가 집을 다시 지었지만, 다음 허리케인에 대한 두려움은 남았습니다. 허리케인은 점점 더 강해지고, 한곳에 더 오래 머무르고 있습니다." },
    sources: ["NOAA National Hurricane Center, Hurricane Dorian report"] },

  { id: "bahamas-florida", country: "bahamas", type: "disaster",
    title: "그랜드바하마에서 플로리다로", place: "바하마 그랜드바하마 → 미국 플로리다",
    stops: [{ name: "프리포트, 그랜드바하마", lat: 26.53, lng: -78.7 }, { name: "웨스트팜비치, 플로리다", lat: 26.77, lng: -80.05 }],
    legs: [{ mode: "ship", title: "구호선이 된 유람선", text: "폭풍이 지나간 뒤 한 유람선이 그랜드바하마에서 천여 명의 피난민을 태우고 플로리다 팜비치로 건너갔습니다. 휴가객을 싣던 배가 피난선이 된 것입니다." }],
    outro: { title: "국경 앞의 피난민", text: "도착한 사람들 중에는 미국에 머물 자격을 두고 불안한 시간을 보낸 이들도 있었습니다. 재난은 국경을 가리지 않지만, 피난민을 받아들이는 제도는 국경에서 멈춥니다." },
    sources: ["IOM Bahamas, Hurricane Dorian displacement (2019)"] },

  { id: "bahamas-novascotia", country: "bahamas", type: "disaster",
    title: "아바코에서 노바스코샤로", place: "바하마 아바코 → 캐나다 노바스코샤",
    stops: [{ name: "마시하버, 아바코", lat: 26.54, lng: -77.06 }, { name: "핼리팩스, 노바스코샤", lat: 44.65, lng: -63.57 }],
    legs: [{ mode: "plane", title: "남쪽 섬에서 북쪽 바다로", text: "아바코를 떠난 일부 가족은 캐나다에 사는 친척과 지인을 찾아 노바스코샤까지 향했습니다. 따뜻한 바다의 섬에서 겨울이 긴 북쪽 바닷가로의 먼 이동입니다." }],
    outro: { title: "연결이 곧 피난처", text: "재난 이주의 목적지는 가까운 곳이 아니라 아는 사람이 있는 곳인 경우가 많습니다. 가족과 공동체의 연결이 곧 피난처가 됩니다." },
    sources: [] },

  /* ── 몰디브 (쓰나미) ── */
  { id: "maldives-dhuvaafaru", country: "maldives", type: "domestic",
    title: "칸돌후두에서 두바푸루로", place: "몰디브 라 환초 칸돌후두섬 → 두바푸루섬 (국내)",
    stops: [{ name: "칸돌후두섬", lat: 5.79, lng: 73.0 }, { name: "두바푸루섬", lat: 5.63, lng: 73.07 }],
    legs: [{ mode: "boat", title: "섬 하나가 통째로 이사하다", text: "칸돌후두는 작은 섬에 수천 명이 빽빽하게 살던 곳이었습니다. 2004년 쓰나미로 섬이 크게 부서지자, 주민 약 3,700명은 새로 마을을 지은 이웃 무인도 두바푸루로 옮겨 갔습니다." }],
    outro: { title: "새 섬, 같은 바다", text: "두바푸루에는 집과 학교, 항구가 새로 지어졌습니다. 그러나 이 섬 역시 해발 1m 남짓한 산호섬입니다. 몰디브의 이주는 위험에서 벗어나는 일이 아니라, 위험을 조금 덜어 내는 일입니다." },
    sources: ["IFRC, Dhuvaafaru reconstruction project"] }
];
