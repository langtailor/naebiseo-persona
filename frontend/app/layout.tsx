import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

// Persona 단독 실행용 루트 레이아웃. naebiseo 본체의 SiteNavigation·SiteFooter는
// 로그인·런처 등 본체 기능에 묶여 있어 제외했다. 머지 대상이 아니다.
export const metadata: Metadata = { title: "Persona" };

const themeScript = `try {
  document.documentElement.classList.toggle("dark", localStorage.getItem("naebiseo-theme") === "dark");
} catch {
  // Keep the default theme when browser storage is unavailable.
}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <div className="flex min-h-(--content-min-height) flex-col">{children}</div>
      </body>
    </html>
  );
}
