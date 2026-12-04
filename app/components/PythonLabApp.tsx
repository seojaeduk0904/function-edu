"use client";

import { useState } from "react";
import HomeTab, { type TabId } from "./HomeTab";
import DefineTab from "./DefineTab";
import CallTab from "./CallTab";
import TypesTab from "./TypesTab";
import QuizTab from "./QuizTab";

interface TabItem {
  id: TabId;
  label: string;
}

const TABS: TabItem[] = [
  { id: "home", label: "시작하기 (홈)" },
  { id: "define", label: "함수 정의" },
  { id: "call", label: "함수 호출" },
  { id: "types", label: "자료형별 기능" },
  { id: "quiz", label: "실전 퀴즈" },
];

export default function PythonLabApp() {
  const [activeTab, setActiveTab] = useState<TabId>("home");

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111C17]">
      {/* Minimal Header: Logo + Site Title + 5 Tabs */}
      <header className="border-b border-[#E8EFEA] bg-[#FFFFFF]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 pt-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:pt-0">
          {/* Logo & Site Name Only */}
          <button
            type="button"
            onClick={() => handleSelectTab("home")}
            className="flex items-center gap-2.5 py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] lg:py-4 cursor-pointer"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F5132]">
              <svg
                viewBox="0 0 32 32"
                className="h-6 w-6"
                fill="none"
                aria-hidden="true"
              >
                {/* Eye outline representing visual learning ("눈으로 배우는") */}
                <path
                  d="M4.5 16C7.2 10.9 11.3 8.5 16 8.5C20.7 8.5 24.8 10.9 27.5 16C24.8 21.1 20.7 23.5 16 23.5C11.3 23.5 7.2 21.1 4.5 16Z"
                  fill="#FFFFFF"
                  fillOpacity="0.14"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Iris lens */}
                <circle cx="16" cy="16" r="5.2" fill="#FFFFFF" />
                {/* Function symbol (ƒ) inside the eye */}
                <path
                  d="M18.1 12.6C17.9 12 17.2 11.9 16.7 12.2C16.2 12.5 16 13.2 15.8 14.3L15.2 18.2C15 19.2 14.5 19.8 13.9 19.9C13.5 20 13.2 19.8 13.1 19.6"
                  stroke="#0F5132"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <path
                  d="M14.1 15.4H17.5"
                  stroke="#0F5132"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-base font-bold tracking-tight text-[#111C17] sm:text-lg">
              눈으로 배우는 함수
            </span>
          </button>

          {/* 5 Navigation Tabs */}
          <nav
            aria-label="학습 메뉴 탭"
            role="tablist"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar whitespace-nowrap sm:gap-2"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`border-b-2 px-3 py-3 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] sm:px-4 sm:py-5 sm:text-sm cursor-pointer ${
                    isActive
                      ? "border-[#0F5132] font-semibold text-[#0F5132]"
                      : "border-transparent font-medium text-[#6B7D74] hover:text-[#111C17]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content: Render ONLY the currently selected tab */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6">
        {activeTab === "home" && (
          <div
            role="tabpanel"
            id="panel-home"
            aria-labelledby="tab-home"
            className="flex-1"
          >
            <HomeTab onSelectTab={handleSelectTab} />
          </div>
        )}

        {activeTab === "define" && (
          <div
            role="tabpanel"
            id="panel-define"
            aria-labelledby="tab-define"
            className="flex-1"
          >
            <DefineTab onNextTab={() => handleSelectTab("call")} />
          </div>
        )}

        {activeTab === "call" && (
          <div
            role="tabpanel"
            id="panel-call"
            aria-labelledby="tab-call"
            className="flex-1"
          >
            <CallTab
              onPrevTab={() => handleSelectTab("define")}
              onNextTab={() => handleSelectTab("types")}
            />
          </div>
        )}

        {activeTab === "types" && (
          <div
            role="tabpanel"
            id="panel-types"
            aria-labelledby="tab-types"
            className="flex-1"
          >
            <TypesTab
              onPrevTab={() => handleSelectTab("call")}
              onNextTab={() => handleSelectTab("quiz")}
            />
          </div>
        )}

        {activeTab === "quiz" && (
          <div
            role="tabpanel"
            id="panel-quiz"
            aria-labelledby="tab-quiz"
            className="flex-1"
          >
            <QuizTab
              onPrevTab={() => handleSelectTab("types")}
              onBackHome={() => handleSelectTab("home")}
            />
          </div>
        )}
      </main>
    </div>
  );
}
