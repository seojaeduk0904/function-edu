import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "눈으로 배우는 함수",
  description: "처음 배우는 학생을 위한 눈으로 이해하는 함수 학습 웹앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#FFFFFF] font-sans text-[#111C17] selection:bg-[#0F5132]/15 selection:text-[#0F5132]">
        {children}
      </body>
    </html>
  );
}
