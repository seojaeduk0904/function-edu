"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const POINTS_PER_QUESTION = 20;
const MAX_SCORE = 100;

interface QuizCommentItem {
  department: string;
  name: string;
  totalScore: string | number;
  praise1: string;
  praise2: string;
  createdAt: string;
}

async function requestQuizComments(): Promise<QuizCommentItem[]> {
  const response = await fetch("/api/quiz", { cache: "no-store" });
  const data = (await response.json()) as {
    comments?: QuizCommentItem[];
    error?: string;
  };
  if (!response.ok) {
    throw new Error(data.error ?? "학습 코멘트 목록을 불러오지 못했습니다.");
  }
  return Array.isArray(data.comments) ? data.comments : [];
}

function formatCommentScore(score: string | number): string {
  if (score === "" || score === null || score === undefined) {
    return "-";
  }
  const text = String(score).trim();
  if (/^\d+$/.test(text)) {
    return `${Number(text)} / ${MAX_SCORE}점`;
  }
  return text;
}

function formatCommentDate(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "-";
  }
  const parsedMs = Date.parse(trimmed);
  if (!Number.isNaN(parsedMs)) {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(parsedMs));
  }
  return trimmed;
}

interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  fileName: string;
  codeLines: string[];
  options: string[];
  correctIndex: number;
  explanation: string;
  keyTakeaway: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: "1. 함수 정의 (def와 매개변수)",
    question:
      "다음 코드에서 def와 괄호 안의 fruit가 하는 역할로 알맞은 것은 무엇인가요?",
    fileName: "make_juice.py",
    codeLines: [
      "def make_juice(fruit):",
      '    return fruit + " 주스"',
    ],
    options: [
      "def: 함수 만들기 시작 / fruit: 재료를 받는 칸(매개변수)",
      "def: 함수 끝내기 / fruit: 결과를 내보내는 칸",
      "def: 화면에 출력하기 / fruit: 함수 이름",
      "def: 코드 반복하기 / fruit: 메모 남기기",
    ],
    correctIndex: 0,
    explanation:
      "def는 '지금부터 함수를 새로 만들겠다'는 시작 키워드예요. 그리고 괄호 ( ) 안에 적은 fruit는 바깥에서 넣어 주는 재료를 받아오는 '매개변수'입니다.",
    keyTakeaway: "def는 함수 만들기 시작, 괄호 안 이름은 재료 받는 매개변수!",
  },
  {
    id: 2,
    topic: "2. 함수 호출과 return",
    question:
      "다음 코드를 실행했을 때, 변수 result에 저장되는 값은 무엇인가요?",
    fileName: "add_one.py",
    codeLines: [
      "def add_one(x):",
      "    return x + 1",
      "",
      "result = add_one(5)",
    ],
    options: ["1", "5", "6", "10"],
    correctIndex: 2,
    explanation:
      "add_one(5)를 부르면 숫자 5가 매개변수 x에 들어가요. 함수 안에서 5 + 1을 계산하면 6이 되고, return이 이 값 6을 돌려주므로 result에는 6이 저장됩니다.",
    keyTakeaway: "함수를 호출하면 return 뒤의 계산 결과가 돌아와요.",
  },
  {
    id: 3,
    topic: "3. 스칼라 (숫자·문자)",
    question:
      "다음 코드를 실행한 뒤, 마지막 줄에서 출력되는 x의 값은 무엇인가요?",
    fileName: "scalar_basic.py",
    codeLines: [
      "def change(n):",
      "    n = 100",
      "",
      "x = 10",
      "change(x)",
      "print(x)",
    ],
    options: ["10", "100", "110", "아무것도 안 나온다"],
    correctIndex: 0,
    explanation:
      "숫자(스칼라)를 함수에 넣으면 원본이 아니라 '복사본'이 넘어가요. 그래서 함수 안에서 n을 100으로 바꿔도 바깥의 원본 x는 바뀌지 않고 그대로 10입니다.",
    keyTakeaway: "숫자나 문자는 복사본이 전달되어 바깥 원본이 그대로 유지돼요.",
  },
  {
    id: 4,
    topic: "4. 리스트 (목록)",
    question:
      "다음 코드를 실행한 뒤, 마지막 줄에서 출력되는 my_list의 결과는 무엇인가요?",
    fileName: "list_basic.py",
    codeLines: [
      "def add_three(nums):",
      "    nums.append(3)",
      "",
      "my_list = [1, 2]",
      "add_three(my_list)",
      "print(my_list)",
    ],
    options: ["[1, 2]", "[3]", "[1, 2, 3]", "[3, 1, 2]"],
    correctIndex: 2,
    explanation:
      "리스트는 바깥과 함수 안이 '같은 목록 상자'를 함께 가리켜요. 그래서 함수 안에서 nums.append(3)으로 3을 추가하면 바깥 원본 my_list에도 3이 붙어 [1, 2, 3]이 됩니다.",
    keyTakeaway: "리스트는 같은 목록을 공유해서 append하면 바깥 원본도 바뀌어요.",
  },
  {
    id: 5,
    topic: "5. 딕셔너리 (키-값)",
    question:
      '다음 코드를 실행한 뒤, 마지막 줄에서 출력되는 student["점수"]의 값은 무엇인가요?',
    fileName: "dict_basic.py",
    codeLines: [
      "def change_score(info):",
      '    info["점수"] = 100',
      "",
      'student = {"점수": 50}',
      "change_score(student)",
      'print(student["점수"])',
    ],
    options: ["50", "100", "150", '"점수"'],
    correctIndex: 1,
    explanation:
      '딕셔너리도 리스트처럼 같은 데이터 상자를 함께 가리킵니다. 함수 안에서 info["점수"]를 100으로 바꾸면 바깥 원본 student의 "점수"도 50에서 100으로 함께 바뀌어요.',
    keyTakeaway:
      "딕셔너리도 같은 상자를 공유하므로 키 값을 수정하면 바깥 원본도 바뀌어요.",
  },
];

