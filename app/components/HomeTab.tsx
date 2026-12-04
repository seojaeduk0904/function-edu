"use client";

import FunctionDiagramCard from "./FunctionDiagramCard";

export type TabId = "home" | "define" | "call" | "types" | "quiz";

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
    <div className="space-y-10 py-10 sm:space-y-12 sm:py-14">
      {/* Spacious Minimal Hero (Supabase-style split layout) */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-3xl font-bold tracking-tight text-[#111C17] sm:text-4xl lg:text-5xl lg:leading-[1.18]">
            외우지 말고,
            <span className="mt-1.5 block text-[#0F5132]">
              눈으로 이해하는 파이썬 함수
            </span>
          </h2>

          <div>
            <button
              type="button"
              onClick={() => onSelectTab("define")}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
            >
              <span>함수 정의부터 시작하기 →</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="text-base leading-relaxed text-[#55685E] sm:text-lg">
            재료를 넣으면 정해진 코드로 처리해 결과를 돌려주는 파이썬 함수의
            작동 원리를 한눈에 익혀 보세요.
          </p>
        </div>
      </section>

      {/* Clean 3-Step Horizontal Diagram */}
      <FunctionDiagramCard />

      {/* Minimal 3 Curriculum Cards */}
      <section aria-label="학습 커리큘럼 안내" className="pt-2">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CURRICULUM_CARDS.map((card) => (
            <button
              key={card.tabId}
              type="button"
              onClick={() => onSelectTab(card.tabId)}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#EAEFED] bg-[#FFFFFF] p-6 text-left transition hover:border-[#0F5132]/35 hover:bg-[#FAFDFB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[#111C17] group-hover:text-[#0F5132]">
                    {card.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-sm text-[#8CA096] transition group-hover:translate-x-0.5 group-hover:text-[#0F5132]"
                  >
                    →
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#55685E]">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 font-mono text-xs text-[#8A9B92]">
                {card.tags.join(" · ")}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
