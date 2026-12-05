/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  COMPLAINT_CASES,
  CaseId,
  PROMPT_QUIZ_STEPS,
  QuizOption,
} from './data/workshopData';
import { IntroPage } from './components/IntroPage';
import { Step1Guide } from './components/Step1Guide';
import { StepPromptQuiz } from './components/StepPromptQuiz';
import { Step9FinalQuiz } from './components/Step9FinalQuiz';
import { Step10Summary } from './components/Step10Summary';
import { Check } from 'lucide-react';

const STEP_LABELS: Record<number, string> = {
  1: '과제 안내',
  2: '역할 부여',
  3: '맥락·쟁점',
  4: '보안·비식별',
  5: '4단 구조',
  6: '형식·분량',
  7: '환각 통제',
  8: '반복 개선',
  9: '종합 퀴즈',
  10: '요약·예제',
};

export default function App() {
  // 0 = Intro video guide page, 1..10 = 10 workshop steps
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedCaseId, setSelectedCaseId] = useState<CaseId>('parking');
  const [stepAnswers, setStepAnswers] = useState<Record<number, QuizOption>>({});

  const completedPromptSteps = Object.entries(stepAnswers)
    .filter(([, opt]) => opt.isCorrect)
    .map(([stepStr]) => Number(stepStr));

  const goToStep = (step: number) => {
    const clamped = Math.max(0, Math.min(10, step));
    setCurrentStep(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPromptOption = (step: number, option: QuizOption) => {
    setStepAnswers((prev) => ({
      ...prev,
      [step]: option,
    }));
  };

  const handleRestartAll = () => {
    setStepAnswers({});
    setCurrentStep(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentPromptQuiz = PROMPT_QUIZ_STEPS.find(
    (item) => item.step === currentStep
  );

  const selectedCase = COMPLAINT_CASES[selectedCaseId];

  const isPhaseActive = (phase: 'intro' | 'guide' | 'prompt' | 'final' | 'summary') => {
    if (phase === 'intro') return currentStep === 0;
    if (phase === 'guide') return currentStep === 1;
    if (phase === 'prompt') return currentStep >= 2 && currentStep <= 8;
    if (phase === 'final') return currentStep === 9;
    return currentStep === 10;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => goToStep(0)}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            AI 민원 실무 워크숍
          </button>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav
            aria-label="워크숍 단계 탐색"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => goToStep(0)}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                isPhaseActive('intro')
                  ? 'border-blue-700 text-blue-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              소개
            </button>
            <button
              type="button"
              onClick={() => goToStep(1)}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                isPhaseActive('guide')
                  ? 'border-blue-700 text-blue-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              1단계 안내
            </button>
            <button
              type="button"
              onClick={() => goToStep(currentStep >= 2 && currentStep <= 8 ? currentStep : 2)}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                isPhaseActive('prompt')
                  ? 'border-blue-700 text-blue-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              2~8단계 프롬프트
            </button>
            <button
              type="button"
              onClick={() => goToStep(9)}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                isPhaseActive('final')
                  ? 'border-blue-700 text-blue-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              9단계 종합 퀴즈
            </button>
            <button
              type="button"
              onClick={() => goToStep(10)}
              className={`py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors border-b-2 ${
                isPhaseActive('summary')
                  ? 'border-blue-700 text-blue-700 font-semibold'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              10단계 요약·예제
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            {currentStep === 0 ? (
              <button
                type="button"
                onClick={() => goToStep(1)}
                className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                1단계 시작하기
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRestartAll}
                className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                처음으로
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container (Desktop 1200px) */}
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Intro Guide Landing Page */}
        {currentStep === 0 && (
          <IntroPage
            onStartStep1={() => goToStep(1)}
            onJumpToStep={goToStep}
          />
        )}

        {/* 10-Step Interactive Stepper Bar (shown during Steps 1..10) */}
        {currentStep >= 1 && (
          <section
            aria-label="10단계 진행률"
            className="bg-white border border-slate-200 rounded-xl p-3 sm:p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-2.5 px-1 tabular-nums">
              <span className="font-semibold text-slate-800">
                과제 1 · AI를 활용한 민원 답변 작성 (현재 {currentStep} / 10단계)
              </span>
              <div className="flex items-center gap-3">
                <span>프롬프트 원칙 완료 {completedPromptSteps.length} / 7</span>
                <button
                  type="button"
                  onClick={() => goToStep(0)}
                  className="text-blue-700 hover:underline font-medium cursor-pointer whitespace-nowrap"
                >
                  가이드 영상 보기
                </button>
              </div>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
              {Array.from({ length: 10 }, (_, idx) => idx + 1).map((step) => {
                const isCurrent = step === currentStep;
                const isDone =
                  step >= 2 && step <= 8 && completedPromptSteps.includes(step);

                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => goToStep(step)}
                    className={`px-2 py-2 rounded-lg border text-center transition-colors cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      isCurrent
                        ? 'border-blue-700 bg-blue-700 text-white font-bold'
                        : isDone
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-800 hover:bg-emerald-100/70 font-semibold'
                        : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 font-medium'
                    }`}
                  >
                    <span className="text-xs tabular-nums flex items-center gap-1">
                      {isDone && !isCurrent && <Check className="w-3 h-3" />}
                      {step}
                    </span>
                    <span className="text-[10px] leading-none truncate max-w-full hidden sm:block">
                      {STEP_LABELS[step]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Active Step Content */}
        {currentStep === 1 && (
          <Step1Guide
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
            onStartStep2={() => goToStep(2)}
          />
        )}

        {currentStep >= 2 && currentStep <= 8 && currentPromptQuiz && (
          <StepPromptQuiz
            currentStepData={currentPromptQuiz}
            selectedCase={selectedCase}
            selectedOptionId={stepAnswers[currentStep]?.id}
            completedSteps={completedPromptSteps}
            onSelectOption={handleSelectPromptOption}
            onPrevStep={() => goToStep(currentStep - 1)}
            onNextStep={() => goToStep(currentStep + 1)}
            onJumpToStep={goToStep}
          />
        )}

        {currentStep === 9 && (
          <Step9FinalQuiz
            onPrevStep={() => goToStep(8)}
            onNextStep={() => goToStep(10)}
          />
        )}

        {currentStep === 10 && (
          <Step10Summary
            selectedCaseId={selectedCaseId}
            onSelectCase={setSelectedCaseId}
            onPrevStep={() => goToStep(9)}
            onRestartAll={handleRestartAll}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="w-full py-5 border-t border-slate-200 bg-white text-center text-xs text-slate-500">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>AI와 함께하는 슬기로운 직무 생활 · 과제 1 민원 답변 작성 실습</span>
          <span>소개 · 1단계 안내 · 2~8단계 프롬프트 퀴즈 · 9단계 종합 평가 · 10단계 요약 및 예제</span>
        </div>
      </footer>
    </div>
  );
}
