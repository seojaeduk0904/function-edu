"use client";

import { useState } from "react";
import VendingMachineIllustration, {
  type CodePartRole,
} from "./VendingMachineIllustration";

type ExampleId = "juice" | "greet" | "discount";

interface CodePartInfo {
  order: string;
  token: string;
  title: string;
  subtitle: string;
  explanation: string;
  analogy: string;
  tip: string;
}

interface FunctionExample {
  id: ExampleId;
  label: string;
  fileName: string;
  funcName: string;
  paramName: string;
  bodyLine: string;
  returnToken: string;
  parts: Record<CodePartRole, CodePartInfo>;
}

const EXAMPLES: FunctionExample[] = [
  {
    id: "juice",
    label: "주스 만들기",
    fileName: "make_juice.py",
    funcName: "make_juice",
    paramName: "fruit",
    bodyLine: '    result = fruit + " 주스"',
    returnToken: "return result",
    parts: {
      def: {
        order: "01",
        token: "def",
        title: "함수 만들기 선언",
        subtitle: "“이제부터 새로운 기능 하나를 만들게요!”",
        explanation:
          "def는 '정의하다(define)'의 줄임말이에요. 파이썬에게 '여기서부터 내가 원하는 기능을 새로 정리할 거야'라고 알려주는 시작 신호입니다.",
        analogy:
          "음료 자판기를 새로 설계할 때 설계도 맨 위에 '새 자판기 만들기 시작!'이라고 적는 것과 같아요.",
        tip: "함수 정의는 언제나 def로 시작하고, 첫 줄 맨 끝에는 콜론(:)을 꼭 붙여야 합니다.",
      },
      name: {
        order: "02",
        token: "make_juice",
        title: "함수의 이름",
        subtitle: "“나중에 이 이름으로 불러서 실행해요.”",
        explanation:
          "이 함수가 무슨 일을 하는지 한눈에 알 수 있도록 붙여주는 이름표예요. 한 번 정해 두면 나중에 make_juice(\"사과\")처럼 이름만 불러서 몇 번이든 다시 쓸 수 있어요.",
        analogy:
          "자판기 겉면에 '주스 제조기'라고 이름표를 붙여 두어야 필요한 순간에 바로 찾아 누를 수 있는 것과 같아요.",
        tip: "띄어쓰기 대신 밑줄(_)을 사용해 make_juice처럼 적으면 읽기 쉽고 규칙에도 잘 맞아요.",
      },
      param: {
        order: "03",
        token: "fruit",
        title: "재료 받는 칸 (매개변수)",
        subtitle: "“함수 안으로 재료를 받아오는 입구예요.”",
        explanation:
          "괄호 ( ) 안에 적는 이름을 '매개변수'라고 해요. 바깥에서 건네준 값을 잠시 담아 두었다가, 아래 줄의 fruit + \" 주스\"처럼 함수 안에서 재료로 꺼내 씁니다.",
        analogy:
          "사과를 넣으면 '사과 주스', 딸기를 넣으면 '딸기 주스'가 나오도록 재료를 집어넣는 투입구 역할이에요.",
        tip: "함수를 만들 때 정한 매개변수 이름을 함수 내부 코드에서도 그대로 사용해야 값을 쓸 수 있어요.",
      },
      return: {
        order: "04",
        token: "return result",
        title: "완성된 결과 돌려주기",
        subtitle: "“만든 결과물을 상자 밖으로 내보내요.”",
        explanation:
          "return은 함수가 계산하거나 만들어 낸 최종 결과(result)를 함수를 부른 곳으로 돌려주는 명령어예요. return이 실행되면 함수의 작업은 그 자리에서 깔끔하게 마무리됩니다.",
        analogy:
          "자판기 안에서 믹서기가 돌아간 뒤, 완성된 주스 한 컵이 아래쪽 출구로 '쏙' 나오는 순간과 같아요.",
        tip: "return이 없으면 함수 안에서 열심히 만든 결과를 바깥 코드에서 받아서 쓸 수 없어요.",
      },
    },
  },
  {
    id: "greet",
    label: "인사하기",
    fileName: "say_hello.py",
    funcName: "say_hello",
    paramName: "name",
    bodyLine: '    message = "안녕, " + name + "!"',
    returnToken: "return message",
    parts: {
      def: {
        order: "01",
        token: "def",
        title: "함수 만들기 선언",
        subtitle: "“인사를 만들어 주는 기능을 새로 정의할게요!”",
        explanation:
          "def는 파이썬에게 '지금부터 인사말을 만들어 주는 새 함수를 만들겠다'고 알리는 키워드예요. 이 줄 아래로 들여쓰기된 코드들이 하나의 기능으로 묶입니다.",
        analogy:
          "고객 응대 매뉴얼 첫 페이지에 '환영 인사 규칙'이라는 새 장을 여는 것과 같아요.",
        tip: "def 뒤에 오는 함수 내용(2~3번째 줄)은 반드시 스페이스 4칸으로 들여쓰기해야 해요.",
      },
      name: {
        order: "02",
        token: "say_hello",
        title: "함수의 이름",
        subtitle: "“누구에게든 인사하고 싶을 때 이 이름을 불러요.”",
        explanation:
          "함수가 하는 일을 가장 잘 드러내는 이름이에요. say_hello(\"민수\")처럼 이름을 부르면 매번 비슷한 인사 코드를 새로 적지 않아도 됩니다.",
        analogy:
          "메신저의 '인사말 자동완성' 버튼에 이름을 붙여 두고 클릭 한 번으로 불러오는 것과 같아요.",
        tip: "동사(say)로 시작하는 이름을 지으면 함수가 어떤 행동을 하는지 파악하기 좋아요.",
      },
      param: {
        order: "03",
        token: "name",
        title: "이름 받는 칸 (매개변수)",
        subtitle: "“인사할 사람의 이름을 전달받는 자리예요.”",
        explanation:
          "바깥에서 전달한 사람 이름을 name이라는 이름표로 받아 두어요. 그러면 안쪽 코드에서 \"안녕, \" + name + \"!\"처럼 문장 중간에 자연스럽게 끼워 넣을 수 있습니다.",
        analogy:
          "초대장의 빈칸(____님 환영합니다)처럼, 받는 사람에 따라 내용만 쏙 바꿔 끼우는 칸이에요.",
        tip: "매개변수 이름만 잘 지어도 이 함수에 어떤 종류의 값을 넣어야 하는지 바로 알 수 있어요.",
      },
      return: {
        order: "04",
        token: "return message",
        title: "인사 문장 돌려주기",
        subtitle: "“완성된 인사 문장을 바깥으로 꺼내줘요.”",
        explanation:
          "앞뒤 글자를 이어 붙여 완성한 message 문자열을 함수 밖으로 돌려줘요. 돌려받은 문장은 화면에 출력하거나 다른 변수에 저장해 활용할 수 있습니다.",
        analogy:
          "안내 데스크에서 이름을 확인한 뒤, 정성껏 적은 환영 카드를 손님에게 건네주는 것과 같아요.",
        tip: "화면에 바로 보여주기(print)와 결과를 돌려주기(return)는 다르며, return은 값을 재사용할 수 있게 해 줘요.",
      },
    },
  },
  {
    id: "discount",
    label: "가격 10% 할인",
    fileName: "discount_price.py",
    funcName: "discount_price",
    paramName: "price",
    bodyLine: "    sale = price * 0.9",
    returnToken: "return sale",
    parts: {
      def: {
        order: "01",
        token: "def",
        title: "함수 만들기 선언",
        subtitle: "“할인 가격 계산기를 만들어 둘게요!”",
        explanation:
          "def로 시작하면 '할인가를 구하는 공식'을 한 번만 적어 두고 나만의 도구로 저장할 수 있어요. 상품이 여러 개여도 계산식을 반복해 적을 필요가 없어집니다.",
        analogy:
          "계산기에 자주 쓰는 '10% 할인' 전용 단축 버튼을 하나 새로 등록해 두는 것과 같아요.",
        tip: "함수를 정의(def)한 시점에는 아직 계산이 실행되지 않고, 나중에 이름을 불러야 실제로 계산해요.",
      },
      name: {
        order: "02",
        token: "discount_price",
        title: "함수의 이름",
        subtitle: "“할인된 가격을 구할 때마다 이 이름을 사용해요.”",
        explanation:
          "상품 가격을 할인해 주는 계산기라는 뜻으로 붙인 이름이에요. discount_price(10000)처럼 불러 쓰면 코드만 읽어도 어떤 계산을 하는지 금방 이해됩니다.",
        analogy:
          "마트 계산대 포스기 화면에 적힌 '10% 할인 적용' 메뉴 이름과 같은 역할이에요.",
        tip: "나중에 코드를 다시 보더라도 헷갈리지 않도록 a, f 같은 한 글자 대신 의미 있는 이름을 쓰세요.",
      },
      param: {
        order: "03",
        token: "price",
        title: "원래 가격 받는 칸 (매개변수)",
        subtitle: "“할인 전 원래 가격 숫자를 받아와요.”",
        explanation:
          "괄호 안의 price가 계산할 원래 가격을 받아오는 입구예요. 받아온 숫자에 0.9를 곱해 10%가 빠진 가격(90%)을 계산할 수 있게 해 줍니다.",
        analogy:
          "바코드 스캐너로 찍은 상품의 정가를 계산기 입력창에 입력하는 단계와 같아요.",
        tip: "같은 함수라도 price에 10000을 넣으면 9000.0, 20000을 넣으면 18000.0처럼 넣는 값에 따라 결과가 달라져요.",
      },
      return: {
        order: "04",
        token: "return sale",
        title: "할인된 가격 돌려주기",
        subtitle: "“계산이 끝난 최종 금액을 밖으로 내보내요.”",
        explanation:
          "price * 0.9로 계산해 sale에 담아 둔 최종 할인가를 함수를 부른 곳으로 돌려줍니다. 돌려받은 금액을 장바구니 합계에 더하는 등 바로 이어서 쓸 수 있어요.",
        analogy:
          "할인 계산이 모두 끝난 뒤 영수증에 최종 결제 금액을 찍어 손님에게 건네주는 것과 같아요.",
        tip: "return 뒤에 오는 변수(sale)의 값이 함수 호출 자리 전체를 대신하게 됩니다.",
      },
    },
  },
];

