import { redirect } from "next/navigation";

// 단독 실행에서는 홈이 없으므로 Persona 목록으로 보낸다. 머지 대상이 아니다.
export default function Home() {
  redirect("/persona");
}
