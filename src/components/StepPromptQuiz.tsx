import React from 'react';
import {
  ComplaintCase,
  PROMPT_QUIZ_STEPS,
  PromptQuizStep,
  QuizOption,
} from '../data/workshopData';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Lock,
  Check,
  Terminal,
} from 'lucide-react';

interface StepPromptQuizProps {
  currentStepData: PromptQuizStep;
  selectedCase: ComplaintCase;
  selectedOptionId?: string;
  completedSteps: number[];
  onSelectOption: (step: number, option: QuizOption) => void;
  onPrevStep: () => void;
  onNextStep: () => void;
  onJumpToStep: (step: number) => void;
}

export const StepPromptQuiz: React.FC<StepPromptQuizProps> = ({
  currentStepData,
  selectedCase,
  selectedOptionId,
  completedSteps,
  onSelectOption,
  onPrevStep,
  onNextStep,
  onJumpToStep,
}) => {
  const selectedOption = currentStepData.options.find(
    (opt) => opt.id === selectedOptionId
  );

  const isCurrentAnsweredCorrectly = Boolean(selectedOption?.isCorrect);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left/Main Zone (65%): Interactive Prompt Principle Quiz */}
      <div className="lg:col-span-7 space-y-5">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
          {/* Step Metadata Line (Zero-pill) */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
            <div className="flex items-center gap-2 font-medium">
              <span className="text-blue-700 font-bold">
                {currentStepData.step}단계
              </span>
              <span aria-hidden="true">·</span>
              <span>프롬프트 작성 핵심 원칙 {currentStepData.principleNumber}/7</span>
            </div>
            <span>실습 사례: {selectedCase.category}</span>
          </div>

          {/* Principle Title & Concept Summary */}
          <div className="space-y-2.5">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug">
              {currentStepData.title}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {currentStepData.conceptSummary}
            </p>
          </div>

          {/* Context Callout (No thick left accent border) */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
            <div className="text-xs font-semibold text-slate-500">
              현업 상황 · {selectedCase.agency} {selectedCase.department}
            </div>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              {currentStepData.contextExample}
            </p>
          </div>

          {/* Quiz Question */}
          <div className="space-y-3 pt-1">
            <h2 className="text-base font-bold text-slate-900 leading-snug">
              Q. {currentStepData.question}
            </h2>

            {/* 4 Options */}
            <div className="space-y-2.5">
              {currentStepData.options.map((option) => {
                const isSelected = selectedOptionId === option.id;
                let borderStyle =
                  'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 text-slate-800';
                let badgeStyle = 'bg-slate-100 text-slate-700';

                if (isSelected) {
                  if (option.isCorrect) {
                    borderStyle =
                      'border-emerald-600 bg-emerald-50/50 text-slate-900 ring-1 ring-emerald-600';
                    badgeStyle = 'bg-emerald-600 text-white';
                  } else {
                    borderStyle =
                      'border-red-500 bg-red-50/50 text-slate-900 ring-1 ring-red-500';
                    badgeStyle = 'bg-red-600 text-white';
                  }
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectOption(currentStepData.step, option)}
                    className={`w-full text-left p-4 rounded-lg border transition-all flex items-start gap-3.5 cursor-pointer ${borderStyle}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${badgeStyle}`}
                    >
                      {option.label}
                    </span>
                    <span className="text-sm font-medium leading-relaxed">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dual-coded Feedback Banner */}
          {selectedOption && (
            <div
              className={`rounded-lg border p-4 space-y-2 ${
                selectedOption.isCorrect
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/70 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {selectedOption.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>정답입니다 · 프롬프트 블록이 조립되었습니다</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>다시 확인해 보세요 · 실무 팁</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed">
                {selectedOption.feedback}
              </p>
            </div>
          )}

          {/* Bottom Step Navigation */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onPrevStep}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>이전 단계</span>
            </button>

            <button
              type="button"
              onClick={onNextStep}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                isCurrentAnsweredCorrectly
                  ? 'bg-blue-700 hover:bg-blue-800 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              <span>
                {currentStepData.step === 8
                  ? '9단계 종합 퀴즈로 이동'
                  : `${currentStepData.step + 1}단계로 이동`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Zone (35%): Live Cumulative Prompt Assembler */}
      <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3.5">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-blue-700" />
            <h3 className="text-sm font-bold text-slate-900">
              실시간 민원 프롬프트 조립 보드
            </h3>
          </div>
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            {completedSteps.length} / 7 완료
          </span>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          2~8단계 퀴즈 정답을 맞힐 때마다 선택한 민원 사례({selectedCase.category})에
          맞는 실무 프롬프트 블록이 아래에 순서대로 완성됩니다.
        </p>

        <div className="space-y-2.5">
          {PROMPT_QUIZ_STEPS.map((quizStep) => {
            const isUnlocked = completedSteps.includes(quizStep.step);
            const isCurrent = quizStep.step === currentStepData.step;
            const snippet = quizStep.getPromptSnippet(selectedCase);

            return (
              <div
                key={quizStep.step}
                onClick={() => onJumpToStep(quizStep.step)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onJumpToStep(quizStep.step);
                  }
                }}
                className={`rounded-lg border p-3.5 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-blue-600 bg-blue-50/30'
                    : isUnlocked
                    ? 'border-emerald-200 bg-emerald-50/30'
                    : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-slate-800 tabular-nums">
                    {quizStep.step}단계 · {quizStep.promptBlockTitle}
                  </span>
                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <Check className="w-3.5 h-3.5" />
                      조립됨
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                      <Lock className="w-3 h-3" />
                      {isCurrent ? '진행 중' : '대기'}
                    </span>
                  )}
                </div>

                {isUnlocked ? (
                  <pre className="text-xs font-mono text-slate-700 whitespace-pre-wrap leading-relaxed bg-white border border-slate-200/80 rounded p-2.5">
                    {snippet}
                  </pre>
                ) : (
                  <p className="text-xs text-slate-400">
                    {isCurrent
                      ? '현재 퀴즈의 정답을 선택하면 프롬프트 블록이 채워집니다.'
                      : '퀴즈를 완료하면 실전 프롬프트 문장이 공개됩니다.'}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
};
