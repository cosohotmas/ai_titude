import React, { useState } from 'react';
import { COMPLAINT_CASES, CaseId } from '../data/workshopData';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  FileText,
  Layers,
  ShieldCheck,
  Award,
} from 'lucide-react';

interface Step1GuideProps {
  selectedCaseId: CaseId;
  onSelectCase: (id: CaseId) => void;
  onStartStep2: () => void;
}

export const Step1Guide: React.FC<Step1GuideProps> = ({
  selectedCaseId,
  onSelectCase,
  onStartStep2,
}) => {
  const [showNoticeImage, setShowNoticeImage] = useState(false);
  const [imageError, setImageError] = useState(false);

  const selectedCase = COMPLAINT_CASES[selectedCaseId];

  const roadmapPhases = [
    {
      range: '1단계',
      title: '과제 안내 및 민원 선택',
      desc: '과제 목표를 확인하고 실습할 공공기관 민원 사례를 고릅니다.',
      icon: FileText,
    },
    {
      range: '2~8단계',
      title: '프롬프트 작성법 7원칙 퀴즈',
      desc: '역할·맥락·보안·어조·형식·환각 통제·개선 퀴즈를 풀며 프롬프트를 조립합니다.',
      icon: Layers,
    },
    {
      range: '9단계',
      title: '전체 종합 실전 퀴즈',
      desc: '학습한 7가지 원칙을 바탕으로 잘못된 프롬프트 진단과 종합 평가를 진행합니다.',
      icon: ShieldCheck,
    },
    {
      range: '10단계',
      title: '전체 요약 및 실전 예제',
      desc: '전체 핵심 요약표와 과제 제출용 프롬프트·답변 완성본 예제를 바로 복사합니다.',
      icon: Award,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <span className="text-blue-700 font-semibold">1단계 · 실습 안내</span>
              <span aria-hidden="true">·</span>
              <span>AI와 함께하는 슬기로운 직무 생활</span>
              <span aria-hidden="true">·</span>
              <span>총 10단계 과정</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug text-balance">
              과제 1. AI를 활용한 공공기관 민원 답변 작성
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              공공기관 민원 담당 주무관의 입장에서 생성형 AI를 활용해 민원 답변을 작성하는
              현업 실습 과정입니다. 2~8단계 퀴즈를 통해 실무 프롬프트 7원칙을 익히고,
              9단계 종합 평가와 10단계 완성 예제를 거쳐 과제 제출물까지 완성해 보세요.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartStep2}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>2단계 프롬프트 퀴즈 시작하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowNoticeImage((prev) => !prev)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>실습 과제 원문 안내 보기</span>
                {showNoticeImage ? (
                  <ChevronUp className="w-4 h-4 text-slate-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                )}
              </button>
            </div>
          </div>

          {/* Assignment Core Summary Box */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-4">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
              과제 1 수행 목표 및 제출 기준
            </div>
            <dl className="space-y-3 text-sm">
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs font-medium text-slate-500">가정 상황</dt>
                <dd className="font-semibold text-slate-900">
                  공공기관(지자체·공단 등) 민원 응대 실무자
                </dd>
              </div>
              <div className="h-px bg-slate-200" />
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs font-medium text-slate-500">수행 내용</dt>
                <dd className="text-slate-700 leading-relaxed">
                  민원 원문을 분석하여 생성형 AI로 공신력 있고 공감 가는 공식 답변 초안 작성
                </dd>
              </div>
              <div className="h-px bg-slate-200" />
              <div className="flex flex-col gap-0.5">
                <dt className="text-xs font-medium text-slate-500">필수 제출 항목</dt>
                <dd className="font-semibold text-blue-700">
                  1) 민원 내용 원문 + 2) AI를 활용하여 작성한 답변
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Collapsible Official Assignment Notice */}
        {showNoticeImage && (
          <div className="mt-6 pt-6 border-t border-slate-200">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-full md:w-1/2 bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
                {!imageError ? (
                  <img
                    src="/assets/aistudio/image_befdc900.png"
                    alt="AI와 함께하는 슬기로운 직무 생활 실습 과제 안내 원문"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-auto object-contain block"
                  />
                ) : (
                  <div className="p-6 text-sm text-slate-600 space-y-2">
                    <p className="font-semibold text-slate-900">과제 안내 원문 요약</p>
                    <p>
                      과제 1. AI를 활용한 민원 답변 작성: 공공기관에서 근무한다고 가정하고,
                      생성형 AI를 활용하여 민원에 대한 답변을 작성해 보세요. 민원 내용과 AI를
                      활용하여 작성한 답변을 제출해 주세요.
                    </p>
                  </div>
                )}
              </div>
              <div className="w-full md:w-1/2 space-y-3 text-sm text-slate-600 leading-relaxed">
                <h3 className="text-base font-bold text-slate-900">
                  과제 안내 핵심 포인트
                </h3>
                <p>
                  본 실습 웹앱은 위 안내문 중 <strong className="text-slate-900">과제 1(AI를 활용한 민원 답변 작성)</strong>을
                  가장 실무적이고 정확하게 수행할 수 있도록 10단계 워크숍 형태로 구성되어 있습니다.
                </p>
                <p>
                  단순히 AI에게 한 줄 질문을 던지는 수준을 넘어, 실제 공공기관 현업에서 요구되는
                  개인정보 비식별화, 거절·안내의 균형, 환각(거짓 법령 생성) 방지까지 체계적으로 익힐 수 있습니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 10-Step Roadmap Grid */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          전체 10단계 실습 로드맵
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roadmapPhases.map((phase) => {
            const Icon = phase.icon;
            return (
              <div
                key={phase.range}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-700 tabular-nums">
                    {phase.range}
                  </span>
                  <Icon className="w-4 h-4 text-slate-400" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-900">{phase.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{phase.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Case Selector for Interactive Practice */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-slate-500">
            실습 시나리오 선택 · 2~8단계 프롬프트 조립 및 10단계 예제에 반영됩니다
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            오늘 다뤄볼 가상 민원 사례를 선택하세요
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.values(COMPLAINT_CASES).map((item) => {
            const isSelected = item.id === selectedCaseId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCase(item.id)}
                className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'border-blue-700 bg-blue-50/40 ring-1 ring-blue-700'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className={isSelected ? 'text-blue-700 font-semibold' : 'text-slate-500'}>
                      {item.category} · {item.agency}
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center gap-1 text-blue-700 font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        선택됨
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {item.rawComplaint}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Case Detail Preview */}
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-800">
              선택된 민원 원문 미리보기 — {selectedCase.agency} {selectedCase.department}
            </span>
            <span>과제 1 실습 대상</span>
          </div>
          <p className="text-sm text-slate-800 leading-relaxed bg-white border border-slate-200 rounded-md p-4">
            “{selectedCase.rawComplaint}”
          </p>
          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={onStartStep2}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>이 민원으로 2단계 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
