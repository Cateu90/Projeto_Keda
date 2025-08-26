from fastapi import APIRouter, Depends, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session
import json
from ..services.auth_service import AuthService
from ..database import SessionLocal
from ..repositories.user_repository import UserRepository
from ..schemas.user import UserCreate

router = APIRouter()
templates = Jinja2Templates(directory="app/templates")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Cadastro de novo admin
@router.post("/admin/cadastrar_admin", response_class=HTMLResponse)
async def cadastrar_admin(request: Request, username: str = Form(...), password: str = Form(...), db: Session = Depends(get_db)):
    user_repo = UserRepository()
    existing = user_repo.get_user_by_username(db, username)
    if existing:
        return templates.TemplateResponse("admin.html", {"request": request, "error_admin": "Usuário já existe.", "aba_ativa": "clientes"})
    user = UserCreate(username=username, password=password)
    user_repo.create_user(db, user, is_admin=True)
    return templates.TemplateResponse("admin.html", {"request": request, "msg_admin": "Administrador cadastrado com sucesso!", "aba_ativa": "clientes"})
