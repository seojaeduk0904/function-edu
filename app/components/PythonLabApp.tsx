"use client";

import { useState } from "react";
import HomeTab, { type TabId } from "./HomeTab";

interface TabItem {
  id: TabId;
  label: string;
}

const TABS: TabItem[] = [
  { id: "home", label: "시작하기 (홈)" },
  { id: "define", label: "함수 정의" },
  { id: "call", label: "함수 호출" },
  { id: "types", label: "자료형별 기능" },
];

export default function PythonLabApp() {
  const [activeTab, setActiveTab] = useState<TabId>("home");

  const activeTabInfo = TABS.find((tab) => tab.id === activeTab) ?? TABS[0];

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111C17]">
      {/* Top Header & 4-Tab Bar */}
      <header className="border-b border-[#D8E4DD] bg-[#FFFFFF]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 pt-3.5 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
          {/* Brand Title & One-line Intro */}
          <div className="flex items-center gap-3 pb-1 lg:pb-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F5132] shadow-sm">
              <span className="font-mono text-xs font-bold text-[#FFFFFF]">
                f(x)
              </span>
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-[#111C17] sm:text-lg">
                  파이썬 함수 연구소
                </h1>
                <span className="rounded-full border border-[#BBD6C6] bg-[#E8F2EC] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0F5132]">
                  BETA
                </span>
              </div>
              <p className="text-xs text-[#4A6155]">
                처음 배우는 학생을 위한 눈으로 이해하는 함수 학습 웹앱
              </p>
            </div>
          </div>

          {/* 4 Navigation Tabs with Clear Color + Underline Indicator */}
          <nav
            aria-label="학습 메뉴 탭"
            role="tablist"
            className="grid grid-cols-2 gap-1 sm:flex sm:items-center sm:gap-1.5"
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
                  className={`relative rounded-t-lg border-b-[3px] px-3.5 py-2.5 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5132] sm:px-4 sm:text-sm cursor-pointer ${
                    isActive
                      ? "border-[#0F5132] bg-[#E8F2EC] font-bold text-[#0F5132]"
                      : "border-transparent bg-transparent font-medium text-[#5A7065] hover:bg-[#F4F8F6] hover:text-[#0F5132]"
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
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5 sm:px-6 sm:py-6">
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
            className="flex flex-1 items-center justify-center py-12"
          >
            <PlaceholderNotice
              label={activeTabInfo.label}
              onBackHome={() => handleSelectTab("home")}
            />
          </div>
        )}

        {activeTab === "call" && (
          <div
            role="tabpanel"
            id="panel-call"
            aria-labelledby="tab-call"
            className="flex flex-1 items-center justify-center py-12"
          >
            <PlaceholderNotice
              label={activeTabInfo.label}
              onBackHome={() => handleSelectTab("home")}
            />
          </div>
        )}

        {activeTab === "types" && (
          <div
            role="tabpanel"
            id="panel-types"
            aria-labelledby="tab-types"
            className="flex flex-1 items-center justify-center py-12"
          >
            <PlaceholderNotice
              label={activeTabInfo.label}
              onBackHome={() => handleSelectTab("home")}
            />
          </div>
        )}
      </main>
    </div>
  );
}

function PlaceholderNotice({
  label,
  onBackHome,
}: {
  label: string;
  onBackHome: () => void;
}) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-[#D8E4DD] bg-[#FFFFFF] p-8 text-center shadow-[0_14px_40px_rgba(15,81,50,0.07)]">
      <span className="inline-flex items-center rounded-full border border-[#BBD6C6] bg-[#E8F2EC] px-3 py-1 text-xs font-semibold text-[#0F5132]">
        {label}
      </span>
      <p className="mt-5 text-lg font-semibold text-[#111C17] sm:text-xl">
        다음 주에 구현 예정입니다
      </p>
      <button
        type="button"
        onClick={onBackHome}
        className="mt-6 inline-flex items-center justify-center rounded-lg border border-[#0F5132]/25 bg-[#F4F8F6] px-4 py-2 text-xs font-semibold text-[#0F5132] transition hover:bg-[#E8F2EC] cursor-pointer"
      >
        시작하기 (홈)으로 돌아가기
      </button>
    </div>
  );
}
