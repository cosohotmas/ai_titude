import React, { useState } from 'react';
import { FINAL_QUIZ_QUESTIONS, QuizOption } from '../data/workshopData';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Award,
} from 'lucide-react';

interface Step9FinalQuizProps {
  onPrevStep: () => void;
  onNextStep: () => void;
}

export const Step9FinalQuiz: React.FC<Step9FinalQuizProps> = ({
  onPrevStep,
  onNextStep,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, QuizOption>>({});

  const answeredCount = Object.keys(selectedAnswers).length;
  const totalCount = FINAL_QUIZ_QUESTIONS.length;
  const correctCount = Object.values(selectedAnswers).filter((opt) => opt.isCorrect).length;
  const allAnswered = answeredCount === totalCount;

  const handleSelect = (questionId: number, option: QuizOption) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Header Summary Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <span className="text-blue-700 font-bold">9단계</span>
              <span aria-hidden="true">·</span>
              <span>전체 학습 종합 평가</span>
              <span aria-hidden="true">·</span>
              <span>총 {totalCount}문항</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              전체 핵심 원칙 종합 퀴즈
            </h1>
            <p className="text-sm text-slate-600">
              2~8단계에서 익힌 역할, 보안, 4단 구조, 환각 방지, 후속 수정 전략을 종합적으로 점검합니다.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 shrink-0 flex items-center gap-4 tabular-nums">
            <div>
              <div className="text-[11px] font-medium text-slate-500">진행 현황</div>
              <div className="text-base font-bold text-slate-900">
                {answeredCount} / {totalCount} 완료
              </div>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div>
              <div className="text-[11px] font-medium text-slate-500">정답 수</div>
              <div className="text-base font-bold text-emerald-700">
                {correctCount} / {totalCount}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Comprehensive Questions */}
      <div className="space-y-5">
        {FINAL_QUIZ_QUESTIONS.map((item) => {
          const chosen = selectedAnswers[item.id];
          return (
            <section
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 tabular-nums">
                <span>
                  종합 문항 {item.id} · {item.topic}
                </span>
                {chosen && (
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      chosen.isCorrect ? 'text-emerald-700' : 'text-red-600'
                    }`}
                  >
                    {chosen.isCorrect ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        정답
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3.5 h-3.5" />
                        오답
                      </>
                    )}
                  </span>
                )}
              </div>

              <h2 className="text-base font-bold text-slate-900 leading-snug">
                {item.id}. {item.question}
              </h2>

              {item.snippet && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-xs sm:text-sm text-slate-800 leading-relaxed">
                  {item.snippet}
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5">
                {item.options.map((opt) => {
                  const isSelected = chosen?.id === opt.id;
                  let style =
                    'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 text-slate-800';
                  let badge = 'bg-slate-100 text-slate-700';

                  if (isSelected) {
                    if (opt.isCorrect) {
                      style =
                        'border-emerald-600 bg-emerald-50/50 text-slate-900 ring-1 ring-emerald-600';
                      badge = 'bg-emerald-600 text-white';
                    } else {
                      style =
                        'border-red-500 bg-red-50/50 text-slate-900 ring-1 ring-red-500';
                      badge = 'bg-red-600 text-white';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelect(item.id, opt)}
                      className={`w-full text-left p-3.5 rounded-lg border transition-all flex items-start gap-3 cursor-pointer ${style}`}
                    >
                      <span
                        className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${badge}`}
                      >
                        {opt.label}
                      </span>
                      <span className="text-sm font-medium leading-relaxed">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {chosen && (
                <div
                  className={`rounded-lg border p-3.5 text-sm leading-relaxed ${
                    chosen.isCorrect
                      ? 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50/60 border-amber-200 text-amber-950'
                  }`}
                >
                  <span className="font-bold mr-1.5">
                    {chosen.isCorrect ? '해설:' : '다시 확인:'}
                  </span>
                  {chosen.feedback}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Completion Result Callout */}
      {allAnswered && (
        <section className="bg-slate-900 text-white rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300">
              <Award className="w-4 h-4" />
              <span>9단계 종합 평가 완료</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold tabular-nums">
              총 {totalCount}문항 중 {correctCount}문항 정답 ({Math.round((correctCount / totalCount) * 100)}점)
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {correctCount === totalCount
                ? '모든 실무 핵심 원칙을 완벽하게 이해하셨습니다. 10단계에서 최종 요약과 실전 프롬프트 예제를 바로 활용해 보세요.'
                : '놓친 문항의 해설을 확인하신 뒤, 10단계 전체 요약 및 완성 프롬프트 예제로 넘어가 실무에 적용해 보세요.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>다시 풀기</span>
            </button>
            <button
              type="button"
              onClick={onNextStep}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>10단계 요약·예제 보기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Footer Navigation */}
      <div className="pt-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevStep}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>8단계로 돌아가기</span>
        </button>

        <button
          type="button"
          onClick={onNextStep}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>10단계 전체 요약 및 예제로 이동</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
