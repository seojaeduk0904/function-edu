"use client";

import { useState } from "react";

type SubTabId = "scalar" | "list" | "dict";

interface SubTabItem {
  id: SubTabId;
  label: string;
  badge: string;
}

const SUB_TABS: SubTabItem[] = [
  { id: "scalar", label: "1. 스칼라 (숫자·문자)", badge: "int · str" },
  { id: "list", label: "2. 리스트 (목록)", badge: "list" },
  { id: "dict", label: "3. 딕셔너리 (키-값)", badge: "dict" },
];

interface TypesTabProps {
  onPrevTab: () => void;
  onNextTab: () => void;
}

export default function TypesTab({ onPrevTab, onNextTab }: TypesTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<SubTabId>("scalar");

  return (
    <div className="space-y-8 py-10 sm:space-y-10 sm:py-14">
      {/* Minimal Header */}
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wide text-[#0F5132]">
          3. 자료형별 기능
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111C17] sm:text-3xl">
          자료형에 따라 달라지는 함수의 동작
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#55685E] sm:text-base">
          함수에 어떤 자료형을 넣느냐에 따라 바깥의 원래 값이 그대로 남기도 하고,
          함께 바뀌기도 해요. 아래 3가지 자료형을 눌러 직접 비교해 보세요.
        </p>
      </header>

      {/* 3 Sub-Tabs */}
      <div
        role="tablist"
        aria-label="자료형별 학습 하위 탭"
        className="grid grid-cols-1 gap-2 rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-2 sm:grid-cols-3"
      >
        {SUB_TABS.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              id={`subtab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`subpanel-${tab.id}`}
              onClick={() => setActiveSubTab(tab.id)}
              className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer ${
                isActive
                  ? "bg-[#0F5132] font-semibold text-[#FFFFFF]"
                  : "bg-transparent font-medium text-[#465B50] hover:bg-[#F4F9F6] hover:text-[#111C17]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                  isActive
                    ? "bg-[#FFFFFF]/15 text-[#FFFFFF]"
                    : "bg-[#EAF4EE] text-[#0F5132]"
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Sub-Tab Panels */}
      {activeSubTab === "scalar" && (
        <div
          role="tabpanel"
          id="subpanel-scalar"
          aria-labelledby="subtab-scalar"
        >
          <ScalarPanel />
        </div>
      )}

      {activeSubTab === "list" && (
        <div role="tabpanel" id="subpanel-list" aria-labelledby="subtab-list">
          <ListPanel />
        </div>
      )}

      {activeSubTab === "dict" && (
        <div role="tabpanel" id="subpanel-dict" aria-labelledby="subtab-dict">
          <DictPanel />
        </div>
      )}

      {/* Common 3-Column Comparison Summary Card */}
      <TypeSummaryGrid
        activeSubTab={activeSubTab}
        onSelectSubTab={setActiveSubTab}
      />

      {/* Bottom Step Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEFED] pt-8">
        <button
          type="button"
          onClick={onPrevTab}
          className="inline-flex items-center justify-center rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
        >
          ← 이전: 함수 호출
        </button>
        <button
          type="button"
          onClick={onNextTab}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
        >
          <span>다음: 5문제 퀴즈 풀기 →</span>
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. 스칼라 (숫자·문자) 패널                                                   */
/* -------------------------------------------------------------------------- */

const SCALAR_CODE_LINES = [
  "def add_five(n):",
  "    n = n + 5",
  "",
  "x = 10",
  "add_five(x)",
];

function ScalarPanel() {
  const [executed, setExecuted] = useState<boolean>(false);

  return (
    <section aria-label="스칼라 자료형 학습" className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Example Code & Action Buttons */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EFEA] pb-4">
                <span className="font-mono text-xs font-medium text-[#5A6D63]">
                  scalar_copy.py
                </span>
                <span className="rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F5132]">
                  값 복사 (Call by Value)
                </span>
              </div>

              <div className="mt-5 overflow-x-auto">
                <div className="min-w-[240px] space-y-1.5 font-mono text-sm leading-relaxed text-[#111C17]">
                  {SCALAR_CODE_LINES.map((line, index) => {
                    const isHighlightedLine =
                      executed &&
                      (line.startsWith("def") || line.includes("n = n + 5"));
                    return (
                      <div
                        key={index}
                        className={`flex items-baseline gap-4 rounded-md px-2 py-0.5 transition-colors duration-300 ${
                          isHighlightedLine ? "bg-[#EAF4EE]" : "bg-transparent"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-4 select-none text-right text-xs text-[#9BB0A5]"
                        >
                          {index + 1}
                        </span>
                        <span
                          className={`whitespace-pre ${
                            line.startsWith("def")
                              ? "font-semibold text-[#0F5132]"
                              : "text-[#33453C]"
                          }`}
                        >
                          {line || " "}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* [실행하기] & [초기화] Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E8EFEA] pt-5">
              <button
                type="button"
                onClick={() => setExecuted(true)}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                실행하기
              </button>
              <button
                type="button"
                onClick={() => setExecuted(false)}
                disabled={!executed}
                className="inline-flex items-center justify-center rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                초기화
              </button>
            </div>
          </div>
        </div>

        {/* Right: Side-by-Side Comparison Visualization */}
        <div className="lg:col-span-7">
          <article
            aria-live="polite"
            className="flex h-full flex-col justify-between rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-6 sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F5132]">
                  핵심 개념 · 값 복사
                </span>
                <span className="text-xs text-[#6B7D74]">
                  {executed ? "실행 완료" : "실행 대기 중"}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-[#111C17]">
                함수 안에서 값을 바꿔도 바깥 원본은 바뀌지 않아요
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55685E]">
                숫자나 문자 같은 스칼라 값을 함수에 넣으면 값의 복사본이
                전달됩니다. 그래서 함수 안에서{" "}
                <code className="rounded bg-[#F4F9F6] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0F5132]">
                  n
                </code>
                을 바꿔도 바깥의{" "}
                <code className="rounded bg-[#F4F9F6] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#111C17]">
                  x
                </code>
                에는 영향이 없어요.
              </p>

              {/* SVG Memory Diagram: 서로 다른 두 상자 (값 복사) */}
              <div className="mt-6 rounded-xl border border-[#EAEFED] bg-[#FAFDFB] p-4 sm:p-5">
                <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-2">
                  {/* Left: 바깥 x -> 화살표 -> [상자 A: 10] */}
                  <div className="flex flex-col items-center">
                    <VariableNametag
                      scopeLabel="바깥"
                      varName="x"
                      subLabel={executed ? "변하지 않음" : "원본 변수"}
                      tone={executed ? "muted" : "neutral"}
                    />

                    <VerticalPointerArrow
                      tone={executed ? "muted" : "neutral"}
                    />

                    <div
                      className={`w-full max-w-[216px] rounded-xl border p-4 text-center transition-all duration-300 ${
                        executed
                          ? "border-[#D5DDD9] bg-[#F2F6F4]"
                          : "border-[#D8E4DD] bg-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            executed ? "text-[#6B7D74]" : "text-[#465B50]"
                          }`}
                        >
                          상자 A
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            executed
                              ? "bg-[#E5ECE8] text-[#5A6D63]"
                              : "bg-[#F2F6F4] text-[#5A6D63]"
                          }`}
                        >
                          {executed ? "그대로 유지" : "초기값"}
                        </span>
                      </div>

                      <p
                        className={`mt-3 font-mono text-3xl font-bold transition-colors duration-300 ${
                          executed ? "text-[#6B7D74]" : "text-[#111C17]"
                        }`}
                      >
                        10
                      </p>

                      <p
                        className={`mt-2 text-xs ${
                          executed ? "text-[#788880]" : "text-[#55685E]"
                        }`}
                      >
                        {executed
                          ? "add_five(x) 뒤에도 10 그대로"
                          : "바깥 x가 가리키는 상자"}
                      </p>
                    </div>
                  </div>

                  {/* Center Dashed Divider + "독립된 복사본" */}
                  <div className="flex items-center justify-center gap-2 py-1 sm:flex-col sm:px-1 sm:py-0">
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 border-t border-dashed border-[#C5D3CB] sm:h-auto sm:w-px sm:border-t-0 sm:border-l"
                    />
                    <span className="shrink-0 rounded-full border border-[#D8E4DD] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-semibold text-[#55685E]">
                      독립된 복사본
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 border-t border-dashed border-[#C5D3CB] sm:h-auto sm:w-px sm:border-t-0 sm:border-l"
                    />
                  </div>

                  {/* Right: 함수 안 n -> 화살표 -> [상자 B: 10 -> 15] */}
                  <div className="flex flex-col items-center">
                    <VariableNametag
                      scopeLabel="함수 안"
                      varName="n"
                      subLabel={executed ? "값 +5 변경!" : "복사받은 변수"}
                      tone={executed ? "active" : "neutral"}
                    />

                    <VerticalPointerArrow
                      tone={executed ? "active" : "neutral"}
                    />

                    <div
                      className={`w-full max-w-[216px] rounded-xl border p-4 text-center transition-all duration-300 ${
                        executed
                          ? "border-[#0F5132] bg-[#EAF4EE] ring-2 ring-[#0F5132]/20 animate-memory-glow"
                          : "border-[#D8E4DD] bg-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            executed ? "text-[#0F5132]" : "text-[#465B50]"
                          }`}
                        >
                          상자 B
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300 ${
                            executed
                              ? "bg-[#0F5132] text-[#FFFFFF]"
                              : "bg-[#F2F6F4] text-[#5A6D63]"
                          }`}
                        >
                          {executed ? "+5 변경됨" : "복사된 값"}
                        </span>
                      </div>

                      {executed ? (
                        <div className="mt-3 flex items-baseline justify-center gap-2 font-mono">
                          <span className="text-lg font-medium text-[#6B7D74] line-through">
                            10
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-base font-bold text-[#0F5132]"
                          >
                            →
                          </span>
                          <span className="animate-result-pop inline-block text-3xl font-bold text-[#0F5132]">
                            15
                          </span>
                        </div>
                      ) : (
                        <p className="mt-3 font-mono text-3xl font-bold text-[#111C17]">
                          10
                        </p>
                      )}

                      <p
                        className={`mt-2 text-xs transition-colors duration-300 ${
                          executed ? "text-[#0F5132]" : "text-[#55685E]"
                        }`}
                      >
                        {executed
                          ? "상자 B만 10 → 15로 바뀌었어요"
                          : "x의 값 10이 복사된 새 상자"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Beginner One-Line Summary */}
      <div className="rounded-xl border border-[#0F5132]/25 bg-[#F4F9F6] px-5 py-4 text-center sm:text-left">
        <p className="text-sm font-medium text-[#111C17]">
          <span className="mr-2 font-semibold text-[#0F5132]">한 줄 요약</span>
          스칼라는 복사본을 넘겨주기 때문에 원본이 안전해요
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. 리스트 (목록) 패널                                                        */
/* -------------------------------------------------------------------------- */

const INITIAL_CART = ["사과", "우유"] as const;
const LIST_CODE_LINES = [
  "def add_bread(items):",
  '    items.append("빵")',
  "",
  'cart = ["사과", "우유"]',
  "add_bread(cart)",
];

function ListPanel() {
  const [executed, setExecuted] = useState<boolean>(false);

  const visibleItems = executed ? [...INITIAL_CART, "빵"] : [...INITIAL_CART];

  return (
    <section aria-label="리스트 자료형 학습" className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Example Code & [실행하기] / [초기화] */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EFEA] pb-4">
                <span className="font-mono text-xs font-medium text-[#5A6D63]">
                  list_share.py
                </span>
                <span className="rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F5132]">
                  같은 목록 공유 (Reference)
                </span>
              </div>

              <div className="mt-5 overflow-x-auto">
                <div className="min-w-[260px] space-y-1.5 font-mono text-sm leading-relaxed text-[#111C17]">
                  {LIST_CODE_LINES.map((line, index) => {
                    const isHighlightedLine =
                      executed &&
                      (line.startsWith("def") || line.includes("append"));
                    return (
                      <div
                        key={index}
                        className={`flex items-baseline gap-4 rounded-md px-2 py-0.5 transition-colors duration-300 ${
                          isHighlightedLine ? "bg-[#EAF4EE]" : "bg-transparent"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-4 select-none text-right text-xs text-[#9BB0A5]"
                        >
                          {index + 1}
                        </span>
                        <span
                          className={`whitespace-pre ${
                            line.startsWith("def")
                              ? "font-semibold text-[#0F5132]"
                              : "text-[#33453C]"
                          }`}
                        >
                          {line || " "}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* [실행하기] & [초기화] Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E8EFEA] pt-5">
              <button
                type="button"
                onClick={() => setExecuted(true)}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                실행하기
              </button>
              <button
                type="button"
                onClick={() => setExecuted(false)}
                disabled={!executed}
                className="inline-flex items-center justify-center rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                초기화
              </button>
            </div>
          </div>
        </div>

        {/* Right: Shared Pointer & List Box Visualization */}
        <div className="lg:col-span-7">
          <article
            aria-live="polite"
            className="flex h-full flex-col justify-between rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-6 sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F5132]">
                  핵심 개념 · 같은 목록 공유
                </span>
                <span className="text-xs text-[#6B7D74]">
                  {executed ? "실행 완료" : "실행 대기 중"}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-[#111C17]">
                함수 안에서 append하면 바깥 원본 리스트도 같이 바뀌어요
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55685E]">
                리스트는 복사본이 아니라 실제 목록이 있는 위치를 함께 가리킵니다.
                그래서{" "}
                <code className="rounded bg-[#F4F9F6] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0F5132]">
                  items.append(&quot;빵&quot;)
                </code>
                을 실행하면 바깥의{" "}
                <code className="rounded bg-[#F4F9F6] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#111C17]">
                  cart
                </code>
                도 똑같이 바뀝니다.
              </p>

              {/* SVG Memory Diagram: 두 화살표가 같은 리스트 상자 하나를 공유 */}
              <SharedDiagramFrame
                leftScope="바깥"
                leftName="cart"
                leftSubLabel={executed ? "같이 바뀜!" : "원본 이름표"}
                rightScope="함수 안"
                rightName="items"
                rightSubLabel={executed ? '"빵" 추가 실행' : "매개변수 이름표"}
                sharedLabel="같은 리스트 상자 공유!"
                active={executed}
              >
                <div
                  className={`w-full max-w-[420px] rounded-xl border p-4 transition-all duration-300 ${
                    executed
                      ? "border-[#0F5132] bg-[#FFFFFF] ring-2 ring-[#0F5132]/15 animate-memory-glow"
                      : "border-[#D8E4DD] bg-[#FFFFFF]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#111C17]">
                      리스트 메모리 상자
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors duration-300 ${
                        executed
                          ? "bg-[#EAF4EE] text-[#0F5132]"
                          : "bg-[#F2F6F4] text-[#5A6D63]"
                      }`}
                    >
                      {visibleItems.length}개 항목
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-lg border border-[#EAEFED] bg-[#FAFDFB] px-3 py-3.5 font-mono text-sm">
                    <span className="font-semibold text-[#6B7D74]">[</span>
                    {visibleItems.map((item, idx) => {
                      const isAdded = item === "빵";
                      return (
                        <div
                          key={`${item}-${idx}`}
                          className="flex items-center gap-1.5"
                        >
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all duration-300 ${
                              isAdded
                                ? "animate-result-pop border-[#0F5132] bg-[#0F5132] text-[#FFFFFF] shadow-[0_0_0_3px_rgba(15,81,50,0.16)]"
                                : "border-[#D8E4DD] bg-[#FFFFFF] text-[#111C17]"
                            }`}
                          >
                            <span>&quot;{item}&quot;</span>
                            {isAdded && (
                              <span className="rounded bg-[#FFFFFF]/20 px-1 py-0.5 text-[10px]">
                                +추가
                              </span>
                            )}
                          </span>
                          {idx < visibleItems.length - 1 && (
                            <span className="text-[#8A9B92]">,</span>
                          )}
                        </div>
                      );
                    })}
                    <span className="font-semibold text-[#6B7D74]">]</span>
                  </div>

                  <p className="mt-2.5 text-center text-xs text-[#55685E]">
                    {executed
                      ? '바깥 원본 cart를 출력해도 ["사과", "우유", "빵"]이 나와요.'
                      : '[실행하기]를 누르면 이 상자에 "빵"이 추가돼요.'}
                  </p>
                </div>
              </SharedDiagramFrame>
            </div>
          </article>
        </div>
      </div>

      {/* Beginner One-Line Summary */}
      <div className="rounded-xl border border-[#0F5132]/25 bg-[#F4F9F6] px-5 py-4 text-center sm:text-left">
        <p className="text-sm font-medium text-[#111C17]">
          <span className="mr-2 font-semibold text-[#0F5132]">한 줄 요약</span>
          리스트는 같은 목록을 함께 가리키기 때문에 함수 안에서 append하면
          바깥 원본도 같이 바뀌어요
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. 딕셔너리 (키-값) 패널                                                     */
/* -------------------------------------------------------------------------- */

const DICT_CODE_LINES = [
  "def bonus(info):",
  '    info["점수"] = 90',
  "",
  'student = {"이름": "민수", "점수": 80}',
  "bonus(student)",
];

function DictPanel() {
  const [executed, setExecuted] = useState<boolean>(false);

  return (
    <section aria-label="딕셔너리 자료형 학습" className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Example Code & [실행하기] / [초기화] */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-6 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EFEA] pb-4">
                <span className="font-mono text-xs font-medium text-[#5A6D63]">
                  dict_share.py
                </span>
                <span className="rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F5132]">
                  키-값 공유 (Reference)
                </span>
              </div>

              <div className="mt-5 overflow-x-auto">
                <div className="min-w-[290px] space-y-1.5 font-mono text-sm leading-relaxed text-[#111C17]">
                  {DICT_CODE_LINES.map((line, index) => {
                    const isHighlightedLine =
                      executed &&
                      (line.startsWith("def") || line.includes('info["점수"]'));
                    return (
                      <div
                        key={index}
                        className={`flex items-baseline gap-4 rounded-md px-2 py-0.5 transition-colors duration-300 ${
                          isHighlightedLine ? "bg-[#EAF4EE]" : "bg-transparent"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="w-4 select-none text-right text-xs text-[#9BB0A5]"
                        >
                          {index + 1}
                        </span>
                        <span
                          className={`whitespace-pre ${
                            line.startsWith("def")
                              ? "font-semibold text-[#0F5132]"
                              : "text-[#33453C]"
                          }`}
                        >
                          {line || " "}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* [실행하기] & [초기화] Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E8EFEA] pt-5">
              <button
                type="button"
                onClick={() => setExecuted(true)}
                className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#0F5132] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                실행하기
              </button>
              <button
                type="button"
                onClick={() => setExecuted(false)}
                disabled={!executed}
                className="inline-flex items-center justify-center rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                초기화
              </button>
            </div>
          </div>
        </div>

        {/* Right: Key-Value Table Card Visualization */}
        <div className="lg:col-span-7">
          <article
            aria-live="polite"
            className="flex h-full flex-col justify-between rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-6 sm:p-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F5132]">
                  핵심 개념 · 키 값 수정 공유
                </span>
                <span className="text-xs text-[#6B7D74]">
                  {executed ? "실행 완료" : "실행 대기 중"}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-[#111C17]">
                특정 키의 값을 바꾸면 바깥 원본 딕셔너리도 같이 바뀌어요
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#55685E]">
                딕셔너리도 리스트처럼 같은 데이터 상자를 가리킵니다. 함수 안에서{" "}
                <code className="rounded bg-[#F4F9F6] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0F5132]">
                  info[&quot;점수&quot;] = 90
                </code>
                으로 바꾸면 바깥의{" "}
                <code className="rounded bg-[#F4F9F6] px-1.5 py-0.5 font-mono text-xs font-semibold text-[#111C17]">
                  student
                </code>{" "}
                점수도 함께 90이 됩니다.
              </p>

              {/* SVG Memory Diagram: 두 화살표가 같은 딕셔너리 표 상자 하나를 공유 */}
              <SharedDiagramFrame
                leftScope="바깥"
                leftName="student"
                leftSubLabel={executed ? "점수도 같이 90!" : "원본 이름표"}
                rightScope="함수 안"
                rightName="info"
                rightSubLabel={executed ? "점수 키 수정!" : "매개변수 이름표"}
                sharedLabel="같은 딕셔너리 표 상자 공유!"
                active={executed}
              >
                <div
                  className={`w-full max-w-[420px] rounded-xl border p-4 transition-all duration-300 ${
                    executed
                      ? "border-[#0F5132] bg-[#FFFFFF] ring-2 ring-[#0F5132]/15 animate-memory-glow"
                      : "border-[#D8E4DD] bg-[#FFFFFF]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#111C17]">
                      딕셔너리 표 상자
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-300 ${
                        executed
                          ? "bg-[#EAF4EE] text-[#0F5132]"
                          : "bg-[#F2F6F4] text-[#5A6D63]"
                      }`}
                    >
                      {executed ? "점수 변경됨" : "초기 상태"}
                    </span>
                  </div>

                  <div className="mt-3 overflow-hidden rounded-xl border border-[#E5ECE8] bg-[#FFFFFF]">
                    {/* Table Header */}
                    <div className="grid grid-cols-2 border-b border-[#E8EFEA] bg-[#F4F9F6]/60 text-xs font-semibold text-[#55685E]">
                      <div className="border-r border-[#E8EFEA] px-3.5 py-2 sm:px-4">
                        키 (Key)
                      </div>
                      <div className="px-3.5 py-2 sm:px-4">값 (Value)</div>
                    </div>

                    {/* Row 1: 이름 | "민수" */}
                    <div className="grid grid-cols-2 items-center border-b border-[#E8EFEA] text-sm">
                      <div className="border-r border-[#E8EFEA] px-3.5 py-2.5 font-medium text-[#111C17] sm:px-4">
                        이름
                      </div>
                      <div className="px-3.5 py-2.5 font-mono font-semibold text-[#111C17] sm:px-4">
                        &quot;민수&quot;
                      </div>
                    </div>

                    {/* Row 2: 점수 | 80 -> 90 */}
                    <div
                      className={`grid grid-cols-2 items-center text-sm transition-colors duration-300 ${
                        executed ? "animate-cell-sparkle bg-[#EAF4EE]" : "bg-[#FFFFFF]"
                      }`}
                    >
                      <div
                        className={`flex items-center justify-between gap-1 border-r px-3.5 py-2.5 font-medium transition-colors duration-300 sm:px-4 ${
                          executed
                            ? "border-[#0F5132]/25 font-semibold text-[#0F5132]"
                            : "border-[#E8EFEA] text-[#111C17]"
                        }`}
                      >
                        <span>점수</span>
                        {executed && (
                          <span className="rounded bg-[#0F5132] px-1.5 py-0.5 text-[10px] font-semibold text-[#FFFFFF]">
                            수정됨
                          </span>
                        )}
                      </div>
                      <div className="px-3.5 py-2.5 font-mono sm:px-4">
                        {executed ? (
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <span className="text-sm font-medium text-[#6B7D74] line-through">
                              80
                            </span>
                            <span
                              aria-hidden="true"
                              className="font-bold text-[#0F5132]"
                            >
                              →
                            </span>
                            <span className="animate-result-pop inline-block text-base font-bold text-[#0F5132]">
                              90
                            </span>
                          </div>
                        ) : (
                          <span className="font-semibold text-[#111C17]">80</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="mt-2.5 text-center text-xs text-[#55685E]">
                    {executed
                      ? '바깥 원본 student의 "점수"도 80에서 90으로 함께 바뀌었어요.'
                      : '[실행하기]를 누르면 "점수" 칸이 80에서 90으로 바뀌어요.'}
                  </p>
                </div>
              </SharedDiagramFrame>
            </div>
          </article>
        </div>
      </div>

      {/* Beginner One-Line Summary */}
      <div className="rounded-xl border border-[#0F5132]/25 bg-[#F4F9F6] px-5 py-4 text-center sm:text-left">
        <p className="text-sm font-medium text-[#111C17]">
          <span className="mr-2 font-semibold text-[#0F5132]">한 줄 요약</span>
          딕셔너리도 같은 데이터를 가리키기 때문에 함수 안에서 키의 값을 바꾸면
          바깥 원본도 함께 바뀌어요
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* SVG 메모리 다이어그램 공통 빌딩 블록                                        */
/* -------------------------------------------------------------------------- */

type DiagramTone = "neutral" | "muted" | "active";

function VariableNametag({
  scopeLabel,
  varName,
  subLabel,
  tone,
}: {
  scopeLabel: string;
  varName: string;
  subLabel: string;
  tone: DiagramTone;
}) {
  const containerClass =
    tone === "active"
      ? "border-[#0F5132] bg-[#EAF4EE] text-[#0F5132] shadow-[0_0_0_3px_rgba(15,81,50,0.12)]"
      : tone === "muted"
        ? "border-[#D5DDD9] bg-[#F2F6F4] text-[#5A6D63]"
        : "border-[#D8E4DD] bg-[#FFFFFF] text-[#111C17]";

  const codeClass =
    tone === "active"
      ? "bg-[#0F5132] text-[#FFFFFF]"
      : tone === "muted"
        ? "bg-[#E2EAE5] text-[#465B50]"
        : "bg-[#F4F9F6] text-[#0F5132]";

  const subClass =
    tone === "active"
      ? "text-[#0F5132]"
      : tone === "muted"
        ? "text-[#788880]"
        : "text-[#6B7D74]";

  return (
    <div
      className={`inline-flex w-full max-w-[184px] flex-col items-center rounded-xl border px-2.5 py-2.5 text-center transition-all duration-300 sm:px-3.5 ${containerClass}`}
    >
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <span className="text-xs font-semibold whitespace-nowrap">
          {scopeLabel}
        </span>
        <code
          className={`rounded-md px-1.5 py-0.5 font-mono text-xs font-bold transition-colors duration-300 ${codeClass}`}
        >
          {varName}
        </code>
      </div>
      <span className={`mt-1 text-[11px] leading-tight ${subClass}`}>
        {subLabel}
      </span>
    </div>
  );
}

function VerticalPointerArrow({ tone }: { tone: DiagramTone }) {
  const strokeColor =
    tone === "active"
      ? "#0F5132"
      : tone === "muted"
        ? "#9AA8A1"
        : "#7D9287";

  return (
    <div className="flex justify-center py-1" aria-hidden="true">
      <svg
        viewBox="0 0 48 56"
        className="h-12 w-11 sm:h-14 sm:w-12"
        fill="none"
        style={
          tone === "active"
            ? { filter: "drop-shadow(0 0 5px rgba(15, 81, 50, 0.36))" }
            : undefined
        }
      >
        {tone === "active" && (
          <path
            d="M24 10V45"
            stroke="#0F5132"
            strokeOpacity="0.2"
            strokeWidth="7"
            strokeLinecap="round"
          />
        )}
        <circle cx="24" cy="7" r="4" fill={strokeColor} />
        <path
          d="M24 11V45"
          stroke={strokeColor}
          strokeWidth={tone === "active" ? "2.6" : "2.1"}
          strokeLinecap="round"
        />
        <path
          d="M17 38L24 47L31 38"
          stroke={strokeColor}
          strokeWidth={tone === "active" ? "2.6" : "2.1"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function SharedConvergingArrows({ active }: { active: boolean }) {
  const strokeColor = active ? "#0F5132" : "#7D9287";

  return (
    <div className="w-full py-0.5" aria-hidden="true">
      <svg
        viewBox="0 0 400 72"
        className="block h-auto w-full"
        fill="none"
        style={
          active
            ? { filter: "drop-shadow(0 0 5px rgba(15, 81, 50, 0.34))" }
            : undefined
        }
      >
        {active && (
          <>
            <path
              d="M100 11C100 40 164 34 164 60"
              stroke="#0F5132"
              strokeOpacity="0.18"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
            <path
              d="M300 11C300 40 236 34 236 60"
              stroke="#0F5132"
              strokeOpacity="0.18"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Left variable anchor & curved arrow -> center box */}
        <circle cx="100" cy="7" r="4.5" fill={strokeColor} />
        <path
          d="M100 11C100 40 164 34 164 60"
          stroke={strokeColor}
          strokeWidth={active ? "2.6" : "2.1"}
          strokeLinecap="round"
        />
        <path
          d="M157 53L164 62L171 53"
          stroke={strokeColor}
          strokeWidth={active ? "2.6" : "2.1"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Right variable anchor & curved arrow -> center box */}
        <circle cx="300" cy="7" r="4.5" fill={strokeColor} />
        <path
          d="M300 11C300 40 236 34 236 60"
          stroke={strokeColor}
          strokeWidth={active ? "2.6" : "2.1"}
          strokeLinecap="round"
        />
        <path
          d="M229 53L236 62L243 53"
          stroke={strokeColor}
          strokeWidth={active ? "2.6" : "2.1"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function SharedDiagramFrame({
  leftScope,
  leftName,
  leftSubLabel,
  rightScope,
  rightName,
  rightSubLabel,
  sharedLabel,
  active,
  children,
}: {
  leftScope: string;
  leftName: string;
  leftSubLabel: string;
  rightScope: string;
  rightName: string;
  rightSubLabel: string;
  sharedLabel: string;
  active: boolean;
  children: React.ReactNode;
}) {
  const tone: DiagramTone = active ? "active" : "neutral";

  return (
    <div className="mt-6 rounded-xl border border-[#EAEFED] bg-[#FAFDFB] p-4 sm:p-5">
      <div className="mx-auto flex w-full max-w-[460px] flex-col items-center">
        {/* Top Row: Two equal 50% columns aligned with x=100 & x=300 in viewBox 400 */}
        <div className="grid w-full grid-cols-2">
          <div className="flex justify-center px-1.5 sm:px-3">
            <VariableNametag
              scopeLabel={leftScope}
              varName={leftName}
              subLabel={leftSubLabel}
              tone={tone}
            />
          </div>
          <div className="flex justify-center px-1.5 sm:px-3">
            <VariableNametag
              scopeLabel={rightScope}
              varName={rightName}
              subLabel={rightSubLabel}
              tone={tone}
            />
          </div>
        </div>

        {/* Two SVG arrows converging on the single center box */}
        <SharedConvergingArrows active={active} />

        {/* Shared Box Label cleanly above the box without overlapping arrows */}
        <div className="mb-2.5 flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors duration-300 ${
              active
                ? "border-[#0F5132]/30 bg-[#EAF4EE] text-[#0F5132]"
                : "border-[#D8E4DD] bg-[#FFFFFF] text-[#465B50]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                active ? "bg-[#0F5132]" : "bg-[#7D9287]"
              }`}
            />
            {sharedLabel}
          </span>
        </div>

        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 하단 공통 3열 요약 카드 (스칼라 vs 리스트 · 딕셔너리)                         */
/* -------------------------------------------------------------------------- */

const SUMMARY_ITEMS: {
  id: SubTabId;
  title: string;
  badge: string;
  badgeTone: "keep" | "change";
  mechanism: string;
  example: string;
  description: string;
}[] = [
  {
    id: "scalar",
    title: "1. 스칼라 (숫자·문자)",
    badge: "원본 유지",
    badgeTone: "keep",
    mechanism: "값 복사 전달",
    example: "int · str",
    description:
      "함수 안에서 값을 바꿔도 바깥의 원래 변수는 안전하게 그대로 유지돼요.",
  },
  {
    id: "list",
    title: "2. 리스트 (목록)",
    badge: "원본 변경",
    badgeTone: "change",
    mechanism: "같은 목록 공유",
    example: "list · append()",
    description:
      "함수 안에서 항목을 추가하거나 수정하면 바깥 원본 리스트도 같이 바뀌어요.",
  },
  {
    id: "dict",
    title: "3. 딕셔너리 (키-값)",
    badge: "원본 변경",
    badgeTone: "change",
    mechanism: "같은 딕셔너리 공유",
    example: 'dict · info["키"]',
    description:
      "함수 안에서 특정 키의 값을 수정하면 바깥 원본 딕셔너리도 같이 바뀌어요.",
  },
];

function TypeSummaryGrid({
  activeSubTab,
  onSelectSubTab,
}: {
  activeSubTab: SubTabId;
  onSelectSubTab: (tab: SubTabId) => void;
}) {
  return (
    <section
      aria-label="자료형별 동작 한눈에 비교하기"
      className="rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-6 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EFEA] pb-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0F5132]">
            한눈에 비교하기
          </p>
          <h3 className="mt-1 text-base font-bold text-[#111C17] sm:text-lg">
            스칼라(원본 유지) vs 리스트·딕셔너리(원본 변경)
          </h3>
        </div>
        <span className="text-xs text-[#6B7D74]">
          카드를 누르면 해당 탭으로 이동해요
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {SUMMARY_ITEMS.map((item) => {
          const isCurrent = activeSubTab === item.id;
          const isKeep = item.badgeTone === "keep";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSubTab(item.id)}
              className={`flex h-full flex-col justify-between rounded-xl border p-5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer ${
                isCurrent
                  ? "border-[#0F5132] bg-[#FFFFFF] ring-2 ring-[#0F5132]/15"
                  : "border-[#E5ECE8] bg-[#FFFFFF] hover:border-[#0F5132]/40"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#111C17]">
                    {item.title}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isKeep
                        ? "bg-[#F2F6F4] text-[#465B50]"
                        : "bg-[#EAF4EE] text-[#0F5132]"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <p className="mt-2.5 text-xs font-semibold text-[#0F5132]">
                  {item.mechanism}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#55685E]">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 border-t border-[#EAEFED] pt-3 font-mono text-[11px] text-[#6B7D74]">
                {item.example}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
