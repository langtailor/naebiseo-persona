"""Persona 단독 실행 진입점.

naebiseo에서는 Persona가 8081 포트의 별도 서비스로 동작한다. 이 파일은 팀 개발용 실행 진입점이며,
머지 대상은 spokes/guest/persona/ 폴더뿐이다. 실행: backend/ 에서
    python -m uvicorn main:app --host 127.0.0.1 --port 8081 --reload
"""
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI

load_dotenv(dotenv_path=Path(__file__).resolve().parent / ".env")

from spokes.guest.persona.adapter.inbound.api.v1.router.saju_router import router as saju_router  # noqa: E402

app = FastAPI(title="Persona")
app.include_router(saju_router)
