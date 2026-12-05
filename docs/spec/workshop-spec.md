# ⚙️ AI 민원 실무 워크숍 상세 기술 스펙 (Technical Spec)

> **대상 시스템**: AI 민원 실무 워크숍 웹 애플리케이션 (`React 19 + TypeScript + Vite 8 + Tailwind CSS v4`)  
> **문서 위치**: `docs/spec/workshop-spec.md`

---

## 1. 시스템 아키텍처 개요

본 애플리케이션은 **단일 페이지 상태 기반 워크숍(SPA)** 구조로 동작하며, 외부 API 의존성 없이 클라이언트 메모리 상태에서 11개 뷰(`0: Intro` + `1~10: Workshop Steps`)를 전환합니다.

```
┌──────────────────────────────────────────────────────────────────────┐
│ App.tsx (Root State Controller)                                      │
│  ├─ currentStep: 0 (Intro) | 1 (Guide) | 2..8 (Quiz) | 9 | 10       │
│  ├─ selectedCaseId: 'parking' | 'youthGrant' | 'parkFacility'        │
│  └─ stepAnswers: Record<number, QuizOption>                          │
└──────────────┬───────────────┬──────────────────┬────────────────────┘
               │               │                  │
               ▼               ▼                  ▼
        [currentStep=0]  [currentStep=1]   [currentStep=2..8]
         IntroPage.tsx    Step1Guide.tsx    StepPromptQuiz.tsx
          └─ CivilServantAvatar.tsx          └─ Prompt Assembler
               │
               ▼ (currentStep=9, 10)
       Step9FinalQuiz.tsx  ──▶  Step10Summary.tsx
```

---

## 2. 데이터 모델 명세 (`src/data/workshopData.ts`)

### 2.1 민원 사례 (`ComplaintCase`)
| 필드 | 타입 | 설명 |
|---|---|---|
| `id` | `'parking' \| 'youthGrant' \| 'parkFacility'` | 사례 식별자 |
| `category` | `string` | 분야 라벨 (`교통·생활불편`, `복지·지원사업`, `시설·안전관리`) |
| `title` | `string` | 민원 사례 제목 |
| `agency` / `department` | `string` | 가정 공공기관 및 담당 부서명 |
| `rawComplaint` | `string` | 민원 원문 텍스트 |
| `keyFacts` | `string[]` | 민원 핵심 사실 3개 |
| `policyBasis` | `string` | 기관 행정 기준 및 처리 근거 |
| `samplePrompt` | `string` | 10단계 예제용 완성 프롬프트 |
| `sampleAnswer` | `string` | 10단계 예제용 AI 생성 답변 |

### 2.2 인트로 가이드 씬 (`IntroGuideScene`)
- 총 10개 요소 (`INTRO_GUIDE_SCENES`, `step: 1..10`)
- 각 씬은 `mood` (`IntroMood`: `'wave' | 'explain' | 'focus' | 'shield' | 'heart' | 'format' | 'search' | 'polish' | 'quiz' | 'celebrate'`), `dialogue`, `highlightText`, `miniPreviewLabel`, `miniPreviewLines`를 포함합니다.

### 2.3 프롬프트 원칙 퀴즈 (`PromptQuizStep`)
- 총 7개 단계 (`step: 2..8`, `principleNumber: 1..7`)
- `getPromptSnippet(c: ComplaintCase): string` 메서드를 통해 사용자가 1단계에서 선택한 사례에 맞춰 프롬프트 블록 문자열을 동적으로 생성합니다.

### 2.4 종합 퀴즈 (`FinalQuizQuestion`) & 요약 (`SummaryPrinciple`)
- 9단계 종합 평가용 4문항 (`FINAL_QUIZ_QUESTIONS`)
- 10단계 7원칙 요약표용 7개 항목 (`SUMMARY_PRINCIPLES`)

---

## 3. 컴포넌트 상세 명세

