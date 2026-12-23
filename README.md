# Persona (팀 개발용 단독 프로젝트)

naebiseo의 Persona 기능(사주한입 등)을 떼어 내 단독으로 실행하는 프로젝트입니다.
개발이 끝나면 아래 **머지 대상** 폴더만 naebiseo로 되돌려 넣습니다.
2026-12-23 naebiseo 작업 트리 상태에서 동기화했습니다.

## 폴더 구성

경로는 naebiseo와 똑같이 맞춰 두었으므로 폴더째 복사하면 됩니다.

| 경로 | 구분 | 설명 |
| --- | --- | --- |
| `backend/spokes/guest/persona/` | **머지 대상** | FastAPI 라우터, 유스케이스, 만세력 데이터 |
| `frontend/app/persona/` | **머지 대상** | `/persona`, `/persona/saju` 화면 |
| `frontend/app/admin/persona/` | **머지 대상** | `/admin/persona` 관리 화면 |
| `frontend/app/saju/` | **머지 대상** | `/saju` → `/persona/saju` 리다이렉트 |
| `frontend/public/persona/`, `frontend/public/persona-sw.js` | **머지 대상** | PWA 매니페스트·아이콘·서비스워커 |
| `frontend/public/images/persona/`, `frontend/public/images/사주한입/` | **머지 대상** | 카드·히어로 이미지 |
| `frontend/assets/saju-hero-pixel.png` | **머지 대상** | 사주 히어로 이미지 |
| `backend/main.py`, `backend/spokes/__init__.py`, `backend/spokes/guest/__init__.py` | 단독 실행 전용 | 8081 포트 실행 진입점 |
| `frontend/app/layout.tsx`, `frontend/app/page.tsx`, `frontend/next.config.ts` | 단독 실행 전용 | 상단·하단 네비게이션 없는 루트, `/` → `/persona` |
| `frontend/components/admin-guard.tsx` | 단독 실행 전용 | 로그인 없이 관리자 화면을 여는 대체본 |
| `frontend/components/{detail-breadcrumb,project-hero,ui/button}.tsx`, `frontend/lib/{store,utils}.ts`, `frontend/app/globals.css`, 설정 파일 | naebiseo 사본 | 수정하지 마세요. 꼭 바꿔야 하면 naebiseo에도 같은 변경을 따로 반영합니다. |

새 파일은 머지 대상 폴더 안에 만드세요. 다른 곳에 만든 파일은 머지할 때 빠집니다.

## 실행

백엔드 (8081):

```powershell
cd backend
python -m venv .venv; .venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env   # GEMINI_API_KEY, GEMINI_FREE_MODEL 입력 (없으면 리포트는 null)
python -m uvicorn main:app --host 127.0.0.1 --port 8081 --reload
```

프론트엔드 (5173):

```powershell
cd frontend
npm ci
copy .env.example .env.local
npm run dev
```

http://127.0.0.1:5173/persona 에서 확인합니다. 화면의 `/api/persona/*` 요청은 `PERSONA_API_URL`로 전달됩니다.

## naebiseo로 머지하기

naebiseo 저장소 루트에서 (`$P`는 이 프로젝트 경로):

```powershell
$P = "C:\Users\hi\Documents\Project\persona"
$dirs = "backend\spokes\guest\persona", "frontend\app\persona", "frontend\app\admin\persona", "frontend\app\saju",
        "frontend\public\persona", "frontend\public\images\persona", "frontend\public\images\사주한입"
foreach ($d in $dirs) { robocopy "$P\$d" $d /MIR /XD __pycache__ }
Copy-Item "$P\frontend\public\persona-sw.js" frontend\public\
Copy-Item "$P\frontend\assets\saju-hero-pixel.png" frontend\assets\
git status
```

`/MIR`은 이 프로젝트에서 지운 파일을 naebiseo에서도 지웁니다. 머지 전 `git status`와 `git diff`로 변경 내용을 확인하세요.
새 npm/pip 패키지를 추가했다면 naebiseo의 `frontend/package.json`, `backend/requirements.txt`에도 반영해야 합니다.
