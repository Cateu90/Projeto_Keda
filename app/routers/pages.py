from passlib.context import CryptContext
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
from fastapi import APIRouter, Depends, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.templating import Jinja2Templates
from sqlalchemy.orm import Session
import json
from ..services.auth_service import AuthService
from ..repositories.user_repository import UserRepository
from ..schemas.user import UserCreate
from ..database import SessionLocal

router = APIRouter()
templates = Jinja2Templates(directory="app/templates")


@router.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse("login.html", {"request": request})



def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/admin/excluir_admin/{admin_id}", response_class=HTMLResponse)
async def excluir_admin(admin_id: int, request: Request, db: Session = Depends(get_db)):
    from ..models import User
    admin = db.query(User).filter(User.id == admin_id, User.is_admin == True).first()
    if admin:
        db.delete(admin)
        db.commit()
    return RedirectResponse(url="/admin?aba_ativa=admins", status_code=303)


@router.post("/admin/cadastrar_admin", response_class=HTMLResponse)
async def cadastrar_admin(request: Request, username: str = Form(...), password: str = Form(...), db: Session = Depends(get_db)):
    user_repo = UserRepository()
    existing = user_repo.get_user_by_username(db, username)
    if existing:
        return RedirectResponse(url="/admin?aba_ativa=admins", status_code=303)
    user = UserCreate(username=username, password=password)
    user_repo.create_user(db, user, is_admin=True)
    return RedirectResponse(url="/admin?aba_ativa=admins", status_code=303)

@router.post("/admin/editar_admin/{admin_id}", response_class=HTMLResponse)
async def editar_admin(admin_id: int, request: Request, username: str = Form(...), password: str = Form(None), db: Session = Depends(get_db)):
    from ..models import User
    admin = db.query(User).filter(User.id == admin_id, User.is_admin == True).first()
    if admin:
        admin.username = username
        if password:
            admin.hashed_password = pwd_context.hash(password)
        db.commit()
    return RedirectResponse(url="/admin?aba_ativa=admins", status_code=303)

@router.get("/linha_resina.html", response_class=HTMLResponse)
async def redirect_linha_resina():
    return RedirectResponse(url="/linha_resina", status_code=302)

@router.get("/nanowire.html", response_class=HTMLResponse)
async def redirect_nanowire():
    return RedirectResponse(url="/nanowire", status_code=302)

@router.get("/politriz.html", response_class=HTMLResponse)
async def redirect_politriz():
    return RedirectResponse(url="/politriz", status_code=302)

@router.get("/login", response_class=HTMLResponse)
async def login_page(request: Request, error: str = None):
    return templates.TemplateResponse("login.html", {"request": request, "error": error})

@router.post("/login")
async def login(
    request: Request,
    tipo: str = Form(...),
    identificador: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db),
):
    auth_service = AuthService(db)
    user = None
    if tipo == "admin":
        # login admin por CPF (username)
        user = auth_service.authenticate_user(identificador, password)
        if not user or not user.is_admin:
            return templates.TemplateResponse("login.html", {"request": request, "error": "CPF ou senha incorretos ou não é admin."})
        access_token = auth_service.create_access_token(data={"sub": user.username})
        response = RedirectResponse(url="/admin", status_code=303)
        response.set_cookie(key="access_token", value=f"Bearer {access_token}", httponly=True)
        return response

    elif tipo == "cliente":
        # login cliente por número de série (num_serie)
        from ..models import Cliente
        cliente = db.query(Cliente).filter(Cliente.num_serie == identificador.strip()).first()
        if not cliente or (cliente.senha or '').strip() != password.strip():
            return templates.TemplateResponse("login.html", {"request": request, "error": "Número de série ou senha incorretos."})
        response = RedirectResponse(url="/home", status_code=303)
        return response
    else:
        return templates.TemplateResponse("login.html", {"request": request, "error": "Tipo de login inválido."})

