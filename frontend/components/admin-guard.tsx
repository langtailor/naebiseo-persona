"use client";

import { useEffect, type ReactNode } from "react";
import { useAppStore } from "@/lib/store";

// 단독 실행용 대체본. naebiseo 본체의 AdminGuard는 /auth/session 로그인 백엔드가 필요하므로
// 여기서는 관리자 화면을 바로 열고 관리자 역할로 표시한다. 머지 대상이 아니다.
export function AdminGuard({ children }: { children: ReactNode }) {
  const setRole = useAppStore((state) => state.setRole);
  useEffect(() => setRole("admin"), [setRole]);
  return children;
}
