from app.database import engine, Base
from app.models import User, Manual, Receita, Video
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def create_tables():
    """Criar todas as tabelas no banco de dados"""
    try:
        Base.metadata.create_all(bind=engine)
        logger.info("Tabelas criadas com sucesso!")
    except Exception as e:
        logger.error(f"Erro ao criar tabelas: {e}")
        raise

if __name__ == "__main__":
    create_tables()