const PART_ORDER: CodePartRole[] = ["def", "name", "param", "return"];

interface DefineTabProps {
  onNextTab: () => void;
}

export default function DefineTab({ onNextTab }: DefineTabProps) {
  const [selectedExampleId, setSelectedExampleId] =
    useState<ExampleId>("juice");
  const [selectedPart, setSelectedPart] = useState<CodePartRole>("def");

  const activeExample =
    EXAMPLES.find((example) => example.id === selectedExampleId) ?? EXAMPLES[0];
  const activeInfo = activeExample.parts[selectedPart];
  const currentIndex = PART_ORDER.indexOf(selectedPart);

  const handleSelectAdjacent = (offset: number) => {
    const nextIndex =
      (currentIndex + offset + PART_ORDER.length) % PART_ORDER.length;
    setSelectedPart(PART_ORDER[nextIndex]);
  };

  const tokenClass = (role: CodePartRole) => {
    const isSelected = selectedPart === role;
    return `inline-block rounded-md px-1.5 py-0.5 font-mono transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer ${
      isSelected
        ? "bg-[#0F5132] text-[#FFFFFF] ring-2 ring-[#0F5132]/20"
        : "border border-[#0F5132]/30 bg-[#FFFFFF] text-[#0F5132] hover:border-[#0F5132] hover:bg-[#EAF4EE]"
    }`;
  };

  return (
    <div className="space-y-8 py-10 sm:space-y-10 sm:py-14">
      {/* Minimal Header */}
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wide text-[#0F5132]">
          1. 함수 정의
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111C17] sm:text-3xl">
          파이썬 함수 코드 해부기
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#55685E] sm:text-base">
          왼쪽 코드에서 초록색으로 강조된 4가지 부분을 눌러 보세요. 각 조각이
          함수 안에서 어떤 역할을 하는지 오른쪽 카드에서 바로 확인할 수 있어요.
        </p>
      </header>

      {/* 2-Column Code Anatomist */}
      <section
        aria-label="함수 정의 코드 해부기"
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10"
      >
        {/* Left Column: Interactive Python Code + Vending Machine SVG */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#E8EFEA] pb-4">
              <span className="font-mono text-xs font-medium text-[#5A6D63]">
                {activeExample.fileName}
              </span>
              <span className="text-xs text-[#6B7D74]">
                강조된 부분을 클릭해 보세요
              </span>
            </div>

            <div className="mt-6 overflow-x-auto">
              <div className="min-w-[290px] space-y-2.5 font-mono text-sm leading-relaxed text-[#111C17] sm:text-base">
                {/* Line 1: def <funcName>(<paramName>): */}
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="w-4 select-none text-right text-xs text-[#9BB0A5]"
                  >
                    1
                  </span>
                  <div className="whitespace-pre">
                    <button
                      type="button"
                      onClick={() => setSelectedPart("def")}
                      aria-pressed={selectedPart === "def"}
                      className={tokenClass("def")}
                    >
                      def
                    </button>{" "}
                    <button
                      type="button"
                      onClick={() => setSelectedPart("name")}
                      aria-pressed={selectedPart === "name"}
                      className={tokenClass("name")}
                    >
                      {activeExample.funcName}
                    </button>
                    <span className="text-[#55685E]">(</span>
                    <button
                      type="button"
                      onClick={() => setSelectedPart("param")}
                      aria-pressed={selectedPart === "param"}
                      className={tokenClass("param")}
                    >
                      {activeExample.paramName}
                    </button>
                    <span className="text-[#55685E]">):</span>
                  </div>
                </div>

                {/* Line 2: Body */}
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="w-4 select-none text-right text-xs text-[#9BB0A5]"
                  >
                    2
                  </span>
                  <div className="whitespace-pre text-[#33453C]">
                    {activeExample.bodyLine}
                  </div>
                </div>

                {/* Line 3: return */}
                <div className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="w-4 select-none text-right text-xs text-[#9BB0A5]"
                  >
                    3
                  </span>
                  <div className="whitespace-pre">
                    {"    "}
                    <button
                      type="button"
                      onClick={() => setSelectedPart("return")}
                      aria-pressed={selectedPart === "return"}
                      className={tokenClass("return")}
                    >
                      {activeExample.returnToken}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <VendingMachineIllustration
            selectedPart={selectedPart}
            funcName={activeExample.funcName}
            paramName={activeExample.paramName}
            returnToken={activeExample.returnToken}
            onSelectPart={setSelectedPart}
          />
        </div>

        {/* Right Column: Single Beginner Explanation Card */}
        <div className="lg:col-span-6">
          <article
            aria-live="polite"
            className="rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F5132]">
                {activeInfo.token}
              </span>
              <span className="font-mono text-xs text-[#8A9B92]">
                {activeInfo.order} / 04
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold tracking-tight text-[#111C17] sm:text-2xl">
              {activeInfo.title}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-[#0F5132]">
              {activeInfo.subtitle}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#3F5248] sm:text-base">
              {activeInfo.explanation}
            </p>

            <dl className="mt-7 space-y-4 border-t border-[#EAEFED] pt-6 text-sm leading-relaxed">
              <div>
                <dt className="font-semibold text-[#111C17]">비유로 이해하기</dt>
                <dd className="mt-1 text-[#55685E]">{activeInfo.analogy}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#111C17]">기억할 포인트</dt>
                <dd className="mt-1 text-[#55685E]">{activeInfo.tip}</dd>
              </div>
            </dl>

            <div className="mt-8 flex items-center justify-between border-t border-[#EAEFED] pt-5">
              <button
                type="button"
                onClick={() => handleSelectAdjacent(-1)}
                className="text-xs font-medium text-[#55685E] transition hover:text-[#0F5132] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                ← 이전 부분
              </button>
              <button
                type="button"
                onClick={() => handleSelectAdjacent(1)}
                className="text-xs font-semibold text-[#0F5132] transition hover:text-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
              >
                다음 부분 →
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Example Selector */}
      <section
        aria-label="함수 예제 선택"
        className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="text-sm font-medium text-[#55685E]">
          다른 예제로 코드 구조 비교하기
        </p>
        <div className="flex flex-wrap gap-2.5">
          {EXAMPLES.map((example) => {
            const isActive = example.id === selectedExampleId;
            return (
              <button
                key={example.id}
                type="button"
                onClick={() => setSelectedExampleId(example.id)}
                aria-pressed={isActive}
                className={`rounded-lg border px-4 py-2 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer ${
                  isActive
                    ? "border-[#0F5132] bg-[#0F5132] font-semibold text-[#FFFFFF]"
                    : "border-[#E5ECE8] bg-[#FFFFFF] font-medium text-[#465B50] hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17]"
                }`}
              >
                {example.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Next Step CTA */}
      <div className="flex justify-end border-t border-[#EAEFED] pt-8">
        <button
          type="button"
          onClick={onNextTab}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F5132] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
        >
          <span>다음: 함수 호출 배우기 →</span>
        </button>
      </div>
    </div>
  );
}
