import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INTRO_GUIDE_SCENES } from '../data/workshopData';
import { CivilServantAvatar } from './CivilServantAvatar';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ClipboardCheck,
  MessageSquareText,
  ShieldCheck,
  Compass,
  Layers,
  Award,
  Check,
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

  const keyHighlights = [
    {
      title: '체계적 프롬프트 설계',
      desc: '역할·맥락·4단 구조를 퀴즈로 익혀 바로 조립',
      icon: ClipboardCheck,
      circleClass: 'bg-emerald-100 text-emerald-700',
    },
    {
      title: '공감과 행정의 조화',
      desc: '거절·안내 민원도 부드럽고 공신력 있게 응대',
      icon: MessageSquareText,
      circleClass: 'bg-blue-100 text-blue-700',
    },
    {
      title: '안전한 AI 활용 수칙',
      desc: '개인정보 비식별화와 환각 방지 검수까지 점검',
      icon: ShieldCheck,
      circleClass: 'bg-indigo-100 text-indigo-700',
    },
  ];

  const roadmapRows = [
    {
      stepRange: '1단계',
      desc: '과제 목표 확인 및 현장 민원 시나리오 1건 선택',
      icon: Compass,
      circleClass: 'bg-blue-50 text-blue-700',
    },
    {
      stepRange: '2~8단계',
      desc: '프롬프트 7원칙 퀴즈를 풀며 실무 답변 프롬프트 자동 조립',
      icon: Layers,
      circleClass: 'bg-emerald-50 text-emerald-700',
    },
    {
      stepRange: '9~10단계',
      desc: '종합 실전 평가 후 전체 요약표와 복사 가능한 완성 예제 제공',
      icon: Award,
      circleClass: 'bg-indigo-50 text-indigo-700',
    },
  ];

  const checklistItems = [
    '공공기관 민원 프롬프트 7대 핵심 원칙 이해',
    '개인정보 비식별화·환각 방지 실무 기준 적용',
    '3가지 현장 민원 사례별 프롬프트·답변 완성본',
    '과제 1 제출 직전 최종 점검 체크리스트 확보',
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 1. Top Warm Infographic Hero Card */}
      <section className="bg-gradient-to-br from-amber-50/55 via-white to-blue-50/45 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span className="text-blue-700 font-semibold">워크숍 가이드</span>
            <span aria-hidden="true">·</span>
            <span>AI와 함께하는 슬기로운 직무 생활</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug text-balance">
            딱딱한 민원 과제,{' '}
            <span className="text-blue-700">신입 주무관과 10단계</span>로 쉽게
            끝내요
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
            공공기관 민원 답변 작성 과제를 처음 접해도 걱정하지 마세요. 신입
            주무관 가이드로 1단계부터 10단계까지 먼저 살펴보고, 원할 때 바로
            실습을 시작할 수 있습니다.
          </p>
        </div>

        {/* 3 Circular-Icon Infographic Pillars */}
        <div className="pt-5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {keyHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.circleClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="text-sm font-bold text-slate-900">
                    {item.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Middle: Interactive Step-by-Step Illustrated Guide (Manual Controls, No Auto-Play) */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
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

        {/* Illustrated Guide Stage */}
        <div className="bg-gradient-to-b from-amber-50/35 via-slate-50/80 to-blue-50/40 p-5 sm:p-7 space-y-4">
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
              {/* Warm Desk & Mini AI Bot Illustration */}
              <div className="md:col-span-5 flex flex-col items-center">
                <CivilServantAvatar
                  mood={currentScene.mood}
                  className="w-52 h-52 sm:w-60 sm:h-60"
                />
                <span className="mt-1 text-xs font-semibold text-slate-600">
                  김주무관 · AI 민원 실습 가이드
                </span>
              </div>

              {/* Dialogue Bubble & Dark Step Preview */}
              <div className="md:col-span-7 space-y-3">
                <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs">
                  <p className="text-sm sm:text-[15px] font-medium text-slate-800 leading-relaxed">
                    “{currentScene.dialogue}”
                  </p>
                </div>

                <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-1.5">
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
          <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressRatio})` }}
            />
          </div>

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

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {INTRO_GUIDE_SCENES.map((scene, idx) => {
              const isActive = idx === sceneIndex;
              const isPassed = idx < sceneIndex;
              return (
                <button
                  key={scene.step}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`py-1.5 px-1 rounded text-[11px] font-medium tabular-nums transition-colors cursor-pointer text-center whitespace-nowrap ${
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

      {/* 3. Bottom: Structured Info Rows + Sage Checklist + Deep-Blue CTA Banner */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left: Clean 3-Row Icon Summary */}
          <div className="lg:col-span-7 divide-y divide-slate-200">
            {roadmapRows.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.stepRange}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-3.5"
                >
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${row.circleClass}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-blue-700 tabular-nums">
                      {row.stepRange}
                    </div>
                    <p className="text-sm font-medium text-slate-800 leading-relaxed">
                      {row.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Soft Sage Checklist Box */}
          <div className="lg:col-span-5 bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-emerald-950">
              실습을 마치면 남는 핵심 결과물
            </h3>
            <ul className="space-y-2.5">
              {checklistItems.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-slate-800 leading-snug"
                >
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Civic Blue Banner CTA */}
        <div className="bg-blue-700 px-6 py-4 sm:px-8 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
          <div className="space-y-0.5">
            <div className="text-sm sm:text-base font-bold">
              AI와 함께하는 스마트한 민원 답변 작성, 지금 시작해 보세요
            </div>
            <p className="text-xs text-blue-100">
              가이드를 끝까지 넘겨보지 않아도 언제든 바로 1단계로 들어갈 수 있습니다
            </p>
          </div>
          <button
            type="button"
            onClick={onStartStep1}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-blue-50 text-blue-800 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>1단계 실습 시작하기</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