@router.get("/home", response_class=HTMLResponse)
async def home_cliente(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

@router.get("/admin", response_class=HTMLResponse)
async def admin_page(request: Request, db: Session = Depends(get_db), aba_ativa: str = "receitas"):
    from ..models import Receita, Manual, Cliente, User, Video
    receitas = db.query(Receita).all()
    manuais = db.query(Manual).all()
    clientes = db.query(Cliente).all()
    admins = db.query(User).filter(User.is_admin == True).all()
    videos = db.query(Video).all()
    return templates.TemplateResponse(
        "admin.html",
        {
            "request": request,
            "receitas": receitas,
            "manuais": manuais,
            "clientes": clientes,
            "admins": admins,
            "videos": videos,
            "aba_ativa": aba_ativa
        }
    )
@router.post("/admin/clientes/add", response_class=HTMLResponse)
async def adicionar_cliente(request: Request, num_serie: str = Form(...), empresa: str = Form(...), senha: str = Form(...), db: Session = Depends(get_db)):
    from ..models import Cliente
    cliente = Cliente(num_serie=num_serie, empresa=empresa, senha=senha)
    db.add(cliente)
    db.commit()
    db.refresh(cliente)
    return RedirectResponse(url="/admin?aba_ativa=clientes", status_code=303)

@router.post("/admin/clientes/excluir/{cliente_id}", response_class=HTMLResponse)
async def excluir_cliente(cliente_id: int, request: Request, db: Session = Depends(get_db)):
    from ..models import Cliente
    cliente = db.query(Cliente).filter(Cliente.id == cliente_id).first()
    if cliente:
        db.delete(cliente)
        db.commit()
    return RedirectResponse(url="/admin?aba_ativa=clientes", status_code=303)

@router.post("/admin/clientes/editar/{cliente_id}", response_class=HTMLResponse)
async def editar_cliente(cliente_id: int, request: Request, num_serie: str = Form(...), empresa: str = Form(...), senha: str = Form(None), db: Session = Depends(get_db)):
    from ..models import Cliente
    cliente = db.query(Cliente).filter(Cliente.id == cliente_id).first()
    if cliente:
        cliente.num_serie = num_serie
        cliente.empresa = empresa
        if senha:
            cliente.senha = senha
        db.commit()
    return RedirectResponse(url="/admin?aba_ativa=clientes", status_code=303)


@router.get("/linha_resina", response_class=HTMLResponse)
async def linha_resina_page(request: Request, db: Session = Depends(get_db)):
    from ..models import Receita, Manual, Video
    receitas = db.query(Receita).filter(Receita.maquina == "linha_resina").all()
    for r in receitas:
        try:
            import json
            r.dados_planilha = json.loads(r.dados) if r.dados else []
        except Exception:
            r.dados_planilha = []
    manuais = db.query(Manual).filter(Manual.maquina == "linha_resina").all()
    videos = db.query(Video).filter((Video.maquina == "linha_resina") | (Video.maquina == None)).all()
    return templates.TemplateResponse("linha_resina.html", {"request": request, "receitas": receitas, "manuais": manuais, "videos": videos})


@router.get("/nanowire", response_class=HTMLResponse)
async def nanowire_page(request: Request, db: Session = Depends(get_db)):
    from ..models import Receita, Manual, Video
    receitas = db.query(Receita).filter(Receita.maquina == "nanowire").all()
    for r in receitas:
        try:
            import json
            r.dados_planilha = json.loads(r.dados) if r.dados else []
        except Exception:
            r.dados_planilha = []
    manuais = db.query(Manual).filter(Manual.maquina == "nanowire").all()
    videos = db.query(Video).filter((Video.maquina == "nanowire") | (Video.maquina == None)).all()
    return templates.TemplateResponse("nanowire.html", {"request": request, "receitas": receitas, "manuais": manuais, "videos": videos})


@router.get("/politriz", response_class=HTMLResponse)
async def politriz_page(request: Request, db: Session = Depends(get_db)):
    from ..models import Receita, Manual, Video
    receitas = db.query(Receita).filter(Receita.maquina == "politriz").all()
    for r in receitas:
        try:
            import json
            r.dados_planilha = json.loads(r.dados) if r.dados else []
        except Exception:
            r.dados_planilha = []
    manuais = db.query(Manual).filter(Manual.maquina == "politriz").all()
    videos = db.query(Video).filter((Video.maquina == "politriz") | (Video.maquina == None)).all()
    return templates.TemplateResponse("politriz.html", {"request": request, "receitas": receitas, "manuais": manuais, "videos": videos})
