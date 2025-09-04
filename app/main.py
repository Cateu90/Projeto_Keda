from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from .routers import pages
from .routers import manuais
from .routers import receitas
from .routers import videos
from . import models
from .database import engine, SessionLocal
from .models import User
from passlib.context import CryptContext
import logging

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_admin_user():
    """Criar usuário administrador se não existir"""
    db = SessionLocal()
    try:
        # Verificar se o usuário já existe
        existing_user = db.query(User).filter_by(username="kedamaster").first()
        if existing_user:
            logger.info("✅ Usuário 'kedamaster' já existe!")
            return True
        
        # Criar o usuário kedamaster
        kedamaster = User(
            username="kedamaster",
            hashed_password=pwd_context.hash("keda@123"),
            is_admin=True
        )
        db.add(kedamaster)
        db.commit()
        logger.info("✅ Usuário 'kedamaster' criado com sucesso!")
        logger.info("👤 Username: kedamaster")
        logger.info("🔑 Password: keda@123")
        logger.info("👑 Tipo: Administrador")
        return True
        
    except Exception as e:
        logger.error(f"❌ Erro ao criar usuário: {e}")
        db.rollback()
        return False
    finally:
        db.close()

# Criar usuário admin automaticamente
create_admin_user()

from fastapi.templating import Jinja2Templates
app = FastAPI()
app.state.templates = Jinja2Templates(directory="app/templates")

app.mount("/static", StaticFiles(directory="app/static"), name="static")
app.include_router(pages.router)
app.include_router(manuais.router)
app.include_router(receitas.router)
app.include_router(videos.router)
