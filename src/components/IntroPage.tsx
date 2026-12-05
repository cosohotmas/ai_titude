import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INTRO_GUIDE_SCENES } from '../data/workshopData';
import { CivilServantAvatar } from './CivilServantAvatar';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';

interface IntroPageProps {
  onStartStep1: () => void;
  onJumpToStep: (step: number) => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({
  onStartStep1,
  onJumpToStep,
}) => {
  const [sceneIndex, setSceneIndex] = useState(0);

  const currentScene = INTRO_GUIDE_SCENES[sceneIndex];
  const isFirstScene = sceneIndex === 0;
  const isLastScene = sceneIndex === INTRO_GUIDE_SCENES.length - 1;

  const handlePrevScene = () => {
    setSceneIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextScene = () => {
    setSceneIndex((prev) => Math.min(INTRO_GUIDE_SCENES.length - 1, prev + 1));
  };

  const handleSelectScene = (idx: number) => {
    setSceneIndex(idx);
  };

  const progressRatio = (sceneIndex + 1) / INTRO_GUIDE_SCENES.length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 1. Top Intro Headline & Description */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span className="text-blue-700 font-semibold">워크숍 가이드</span>
          <span aria-hidden="true">·</span>
          <span>AI와 함께하는 슬기로운 직무 생활</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug text-balance">
          딱딱한 민원 과제, 신입 주무관과 10단계로 쉽게 끝내요
        </h1>

        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          공공기관 민원 답변 작성 과제를 처음 접해도 걱정하지 마세요. 신입 주무관
          가이드 영상으로 1단계부터 10단계까지 먼저 살펴보고, 원할 때 바로 실습을
          시작할 수 있습니다.
        </p>
      </section>

      {/* 2. Middle: Interactive Chatbot Step-by-Step Guide (Manual Next/Prev Control, No Auto-Play) */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Top Bar */}
        <div className="px-4 sm:px-6 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-800 min-w-0">
            <span className="truncate">신입 주무관 10단계 가이드</span>
            <span className="text-slate-400 shrink-0" aria-hidden="true">
              ·
            </span>
            <span className="text-blue-700 font-medium whitespace-nowrap shrink-0">
              {currentScene.phase}
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-medium text-slate-500 tabular-nums shrink-0 whitespace-nowrap">
            <span className="font-mono font-semibold text-slate-900">
              {String(currentScene.step).padStart(2, '0')} / 10
            </span>
            <button
              type="button"
              onClick={() => onJumpToStep(currentScene.step)}
              className="text-blue-700 hover:underline font-semibold cursor-pointer"
            >
              이 단계 바로 열기
            </button>
          </div>
        </div>

        {/* Chatbot Stage */}
        <div className="bg-gradient-to-b from-slate-50 to-blue-50/40 p-5 sm:p-7 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            {currentScene.title}
          </h2>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center"
            >
              {/* Junior Official Character */}
              <div className="md:col-span-4 flex flex-col items-center">
                <CivilServantAvatar
                  mood={currentScene.mood}
                  className="w-36 h-40 sm:w-44 sm:h-48"
                />
                <span className="mt-1 text-xs font-semibold text-slate-600">
                  김주무관 (AI 실습 가이드)
                </span>
              </div>

              {/* Dialogue & Mini Preview */}
              <div className="md:col-span-8 space-y-3">
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                  <p className="text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                    “{currentScene.dialogue}”
                  </p>
                </div>

                <div className="bg-slate-900 text-slate-100 rounded-lg p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-blue-300 font-mono">
                    <span>{currentScene.miniPreviewLabel}</span>
                    <span className="tabular-nums">
                      STEP {String(currentScene.step).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm font-mono text-slate-200 leading-relaxed">
                    {currentScene.miniPreviewLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-3 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600 font-medium">
            {currentScene.highlightText}
          </div>
        </div>

        {/* Manual Navigation Controls & 10-Step Bar */}
        <div className="bg-slate-900 text-white px-4 sm:px-6 py-4 space-y-3.5">
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

          {/* Prev / Next / Go to Step 1 Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevScene}
                disabled={isFirstScene}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-md bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>이전 단계</span>
              </button>

              <button
                type="button"
                onClick={handleNextScene}
                disabled={isLastScene}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>다음 단계 보기</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onStartStep1}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isLastScene
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
              }`}
            >
              <span>
                {isLastScene ? '안내 완료 · 1단계 시작하기' : '바로 1단계로 이동'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 10 Clickable Step Selectors */}
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {INTRO_GUIDE_SCENES.map((scene, idx) => {
              const isActive = idx === sceneIndex;
              const isPassed = idx < sceneIndex;
              return (
                <button
                  key={scene.step}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`py-1.5 px-1 rounded text-[11px] font-medium tabular-nums transition-colors cursor-pointer text-center ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold'
                      : isPassed
                      ? 'bg-slate-800 text-blue-300 hover:bg-slate-700'
                      : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {scene.step}단계
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Bottom: 3-Phase Summary + Primary CTA */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-blue-700 tabular-nums">
              1단계
            </div>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              과제 목표 확인 및 현장 민원 시나리오 1건 선택
            </p>
          </div>

          <div className="space-y-1.5 border-t border-slate-200 pt-4 md:border-t-0 md:pt-0">
            <div className="text-xs font-bold text-blue-700 tabular-nums">
              2~8단계
            </div>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              프롬프트 7원칙 퀴즈를 풀며 실무 답변 프롬프트 자동 조립
            </p>
          </div>

          <div className="space-y-1.5 border-t border-slate-200 pt-4 md:border-t-0 md:pt-0">
            <div className="text-xs font-bold text-blue-700 tabular-nums">
              9~10단계
            </div>
            <p className="text-sm font-medium text-slate-800 leading-relaxed">
              종합 실전 평가 후 전체 요약표와 복사 가능한 완성 예제 제공
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            가이드를 끝까지 넘겨보지 않아도 언제든 바로 1단계로 시작할 수 있습니다
          </p>
          <button
            type="button"
            onClick={onStartStep1}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <span>1단계 실습 시작하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
