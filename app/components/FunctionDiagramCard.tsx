"use client";

export default function FunctionDiagramCard() {
  return (
    <section
      aria-label="입력, 함수 상자, 출력 3단계 원리"
      className="py-2 sm:py-4"
    >
      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-5">
        {/* Step 1: 입력 (재료/매개변수) */}
        <div className="flex flex-col items-center rounded-2xl border border-[#E8EFEA] bg-[#FAFDFB] px-6 py-7 text-center">
          <svg
            viewBox="0 0 64 48"
            className="h-11 w-auto"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 11C21.5 11 17 16.5 17 23.5C17 31.5 23 37 28 37C33 37 39 31.5 39 23.5C39 16.5 34.5 11 28 11Z"
              fill="#0F5132"
              fillOpacity="0.12"
              stroke="#0F5132"
              strokeWidth="2"
            />
            <path
              d="M24 11C25.5 7.5 30.5 7.5 32 11"
              stroke="#0F5132"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M44 24H57M57 24L52 19M57 24L52 29"
              stroke="#0F5132"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <h3 className="mt-4 text-base font-bold text-[#111C17]">
            입력 (재료/매개변수)
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5A6D63]">
            자판기에 넣을 재료나 값을 함수 안으로 전달해요.
          </p>
        </div>

        {/* Arrow 1 */}
        <div className="flex items-center justify-center text-[#0F5132]">
          <svg
            viewBox="0 0 28 24"
            className="hidden h-5 w-7 md:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 12H25M25 12L18 5M25 12L18 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="block h-5 w-5 md:hidden"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 3V20M12 20L6 14M12 20L18 14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Step 2: 함수 상자 (처리 과정) */}
        <div className="flex flex-col items-center rounded-2xl border border-[#0F5132]/25 bg-[#F4F9F6] px-6 py-7 text-center">
          <svg
            viewBox="0 0 64 48"
            className="h-11 w-auto"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="14"
              y="5"
              width="36"
              height="38"
              rx="7"
              fill="#FFFFFF"
              stroke="#0F5132"
              strokeWidth="2"
            />
            <circle
              cx="26"
              cy="20"
              r="4.5"
              stroke="#0F5132"
              strokeWidth="1.8"
              strokeDasharray="2.5 2"
            />
            <path
              d="M34 18H43M34 23H41"
              stroke="#0F5132"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M22 33H42"
              stroke="#0F5132"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <h3 className="mt-4 text-base font-bold text-[#111C17]">
            함수 상자 (처리 과정)
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#465B50]">
            상자 안의 정해진 코드가 재료를 순서대로 요리해요.
          </p>
        </div>

        {/* Arrow 2 */}
        <div className="flex items-center justify-center text-[#0F5132]">
          <svg
            viewBox="0 0 28 24"
            className="hidden h-5 w-7 md:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 12H25M25 12L18 5M25 12L18 19"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="block h-5 w-5 md:hidden"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 3V20M12 20L6 14M12 20L18 14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Step 3: 출력 (결과/return) */}
        <div className="flex flex-col items-center rounded-2xl border border-[#E8EFEA] bg-[#FAFDFB] px-6 py-7 text-center">
          <svg
            viewBox="0 0 64 48"
            className="h-11 w-auto"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M35 6L31 15"
              stroke="#0F5132"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M19 15H45"
              stroke="#0F5132"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M22 18H42L39 41H25L22 18Z"
              fill="#0F5132"
              fillOpacity="0.12"
              stroke="#0F5132"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>

          <h3 className="mt-4 text-base font-bold text-[#111C17]">
            출력 (결과/return)
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#5A6D63]">
            완성된 결과물을 상자 밖으로 꺼내서 돌려줘요.
          </p>
        </div>
      </div>
    </section>
  );
}
