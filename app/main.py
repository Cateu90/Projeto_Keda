import os
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from .routers import pages
from .routers import manuais
from .routers import receitas
from .routers import videos
from . import models
from .database import engine, SessionLocal, initialize_database
from .models import User
from passlib.context import CryptContext
import logging
import time

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def create_admin_user_with_retry(max_retries=5, delay=2):
    for attempt in range(max_retries):
        db = SessionLocal()
        try:
            existing_user = db.query(User).filter_by(username="kedamaster").first()
            if existing_user:
                logger.info("Usuario 'kedamaster' ja existe!")
                return True
            
            kedamaster = User(
                username="kedamaster",
                hashed_password=pwd_context.hash("keda@123"),
                is_admin=True
            )
            db.add(kedamaster)
            db.commit()
            logger.info("Usuario 'kedamaster' criado com sucesso!")
            logger.info("Username: kedamaster")
            logger.info("Password: keda@123")
            logger.info("Tipo: Administrador")
            return True
            
        except Exception as e:
            logger.warning(f"Tentativa {attempt + 1}/{max_retries} de criacao de usuario: {e}")
            db.rollback()
            if attempt < max_retries - 1:
                time.sleep(delay)
            else:
                logger.error(f"Erro ao criar usuario apos {max_retries} tentativas: {e}")
                return False
        finally:
            db.close()
    return False

def initialize_app():
    logger.info("Iniciando aplicacao...")
    
    if not initialize_database():
        logger.error("Falha na inicializacao do banco de dados")
        return False
    
    time.sleep(1)
    
    if not create_admin_user_with_retry():
        logger.error("Falha na criacao do usuario administrador")
        return False
    
    logger.info("Aplicacao inicializada com sucesso!")
    return True

if not os.getenv("DATABASE_URL"):
    initialize_app()

from fastapi.templating import Jinja2Templates
app = FastAPI()
app.state.templates = Jinja2Templates(directory="app/templates")

@app.on_event("startup")
async def startup_event():
    logger.info("Sistema pronto para receber requisicoes!")

app.mount("/static", StaticFiles(directory="app/static"), name="static")
app.include_router(pages.router)
app.include_router(manuais.router)
app.include_router(receitas.router)
app.include_router(videos.router)
