import React, { useState } from 'react';
import {
  COMPLAINT_CASES,
  CaseId,
  SUMMARY_PRINCIPLES,
} from '../data/workshopData';
import {
  Copy,
  Check,
  ArrowLeft,
  RotateCcw,
  FileCheck2,
  ClipboardList,
  SlidersHorizontal,
} from 'lucide-react';

interface Step10SummaryProps {
  selectedCaseId: CaseId;
  onSelectCase: (id: CaseId) => void;
  onPrevStep: () => void;
  onRestartAll: () => void;
}

export const Step10Summary: React.FC<Step10SummaryProps> = ({
  selectedCaseId,
  onSelectCase,
  onPrevStep,
  onRestartAll,
}) => {
  const [copiedTarget, setCopiedTarget] = useState<string | null>(null);

  // Interactive Custom Prompt Builder State
  const [customAgency, setCustomAgency] = useState('부산광역시 OO구청');
  const [customDept, setCustomDept] = useState('민원봉사과');
  const [customSummary, setCustomSummary] = useState(
    '공원 내 야간 가로등 고장 및 산책로 안전 점검 요청'
  );
  const [customPolicy, setCustomPolicy] = useState(
    '익일 현장 확인 후 임시 안전조치 시행, 5영업일 이내 부품 교체 완료 예정'
  );
  const [customTone, setCustomTone] = useState<'empathetic' | 'firm' | 'informative'>(
    'empathetic'
  );

  // Pre-submission Checklist State
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    privacy: false,
    factCheck: false,
    structure: false,
    bothIncluded: false,
  });

  const activeCase = COMPLAINT_CASES[selectedCaseId];

  const toneDescriptionMap = {
    empathetic: '공감과 위로가 충분히 담긴 따뜻하고 정중한 표준 경어체',
    firm: '원칙과 기준을 차분하고 명확하게 전달하되 예의를 지키는 표준 경어체',
    informative: '절차·일정·대안을 간결하고 이해하기 쉽게 안내하는 실무형 경어체',
  };

  const generatedCustomPrompt = `[역할]
당신은 10년 경력의 ${customAgency} ${customDept} 민원 담당 주무관입니다.

[민원 정보 (개인정보 비식별화 완료)]
- 민원인: [민원인]
- 민원 요지: ${customSummary}

[행정 사실 및 처리 근거]
- ${customPolicy}

[답변 작성 원칙]
1. 4단 구성: ① 민원인의 불편·우려에 대한 공감 → ② 관련 기준·현황 설명 → ③ 구체적인 조치 계획 또는 현실적 대안 안내 → ④ 정중한 마무리 및 담당 부서 안내.
2. 어조: ${toneDescriptionMap[customTone]}.
3. 분량 및 형식: 공백 포함 550~700자 내외, 3~4개 단락, 불필요한 이모지 및 마크다운 기호(**) 금지.
4. 환각 방지: 제공된 사실 외의 가짜 조례 번호·처리 날짜·전화번호를 임의로 생성하지 말고, 확인이 필요한 정보는 [담당자 연락처 기재]로 표기할 것.`;

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(key);
      setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      // Fallback ignored in restricted clipboard environments
    }
  };

  const fullSubmissionTemplate = `[과제 1. AI를 활용한 민원 답변 작성 제출 양식]

1. 가상의 소속 기관 및 부서
- ${activeCase.agency} ${activeCase.department}

2. 민원 내용 (원문)
${activeCase.rawComplaint}

3. AI 활용 시 입력한 프롬프트
${activeCase.samplePrompt}

4. AI를 활용하여 작성·검수한 최종 민원 답변
${activeCase.sampleAnswer}`;

  const checklistItems = [
    {
      id: 'privacy',
      label: '민원인의 실명, 연락처, 상세주소, 차량번호 등 개인정보가 비식별화되었는가?',
    },
    {
      id: 'factCheck',
      label: 'AI가 생성한 법령·조례·부서명·처리 기한·전화번호에 환각(오류)이 없는지 직접 확인했는가?',
    },
    {
      id: 'structure',
      label: '공감 → 근거 설명 → 대안·일정 안내 → 정중한 마무리 4단 구조가 자연스럽게 이어지는가?',
    },
    {
      id: 'bothIncluded',
      label: '과제 제출 시 [민원 내용 원문]과 [AI로 작성한 답변] 두 가지를 모두 포함하여 정리했는가?',
    },
  ];

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCheckCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
          <span className="text-blue-700 font-bold">10단계</span>
          <span aria-hidden="true">·</span>
          <span>전체 학습 내용 요약 및 실전 프롬프트 예제</span>
          <span aria-hidden="true">·</span>
          <span>과제 1 완성 키트</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          민원 답변 AI 프롬프트 최종 요약 & 실전 예제
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
          1~9단계에서 학습한 핵심 원칙을 한눈에 정리하고, 바로 복사해 쓸 수 있는 3가지
          민원 사례별 프롬프트·답변 완성 예제와 맞춤형 프롬프트 생성기를 제공합니다.
        </p>
      </section>

      {/* Part 1: 7 Principles Summary Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-blue-700" />
          <h2 className="text-lg font-bold text-slate-900">
            전체 학습 요약 · 공공기관 민원 프롬프트 7원칙
          </h2>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4 w-16 tabular-nums">단계</th>
                <th className="py-3 px-4 w-48">핵심 원칙</th>
                <th className="py-3 px-4">실무 적용 포인트</th>
                <th className="py-3 px-4">프롬프트 지시 요령</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {SUMMARY_PRINCIPLES.map((item) => (
                <tr key={item.number} className="hover:bg-slate-50/60">
                  <td className="py-3.5 px-4 font-bold text-blue-700 tabular-nums">
                    {item.number + 1}단계
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    {item.title}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 leading-relaxed">
                    {item.keyPoint}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">
                    {item.templateSnippet}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Part 2: Complete Prompt & AI Answer Examples (3 Cases) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              실전 프롬프트 & AI 작성 답변 예제 (과제 1 참고용)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              유형별 탭을 눌러 민원 원문, 완성 프롬프트, AI 생성 답변 예시를 비교해 보세요.
            </p>
          </div>

          {/* Interactive Case Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
            {Object.values(COMPLAINT_CASES).map((c) => {
              const active = c.id === selectedCaseId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCase(c.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {c.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Raw Complaint Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
          <div className="text-xs font-semibold text-slate-500">
            민원 원문 · {activeCase.agency} {activeCase.department}
          </div>
          <p className="text-sm text-slate-800 leading-relaxed">
            “{activeCase.rawComplaint}”
          </p>
        </div>

        {/* Side-by-side Prompt & Output */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Prompt Box */}
          <div className="border border-slate-200 rounded-lg flex flex-col bg-slate-50/50">
            <div className="px-4 py-3 border-b border-slate-200 bg-white rounded-t-lg flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">
                입력 프롬프트 (Prompt)
              </span>
              <button
                type="button"
                onClick={() => copyText('samplePrompt', activeCase.samplePrompt)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                {copiedTarget === 'samplePrompt' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>프롬프트 복사</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-700 whitespace-pre-wrap leading-relaxed flex-1">
              {activeCase.samplePrompt}
            </pre>
          </div>

          {/* Sample AI Answer Box */}
          <div className="border border-slate-200 rounded-lg flex flex-col bg-white">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 rounded-t-lg flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">
                AI 생성 민원 답변 예시 (Output)
              </span>
              <button
                type="button"
                onClick={() => copyText('sampleAnswer', activeCase.sampleAnswer)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-700 transition-colors cursor-pointer"
              >
                {copiedTarget === 'sampleAnswer' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">복사됨</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>답변 복사</span>
                  </>
                )}
              </button>
            </div>
            <div className="p-4 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed flex-1">
              {activeCase.sampleAnswer}
            </div>
          </div>
        </div>

        {/* Full Assignment Submission Copy Bar */}
        <div className="bg-blue-50/60 border border-blue-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-sm font-bold text-slate-900">
              과제 1 제출 양식 통째로 복사하기
            </div>
            <p className="text-xs text-slate-600">
              민원 원문, 입력 프롬프트, AI 생성 답변이 한 번에 정리된 텍스트를 복사합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => copyText('fullTemplate', fullSubmissionTemplate)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            {copiedTarget === 'fullTemplate' ? (
              <>
                <Check className="w-4 h-4" />
                <span>제출 양식 복사 완료</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>과제 제출 양식 복사</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* Part 3: Custom Prompt Builder for Own Practice */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-blue-700" />
          <div className="space-y-0.5">
            <h2 className="text-lg font-bold text-slate-900">
              나만의 민원 프롬프트 직접 조립하기 (실전 생성기)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              본인의 업무나 과제에 맞게 내용을 수정하면 ChatGPT·Claude·Gemini에 바로 입력할 프롬프트가 완성됩니다.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">가정 기관명</span>
                <input
                  type="text"
                  value={customAgency}
                  onChange={(e) => setCustomAgency(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-semibold text-slate-700">담당 부서명</span>
                <input
                  type="text"
                  value={customDept}
                  onChange={(e) => setCustomDept(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">
                민원 요지 (개인정보는 비식별화하여 입력)
              </span>
              <textarea
                rows={2}
                value={customSummary}
                onChange={(e) => setCustomSummary(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700">
                기관 행정 사실 · 처리 계획 및 대안
              </span>
              <textarea
                rows={2}
                value={customPolicy}
                onChange={(e) => setCustomPolicy(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </label>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-700 block">
                답변 어조 선택
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'empathetic' as const, label: '공감·위로형' },
                  { id: 'firm' as const, label: '원칙·정중형' },
                  { id: 'informative' as const, label: '절차·안내형' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCustomTone(t.id)}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      customTone === t.id
                        ? 'border-blue-700 bg-blue-50 text-blue-800'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 border border-slate-200 rounded-lg bg-slate-50 flex flex-col">
            <div className="px-4 py-3 border-b border-slate-200 bg-white rounded-t-lg flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">
                실시간 조립된 맞춤 프롬프트
              </span>
              <button
                type="button"
                onClick={() => copyText('customPrompt', generatedCustomPrompt)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {copiedTarget === 'customPrompt' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>복사 완료</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>프롬프트 복사하기</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed">
              {generatedCustomPrompt}
            </pre>
          </div>
        </div>
      </section>

      {/* Part 4: Pre-Submission Final Checklist */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-slate-900">
              과제 제출 전 최종 셀프 점검표
            </h2>
          </div>
          <span className="text-xs font-bold text-emerald-700 tabular-nums">
            {completedCheckCount} / {checklistItems.length} 확인
          </span>
        </div>

        <div className="space-y-2.5">
          {checklistItems.map((item) => {
            const isChecked = Boolean(checkedItems[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`w-full text-left p-3.5 rounded-lg border transition-colors flex items-center gap-3 cursor-pointer ${
                  isChecked
                    ? 'border-emerald-300 bg-emerald-50/50 text-slate-900'
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                    isChecked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className="text-sm font-medium leading-snug">{item.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onPrevStep}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>9단계 종합 퀴즈로</span>
        </button>

        <button
          type="button"
          onClick={onRestartAll}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>1단계부터 다시 학습하기</span>
        </button>
      </div>
    </div>
  );
};
