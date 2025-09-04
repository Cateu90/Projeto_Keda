from fastapi import APIRouter, Request, Form, Depends
from fastapi.responses import RedirectResponse
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Video
from fastapi.templating import Jinja2Templates

router = APIRouter()
templates = Jinja2Templates(directory="app/templates")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/admin/videos")
def list_videos(request: Request, db: Session = Depends(get_db)):
    videos = db.query(Video).all()
    return templates.TemplateResponse("videos_list.html", {"request": request, "videos": videos})

@router.get("/admin/videos/add")
def add_video_form(request: Request):
    maquinas = [
        ("nanowire", "Nanowire"),
        ("linha_resina", "Linha de Resina"),
        ("politriz", "Politriz")
    ]
    return templates.TemplateResponse("videos_add.html", {"request": request, "maquinas": maquinas})

@router.post("/admin/videos/add")
def add_video(request: Request, titulo: str = Form(...), url: str = Form(...), descricao: str = Form(""), maquina: str = Form(None), db: Session = Depends(get_db)):
    video = Video(titulo=titulo, url=url, descricao=descricao, maquina=maquina)
    db.add(video)
    db.commit()
    # Após adicionar, redireciona para a aba manuais do admin
    return RedirectResponse("/admin?aba_ativa=manuais", status_code=303)

@router.get("/admin/videos/edit/{video_id}")
def edit_video_form(request: Request, video_id: int, db: Session = Depends(get_db)):
    video = db.query(Video).filter(Video.id == video_id).first()
    maquinas = [
        ("nanowire", "Nanowire"),
        ("linha_resina", "Linha de Resina"),
        ("politriz", "Politriz")
    ]
    return templates.TemplateResponse("videos_edit.html", {"request": request, "video": video, "maquinas": maquinas})

@router.post("/admin/videos/edit/{video_id}")
def edit_video(request: Request, video_id: int, titulo: str = Form(...), url: str = Form(...), descricao: str = Form(""), maquina: str = Form(None), db: Session = Depends(get_db)):
    video = db.query(Video).filter(Video.id == video_id).first()
    video.titulo = titulo
    video.url = url
    video.descricao = descricao
    video.maquina = maquina
    db.commit()
    # Após editar, redireciona para a aba manuais do admin
    return RedirectResponse("/admin?aba_ativa=manuais", status_code=303)

@router.get("/admin/videos/delete/{video_id}")
def delete_video(request: Request, video_id: int, db: Session = Depends(get_db)):
    video = db.query(Video).filter(Video.id == video_id).first()
    if video:
        db.delete(video)
        db.commit()
    # Redireciona para a aba manuais do admin para garantir atualização da lista
    return RedirectResponse("/admin?aba_ativa=manuais", status_code=303)
