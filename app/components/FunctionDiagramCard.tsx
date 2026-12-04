"use client";

interface FunctionDiagramCardProps {
  onStartDefine: () => void;
}

export default function FunctionDiagramCard({
  onStartDefine,
}: FunctionDiagramCardProps) {
  return (
    <section
      aria-labelledby="function-diagram-title"
      className="relative overflow-hidden rounded-2xl border border-[#D8E4DD] bg-[#FFFFFF] p-4 shadow-[0_10px_30px_rgba(15,81,50,0.06)] sm:p-5"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0F5132]/15 via-[#0F5132] to-[#0F5132]/15" />

      {/* Diagram Card Header */}
      <div className="flex flex-col items-start justify-between gap-2 border-b border-[#E3ECE7] pb-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-[#BBD6C6] bg-[#E8F2EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F5132]">
            주스 자판기 비유
          </span>
          <h3
            id="function-diagram-title"
            className="text-base font-bold text-[#111C17] sm:text-lg"
          >
            함수는 이렇게 움직여요
          </h3>
        </div>
        <span className="rounded-md border border-[#D8E4DD] bg-[#F4F8F6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#3E5248]">
          입력 → 처리 → 출력
        </span>
      </div>

      {/* 3-Stage Horizontal Diagram */}
      <div className="mt-4 grid grid-cols-1 items-stretch gap-2.5 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-2">
        {/* Stage 1: 입력 (재료/매개변수) */}
        <div className="flex flex-col items-center justify-between rounded-xl border border-[#D8E4DD] bg-[#F9FCFA] p-3.5 text-center transition hover:border-[#0F5132]/45">
          <div className="flex items-center gap-1.5">
            <span className="rounded border border-[#BBD6C6] bg-[#E8F2EC] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0F5132]">
              01
            </span>
            <h4 className="text-sm font-bold text-[#111C17]">
              입력 (재료/매개변수)
            </h4>
          </div>

          <div className="my-2.5 flex h-14 w-full items-center justify-center rounded-lg border border-[#D8E4DD] bg-[#FFFFFF] px-3 py-1.5">
            <svg
              viewBox="0 0 120 72"
              className="h-full w-auto"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="14"
                y="18"
                width="52"
                height="38"
                rx="10"
                fill="#F4F8F6"
                stroke="#BBD6C6"
                strokeWidth="2"
              />
              <path
                d="M40 27C34 27 30 32 30 38C30 45 35.5 50 40 50C44.5 50 50 45 50 38C50 32 46 27 40 27Z"
                fill="#0F5132"
                fillOpacity="0.16"
                stroke="#0F5132"
                strokeWidth="2"
              />
              <path
                d="M36 27C37.5 24 42.5 24 44 27"
                stroke="#0F5132"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M74 37H102M102 37L95 30M102 37L95 44"
                stroke="#0F5132"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="w-full space-y-1.5">
            <div className="inline-block rounded border border-[#D8E4DD] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F5132]">
              재료 = &quot;딸기&quot;
            </div>
            <p className="text-xs leading-snug text-[#3E5248]">
              자판기에 넣을 재료나 값을 함수 안으로 전달해요.
            </p>
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="flex items-center justify-center md:px-0.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BBD6C6] bg-[#E8F2EC] text-[#0F5132]">
            <svg
              viewBox="0 0 24 24"
              className="hidden h-4 w-4 md:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="block h-4 w-4 md:hidden"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 5V19M12 19L6 13M12 19L18 13"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Stage 2: 함수 상자 (처리 과정) */}
        <div className="flex flex-col items-center justify-between rounded-xl border-2 border-[#0F5132]/35 bg-[#F4F8F6] p-3.5 text-center">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-[#0F5132] px-2 py-0.5 font-mono text-[10px] font-bold text-[#FFFFFF]">
              02
            </span>
            <h4 className="text-sm font-bold text-[#111C17]">
              함수 상자 (처리 과정)
            </h4>
          </div>

          <div className="my-2.5 flex h-14 w-full items-center justify-center rounded-lg border border-[#D8E4DD] bg-[#FFFFFF] px-3 py-1.5">
            <svg
              viewBox="0 0 120 72"
              className="h-full w-auto"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="28"
                y="8"
                width="64"
                height="56"
                rx="10"
                fill="#F4F8F6"
                stroke="#0F5132"
                strokeWidth="2.2"
              />
              <rect
                x="36"
                y="16"
                width="48"
                height="24"
                rx="5"
                fill="#FFFFFF"
                stroke="#BBD6C6"
                strokeWidth="1.5"
              />
              <circle
                cx="50"
                cy="28"
                r="6"
                stroke="#0F5132"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
              <path
                d="M62 25H76M62 31H72"
                stroke="#0F5132"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect
                x="40"
                y="47"
                width="40"
                height="9"
                rx="3"
                fill="#E8F2EC"
                stroke="#0F5132"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
            </svg>
          </div>

          <div className="w-full space-y-1.5">
            <div className="inline-block rounded border border-[#BBD6C6] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F5132]">
              def make_juice(재료):
            </div>
            <p className="text-xs leading-snug text-[#3E5248]">
              상자 안의 정해진 코드가 재료를 순서대로 요리해요.
            </p>
          </div>
        </div>

        {/* Arrow 2 */}
        <div className="flex items-center justify-center md:px-0.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#BBD6C6] bg-[#E8F2EC] text-[#0F5132]">
            <svg
              viewBox="0 0 24 24"
              className="hidden h-4 w-4 md:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12H19M19 12L13 6M19 12L13 18"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="block h-4 w-4 md:hidden"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 5V19M12 19L6 13M12 19L18 13"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Stage 3: 출력 (결과/return) */}
        <div className="flex flex-col items-center justify-between rounded-xl border border-[#D8E4DD] bg-[#F9FCFA] p-3.5 text-center transition hover:border-[#0F5132]/45">
          <div className="flex items-center gap-1.5">
            <span className="rounded border border-[#BBD6C6] bg-[#E8F2EC] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0F5132]">
              03
            </span>
            <h4 className="text-sm font-bold text-[#111C17]">
              출력 (결과/return)
            </h4>
          </div>

          <div className="my-2.5 flex h-14 w-full items-center justify-center rounded-lg border border-[#D8E4DD] bg-[#FFFFFF] px-3 py-1.5">
            <svg
              viewBox="0 0 120 72"
              className="h-full w-auto"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M64 12L58 26"
                stroke="#0F5132"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <rect
                x="41"
                y="24"
                width="38"
                height="6"
                rx="3"
                fill="#E8F2EC"
                stroke="#0F5132"
                strokeWidth="2"
              />
              <path
                d="M44 30H76L72 58H48L44 30Z"
                fill="#0F5132"
                fillOpacity="0.14"
                stroke="#0F5132"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M90 22V30M86 26H94"
                stroke="#0F5132"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="w-full space-y-1.5">
            <div className="inline-block rounded border border-[#BBD6C6] bg-[#E8F2EC] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F5132]">
              return &quot;딸기 주스&quot;
            </div>
            <p className="text-xs leading-snug text-[#3E5248]">
              완성된 결과물을 상자 밖으로 꺼내서 돌려줘요.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="mt-4 flex justify-center border-t border-[#E3ECE7] pt-3.5">
        <button
          type="button"
          onClick={onStartDefine}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F5132] px-5 py-2.5 text-sm font-bold text-[#FFFFFF] shadow-sm transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
        >
          <span>함수 정의부터 시작하기 -&gt;</span>
        </button>
      </div>
    </section>
  );
}
