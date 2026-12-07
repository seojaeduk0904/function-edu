"use client";

import { useEffect, useRef, useState } from "react";

const INGREDIENTS = ["딸기", "망고", "바나나"] as const;
type Ingredient = (typeof INGREDIENTS)[number];
type ExecutionStep = 0 | 1 | 2 | 3;

const INGREDIENT_EMOJI: Record<Ingredient, string> = {
  딸기: "🍓",
  망고: "🥭",
  바나나: "🍌",
};

interface CallExecution {
  ingredient: Ingredient;
  callCode: string;
  returnValue: string;
  runId: number;
}

interface CallTabProps {
  onPrevTab: () => void;
  onNextTab: () => void;
}

export default function CallTab({ onPrevTab, onNextTab }: CallTabProps) {
  const [selectedIngredient, setSelectedIngredient] =
    useState<Ingredient>("딸기");
  const [activeStep, setActiveStep] = useState<ExecutionStep>(0);
  const [execution, setExecution] = useState<CallExecution | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const handleSelectIngredient = (ingredient: Ingredient) => {
    clearTimers();
    setSelectedIngredient(ingredient);
    setActiveStep(0);
    setExecution(null);
  };

  const handleCallFunction = () => {
    clearTimers();

    const targetIngredient = selectedIngredient;
    setExecution((prev) => ({
      ingredient: targetIngredient,
      callCode: `make_juice("${targetIngredient}")`,
      returnValue: `"${targetIngredient} 주스"`,
      runId: (prev?.runId ?? 0) + 1,
    }));
    setActiveStep(1);

    const step2Timer = window.setTimeout(() => {
      setActiveStep(2);
    }, 1300);

    const step3Timer = window.setTimeout(() => {
      setActiveStep(3);
    }, 2700);

    timersRef.current = [step2Timer, step3Timer];
  };

  const isAnimating = activeStep === 1 || activeStep === 2;
  const activeIngredient = execution?.ingredient ?? selectedIngredient;

  const steps: {
    step: 1 | 2 | 3;
    title: string;
    description: string;
    detail: string;
  }[] = [
    {
      step: 1,
      title: "1. 인자 전달",
      description: "선택한 값이 fruit 매개변수로 들어감",
      detail: `fruit = "${activeIngredient}"`,
    },
    {
      step: 2,
      title: "2. 함수 내부 실행",
      description: 'fruit + " 주스" 계산',
      detail: `"${activeIngredient}" + " 주스"`,
    },
    {
      step: 3,
      title: "3. 결과 반환 (return)",
      description: "완성된 값이 호출한 자리로 돌아옴",
      detail: `return "${activeIngredient} 주스"`,
    },
  ];

  return (
    <div className="space-y-5 py-6 sm:space-y-6 sm:py-8">
      {/* Compact Header */}
      <header className="space-y-1.5">
        <p className="text-xs font-semibold tracking-wide text-[#0F5132]">
          2. 함수 호출
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111C17] sm:text-3xl">
          직접 값 넣어 함수 실행하기
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#55685E]">
          왼쪽에서 재료를 고르고{" "}
          <span className="font-semibold text-[#0F5132]">함수 호출하기</span>를
          누르면, 값이 들어가서 결과가 돌아오는 3단계를 한눈에 확인할 수 있어요.
        </p>
      </header>

      {/* Single-View 2-Column Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
        {/* Left Column: Function Code + Argument Selector & Call CTA */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* 1. Function Box */}
          <section
            aria-label="정의된 함수 상자"
            className="rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-4 sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EFEA] pb-3">
              <span className="font-mono text-xs font-medium text-[#5A6D63]">
                make_juice.py · 함수 상자
              </span>
              <span
                className={`rounded-md px-2 py-0.5 font-mono text-xs font-medium transition-colors duration-300 ${
                  activeStep === 1
                    ? "bg-[#0F5132] text-[#FFFFFF]"
                    : "bg-[#F4F9F6] text-[#0F5132]"
                }`}
              >
                {activeStep >= 1 && execution
                  ? `fruit = "${execution.ingredient}"`
                  : "매개변수: fruit"}
              </span>
            </div>

            <div className="mt-3.5 overflow-x-auto">
              <div className="min-w-[260px] space-y-1.5 font-mono text-sm leading-relaxed text-[#111C17]">
                <div
                  className={`flex items-baseline gap-3 rounded-lg px-2 py-1 transition-colors duration-300 ${
                    activeStep === 1 ? "bg-[#EAF4EE]" : "bg-transparent"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-3.5 select-none text-right text-xs text-[#9BB0A5]"
                  >
                    1
                  </span>
                  <div className="whitespace-pre">
                    <span className="font-semibold text-[#0F5132]">def</span>{" "}
                    <span className="font-semibold text-[#111C17]">
                      make_juice
                    </span>
                    <span className="text-[#55685E]">(</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-semibold transition-colors duration-300 ${
                        activeStep === 1
                          ? "bg-[#0F5132] text-[#FFFFFF]"
                          : "bg-[#EAF4EE] text-[#0F5132]"
                      }`}
                    >
                      fruit
                    </span>
                    <span className="text-[#55685E]">):</span>
                  </div>
                </div>

                <div
                  className={`flex items-baseline gap-3 rounded-lg px-2 py-1 transition-colors duration-300 ${
                    activeStep === 2 || activeStep === 3
                      ? "bg-[#EAF4EE]"
                      : "bg-transparent"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-3.5 select-none text-right text-xs text-[#9BB0A5]"
                  >
                    2
                  </span>
                  <div className="whitespace-pre text-[#33453C]">
                    {"    "}
                    <span
                      className={`rounded px-1.5 py-0.5 font-semibold transition-colors duration-300 ${
                        activeStep === 3
                          ? "bg-[#0F5132] text-[#FFFFFF]"
                          : "text-[#0F5132]"
                      }`}
                    >
                      return
                    </span>{" "}
                    <span
                      className={`rounded px-1.5 py-0.5 transition-colors duration-300 ${
                        activeStep === 2
                          ? "bg-[#0F5132] font-semibold text-[#FFFFFF]"
                          : ""
                      }`}
                    >
                      <span
                        className={
                          activeStep === 2
                            ? "text-[#FFFFFF]"
                            : "rounded bg-[#EAF4EE] px-1 py-0.5 font-semibold text-[#0F5132]"
                        }
                      >
                        fruit
                      </span>{" "}
                      +{" "}
                      <span
                        className={
                          activeStep === 2 ? "text-[#FFFFFF]" : "text-[#0F5132]"
                        }
                      >
                        &quot; 주스&quot;
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Argument Selection & Call Button */}
          <section
            aria-label="인자 선택 및 함수 호출"
            className="flex flex-1 flex-col justify-between gap-4 rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-4 sm:p-5"
          >
            <div className="space-y-3">
              <div>
                <p className="text-sm font-semibold text-[#111C17]">
                  넣을 재료 (인자) 선택
                </p>
                <p className="mt-0.5 text-xs text-[#6B7D74]">
                  함수 괄호 안 <span className="font-mono">fruit</span> 자리에
                  전달할 값을 골라 보세요.
                </p>
              </div>

              <div
                role="group"
                aria-label="넣을 재료 선택"
                className="flex flex-wrap gap-2"
              >
                {INGREDIENTS.map((ingredient) => {
                  const isSelected = selectedIngredient === ingredient;
                  return (
                    <button
                      key={ingredient}
                      type="button"
                      onClick={() => handleSelectIngredient(ingredient)}
                      aria-pressed={isSelected}
                      className={`rounded-lg border px-3.5 py-2 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer ${
                        isSelected
                          ? "border-[#0F5132] bg-[#EAF4EE] font-semibold text-[#0F5132]"
                          : "border-[#E5ECE8] bg-[#FFFFFF] font-medium text-[#465B50] hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17]"
                      }`}
                    >
                      {INGREDIENT_EMOJI[ingredient]} &quot;{ingredient}&quot;
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 border-t border-[#EAEFED] pt-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6B7D74]">호출 예정 코드</span>
                <span className="font-mono font-semibold text-[#0F5132]">
                  make_juice(&quot;{selectedIngredient}&quot;)
                </span>
              </div>

              <button
                type="button"
                onClick={handleCallFunction}
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
              >
                {isAnimating ? "함수 실행 중..." : "함수 호출하기"}
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Visual Stage + 3-Step Flow & Result */}
        <section
          aria-label="함수 호출 진행 단계 및 결과"
          aria-live="polite"
          className="flex flex-col justify-between rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-4 sm:p-5 lg:col-span-7"
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#E8EFEA] pb-3">
              <span className="text-xs font-semibold tracking-wide text-[#0F5132]">
                실행 흐름과 결과
              </span>
              {execution && (
                <span className="font-mono text-xs text-[#6B7D74]">
                  실행 #{execution.runId} · {activeStep} / 3단계
                </span>
              )}
            </div>

            {/* Visual Call Animation Stage */}
            <div
              aria-label="함수 호출 시각 애니메이션 무대"
              className="mt-3.5 rounded-xl border border-[#E5ECE8] bg-[#FFFFFF] p-3 sm:p-3.5"
            >
              <div className="relative grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1fr)] items-stretch gap-1.5 sm:gap-2.5">
                {/* Zone 1: Left - Input Ingredient */}
                <div
                  className={`flex min-h-[86px] flex-col items-center justify-between rounded-xl border p-2 text-center transition-all duration-300 sm:min-h-[96px] sm:p-2.5 ${
                    activeStep === 1
                      ? "border-[#0F5132] bg-[#F4F9F6]"
                      : "border-[#E5ECE8] bg-[#FAFDFB]"
                  }`}
                >
                  <span className="text-[11px] font-semibold text-[#5A6D63]">
                    입력 재료
                  </span>

                  <div className="flex flex-1 items-center justify-center">
                    {activeStep === 0 ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#0F5132]/30 bg-[#EAF4EE] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F5132] sm:px-3 sm:text-xs">
                        <span aria-hidden="true">
                          {INGREDIENT_EMOJI[selectedIngredient]}
                        </span>
                        <span>&quot;{selectedIngredient}&quot;</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-dashed border-[#C7D5CD] px-2 py-0.5 font-mono text-[10px] text-[#8A9B92] sm:px-2.5 sm:text-[11px]">
                        전달됨
                      </span>
                    )}
                  </div>

                  <span className="font-mono text-[10px] text-[#8A9B92]">
                    인자
                  </span>
                </div>

                {/* Connector 1 -> 2 */}
                <div className="flex items-center justify-center">
                  <svg
                    viewBox="0 0 28 24"
                    className={`h-4 w-5 transition-colors duration-300 sm:w-6 ${
                      activeStep === 1
                        ? "text-[#0F5132]"
                        : activeStep > 1
                          ? "text-[#0F5132]/50"
                          : "text-[#C5D1CA]"
                    }`}
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 12H24M24 12L18 6M24 12L18 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Zone 2: Center - Function Box */}
                <div
                  className={`flex min-h-[86px] flex-col items-center justify-between rounded-xl border p-2 text-center transition-all duration-300 sm:min-h-[96px] sm:p-2.5 ${
                    activeStep === 2
                      ? "animate-box-pulse border-2 border-[#0F5132] bg-[#EAF4EE]"
                      : activeStep === 1 || activeStep === 3
                        ? "border-[#0F5132]/45 bg-[#F4F9F6]"
                        : "border-[#D8E4DD] bg-[#FAFDFB]"
                  }`}
                >
                  <span className="font-mono text-[10px] font-semibold text-[#0F5132] sm:text-[11px]">
                    make_juice(fruit)
                  </span>

                  <div className="flex flex-1 items-center justify-center px-1">
                    {activeStep === 2 && execution ? (
                      <div className="space-y-0.5">
                        <p className="rounded-md bg-[#FFFFFF] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0F5132] sm:text-[11px]">
                          &quot;{execution.ingredient}&quot; + &quot; 주스&quot;
                        </p>
                        <p className="text-[10px] font-semibold text-[#0F5132]">
                          처리 중...
                        </p>
                      </div>
                    ) : activeStep === 1 ? (
                      <span className="font-mono text-[10px] font-medium text-[#0F5132] sm:text-[11px]">
                        fruit 받는 중
                      </span>
                    ) : activeStep === 3 ? (
                      <span className="font-mono text-[10px] font-medium text-[#3D7357] sm:text-[11px]">
                        계산 완료!
                      </span>
                    ) : (
                      <span className="text-[10px] text-[#7D8E85] sm:text-[11px]">
                        함수 상자 대기
                      </span>
                    )}
                  </div>

                  <span className="font-mono text-[10px] text-[#6B7D74]">
                    내부 실행
                  </span>
                </div>

                {/* Connector 2 -> 3 */}
                <div className="flex items-center justify-center">
                  <svg
                    viewBox="0 0 28 24"
                    className={`h-4 w-5 transition-colors duration-300 sm:w-6 ${
                      activeStep === 3 ? "text-[#0F5132]" : "text-[#C5D1CA]"
                    }`}
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 12H24M24 12L18 6M24 12L18 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Zone 3: Right - Return Result */}
                <div
                  className={`flex min-h-[86px] flex-col items-center justify-between rounded-xl border p-2 text-center transition-all duration-300 sm:min-h-[96px] sm:p-2.5 ${
                    activeStep === 3
                      ? "border-[#0F5132] bg-[#EAF4EE]"
                      : "border-[#E5ECE8] bg-[#FAFDFB]"
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold transition-colors duration-300 ${
                      activeStep === 3 ? "text-[#0F5132]" : "text-[#5A6D63]"
                    }`}
                  >
                    반환 결과
                  </span>

                  <div className="flex flex-1 items-center justify-center">
                    {activeStep === 3 && execution ? (
                      <span
                        key={`result-${execution.runId}`}
                        className="animate-result-pop inline-flex items-center gap-1 rounded-full border border-[#0F5132] bg-[#0F5132] px-2.5 py-1 font-mono text-[11px] font-bold text-[#FFFFFF] shadow-sm sm:px-3 sm:text-xs"
                      >
                        <span aria-hidden="true">🧃</span>
                        <span>{execution.returnValue}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-dashed border-[#D3DFD8] px-2 py-0.5 font-mono text-[10px] text-[#9AA9A0] sm:px-2.5 sm:text-[11px]">
                        결과 대기
                      </span>
                    )}
                  </div>

                  <span
                    className={`font-mono text-[10px] transition-colors duration-300 ${
                      activeStep === 3 ? "text-[#0F5132]" : "text-[#8A9B92]"
                    }`}
                  >
                    return
                  </span>
                </div>

                {/* Step 1 Flying Ingredient Chip Overlay */}
                {activeStep === 1 && execution && (
                  <div
                    key={`fly-${execution.runId}`}
                    aria-hidden="true"
                    className="animate-ingredient-slide pointer-events-none absolute top-1/2 z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#0F5132] bg-[#0F5132] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FFFFFF] shadow-md sm:px-3 sm:text-xs"
                  >
                    <span>{INGREDIENT_EMOJI[execution.ingredient]}</span>
                    <span>&quot;{execution.ingredient}&quot;</span>
                  </div>
                )}
              </div>
            </div>

            {/* 3-Step Sequential Highlights */}
            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {steps.map((item) => {
                const isCurrent = activeStep === item.step;
                const isCompleted = activeStep > item.step;
                const isHighlighted = isCurrent || isCompleted;

                return (
                  <div
                    key={item.step}
                    className={`rounded-xl border p-3 transition-all duration-300 ${
                      isCurrent
                        ? "border-[#0F5132] bg-[#EAF4EE] ring-2 ring-[#0F5132]/20"
                        : isCompleted
                          ? "border-[#0F5132]/40 bg-[#F4F9F6]"
                          : "border-[#E5ECE8] bg-[#FFFFFF]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-xs font-bold transition-colors duration-300 ${
                          isHighlighted ? "text-[#0F5132]" : "text-[#6B7D74]"
                        }`}
                      >
                        {item.title}
                      </span>
                      <span
                        className={`inline-flex h-5 shrink-0 items-center rounded-full px-1.5 font-mono text-[10px] font-semibold transition-colors duration-300 ${
                          isCurrent
                            ? "bg-[#0F5132] text-[#FFFFFF]"
                            : isCompleted
                              ? "bg-[#0F5132]/15 text-[#0F5132]"
                              : "bg-[#F2F6F4] text-[#8A9B92]"
                        }`}
                      >
                        {isCurrent ? "진행" : isCompleted ? "완료" : "대기"}
                      </span>
                    </div>

                    <p
                      className={`mt-1.5 text-[11px] leading-snug transition-colors duration-300 ${
                        isHighlighted ? "text-[#111C17]" : "text-[#6B7D74]"
                      }`}
                    >
                      {item.description}
                    </p>

                    {isHighlighted && execution && (
                      <p className="mt-2 rounded-md bg-[#FFFFFF]/80 px-2 py-1 font-mono text-[11px] font-semibold text-[#0F5132]">
                        {item.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Final Output Area (Appears on Step 3) */}
          <div className="mt-3.5 border-t border-[#E8EFEA] pt-3.5">
            {!execution ? (
              <div className="py-2 text-center">
                <p className="text-xs text-[#55685E] sm:text-sm">
                  재료를 선택한 뒤{" "}
                  <span className="font-semibold text-[#0F5132]">
                    함수 호출하기
                  </span>{" "}
                  버튼을 누르면 3단계 실행 과정과 반환 결과가 순서대로
                  나타납니다.
                </p>
              </div>
            ) : activeStep < 3 ? (
              <div className="flex items-center justify-between rounded-xl border border-[#0F5132]/25 bg-[#F4F9F6] px-3.5 py-2.5">
                <p className="text-xs font-medium text-[#0F5132] sm:text-sm">
                  {activeStep === 1
                    ? `1단계: "${execution.ingredient}" 값을 fruit 매개변수로 전달하고 있어요...`
                    : `2단계: 함수 안에서 "${execution.ingredient}" + " 주스"를 계산하고 있어요...`}
                </p>
                <span className="font-mono text-xs font-semibold text-[#0F5132]">
                  {activeStep}/3
                </span>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#E5ECE8] bg-[#FFFFFF] px-3.5 py-2.5">
                    <p className="text-[11px] font-medium text-[#6B7D74]">
                      호출 코드
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold text-[#111C17] sm:text-base">
                      {execution.callCode}
                    </p>
                  </div>

                  <div
                    key={`output-${execution.runId}`}
                    className="animate-result-pop rounded-xl border border-[#0F5132] bg-[#EAF4EE] px-3.5 py-2.5 ring-2 ring-[#0F5132]/15"
                  >
                    <p className="text-[11px] font-medium text-[#0F5132]">
                      반환 결과 (return)
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-[#0F5132] sm:text-base">
                      {execution.returnValue}
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[#465B50] sm:text-sm">
                  <span className="font-mono font-semibold text-[#0F5132]">
                    fruit
                  </span>{" "}
                  자리에{" "}
                  <span className="font-mono font-semibold text-[#111C17]">
                    &quot;{execution.ingredient}&quot;
                  </span>
                  가 들어가 계산을 마친 뒤, 완성된{" "}
                  <span className="font-mono font-semibold text-[#0F5132]">
                    {execution.returnValue}
                  </span>
                  가 호출한 자리로 돌아왔어요.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Bottom Step Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEFED] pt-5">
        <button
          type="button"
          onClick={onPrevTab}
          className="inline-flex items-center justify-center rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
        >
          ← 이전: 함수 정의
        </button>
        <button
          type="button"
          onClick={onNextTab}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
        >
          <span>다음: 자료형별 기능 배우기 →</span>
        </button>
      </div>
    </div>
  );
}
