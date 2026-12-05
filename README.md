# 🏛️ AI 민원 실무 워크숍 (`AI-titude`)

> **"딱딱한 민원 과제, 신입 주무관과 10단계로 쉽게 끝내요!"**  
> **「AI와 함께하는 슬기로운 직무 생활」 — 과제 1. AI를 활용한 공공기관 민원 답변 작성**을 목표로 구성된 10단계 인터랙티브 현업 실습 웹앱입니다.

### 🌐 [👉 배포 사이트 바로가기 (Live Demo): https://aititude.vercel.app/](https://aititude.vercel.app/)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-aititude.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://aititude.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-cosohotmas%2Fai__titude-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/cosohotmas/ai_titude.git)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12.23-FF0055?logo=framer&logoColor=white)](https://motion.dev/)

---

## 🖥️ 서비스 미리보기 (Preview)

[![AI 민원 실무 워크숍 Live Preview](./preview.jpg)](https://aititude.vercel.app/)  
> 🔗 **[https://aititude.vercel.app/](https://aititude.vercel.app/)**  
> *(위 이미지를 클릭하면 실제 배포된 실습 워크숍 페이지로 바로 이동합니다.)*

---

## 📌 프로젝트 소개 (About Project)

공공기관 실무자 및 직무 교육 수강생이 생성형 AI(ChatGPT, Claude, Gemini 등)를 활용해 **실제 민원 답변을 안전하고 설득력 있게 작성**할 수 있도록 설계된 단계별 실습형 웹 애플리케이션입니다.

단순히 이론을 읽거나 단발성 질문을 던지는 데 그치지 않고, **인트로 가이드 → 1단계 과제 안내 및 사례 선택 → 2~8단계 프롬프트 작성법 7원칙 퀴즈 및 실시간 프롬프트 조립 → 9단계 종합 실전 평가 → 10단계 전체 요약·완성 예제·맞춤 생성기**로 이어지는 10단계 커리큘럼을 제공합니다.

- **배포 URL:** [https://aititude.vercel.app/](https://aititude.vercel.app/)
- **GitHub 저장소:** [https://github.com/cosohotmas/ai_titude.git](https://github.com/cosohotmas/ai_titude.git)

---

## 🧭 10단계 워크숍 흐름 (Workshop Flow)

| 단계 | 구성 | 주요 학습 및 실습 내용 |
|---|---|---|
| **인트로** | 신입 주무관 챗봇 가이드 | 사원증을 멘 신입 주무관(`김주무관`) 캐릭터가 1~10단계 전체 진행 방식을 수동 넘김(`이전 단계` / `다음 단계 보기`) 씬으로 안내 |
| **1단계** | 과제 안내 및 민원 선택 | 과제 1 목표 및 원문 안내문 확인, 3종 공공기관 민원 시나리오(불법 주정차·청년 월세·공원 시설 보수) 중 실습 대상 선택 |
| **2단계** | 프롬프트 원칙 1 · 역할 부여 | 공공기관 표준 공문서 어조를 이끌어내는 페르소나(`Role`) 지정 퀴즈 및 블록 조립 |
| **3단계** | 프롬프트 원칙 2 · 맥락 분리 | 감정적 민원 원문에서 핵심 쟁점과 행정 근거를 구분해 입력하는 전략 학습 |
| **4단계** | 프롬프트 원칙 3 · 보안·비식별화 | 민원인 성명, 연락처, 상세주소 마스킹(`[민원인 A]`) 보안 수칙 점검 |
| **5단계** | 프롬프트 원칙 4 · 4단 답변 구조 | `공감·사과 → 근거 설명 → 대안·일정 제시 → 정중한 마무리` 응대 구조 설계 |
| **6단계** | 프롬프트 원칙 5 · 형식·분량 제어 | 국민신문고·공식 답변란에 바로 적용 가능한 550~700자 분량 및 포맷 제약 설정 |
| **7단계** | 프롬프트 원칙 6 · 환각 통제 | 가짜 조례 번호·허위 연락처 생성을 막는 `[담당자 연락처 기재]` 빈칸 표기 지침 |
| **8단계** | 프롬프트 원칙 7 · 반복 개선 | 1차 초안 검토 후 어조·어휘 난이도를 교정하는 후속 프롬프트 전략 학습 |
| **9단계** | 전체 종합 퀴즈 | 결함 프롬프트 진단, 거절 민원 응대, 최종 검수, 후속 수정 등 종합 4문항 평가 |
| **10단계** | 전체 요약 & 실전 예제 | 7원칙 요약표, 3대 사례 완성 프롬프트·답변 원클릭 복사, 맞춤형 프롬프트 생성기, 제출 전 체크리스트 |

---

## ✨ 핵심 기능 (Key Features)

### 1. 🧑‍💼 사원증 멘 신입 주무관 캐릭터 가이드 (IntroPage)
- 인트로 최상단 소개글 아래 배치된 인터랙티브 가이드 스테이지에서 `김주무관` 캐릭터가 단계별 표정 변화(인사, 집중, 보안 방패, 공감 하트, 돋보기, 축하 등)와 대사로 1~10단계를 친근하게 설명합니다.
- 자동 재생 없이 사용자가 직접 **이전 단계 / 다음 단계 보기 / 1~10단계 버튼**을 눌러 원하는 속도로 살펴보고, 언제든 **1단계 실습 시작하기**로 바로 이동할 수 있습니다.

### 2. 🧩 실시간 민원 프롬프트 조립 보드 (Steps 2~8)
- 좌측에서 4지선다 퀴즈를 풀면 즉시 정답/오답 실무 해설이 표시되며, 우측 **실시간 민원 프롬프트 조립 보드**에 1단계에서 선택한 민원 사례 맞춤형 프롬프트 블록이 순서대로 채워집니다.

### 3. 📝 종합 실전 평가 및 즉시 해설 (Step 9)
- 잘못 작성된 프롬프트에서 개인정보 유출·환각 유도 등 결함을 진단하는 4개 종합 문항을 통해 실무 적용 준비도를 점검합니다.

### 4. 🛠️ 과제 1 완성 키트 & 맞춤 프롬프트 생성기 (Step 10)
- **3종 민원 사례별 완성 프롬프트 + AI 생성 답변 예시** 및 **과제 1 제출 양식 통째로 복사** 기능 제공
- 기관명, 담당 부서명, 민원 요지, 행정 근거, 어조(공감·위로형 / 원칙·정중형 / 절차·안내형)를 직접 입력해 즉시 복사 가능한 **맞춤형 프롬프트 생성기** 탑재
- 개인정보 마스킹·사실관계 검수 여부를 점검하는 **최종 셀프 점검표** 제공

---

## 🛠️ 기술 스택 (Tech Stack)

| 구분 | 기술 / 라이브러리 |
|---|---|
| **배포 환경** | [Vercel](https://vercel.com/) ([https://aititude.vercel.app/](https://aititude.vercel.app/)) |
| **Framework** | [React 19](https://react.dev/) + [Vite 8](https://vitejs.dev/) |
| **Language** | [TypeScript 7](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) |
| **Animation** | [Motion (v12)](https://motion.dev/) |
| **Icons** | [Lucide React](https://lucide.dev/) |

---

## 📂 프로젝트 구조 (Directory Structure)

```bash
ai_titude/
├── docs/                           # 기획서, PRD, 상세 스펙 문서
│   ├── spec/
│   │   └── workshop-spec.md        # 컴포넌트·상태·데이터 상세 기술 명세
│   ├── 기획서.md                    # 프로젝트 기획 배경, 목표, 10단계 구성안
│   └── prd.md                      # 제품 요구사항 정의서 (PRD)
├── public/
│   ├── assets/aistudio/            # 과제 안내 참고 이미지 에셋
│   └── preview.jpg                 # 배포 프리뷰 이미지
├── index.html                      # HTML 엔트리 포인트 & Google Fonts/메타태그
├── metadata.json                   # 앱 메타데이터
├── package.json                    # 의존성 및 스크립트
├── tsconfig.json                   # TypeScript 설정
├── vite.config.ts                  # Vite 설정
└── src/
    ├── App.tsx                     # 상단 3존 네비게이션 & 0~10단계 상태 라우팅
    ├── main.tsx                    # React Root 마운트
    ├── index.css                   # Tailwind CSS v4 및 폰트 토큰
    ├── data/
    │   └── workshopData.ts         # 인트로 10씬, 3대 민원 사례, 2~8단계·9단계 퀴즈, 요약 데이터
    └── components/
        ├── CivilServantAvatar.tsx  # 사원증 멘 신입 주무관 SVG 감정 애니메이션 캐릭터
        ├── IntroPage.tsx           # 인트로 10단계 수동 가이드 & 워크숍 요약 랜딩
        ├── Step1Guide.tsx          # 1단계: 과제 안내 및 3종 민원 사례 선택
        ├── StepPromptQuiz.tsx      # 2~8단계: 7원칙 퀴즈 & 실시간 프롬프트 조립 보드
        ├── Step9FinalQuiz.tsx      # 9단계: 전체 종합 4문항 실전 평가
        └── Step10Summary.tsx       # 10단계: 7원칙 요약표, 예제 복사, 맞춤 프롬프트 생성기
```

---

## 📚 기획 및 기술 문서 (Documentation)

- [📄 서비스 기획서 (`docs/기획서.md`)](./docs/기획서.md)
- [📋 제품 요구사항 정의서 (`docs/prd.md`)](./docs/prd.md)
- [⚙️ 상세 기술 스펙 (`docs/spec/workshop-spec.md`)](./docs/spec/workshop-spec.md)

---

## 🚀 로컬 실행 방법 (Getting Started)

```bash
# 1. 저장소 클론
git clone https://github.com/cosohotmas/ai_titude.git
cd ai_titude

# 2. 의존성 설치
npm install

# 3. 개발 서버 실행 (Port 3000)
npm run dev

# 4. 타입 검사 및 프로덕션 빌드
npm run lint
npm run build
```
