"use client";

import FunctionDiagramCard from "./FunctionDiagramCard";

export type TabId = "home" | "define" | "call" | "types";

interface HomeTabProps {
  onSelectTab: (tab: TabId) => void;
}

const CURRICULUM_CARDS: {
  tabId: TabId;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    tabId: "define",
    title: "1. 함수 정의",
    description: "def로 나만의 기능 상자 만들기",
    tags: ["def", "매개변수"],
  },
  {
    tabId: "call",
    title: "2. 함수 호출",
    description: "값을 넣어 실행하고 결과 돌려받기",
    tags: ["인자", "return"],
  },
  {
    tabId: "types",
    title: "3. 자료형별 기능",
    description: "스칼라·리스트·딕셔너리가 함수 안에서 어떻게 달라지는지 비교",
    tags: ["스칼라", "리스트", "딕셔너리"],
  },
];

export default function HomeTab({ onSelectTab }: HomeTabProps) {
  return (
    <div className="space-y-5">
      {/* Compact Title Section */}
      <section className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BBD6C6] bg-[#E8F2EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F5132]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F5132]" />
            1주차 · 함수의 개념과 작동 원리
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111C17] sm:text-3xl">
            외우지 말고, <span className="text-[#0F5132]">눈으로 이해하는</span>{" "}
            파이썬 함수
          </h2>
        </div>
        <p className="text-xs text-[#4A6155] sm:text-sm">
          재료를 넣으면 정해진 코드로 처리해 결과를 돌려주는 자동화 상자입니다.
        </p>
      </section>

      {/* 3-Step Visual Diagram Card */}
      <FunctionDiagramCard onStartDefine={() => onSelectTab("define")} />

      {/* 3 Curriculum Cards */}
      <section aria-labelledby="curriculum-cards-title" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            id="curriculum-cards-title"
            className="text-base font-bold text-[#111C17] sm:text-lg"
          >
            이 웹앱에서 배울 내용
          </h3>
          <span className="text-xs text-[#5A7065]">
            카드를 클릭하면 해당 탭으로 전환됩니다
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CURRICULUM_CARDS.map((card) => (
            <button
              key={card.tabId}
              type="button"
              onClick={() => onSelectTab(card.tabId)}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#D8E4DD] bg-[#FFFFFF] p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#0F5132]/60 hover:shadow-[0_10px_24px_rgba(15,81,50,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] sm:p-5 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-[#111C17] group-hover:text-[#0F5132]">
                    {card.title}
                  </h4>
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#D8E4DD] bg-[#F4F8F6] font-mono text-xs font-bold text-[#0F5132] transition group-hover:border-[#0F5132] group-hover:bg-[#0F5132] group-hover:text-[#FFFFFF]"
                  >
                    →
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-[#3E5248] sm:text-sm">
                  {card.description}
                </p>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#E3ECE7] pt-3">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-[#BBD6C6] bg-[#E8F2EC] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F5132]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
