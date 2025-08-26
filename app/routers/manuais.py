from fastapi import APIRouter, Depends, Request, Form, UploadFile, File, HTTPException
from fastapi.responses import FileResponse, RedirectResponse, HTMLResponse
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..repositories.manual_repository import ManualRepository
from ..schemas.manual import ManualCreate, Manual
import os

router = APIRouter()
manual_repo = ManualRepository()
UPLOAD_DIR = "app/static/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/admin/manuais", response_class=HTMLResponse)
async def create_manual(
    titulo: str = Form(...),
    maquina: str = Form(...),
    arquivo: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    if not hasattr(arquivo, 'filename') or not arquivo.filename:
        raise HTTPException(status_code=400, detail="É obrigatório enviar um arquivo válido.")
    file_location = os.path.join(UPLOAD_DIR, arquivo.filename)
    with open(file_location, "wb") as f:
        f.write(await arquivo.read())
    manual = ManualCreate(titulo=titulo, maquina=maquina, arquivo=arquivo.filename)
    manual_repo.create(db, manual)
    return RedirectResponse(url="/admin?aba_ativa=manuais", status_code=303)

@router.get("/manuais/{manual_id}/download")
def download_manual(manual_id: int, db: Session = Depends(get_db)):
    manual = manual_repo.get(db, manual_id)
    if not manual:
        raise HTTPException(status_code=404, detail="Manual não encontrado")
    file_path = os.path.join(UPLOAD_DIR, manual.arquivo)
    return FileResponse(file_path, filename=manual.arquivo)

@router.get("/manuais", response_model=list[Manual])
def list_manuais(db: Session = Depends(get_db)):
    return manual_repo.get_all(db)

@router.delete("/admin/manuais/{manual_id}")
def delete_manual(manual_id: int, db: Session = Depends(get_db)):
    manual = manual_repo.delete(db, manual_id)
    if not manual:
        raise HTTPException(status_code=404, detail="Manual não encontrado")
    file_path = os.path.join(UPLOAD_DIR, manual.arquivo)
    if os.path.exists(file_path):
        os.remove(file_path)
    return {"ok": True}

@router.post("/admin/manuais/excluir/{manual_id}", response_class=FileResponse)
def excluir_manual(manual_id: int, db: Session = Depends(get_db)):
    manual = manual_repo.get(db, manual_id)
    if manual:
        manual_repo.delete(db, manual_id)
        file_path = os.path.join(UPLOAD_DIR, manual.arquivo)
        if os.path.exists(file_path):
            os.remove(file_path)
    return RedirectResponse(url="/admin?aba_ativa=manuais", status_code=303)

@router.post("/admin/manuais/editar/{manual_id}", response_class=HTMLResponse)
async def editar_manual(
    manual_id: int,
    request: Request,
    titulo: str = Form(...),
    maquina: str = Form(...),
    arquivo: UploadFile = File(None),
    db: Session = Depends(get_db),
):
    from ..models import Manual
    import os
    manual = db.query(Manual).filter(Manual.id == manual_id).first()
    if manual:
        manual.titulo = titulo
        manual.maquina = maquina
        # Só altera o arquivo se for realmente um UploadFile válido
        if arquivo is not None and hasattr(arquivo, 'filename') and arquivo.filename and not isinstance(arquivo, str):
            UPLOAD_DIR = "app/static/uploads"
            file_location = os.path.join(UPLOAD_DIR, arquivo.filename)
            with open(file_location, "wb") as f:
                f.write(await arquivo.read())
            manual.arquivo = arquivo.filename
        db.commit()
    from ..models import Receita, Cliente
    receitas = db.query(Receita).all()
    manuais = db.query(Manual).all()
    clientes = db.query(Cliente).all()
    from fastapi.templating import Jinja2Templates
    templates = Jinja2Templates(directory="app/templates")
    return templates.TemplateResponse(
        "admin.html",
        {
            "request": request,
            "receitas": receitas,
            "manuais": manuais,
            "clientes": clientes,
            "aba_ativa": "manuais"
        }
    )
