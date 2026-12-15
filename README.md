# TFT Battleboard Studio 🎮

> Teamfight Tactics 조합 빌더 및 메타 분석 도구

## 📋 프로젝트 소개

TFT Battleboard Studio는 리그 오브 레전드의 자동 전투 모드인 TFT(Teamfight Tactics) 세트 19의 조합을 설계하고 분석할 수 있는 웹 기반 도구입니다.

**주요 기능:**
- 🎯 **추천 증강체**: 선택한 챔피언에 기반한 자동 증강체 추천
- 📊 **메타 통계**: 샘플 픽률, 승률, 티어 정보
- 🛠️ **조합 빌더**: 직관적인 보드 배치 도구
- 💾 **조합 공유**: PNG 내보내기 및 URL 공유

## 🚀 주요 개선사항 (v1.1)

### 1. 추천 증강체 시스템
- 현재 보드의 챔피언 역할과 특성에 맞는 규칙 기반 추천
- 챔피언 역할별 맞춤형 추천 (AP/AD 캐스터, 탱커 등)
- 보드가 바뀔 때 최대 5개를 다시 표시하며, 선택한 증강체는 추천에서 제외

### 2. 메타 데이터 통합
- **픽률**: 각 챔피언의 선택 빈도
- **승률**: 데모에 포함된 샘플 승률
- **티어**: S/A/B/C 등급 (색상 구분)
- **추천 아이템**: 메타 TOP 3 아이템 (챔피언마다 최대 8개)

### 3. UI/UX 개선
- 추천 증강체가 메인 패널로 이동 (기본 보이는 패널)
- 챔피언 클릭 시 상세 통계 표시
- 호버 효과와 애니메이션 추가

## 📁 프로젝트 구조

```
tft-battleboard/
├── dist/                          # 프로덕션 빌드
│   ├── index.html                # 메인 HTML
│   ├── app.js                    # 메인 JavaScript (1979줄 → 추천 시스템 추가)
│   ├── style.css                 # 스타일시트 (추천 패널 스타일 추가)
│   ├── data.json                 # TFT 게임 데이터 (챔피언, 아이템, 증강체)
│   ├── meta.json                 # 메타 통계 데이터 (NEW)
│   └── server/
│       └── index.js              # Cloudflare Workers 번들
├── worker/
│   ├── index.js                  # 워커 메인 로직
│   ├── account.js                # 계정 관리
│   ├── google.js                 # Google 인증
│   └── build.mjs                 # 빌드 스크립트
├── drizzle/                       # 데이터베이스 마이그레이션
└── .openai/
    └── hosting.json              # OpenAI 호스팅 설정
```

## 🛠️ 기술 스택

- **프론트엔드**: Vanilla JavaScript (TypeScript 미사용)
- **백엔드**: Cloudflare Workers
- **호스팅**: Cloudflare Pages
- **데이터베이스**: D1 (Cloudflare)
- **빌드**: Node.js

## 📊 통계

### 개선 전후 비교

| 기능 | 개선 전 | 개선 후 |
|------|--------|--------|
| 추천 증강체 | ❌ 없음 | ✅ 자동 추천 (최대 5개) |
| 챔피언 통계 | ❌ 없음 | ✅ 픽률/승률/티어 표시 |
| 추천 아이템 | 1-3개 | 최대 8개 |
| 메타 데이터 | ❌ 없음 | ✅ 94개 챔피언 모두 |
| 패널 개수 | +2 | +3 |

### 코드 변경

- **app.js**: +222줄 (추천 시스템, 메타 로드, UI 렌더링)
- **index.html**: +4줄 (추천 패널 섹션)
- **style.css**: +92줄 (추천 패널 스타일)
- **새 파일**: meta.json (53KB), 메타 데이터 완전 통합

## 🎮 사용 방법

### 1. 추천 증강체 활용
```
1. 보드에 세라핀 추가
   ↓
2. 우측 패널 상단에 "추천 증강체" 자동 표시
3. 아이콘 클릭으로 증강체 추가
```

### 2. 메타 통계 확인
```
1. 세라핀 클릭 → 상세정보 보기
2. 픽률: 8.5%, 승률: 52.3%, 티어: S 확인
3. "메타 추천 아이템" 섹션에서 TOP 아이템 확인
```

## 🔄 Git 커밋 히스토리

```
ee03b12 - build: Include bundled server in git for deployment
477d351 - docs: Add final update documentation
4edde41 - refactor: Major UI improvements and data expansion
a04fd54 - build: Include meta.json in production build
7beae5c - docs: Add comprehensive improvement documentation
9679c22 - feat: Expand meta data for all champions
3495b87 - feat: Add recommended augments and meta statistics
```

## 📈 주요 함수

### app.js 추가 함수

```javascript
// 메타 데이터 로드
async function loadMetaData()

// 챔피언 통계 조회
function getChampionStats(championId)

// 추천 증강체 계산
function getRecommendedAugments()

// 추천 증강체 UI 렌더링
function renderRecommendedAugments()

// 챔피언별 추천 아이템 조회
function getChampionTopItems(championId)

// 통계 UI 렌더링
function renderChampionStats(championId)
```

## 💾 데이터 구조

### meta.json 예시

```json
{
  "meta_version": "19.1",
  "last_updated": "2026-12-09",
  "champions": {
    "DA_19_Seraphine": {
      "name": "세라핀",
      "pick_rate": 6.8,
      "win_rate": 51.2,
      "tier": "A",
      "top_items": [
        {"item": "DA_RabadonsDeathcap", "rate": 75},
        {"item": "DA_JeweledGauntlet", "rate": 68},
        {"item": "DA_Morellonomicon", "rate": 62}
      ]
    }
  }
}
```

## 🎨 UI/UX 개선

### 추천 증강체 패널
- 파란색 테두리 (추천 항목 표시)
- 호버 시 노란색으로 변경, 확대 애니메이션
- 최대 5개 추천 표시

### 통계 색상 구분
- **S 티어**: 황금색 (#ffce67)
- **A 티어**: 파란색 (#70b9ff)
- **B 티어**: 보라색 (#d8afec)
- **C 티어**: 회색 (#aeb6b1)

## 🚀 배포

### Cloudflare Pages에 배포
```bash
npm run build
git push origin main
```

## 📝 주의사항

- meta.json은 샘플 데이터입니다
- 실제 메타는 op.gg 등에서 정기적으로 수집 필요
- 세트 19 기준으로 작성됨

## 🔮 향후 개선 계획

- [ ] op.gg API 연동으로 실시간 메타 데이터 수집
- [ ] 사용자 커스텀 메타 데이터 (로컬 저장)
- [ ] 특성별 추천 증강체 고도화
- [ ] 아이템 조합 최적화 제안
- [ ] 패치노트 기반 메타 자동 업데이트
- [ ] 관리자 UI에서 메타 데이터 직접 수정

## 📄 라이선스

MIT License

## 👨‍💻 개발자

**onechamp965** - 2026년 12월
- 추천 증강체 시스템 개발
- 메타 데이터 통합
- UI/UX 개선

---

**Live Demo**: [tft-battleboard-studio.onechaemp.chatgpt.site](https://tft-battleboard-studio.onechaemp.chatgpt.site/)

**GitHub**: [github.com/onechamp965/tft-battleboard](https://github.com/onechamp965/tft-battleboard)
