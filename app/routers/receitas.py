from fastapi import APIRouter, Request, Depends, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Receita
from app.schemas.receita import Receita as ReceitaSchema, ReceitaCreate
import json

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/admin/receitas", response_class=HTMLResponse)
async def listar_receitas(request: Request, db: Session = Depends(get_db), material: str = ""):
    from app.models import Manual, Cliente
    query = db.query(Receita)
    if material:
        query = query.filter(Receita.material.ilike(f"%{material}%"))
    receitas = query.all()
    manuais = db.query(Manual).all()
    clientes = db.query(Cliente).all()
    return request.app.state.templates.TemplateResponse(
        "admin.html", {
            "request": request,
            "receitas": receitas,
            "manuais": manuais,
            "clientes": clientes,
            "material": material,
            "aba_ativa": "receitas"
        }
    )

@router.post("/admin/receitas/add", response_class=HTMLResponse)
async def adicionar_receita(
    request: Request,
    nome: str = Form(...),
    material: str = Form(...),
    maquina: str = Form(...),
    grau_dureza: str = Form(...),
    dados: str = Form(...),
    db: Session = Depends(get_db),
):
    receita = Receita(
        nome=nome,
        material=material,
        maquina=maquina,
        grau_dureza=grau_dureza,
        dados=dados
    )
    db.add(receita)
    db.commit()
    db.refresh(receita)
    return RedirectResponse(url="/admin", status_code=303)

@router.post("/admin/receitas/excluir/{receita_id}", response_class=HTMLResponse)
async def excluir_receita(receita_id: int, request: Request, db: Session = Depends(get_db)):
    receita = db.query(Receita).filter(Receita.id == receita_id).first()
    if receita:
        db.delete(receita)
        db.commit()
    return RedirectResponse(url="/admin/receitas", status_code=303)

@router.post("/admin/receitas/editar/{receita_id}", response_class=HTMLResponse)
async def editar_receita(
    receita_id: int,
    request: Request,
    nome: str = Form(...),
    material: str = Form(...),
    maquina: str = Form(...),
    grau_dureza: str = Form(...),
    dados: str = Form(...),
    db: Session = Depends(get_db),
):
    receita = db.query(Receita).filter(Receita.id == receita_id).first()
    if receita:
        receita.nome = nome
        receita.material = material
        receita.maquina = maquina
        receita.grau_dureza = grau_dureza
        receita.dados = dados
        db.commit()
    from app.models import Manual, Cliente
    receitas = db.query(Receita).all()
    manuais = db.query(Manual).all()
    clientes = db.query(Cliente).all()
    return request.app.state.templates.TemplateResponse(
        "admin.html", {
            "request": request,
            "receitas": receitas,
            "manuais": manuais,
            "clientes": clientes,
            "aba_ativa": "receitas"
        }
    )