const OPTION_BADGES = ["1", "2", "3", "4"] as const;

interface QuizArrowButtonProps {
  direction: "prev" | "next";
  onClick: () => void;
  disabled: boolean;
  highlighted?: boolean;
  ariaLabel: string;
  title?: string;
  size?: "compact" | "side";
}

/**
 * Circular previous/next navigation button used beside the quiz card and in mobile header controls.
 */
function QuizArrowButton({
  direction,
  onClick,
  disabled,
  highlighted = false,
  ariaLabel,
  title,
  size = "side",
}: QuizArrowButtonProps) {
  const sizeClass =
    size === "compact"
      ? "inline-flex h-7 w-7"
      : "flex h-10 w-10 md:h-12 md:w-12 focus-visible:ring-offset-2";
  const iconClass =
    size === "compact" ? "h-4 w-4" : "h-5 w-5 md:h-6 md:w-6";

  const toneClass = disabled
    ? "border-[#EAEFED] bg-[#FAFDFB] text-[#B4C3BB] cursor-not-allowed opacity-70"
    : highlighted
      ? "border-[#0F5132] bg-[#0F5132] text-[#FFFFFF] shadow-sm hover:bg-[#0B3D26] cursor-pointer"
      : "border-[#D8E4DD] bg-[#FFFFFF] text-[#111C17] shadow-sm hover:border-[#0F5132] hover:bg-[#F4F9F6] hover:text-[#0F5132] cursor-pointer";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      title={title}
      className={`${sizeClass} items-center justify-center rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] ${toneClass}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={iconClass}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d={direction === "prev" ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
        />
      </svg>
    </button>
  );
}

interface QuizTabProps {
  onPrevTab: () => void;
  onBackHome: () => void;
}

export default function QuizTab({ onPrevTab, onBackHome }: QuizTabProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>(
    () => QUIZ_QUESTIONS.map(() => null),
  );
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const [studentId, setStudentId] = useState<string>("");
  const [studentName, setStudentName] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [praise1, setPraise1] = useState<string>("");
  const [praise2, setPraise2] = useState<string>("");
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [submitErrorMessage, setSubmitErrorMessage] = useState<string | null>(
    null,
  );

  const [comments, setComments] = useState<QuizCommentItem[]>([]);
  const [isLoadingComments, setIsLoadingComments] = useState<boolean>(true);
  const [isRefreshingComments, setIsRefreshingComments] =
    useState<boolean>(false);
  const [commentsError, setCommentsError] = useState<string | null>(null);

  const studentIdInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const departmentInputRef = useRef<HTMLInputElement>(null);
  const praise1InputRef = useRef<HTMLTextAreaElement>(null);
  const praise2InputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;

    async function loadInitialComments() {
      try {
        const loaded = await requestQuizComments();
        if (active) {
          setComments(loaded);
          setCommentsError(null);
        }
      } catch (err) {
        if (active) {
          setCommentsError(
            err instanceof Error
              ? err.message
              : "학습 코멘트 목록을 불러오지 못했습니다.",
          );
        }
      } finally {
        if (active) {
          setIsLoadingComments(false);
        }
      }
    }

    void loadInitialComments();

    return () => {
      active = false;
    };
  }, []);

  const refreshComments = async () => {
    setIsRefreshingComments(true);
    setCommentsError(null);
    try {
      const loaded = await requestQuizComments();
      setComments(loaded);
    } catch (err) {
      setCommentsError(
        err instanceof Error
          ? err.message
          : "학습 코멘트 목록을 불러오지 못했습니다.",
      );
    } finally {
      setIsRefreshingComments(false);
    }
  };

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = selectedOptions[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && selectedOption === currentQuestion.correctIndex;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const firstUnansweredIndex = selectedOptions.findIndex(
    (option) => option === null,
  );
  const allAnswered = firstUnansweredIndex === -1;
  const canGoPrev = currentIndex > 0;
  const canGoNext = !isLastQuestion || allAnswered;

  const questionScores: number[] = QUIZ_QUESTIONS.map((question, index) =>
    selectedOptions[index] === question.correctIndex
      ? POINTS_PER_QUESTION
      : 0,
  );
  const [s1, s2, s3, s4, s5] = questionScores;
  const totalScore = questionScores.reduce<number>((sum, score) => sum + score, 0);
  const correctCount = questionScores.filter((score) => score > 0).length;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOptions((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (allAnswered) {
      setIsCompleted(true);
    }
  };

  useEffect(() => {
    if (isCompleted) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (event.key === "ArrowLeft" && currentIndex > 0) {
        event.preventDefault();
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      } else if (event.key === "ArrowRight") {
        if (currentIndex < totalQuestions - 1) {
          event.preventDefault();
          setCurrentIndex((prev) => Math.min(totalQuestions - 1, prev + 1));
        } else if (allAnswered) {
          event.preventDefault();
          setIsCompleted(true);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCompleted, currentIndex, totalQuestions, allAnswered]);

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOptions(QUIZ_QUESTIONS.map(() => null));
    setIsCompleted(false);
    setStudentId("");
    setStudentName("");
    setDepartment("");
    setPraise1("");
    setPraise2("");
    setFormNotice(null);
    setHasAttemptedSubmit(false);
    setSubmitStatus("idle");
    setSubmitErrorMessage(null);
  };

  const resetSubmissionFeedback = () => {
    if (formNotice) {
      setFormNotice(null);
    }
    if (submitStatus === "success" || submitStatus === "error") {
      setSubmitStatus("idle");
      setSubmitErrorMessage(null);
    }
  };

  const handleSubmitResult = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitStatus === "submitting") return;

    const trimmedStudentId = studentId.trim();
    const trimmedName = studentName.trim();
    const trimmedDepartment = department.trim();
    const trimmedPraise1 = praise1.trim();
    const trimmedPraise2 = praise2.trim();

    const requiredFields = [
      {
        value: trimmedDepartment,
        message: "학과를 입력해 주세요.",
        focus: () => departmentInputRef.current?.focus(),
      },
      {
        value: trimmedStudentId,
        message: "학번을 입력해 주세요.",
        focus: () => studentIdInputRef.current?.focus(),
      },
      {
        value: trimmedName,
        message: "이름을 입력해 주세요.",
        focus: () => nameInputRef.current?.focus(),
      },
      {
        value: trimmedPraise1,
        message: "웹앱 칭찬 코멘트 1을 입력해 주세요.",
        focus: () => praise1InputRef.current?.focus(),
      },
      {
        value: trimmedPraise2,
        message: "웹앱 칭찬 코멘트 2를 입력해 주세요.",
        focus: () => praise2InputRef.current?.focus(),
      },
    ];

    const missingFields = requiredFields.filter((field) => !field.value);
    if (missingFields.length > 0) {
      setHasAttemptedSubmit(true);
      setFormNotice(
        missingFields.length === 1
          ? missingFields[0].message
          : "학과, 학번, 이름, 웹앱 칭찬 코멘트 1, 웹앱 칭찬 코멘트 2를 모두 입력해 주세요.",
      );
      missingFields[0].focus();
      return;
    }

    setHasAttemptedSubmit(false);
    setFormNotice(null);
    setSubmitErrorMessage(null);
    setSubmitStatus("submitting");

    try {
      const response = await fetch("/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentId: trimmedStudentId,
          name: trimmedName,
          department: trimmedDepartment,
          s1,
          s2,
          s3,
          s4,
          s5,
          totalScore,
          praise1: trimmedPraise1,
          praise2: trimmedPraise2,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok) {
        throw new Error(data.error ?? "제출 중 오류가 발생했습니다.");
      }

      setSubmitStatus("success");
      setPraise1("");
      setPraise2("");
      await refreshComments();
    } catch (err) {
      setSubmitStatus("error");
      setSubmitErrorMessage(
        err instanceof Error ? err.message : "제출 중 오류가 발생했습니다.",
      );
    }
  };

  const progressPercent = isCompleted
    ? 100
    : ((currentIndex + 1) / totalQuestions) * 100;

  const nextAriaLabel = isLastQuestion
    ? allAnswered
      ? "결과 확인하기"
      : "모든 문제를 풀어야 결과를 확인할 수 있습니다"
    : "다음 문제";
  const nextTitle = isLastQuestion
    ? allAnswered
      ? "결과 확인하기"
      : "모든 문제를 풀어야 결과를 확인할 수 있습니다"
    : "다음 문제로 이동";

  return (
    <div className="space-y-8 py-10 sm:space-y-10 sm:py-14">
      {/* Minimal Header */}
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-wide text-[#0F5132]">
          4. 실전 퀴즈
        </p>
        <h2 className="text-2xl font-bold tracking-tight text-[#111C17] sm:text-3xl">
          배운 내용 5문제로 확인하기
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-[#55685E] sm:text-base">
          함수 정의부터 호출, 자료형별 동작까지 차근차근 복습해 보세요. 보기를
          고르면 바로 정답과 해설을 확인할 수 있어요.
        </p>
      </header>

      {!isCompleted ? (
        <div className="mx-auto w-full max-w-[56rem] space-y-6">
          {/* Progress Bar aligned with question card */}
          <div className="flex items-stretch justify-center gap-2.5 sm:gap-4">
            <div
              className="hidden shrink-0 sm:block sm:w-10 md:w-12"
              aria-hidden="true"
            />
            <section
              aria-label="퀴즈 진행률"
              className="min-w-0 flex-1 max-w-3xl rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] px-5 py-4 sm:px-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#55685E]">
                  {currentQuestion.topic}
                </span>
                <div className="flex items-center gap-2">
                  {/* Compact prev/next arrows for small mobile screens */}
                  <div className="flex items-center gap-1 sm:hidden">
                    <QuizArrowButton
                      direction="prev"
                      size="compact"
                      onClick={handlePrev}
                      disabled={!canGoPrev}
                      ariaLabel="이전 문제"
                    />
                    <QuizArrowButton
                      direction="next"
                      size="compact"
                      onClick={handleNext}
                      disabled={!canGoNext}
                      highlighted={hasAnswered}
                      ariaLabel={nextAriaLabel}
                    />
                  </div>
                  <span className="font-mono text-sm font-bold text-[#0F5132]">
                    {currentIndex + 1} / {totalQuestions}
                  </span>
                </div>
              </div>
              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={totalQuestions}
                aria-valuenow={currentIndex + 1}
                className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E8EFEA]"
              >
                <div
                  className="h-full rounded-full bg-[#0F5132] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </section>
            <div
              className="hidden shrink-0 sm:block sm:w-10 md:w-12"
              aria-hidden="true"
            />
          </div>

          {/* Question Card with Sticky Side Arrow Navigation */}
          <div className="flex items-stretch justify-center gap-2.5 sm:gap-4">
            {/* Left Side Arrow */}
            <div className="hidden shrink-0 flex-col sm:flex sm:w-10 md:w-12">
              <div className="sticky top-[calc(50%-1.5rem)] flex justify-center">
                <QuizArrowButton
                  direction="prev"
                  onClick={handlePrev}
                  disabled={!canGoPrev}
                  ariaLabel="이전 문제"
                  title={canGoPrev ? "이전 문제로 이동" : "첫 번째 문제입니다"}
                />
              </div>
            </div>

            {/* Question Card */}
            <article className="min-w-0 flex-1 max-w-3xl space-y-6 rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md bg-[#F4F9F6] px-2.5 py-1 font-mono text-xs font-semibold text-[#0F5132]">
                    Q{currentQuestion.id}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#6B7D74]">
                      {hasAnswered
                        ? isLastQuestion && !allAnswered
                          ? "아직 풀지 않은 문제가 남아 있어요"
                          : "양 옆 화살표로 바로 넘길 수 있어요"
                        : "알맞은 보기 1개를 선택하세요"}
                    </span>
                    {hasAnswered &&
                      isLastQuestion &&
                      !allAnswered &&
                      firstUnansweredIndex !== -1 && (
                        <button
                          type="button"
                          onClick={() => setCurrentIndex(firstUnansweredIndex)}
                          className="rounded-md border border-[#D8E4DD] bg-[#FAFDFB] px-2 py-0.5 text-xs font-semibold text-[#0F5132] transition hover:border-[#0F5132] hover:bg-[#EAF4EE] cursor-pointer"
                        >
                          {firstUnansweredIndex + 1}번 풀러 가기
                        </button>
                      )}
                  </div>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#111C17] sm:text-xl">
                  {currentQuestion.question}
                </h3>
              </div>

              {/* Code Block */}
              <div className="rounded-xl border border-[#E5ECE8] bg-[#FAFDFB] p-4 sm:p-5">
                <div className="border-b border-[#E8EFEA] pb-2.5 font-mono text-xs font-medium text-[#5A6D63]">
                  {currentQuestion.fileName}
                </div>
                <div className="mt-3 overflow-x-auto">
                  <div className="min-w-[240px] space-y-1 font-mono text-sm leading-relaxed">
                    {currentQuestion.codeLines.map((line, lineIdx) => (
                      <div
                        key={lineIdx}
                        className="flex items-baseline gap-4 px-1 py-0.5"
                      >
                        <span
                          aria-hidden="true"
                          className="w-4 select-none text-right text-xs text-[#9BB0A5]"
                        >
                          {lineIdx + 1}
                        </span>
                        <span
                          className={`whitespace-pre ${
                            line.startsWith("def")
                              ? "font-semibold text-[#0F5132]"
                              : "text-[#111C17]"
                          }`}
                        >
                          {line || " "}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4 Multiple-Choice Options */}
              <div className="space-y-2.5" role="group" aria-label="객관식 보기">
                {currentQuestion.options.map((option, optionIdx) => {
                  const isSelected = selectedOption === optionIdx;
                  const isAnswerOption =
                    optionIdx === currentQuestion.correctIndex;

                  let containerStyle =
                    "border-[#E5ECE8] bg-[#FFFFFF] text-[#111C17] hover:border-[#0F5132]/45 hover:bg-[#FAFDFB]";
                  let badgeStyle =
                    "border-[#D8E4DD] bg-[#FAFDFB] text-[#55685E]";
                  let statusBadge: string | null = null;

                  if (hasAnswered) {
                    if (isAnswerOption) {
                      containerStyle =
                        "border-[#0F5132] bg-[#EAF4EE] text-[#0F5132] ring-2 ring-[#0F5132]/15";
                      badgeStyle =
                        "border-[#0F5132] bg-[#0F5132] text-[#FFFFFF]";
                      statusBadge = "정답";
                    } else if (isSelected) {
                      containerStyle =
                        "border-[#C94A4A] bg-[#FDF3F3] text-[#9E2A2B]";
                      badgeStyle =
                        "border-[#C94A4A] bg-[#C94A4A] text-[#FFFFFF]";
                      statusBadge = "오답";
                    } else {
                      containerStyle =
                        "border-[#E8EFEA] bg-[#FFFFFF] text-[#6B7D74] opacity-65";
                      badgeStyle =
                        "border-[#E5ECE8] bg-[#FAFDFB] text-[#8A9B92]";
                    }
                  }

                  return (
                    <button
                      key={optionIdx}
                      type="button"
                      onClick={() => handleSelectOption(optionIdx)}
                      disabled={hasAnswered}
                      aria-pressed={isSelected}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] ${
                        hasAnswered ? "cursor-default" : "cursor-pointer"
                      } ${containerStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold ${badgeStyle}`}
                        >
                          {OPTION_BADGES[optionIdx]}
                        </span>
                        <span className="font-medium leading-snug">{option}</span>
                      </div>

                      {statusBadge && (
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            isAnswerOption
                              ? "bg-[#0F5132] text-[#FFFFFF]"
                              : "bg-[#C94A4A] text-[#FFFFFF]"
                          }`}
                        >
                          {statusBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback & Beginner Explanation Box */}
              {hasAnswered && (
                <div aria-live="polite" className="space-y-5 pt-2">
                  <div
                    className={`rounded-xl border p-5 ${
                      isCorrect
                        ? "border-[#0F5132]/30 bg-[#F4F9F6]"
                        : "border-[#E5C5C5] bg-[#FEF8F8]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                          isCorrect
                            ? "bg-[#0F5132] text-[#FFFFFF]"
                            : "bg-[#C94A4A] text-[#FFFFFF]"
                        }`}
                      >
                        {isCorrect ? "정답이에요!" : "아쉬워요, 오답이에요"}
                      </span>
                      <span className="text-xs font-semibold text-[#55685E]">
                        정답: {OPTION_BADGES[currentQuestion.correctIndex]}번
                      </span>
                    </div>

                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-bold text-[#111C17]">
                        정답 및 해설
                      </p>
                      <p className="text-sm leading-relaxed text-[#33453C]">
                        {currentQuestion.explanation}
                      </p>
                    </div>

                    <div className="mt-4 rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#111C17]">
                      <span className="mr-2 font-semibold text-[#0F5132]">
                        핵심 포인트
                      </span>
                      {currentQuestion.keyTakeaway}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={!canGoNext}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] ${
                        canGoNext
                          ? "bg-[#0F5132] text-[#FFFFFF] hover:bg-[#0B3D26] cursor-pointer"
                          : "bg-[#E8EFEA] text-[#8A9B92] cursor-not-allowed"
                      }`}
                    >
                      <span>
                        {!isLastQuestion
                          ? "다음 문제 →"
                          : allAnswered
                            ? "결과 확인하기 →"
                            : "모든 문제를 먼저 풀어주세요"}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </article>

            {/* Right Side Arrow */}
            <div className="hidden shrink-0 flex-col sm:flex sm:w-10 md:w-12">
              <div className="sticky top-[calc(50%-1.5rem)] flex justify-center">
                <QuizArrowButton
                  direction="next"
                  onClick={handleNext}
                  disabled={!canGoNext}
                  highlighted={hasAnswered}
                  ariaLabel={nextAriaLabel}
                  title={nextTitle}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl space-y-6">
          {/* Progress Bar */}
          <section
            aria-label="퀴즈 진행률"
            className="rounded-2xl border border-[#E5ECE8] bg-[#FAFDFB] px-5 py-4 sm:px-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#55685E]">
                퀴즈 완료
              </span>
              <span className="font-mono text-sm font-bold text-[#0F5132]">
                {totalQuestions} / {totalQuestions}
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalQuestions}
              aria-valuenow={totalQuestions}
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E8EFEA]"
            >
              <div
                className="h-full rounded-full bg-[#0F5132] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </section>

          {/* Final Score Summary Card */}
          <section
            aria-live="polite"
            className="space-y-6 rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-6 sm:p-8"
          >
            <div className="rounded-xl border border-[#0F5132]/25 bg-[#F4F9F6] p-6 text-center">
              <p className="text-xs font-semibold tracking-wide text-[#0F5132]">
                최종 점수 (100점 만점)
              </p>
              <h3 className="mt-2 font-mono text-3xl font-bold tracking-tight text-[#111C17] sm:text-4xl">
                {totalScore} / {MAX_SCORE}점
              </h3>
              <p className="mt-1.5 text-xs font-semibold text-[#0F5132]">
                {totalQuestions}문제 중 {correctCount}개 정답 (문제당{" "}
                {POINTS_PER_QUESTION}점)
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#55685E]">
                {totalScore === MAX_SCORE
                  ? "완벽해요! 파이썬 함수의 정의, 호출, 자료형별 동작까지 모두 정확히 이해했어요."
                  : totalScore >= 60
                    ? "아주 잘했어요! 헷갈린 문제만 한 번 더 확인하면 완벽해질 거예요."
                    : "좋은 시작이에요! 틀린 개념을 복습하고 다시 도전해 보세요."}
              </p>

              {/* Compact 1~5 Per-Question Score Chips */}
              <div className="mt-5 grid grid-cols-5 gap-2">
                {questionScores.map((score, idx) => {
                  const passed = score > 0;
                  return (
                    <div
                      key={QUIZ_QUESTIONS[idx].id}
                      className={`rounded-lg border px-2 py-2 text-center ${
                        passed
                          ? "border-[#0F5132]/25 bg-[#FFFFFF]"
                          : "border-[#E5C5C5] bg-[#FEF8F8]"
                      }`}
                    >
                      <div className="text-[11px] font-semibold text-[#55685E]">
                        {idx + 1}번
                      </div>
                      <div
                        className={`mt-0.5 font-mono text-xs font-bold sm:text-sm ${
                          passed ? "text-[#0F5132]" : "text-[#9E2A2B]"
                        }`}
                      >
                        {score}점
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Per-Question Result List */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#55685E]">
                  문항별 점수 요약
                </p>
                <span className="font-mono text-xs font-semibold text-[#0F5132]">
                  총점 {totalScore} / {MAX_SCORE}점
                </span>
              </div>
              <div className="divide-y divide-[#EAEFED] rounded-xl border border-[#E5ECE8] bg-[#FAFDFB]">
                {QUIZ_QUESTIONS.map((question, idx) => {
                  const itemScore = questionScores[idx];
                  const answeredCorrectly = itemScore > 0;
                  return (
                    <div
                      key={question.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                    >
                      <span className="font-medium text-[#111C17]">
                        {question.topic}
                      </span>
                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          className={`font-mono text-xs font-bold ${
                            answeredCorrectly
                              ? "text-[#0F5132]"
                              : "text-[#9E2A2B]"
                          }`}
                        >
                          {idx + 1}번 {itemScore}점
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            answeredCorrectly
                              ? "bg-[#EAF4EE] text-[#0F5132]"
                              : "bg-[#FDF3F3] text-[#9E2A2B]"
                          }`}
                        >
                          {answeredCorrectly ? "정답" : "오답"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit Result & Comment Form */}
            <form
              onSubmit={handleSubmitResult}
              noValidate
              className="space-y-4 rounded-xl border border-[#E5ECE8] bg-[#FAFDFB] p-5 sm:p-6"
            >
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#111C17]">
                  학습 결과 및 코멘트 남기기
                </h4>
                <p className="text-xs text-[#55685E]">
                  학과, 학번, 이름과 웹앱 칭찬 코멘트 1·웹앱 칭찬 코멘트 2를 모두
                  입력하면 결과가 제출됩니다.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="quiz-department"
                    className="block text-xs font-semibold text-[#33453C]"
                  >
                    학과
                  </label>
                  <input
                    ref={departmentInputRef}
                    id="quiz-department"
                    type="text"
                    value={department}
                    onChange={(e) => {
                      setDepartment(e.target.value);
                      resetSubmissionFeedback();
                    }}
                    placeholder="예: 컴퓨터공학과"
                    disabled={submitStatus === "submitting"}
                    className={`w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#8A9B92] focus:border-[#0F5132] focus:outline-none focus:ring-2 focus:ring-[#0F5132]/15 disabled:cursor-not-allowed disabled:bg-[#F4F8F6] ${
                      hasAttemptedSubmit && !department.trim()
                        ? "border-[#C94A4A]"
                        : "border-[#D8E4DD]"
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quiz-student-id"
                    className="block text-xs font-semibold text-[#33453C]"
                  >
                    학번
                  </label>
                  <input
                    ref={studentIdInputRef}
                    id="quiz-student-id"
                    type="text"
                    value={studentId}
                    onChange={(e) => {
                      setStudentId(e.target.value);
                      resetSubmissionFeedback();
                    }}
                    placeholder="예: 20261234"
                    disabled={submitStatus === "submitting"}
                    className={`w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#8A9B92] focus:border-[#0F5132] focus:outline-none focus:ring-2 focus:ring-[#0F5132]/15 disabled:cursor-not-allowed disabled:bg-[#F4F8F6] ${
                      hasAttemptedSubmit && !studentId.trim()
                        ? "border-[#C94A4A]"
                        : "border-[#D8E4DD]"
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="quiz-student-name"
                    className="block text-xs font-semibold text-[#33453C]"
                  >
                    이름
                  </label>
                  <input
                    ref={nameInputRef}
                    id="quiz-student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => {
                      setStudentName(e.target.value);
                      resetSubmissionFeedback();
                    }}
                    placeholder="이름을 입력하세요"
                    disabled={submitStatus === "submitting"}
                    className={`w-full rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#8A9B92] focus:border-[#0F5132] focus:outline-none focus:ring-2 focus:ring-[#0F5132]/15 disabled:cursor-not-allowed disabled:bg-[#F4F8F6] ${
                      hasAttemptedSubmit && !studentName.trim()
                        ? "border-[#C94A4A]"
                        : "border-[#D8E4DD]"
                    }`}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quiz-praise-1"
                  className="block text-xs font-semibold text-[#33453C]"
                >
                  웹앱 칭찬 코멘트 1
                </label>
                <textarea
                  ref={praise1InputRef}
                  id="quiz-praise-1"
                  rows={2}
                  value={praise1}
                  onChange={(e) => {
                    setPraise1(e.target.value);
                    resetSubmissionFeedback();
                  }}
                  placeholder="이 웹앱을 사용하며 좋았던 점이나 칭찬하고 싶은 점을 적어 주세요"
                  disabled={submitStatus === "submitting"}
                  className={`w-full resize-y rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#8A9B92] focus:border-[#0F5132] focus:outline-none focus:ring-2 focus:ring-[#0F5132]/15 disabled:cursor-not-allowed disabled:bg-[#F4F8F6] ${
                    hasAttemptedSubmit && !praise1.trim()
                      ? "border-[#C94A4A]"
                      : "border-[#D8E4DD]"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="quiz-praise-2"
                  className="block text-xs font-semibold text-[#33453C]"
                >
                  웹앱 칭찬 코멘트 2
                </label>
                <textarea
                  ref={praise2InputRef}
                  id="quiz-praise-2"
                  rows={2}
                  value={praise2}
                  onChange={(e) => {
                    setPraise2(e.target.value);
                    resetSubmissionFeedback();
                  }}
                  placeholder="이 웹앱에서 추가로 칭찬하고 싶은 점이나 의견을 적어 주세요"
                  disabled={submitStatus === "submitting"}
                  className={`w-full resize-y rounded-lg border bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#111C17] placeholder:text-[#8A9B92] focus:border-[#0F5132] focus:outline-none focus:ring-2 focus:ring-[#0F5132]/15 disabled:cursor-not-allowed disabled:bg-[#F4F8F6] ${
                    hasAttemptedSubmit && !praise2.trim()
                      ? "border-[#C94A4A]"
                      : "border-[#D8E4DD]"
                  }`}
                />
              </div>

              {formNotice && (
                <p
                  role="alert"
                  className="rounded-lg border border-[#E5C5C5] bg-[#FEF8F8] px-3.5 py-2 text-xs font-medium text-[#9E2A2B]"
                >
                  {formNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div aria-live="polite" className="min-h-[1.25rem] text-xs font-semibold">
                  {submitStatus === "submitting" && (
                    <span className="text-[#0F5132]">저장 중...</span>
                  )}
                  {submitStatus === "success" && (
                    <span className="text-[#0F5132]">제출이 완료되었습니다!</span>
                  )}
                  {submitStatus === "error" && submitErrorMessage && (
                    <span className="text-[#9E2A2B]">{submitErrorMessage}</span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={
                    submitStatus === "submitting" || submitStatus === "success"
                  }
                  className="inline-flex items-center justify-center rounded-lg bg-[#0F5132] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B3D26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFDFB] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {submitStatus === "submitting"
                    ? "저장 중..."
                    : "결과 및 코멘트 제출하기"}
                </button>
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCompleted(false)}
                className="inline-flex items-center justify-center rounded-lg border border-[#D8E4DD] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
              >
                ← 문제 다시 보기
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center justify-center rounded-lg border border-[#D8E4DD] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#111C17] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] cursor-pointer"
              >
                다시 풀기
              </button>
            </div>
          </section>
          {/* Learning Comments List (only shown on the final result screen) */}
          <section
            aria-label="학습 코멘트 목록"
            className="space-y-4 rounded-2xl border border-[#E5ECE8] bg-[#FFFFFF] p-6 sm:p-8"
          >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-[#111C17] sm:text-lg">
                학습 코멘트 목록
              </h3>
              <p className="mt-0.5 text-xs text-[#55685E]">
                퀴즈를 완료한 학습자들이 남긴 기록입니다.
              </p>
            </div>

            <button
              type="button"
              onClick={() => void refreshComments()}
              disabled={isLoadingComments || isRefreshingComments}
              className="inline-flex items-center justify-center rounded-lg border border-[#E5ECE8] bg-[#FAFDFB] px-3 py-1.5 text-xs font-semibold text-[#465B50] transition hover:border-[#0F5132]/40 hover:text-[#0F5132] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isRefreshingComments ? "새로고침 중..." : "새로고침"}
            </button>
          </div>

          {isLoadingComments ? (
            <div className="rounded-xl border border-[#EAEFED] bg-[#FAFDFB] px-4 py-8 text-center text-sm text-[#55685E]">
              학습 코멘트 목록을 불러오는 중...
            </div>
          ) : commentsError ? (
            <div
              role="alert"
              className="rounded-xl border border-[#E5C5C5] bg-[#FEF8F8] px-4 py-4 text-sm text-[#9E2A2B]"
            >
              {commentsError}
            </div>
          ) : comments.length === 0 ? (
            <div className="rounded-xl border border-[#EAEFED] bg-[#FAFDFB] px-4 py-8 text-center text-sm text-[#6B7D74]">
              아직 등록된 학습 코멘트가 없습니다. 퀴즈를 풀고 첫 번째 코멘트를 남겨 보세요!
            </div>
          ) : (
            <div className="space-y-3">
              {comments.map((item, idx) => (
                <article
                  key={`${item.department}-${item.name}-${item.createdAt}-${idx}`}
                  className="space-y-3 rounded-xl border border-[#E5ECE8] bg-[#FAFDFB] p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {item.department && (
                        <span className="inline-flex items-center rounded-md border border-[#D8E4DD] bg-[#FFFFFF] px-2 py-0.5 text-xs font-medium text-[#465B50]">
                          {item.department}
                        </span>
                      )}
                      <span className="text-sm font-bold text-[#111C17]">
                        {item.name || "익명"}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#EAF4EE] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F5132]">
                        {formatCommentScore(item.totalScore)}
                      </span>
                    </div>
                    <time className="text-xs text-[#6B7D74]">
                      {formatCommentDate(item.createdAt)}
                    </time>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border border-[#EAEFED] bg-[#FFFFFF] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold text-[#0F5132]">
                        웹앱 칭찬 코멘트 1
                      </p>
                      <p
                        className={`mt-1 text-sm leading-relaxed whitespace-pre-wrap ${
                          item.praise1
                            ? "text-[#33453C]"
                            : "italic text-[#8A9B92]"
                        }`}
                      >
                        {item.praise1 || "남긴 코멘트가 없습니다."}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#EAEFED] bg-[#FFFFFF] px-3.5 py-2.5">
                      <p className="text-[11px] font-semibold text-[#0F5132]">
                        웹앱 칭찬 코멘트 2
                      </p>
                      <p
                        className={`mt-1 text-sm leading-relaxed whitespace-pre-wrap ${
                          item.praise2
                            ? "text-[#33453C]"
                            : "italic text-[#8A9B92]"
                        }`}
                      >
                        {item.praise2 || "남긴 코멘트가 없습니다."}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
          </section>
        </div>
      )}

      {/* Bottom Step Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAEFED] pt-8">
        <button
          type="button"
          onClick={onPrevTab}
          className="inline-flex items-center justify-center rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
        >
          ← 이전: 자료형별 기능
        </button>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5ECE8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#465B50] transition hover:border-[#0F5132]/40 hover:bg-[#FAFDFB] hover:text-[#111C17] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] cursor-pointer"
        >
          <span>시작하기 (홈)으로 →</span>
        </button>
      </div>
    </div>
  );
}
