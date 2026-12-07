"use client";

import type { KeyboardEvent, MouseEvent } from "react";

export type CodePartRole = "def" | "name" | "param" | "return";

interface VendingMachineIllustrationProps {
  selectedPart: CodePartRole;
  funcName: string;
  paramName: string;
  returnToken: string;
  onSelectPart: (role: CodePartRole) => void;
}

const PART_STATUS_LABEL: Record<
  CodePartRole,
  (props: { funcName: string; paramName: string; returnToken: string }) => string
> = {
  def: () => "새 자판기 설치!",
  name: ({ funcName }) => `간판 · ${funcName}`,
  param: ({ paramName }) => `재료 투입구 · ${paramName}`,
  return: ({ returnToken }) => `결과 배출구 · ${returnToken}`,
};

export default function VendingMachineIllustration({
  selectedPart,
  funcName,
  paramName,
  returnToken,
  onSelectPart,
}: VendingMachineIllustrationProps) {
  const isDef = selectedPart === "def";
  const isName = selectedPart === "name";
  const isParam = selectedPart === "param";
  const isReturn = selectedPart === "return";

  const makeInteractiveProps = (role: CodePartRole, label: string) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-pressed": selectedPart === role,
    "aria-label": label,
    onClick: (e: MouseEvent<SVGGElement>) => {
      e.stopPropagation();
      onSelectPart(role);
    },
    onKeyDown: (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopPropagation();
        onSelectPart(role);
      }
    },
  });

  // Color tokens: unselected parts stay soft gray; active part uses forest green + light mint
  const inactiveStroke = "#CBD5CF";
  const inactiveFill = "#F7F9F8";
  const inactiveText = "#7C8E84";
  const inactiveMuted = "#9AA9A0";

  const activeStroke = "#0F5132";
  const activeFill = "#EAF4EE";
  const activeText = "#0F5132";

  return (
    <div className="rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-5 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#5A6D63]">
          자판기 부위를 클릭해도 코드가 선택돼요
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0F5132]/20 bg-[#EAF4EE] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F5132] transition-all duration-300">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#0F5132]"
          />
          {PART_STATUS_LABEL[selectedPart]({
            funcName,
            paramName,
            returnToken,
          })}
        </span>
      </div>

      <div className="flex justify-center">
        <svg
          viewBox="0 0 380 226"
          className="h-auto w-full max-w-[380px] select-none"
          fill="none"
          role="img"
          aria-label="파이썬 함수 구조를 자판기로 표현한 인터랙티브 일러스트"
        >
          {/* 1. DEF: Outer Vending Machine Frame & Top Power ON Light */}
          <g
            {...makeInteractiveProps(
              "def",
              "def: 자판기 전체 테두리와 전원 표시등 선택"
            )}
            className="group cursor-pointer focus:outline-none"
          >
            {/* Machine Feet */}
            <rect
              x="118"
              y="208"
              width="20"
              height="6"
              rx="3"
              fill={isDef ? activeStroke : inactiveStroke}
              className="transition-all duration-300 ease-out"
            />
            <rect
              x="242"
              y="208"
              width="20"
              height="6"
              rx="3"
              fill={isDef ? activeStroke : inactiveStroke}
              className="transition-all duration-300 ease-out"
            />

            {/* Main Body Outer Frame */}
            <rect
              x="98"
              y="12"
              width="184"
              height="196"
              rx="16"
              fill={isDef ? "#F3FAF6" : "#FFFFFF"}
              stroke={isDef ? activeStroke : inactiveStroke}
              strokeWidth={isDef ? 2.4 : 1.75}
              className={`transition-all duration-300 ease-out ${
                isDef ? "" : "group-hover:stroke-[#0F5132]/65"
              }`}
            />

            {/* Subtle top bezel divider */}
            <line
              x1="112"
              y1="35"
              x2="268"
              y2="35"
              stroke={isDef ? "#CFE3D7" : "#EAEFED"}
              strokeWidth="1"
              className="transition-all duration-300 ease-out"
            />

            {/* Top-left "새 자판기 설치!" indicator when def is active */}
            <text
              x="113"
              y="27"
              fill={activeText}
              fontSize="9.5"
              fontWeight="700"
              opacity={isDef ? 1 : 0}
              className="transition-opacity duration-300 ease-out"
            >
              새 자판기 설치!
            </text>

            {/* Top-right Power Indicator (ON) */}
            <g>
              {/* Soft outer glow when def is selected */}
              <circle
                cx="260"
                cy="23.5"
                r="7.5"
                fill={activeStroke}
                opacity={isDef ? 0.18 : 0}
                className={
                  isDef
                    ? "animate-pulse transition-opacity duration-300"
                    : "transition-opacity duration-300"
                }
              />
              <circle
                cx="260"
                cy="23.5"
                r="4"
                fill={isDef ? activeStroke : "#D2DCD6"}
                className="transition-all duration-300 ease-out"
              />
              <text
                x="249"
                y="26.5"
                textAnchor="end"
                fill={isDef ? activeText : inactiveMuted}
                fontSize="9"
                fontWeight="700"
                className="font-mono transition-colors duration-300 ease-out"
              >
                ON
              </text>
            </g>

            {/* Decorative internal window (non-interactive look, subtle blender cue) */}
            <rect
              x="216"
              y="88"
              width="52"
              height="52"
              rx="8"
              fill={isDef ? "#FFFFFF" : "#FAFAFA"}
              stroke={isDef ? "#B7D6C4" : "#E6ECE8"}
              strokeWidth="1.25"
              className="transition-all duration-300 ease-out"
            />
            <circle
              cx="242"
              cy="110"
              r="9"
              stroke={isDef ? "#5E9176" : "#D3DDD7"}
              strokeWidth="1.5"
              strokeDasharray="2.5 2.5"
              className="transition-all duration-300 ease-out"
            />
            <line
              x1="231"
              y1="128"
              x2="253"
              y2="128"
              stroke={isDef ? "#94BFA7" : "#DCE4DF"}
              strokeWidth="2"
              strokeLinecap="round"
              className="transition-all duration-300 ease-out"
            />

            {/* Right-top Callout for def */}
            <line
              x1="282"
              y1="23.5"
              x2="300"
              y2="23.5"
              stroke={isDef ? activeStroke : "#D5DFD9"}
              strokeWidth="1.25"
              strokeDasharray={isDef ? "none" : "2 2"}
              className="transition-all duration-300 ease-out"
            />
            <circle
              cx="282"
              cy="23.5"
              r="2.2"
              fill={isDef ? activeStroke : "#D5DFD9"}
              className="transition-colors duration-300 ease-out"
            />
            <text
              x="305"
              y="22"
              fill={isDef ? activeText : inactiveText}
              fontSize="10.5"
              fontWeight={isDef ? "700" : "500"}
              className="transition-colors duration-300 ease-out"
            >
              전원 ON
            </text>
            <text
              x="305"
              y="33.5"
              fill={isDef ? "#3D7357" : inactiveMuted}
              fontSize="9"
              className="font-mono transition-colors duration-300 ease-out"
            >
              def
            </text>
          </g>

          {/* 2. NAME: Top Signboard */}
          <g
            {...makeInteractiveProps(
              "name",
              `함수 이름 간판(${funcName}) 선택`
            )}
            className="group cursor-pointer focus:outline-none"
          >
            <rect
              x="112"
              y="43"
              width="156"
              height="34"
              rx="8"
              fill={isName ? activeFill : inactiveFill}
              stroke={isName ? activeStroke : inactiveStroke}
              strokeWidth={isName ? 2.2 : 1.5}
              className={`transition-all duration-300 ease-out ${
                isName ? "" : "group-hover:stroke-[#0F5132]/65"
              }`}
            />
            <text
              x="190"
              y="64"
              textAnchor="middle"
              fill={isName ? activeText : inactiveText}
              fontSize="12"
              fontWeight={isName ? "700" : "600"}
              className="font-mono transition-colors duration-300 ease-out"
            >
              {funcName}
            </text>

            {/* Left Callout for name */}
            <line
              x1="80"
              y1="60"
              x2="112"
              y2="60"
              stroke={isName ? activeStroke : "#D5DFD9"}
              strokeWidth="1.25"
              strokeDasharray={isName ? "none" : "2 2"}
              className="transition-all duration-300 ease-out"
            />
            <circle
              cx="112"
              cy="60"
              r="2.2"
              fill={isName ? activeStroke : "#D5DFD9"}
              className="transition-colors duration-300 ease-out"
            />
            <text
              x="75"
              y="58"
              textAnchor="end"
              fill={isName ? activeText : inactiveText}
              fontSize="10.5"
              fontWeight={isName ? "700" : "500"}
              className="transition-colors duration-300 ease-out"
            >
              간판
            </text>
            <text
              x="75"
              y="69.5"
              textAnchor="end"
              fill={isName ? "#3D7357" : inactiveMuted}
              fontSize="9"
              className="transition-colors duration-300 ease-out"
            >
              함수 이름
            </text>
          </g>

          {/* 3. PARAM: Ingredient Input Chute */}
          <g
            {...makeInteractiveProps(
              "param",
              `재료 투입구(${paramName}) 선택`
            )}
            className="group cursor-pointer focus:outline-none"
          >
            <rect
              x="112"
              y="88"
              width="94"
              height="52"
              rx="8"
              fill={isParam ? activeFill : inactiveFill}
              stroke={isParam ? activeStroke : inactiveStroke}
              strokeWidth={isParam ? 2.2 : 1.5}
              className={`transition-all duration-300 ease-out ${
                isParam ? "" : "group-hover:stroke-[#0F5132]/65"
              }`}
            />
            {/* Slot opening */}
            <rect
              x="126"
              y="98"
              width="66"
              height="7"
              rx="3.5"
              fill={isParam ? "#FFFFFF" : "#FFFFFF"}
              stroke={isParam ? activeStroke : "#BDC8C1"}
              strokeWidth="1.4"
              className="transition-all duration-300 ease-out"
            />
            {/* Inward arrow */}
            <path
              d="M159 109V121M159 121L154.5 116.5M159 121L163.5 116.5"
              stroke={isParam ? activeStroke : inactiveText}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-300 ease-out"
            />
            <text
              x="159"
              y="133"
              textAnchor="middle"
              fill={isParam ? activeText : inactiveText}
              fontSize="9.5"
              fontWeight={isParam ? "700" : "500"}
              className="font-mono transition-colors duration-300 ease-out"
            >
              {paramName}
            </text>

            {/* Left Callout for param */}
            <line
              x1="80"
              y1="114"
              x2="112"
              y2="114"
              stroke={isParam ? activeStroke : "#D5DFD9"}
              strokeWidth="1.25"
              strokeDasharray={isParam ? "none" : "2 2"}
              className="transition-all duration-300 ease-out"
            />
            <circle
              cx="112"
              cy="114"
              r="2.2"
              fill={isParam ? activeStroke : "#D5DFD9"}
              className="transition-colors duration-300 ease-out"
            />
            <text
              x="75"
              y="112"
              textAnchor="end"
              fill={isParam ? activeText : inactiveText}
              fontSize="10.5"
              fontWeight={isParam ? "700" : "500"}
              className="transition-colors duration-300 ease-out"
            >
              재료 투입구
            </text>
            <text
              x="75"
              y="123.5"
              textAnchor="end"
              fill={isParam ? "#3D7357" : inactiveMuted}
              fontSize="9"
              className="transition-colors duration-300 ease-out"
            >
              매개변수
            </text>
          </g>

          {/* 4. RETURN: Bottom Output Dispenser */}
          <g
            {...makeInteractiveProps(
              "return",
              `결과 배출구(${returnToken}) 선택`
            )}
            className="group cursor-pointer focus:outline-none"
          >
            <rect
              x="112"
              y="152"
              width="156"
              height="42"
              rx="8"
              fill={isReturn ? activeFill : inactiveFill}
              stroke={isReturn ? activeStroke : inactiveStroke}
              strokeWidth={isReturn ? 2.2 : 1.5}
              className={`transition-all duration-300 ease-out ${
                isReturn ? "" : "group-hover:stroke-[#0F5132]/65"
              }`}
            />
            {/* Push flap bar */}
            <line
              x1="126"
              y1="162"
              x2="254"
              y2="162"
              stroke={isReturn ? activeStroke : "#BDC8C1"}
              strokeWidth="1.6"
              strokeLinecap="round"
              className="transition-colors duration-300 ease-out"
            />
            {/* Output pocket tray & downward arrow */}
            <path
              d="M128 172V182C128 184 129.5 185.5 131.5 185.5H144.5C146.5 185.5 148 184 148 182V172"
              stroke={isReturn ? activeStroke : inactiveText}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-300 ease-out"
            />
            <path
              d="M138 168V179M138 179L134.5 175.5M138 179L141.5 175.5"
              stroke={isReturn ? activeStroke : inactiveText}
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-colors duration-300 ease-out"
            />
            <text
              x="206"
              y="181"
              textAnchor="middle"
              fill={isReturn ? activeText : inactiveText}
              fontSize="10"
              fontWeight={isReturn ? "700" : "500"}
              className="font-mono transition-colors duration-300 ease-out"
            >
              {returnToken}
            </text>

            {/* Right Callout for return */}
            <line
              x1="268"
              y1="173"
              x2="300"
              y2="173"
              stroke={isReturn ? activeStroke : "#D5DFD9"}
              strokeWidth="1.25"
              strokeDasharray={isReturn ? "none" : "2 2"}
              className="transition-all duration-300 ease-out"
            />
            <circle
              cx="268"
              cy="173"
              r="2.2"
              fill={isReturn ? activeStroke : "#D5DFD9"}
              className="transition-colors duration-300 ease-out"
            />
            <text
              x="305"
              y="171"
              fill={isReturn ? activeText : inactiveText}
              fontSize="10.5"
              fontWeight={isReturn ? "700" : "500"}
              className="transition-colors duration-300 ease-out"
            >
              결과 배출구
            </text>
            <text
              x="305"
              y="182.5"
              fill={isReturn ? "#3D7357" : inactiveMuted}
              fontSize="9"
              className="font-mono transition-colors duration-300 ease-out"
            >
              return
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