### 3.1 `App.tsx`
- **상단 3존 헤더 (`h-14`, `sticky top-0`)**:
  - 좌측: 브랜드 타이틀 (`AI 민원 실무 워크숍` → 클릭 시 `currentStep = 0` 복귀)
  - 중앙: 5개 단일 행 내비게이션 (`소개`, `1단계 안내`, `2~8단계 프롬프트`, `9단계 종합 퀴즈`, `10단계 요약·예제`)
  - 우측: 단일 액션 버튼 (`currentStep === 0`일 때 `1단계 시작하기`, 그 외 `처음으로`)
- **10단계 진행 스텝퍼**: `currentStep >= 1`일 때만 렌더링되며, 2~8단계 정답 완료 시 해당 단계 버튼에 체크 아이콘 및 에메랄드 강조를 표시합니다.

### 3.2 `IntroPage.tsx` & `CivilServantAvatar.tsx`
- **레이아웃 순서 (모바일·데스크톱 공통 수직 흐름, `max-w-4xl mx-auto`)**:
  1. 상단 소개 카드: 워크숍 태그라인, 헤드라인, 설명 문구
  2. 중단 챗봇 가이드 카드: `김주무관` SVG 아바타(`CivilServantAvatar`), 말풍선, 다크 터미널 스타일 미니 미리보기, 수동 컨트롤(`이전 단계`, `다음 단계 보기`, `바로 1단계로 이동`, `1~10단계` 점프 버튼)
  3. 하단 3구간 요약 카드: `1단계`, `2~8단계`, `9~10단계` 요약 및 `1단계 실습 시작하기` CTA
- **자동 재생 비활성화**: 타이머 기반 자동 전환을 사용하지 않으며, 사용자의 명시적 클릭으로만 씬 인덱스(`sceneIndex: 0..9`)가 변경됩니다.

### 3.3 `Step1Guide.tsx`
- 과제 1 목표 및 제출 기준(`민원 내용 원문 + AI 작성 답변`) 요약
- `/assets/aistudio/image_befdc900.png` 토글 미리보기(이미지 로드 실패 시 텍스트 폴백 렌더링)
- 3종 민원 사례 선택 버튼 및 하단 원문 미리보기

### 3.4 `StepPromptQuiz.tsx` (2~8단계)
- 데스크톱 12컬럼 그리드(`lg:col-span-7` 퀴즈 스테이지 + `lg:col-span-5` 실시간 조립 보드)
- 정답/오답 선택 시 즉시 피드백 배너 렌더링
- 조립 보드 항목 클릭 시 `onJumpToStep(step)`으로 해당 단계 즉시 이동 가능

### 3.5 `Step9FinalQuiz.tsx` (9단계)
- 4문항 개별 선택 상태(`selectedAnswers`) 관리
- 상단 현황판(`answeredCount / 4 완료`, `correctCount / 4 정답`) 실시간 갱신
- 4문항 모두 응답 시 점수 요약 배너(`100점` 기준 백분율) 및 `다시 풀기` 제공

### 3.6 `Step10Summary.tsx` (10단계)
- 7원칙 요약 테이블(`SUMMARY_PRINCIPLES`)
- 3종 사례 탭 전환 및 `navigator.clipboard.writeText` 기반 원클릭 복사(`프롬프트`, `답변`, `과제 제출 양식 통째로`)
- 실시간 입력 폼 기반 맞춤 프롬프트 생성기(`customAgency`, `customDept`, `customSummary`, `customPolicy`, `customTone`)
- 4개 항목 최종 셀프 점검표(`checkedItems`)

---

## 4. 디자인 토큰 및 스타일 규격 (`src/index.css`)

- **폰트**: `--font-sans` (`Plus Jakarta Sans`, `Noto Sans KR`), `--font-mono` (`IBM Plex Mono`)
- **색상 체계 (60-30-10)**:
  - 배경 캔버스: `#F8FAFC` (`bg-slate-50`)
  - 표면 & 보더: `#FFFFFF`, `#F1F5F9`, `#E2E8F0` (`border-slate-200`)
  - 주 강조색: `#1D4ED8` (`bg-blue-700`, `text-blue-700`)
  - 상태 강조색: 정답/완료 `#059669` (`emerald-600/700`), 오답/경고 `#DC2626` / `#D97706` (항상 아이콘 및 텍스트 라벨 병기)
